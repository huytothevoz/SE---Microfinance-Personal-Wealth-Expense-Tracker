# Thiết Kế Sơ Đồ Tuần Tự Trọng Tâm (Sequence Diagrams — BCE+D) — WealthFlow

> **Chuẩn mô hình hóa:** UML 2.5 Sequence Diagram theo kiến trúc `Boundary -> Control -> Entity/DTO -> DataAccess (PDO MySQL InnoDB)`  
> **Tham chiếu:** [SRS.md](../SRS.md) · [class_diagram.md](./class_diagram.md) · [database_design.md](../database_design.md) · [api_design.md](../api_design.md)

---

## 1. Kiến trúc Tương tác Động `BCE+D` & Danh mục 08 Sơ đồ Tuần tự (`SQ01–SQ08`)

Mọi luồng thông điệp tuần tự trong `WealthFlow` tuân thủ quy tắc điều phối một chiều nghiêm ngặt trên nền **PHP 8.2+ thuần** và **MySQL 8.2+ / MariaDB 10.4+ `InnoDB`**:
`Actor` $\rightarrow$ `«Boundary» *Controller / *Worker` $\rightarrow$ `«Control» *Service (BCMath + PDO Transaction)` $\rightarrow$ `«DataAccess» *DAO (SELECT ... FOR UPDATE)` $\rightarrow$ `MySQL InnoDB`.

| Mã SQ | Tên Kịch bản Tuần tự | Use Cases | Quy tắc `BR` | Các Lớp PHP Tham gia Chính | Nơi Đặc tả Chi tiết |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **SQ01** | Đăng ký, băm `bcrypt (cost=12)` & cấp phát Hybrid JWT | `UC01` | `BR11, BR18` | `AuthController`, `AuthService`, `TokenService`, `UserDAO` | [Phụ lục A](../../05_appendices/appendix_a_auth_security.md) |
| **SQ02** | Ghi nhận Chi tiêu, Khóa `FOR UPDATE` & Cảnh báo Ngân sách | `UC03, UC05, SYS02` | `BR01, BR04, BR07–08, BR12–13` | `TransactionController`, `LedgerService`, `BudgetService`, `NotificationService` | **CORE 1 & 2** — Mục 2.1 |
| **SQ03** | Chuyển khoản Chống Deadlock (`Lock ASC`) & Đảo Bút toán | `UC03, UC04` | `BR01, BR05, BR06, BR12–13` | `TransactionController`, `LedgerService`, `ExchangeRateService`, `WalletDAO`, `LedgerDAO` | **CORE 1** — Mục 2.2 |
| **SQ04** | Tiến trình Giao dịch Định kỳ & Kẹp ngày cuối tháng | `UC06, SYS01` | `BR09, BR12, BR13` | `RecurringWorker`, `RecurringService`, `RecurringRuleDAO`, `LedgerService` | [Phụ lục B](../../05_appendices/appendix_b_categories_recurring.md) |
| **SQ05** | Hợp đồng Vay Vi mô & Thanh toán Tách bạch Gốc – Lãi | `UC07` | `BR01, BR04, BR12, BR17` | `LoanController`, `LoanService`, `LoanDAO`, `LedgerService`, `WalletDAO` | **CORE 3** — Mục 2.3 |
| **SQ06** | Mua/Bán Vàng `WAC` & Tổng hợp Dashboard `Net Worth` | `UC08, UC11, SYS03` | `BR03, BR15, BR16, BR18` | `GoldController`, `GoldAssetService`, `AnalyticsDashboardController`, `NetWorthAnalyticsService` | **CORE 4** — Mục 2.4 |
| **SQ07** | Kiểm toán Đối soát Sổ cái & Xuất CSV chống `OWASP` | `UC10` | `BR01, BR13, BR14` | `ReportController`, `ReconciliationService`, `ExportService`, `ReportDAO` | [Phụ lục D](../../05_appendices/appendix_d_reconciliation_csv.md) |
| **SQ08** | Quản trị Khóa Tài khoản, Thu hồi Phiên & Phát `Broadcast` | `UC12, UC13` | `BR11, BR18` | `AdminController`, `AdminService`, `NotificationService`, `AdminDAO`, `AuditLogDAO` | [Phụ lục E](../../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 2. Đặc tả Chi tiết 04 Sơ đồ Tuần tự thuộc 4 Trụ cột Core

### 2.1. `SQ02` — Ghi nhận Chi tiêu Sổ cái Kép, Khóa `FOR UPDATE` & Ngân sách `Jump-Over-Yellow` (`Core 1 & Core 2`)
![SQ02 Sequence Diagram](./sequence_diagram/sq02_expense_budget.png)

- **Lifelines (`PHP 8.2`):** `User` $\rightarrow$ `TransactionController` $\rightarrow$ `LedgerService` $\rightarrow$ `WalletDAO` / `LedgerDAO` $\rightarrow$ `BudgetService` $\rightarrow$ `BudgetDAO` / `NotificationDAO` $\rightarrow$ `MySQL InnoDB`.
- **Trình tự xử lý kỹ thuật cốt lõi:**
  1. **Kiểm tra `Idempotency-Key` (`BR13`):** `LedgerService::checkIdempotency()` đối chiếu cặp `(user_id, request_key)` và mã băm `SHA-256` payload trong `idempotency_keys`; nếu gửi lặp do nghẽn mạng, trả ngay kết quả đã lưu mà không trừ tiền lần hai.
  2. **Khóa bi quan & Hạch toán Kép (`BR01, BR04, BR12`):** Mở `PDO::beginTransaction()`, gọi `WalletDAO` thực thi `SELECT ... FOR UPDATE` trên ví chi trả, thẩm định $\text{cached\_balance} - \text{earmarked\_balance} \ge \text{amount}$, ghi chứng từ `POSTED` cùng 2 dòng `ledger_entries` (`DEBIT` Chi phí / `CREDIT` Ví) cân bằng bằng `BCMath`, cập nhật `cached_balance` và `commit()`.
  3. **Đánh giá Ngân sách không chặn (`SYS02, BR07, BR08`):** Ngay sau khi commit sổ cái, `BudgetService` tính lại `NetSpend` của danh mục trong tháng `YYYY-MM`; nếu chạm `[80%, 100%)` hoặc `>= 100%`, cập nhật cờ `notified_80` / `notified_100` (bật đồng thời cả 2 cờ khi nhảy vọt `<80% -> >=100%`) và chèn thông báo kèm `dedup_key` vào `notifications`.

---

### 2.2. `SQ03` — Chuyển khoản Chống Deadlock (`Lock ASC`) & Đảo Bút toán `Reversal` (`Core 1`)
![SQ03 Sequence Diagram](./sequence_diagram/sq03_transfer_reversal.png)

- **Lifelines (`PHP 8.2`):** `User` $\rightarrow$ `TransactionController` $\rightarrow$ `LedgerService` / `ExchangeRateService` $\rightarrow$ `WalletDAO` / `LedgerDAO` $\rightarrow$ `MySQL InnoDB`.
- **Trình tự xử lý kỹ thuật cốt lõi:**
  1. **Giai đoạn A — Chuyển khoản Nội bộ Khóa Thứ tự Tăng dần (`BR05, BR12`):** Xác minh `fromWalletId != toWalletId` cùng `userId`, sắp xếp `$firstId = min($fromId, $toId)` và `$secondId = max($fromId, $toId)` trước khi gọi `SELECT ... FOR UPDATE`. Mọi luồng chuyển tiền chéo đồng thời (Ví 1 $\rightarrow$ Ví 2 và Ví 2 $\rightarrow$ Ví 1) đều xếp hàng theo cùng một thứ tự khóa toàn cục, **triệt tiêu 100% nguy cơ Deadlock vòng tròn**. Nếu khác tiền tệ, `ExchangeRateService` chốt `fx_rate_snapshot` (`BR04`) trước khi ghi `CREDIT` ví nguồn / `DEBIT` ví đích.
  2. **Giai đoạn B — Đảo Bút toán Bất biến (`UC04, BR06`):** Khóa chứng từ gốc `POSTED` (xác nhận chưa bị đảo), sinh chứng từ mới trạng thái `REVERSED` gắn `reversal_of_id`, đảo ngược toàn bộ dòng `DEBIT` $\leftrightarrow$ `CREDIT` theo đúng `fx_rate_snapshot` lịch sử, khôi phục số dư ví và đánh dấu chứng từ gốc sang `REVERSED`.

---

### 2.3. `SQ05` — Hợp đồng Khoản vay Vi mô & Thanh toán Tách bạch Gốc – Lãi (`Core 3`)
![SQ05 Sequence Diagram](./sequence_diagram/sq05_microfinance_loan.png)

- **Lifelines (`PHP 8.2`):** `User` $\rightarrow$ `LoanController` $\rightarrow$ `LoanService` $\rightarrow$ `LoanDAO` / `LedgerService` / `WalletDAO` $\rightarrow$ `MySQL InnoDB`.
- **Trình tự xử lý kỹ thuật cốt lõi:**
  1. **Khởi tạo & Giải ngân (`BR17`):** `LoanService` tạo hợp đồng `micro_loans` (`BORROWED` hoặc `LENT`) và sinh lịch `loan_repayment_schedules`. Nếu có giải ngân vào ví, ủy quyền `LedgerService` ghi `DEBIT` Ví / `CREDIT` Nợ vay (tuyệt đối không ghi vào `INCOME`, bảo toàn `Net Worth` không đổi).
  2. **Thanh toán Kỳ nợ Tách Gốc – Lãi (`BR12, BR17`):** Mở giao dịch ACID, khóa dòng `micro_loans` và `wallets` (`FOR UPDATE`), kiểm tra `principalPaid <= principal_remaining` bằng `bccomp()`. Lưu `loan_payments`, giảm `principal_remaining` qua giao dịch `LOAN_PAYMENT` (không tính vào `EXPENSE`) và ghi riêng phần `interestPaid > 0` thành giao dịch `EXPENSE` (hoặc `INCOME` với khoản cho vay). Nếu `principal_remaining == 0`, tự động chuyển hợp đồng sang `PAID_OFF`.

---

### 2.4. `SQ06` — Định giá Vàng Bình quân Gia quyền (`WAC`) & Dashboard `Net Worth` (`Core 4`)
![SQ06 Sequence Diagram](./sequence_diagram/sq06_gold_networth.png)

- **Lifelines (`PHP 8.2`):** `User` $\rightarrow$ `GoldController` / `AnalyticsDashboardController` $\rightarrow$ `GoldAssetService` / `NetWorthAnalyticsService` $\rightarrow$ `GoldHoldingDAO`, `WalletDAO`, `LoanDAO`, `NetWorthSnapshotDAO` $\rightarrow$ `MySQL InnoDB`.
- **Trình tự xử lý kỹ thuật cốt lõi:**
  1. **Luồng A — Giao dịch Vàng `WAC` (`UC08, BR03, BR15`):** Khi `BUY`, khóa ví thanh toán và bản ghi `gold_assets`, tính lại đơn giá vốn bình quân gia quyền `WAC` bằng `bcadd`/`bcdiv` trên khối lượng chỉ vàng `DECIMAL(18,4)` và ghi nhật ký `gold_transactions`. Khi `SELL`, xuất giá vốn theo `sellQty * WAC` và hạch toán lãi/lỗ thực hiện vào sổ cái.
  2. **Luồng B — Tổng hợp `Net Worth` & `Saving Rate` An toàn (`UC11, SYS03, BR16, BR18`):** `NetWorthAnalyticsService` tổng hợp `Total Assets` (ví tài sản quy đổi + thị giá vàng + phải thu `LENT`) trừ `Total Liabilities` (ví tín dụng + dư gốc `BORROWED`), loại trừ hoàn toàn việc cộng trùng `financial_goals`; kiểm tra `Income <= 0` trả về `null` (`"N/A"`) cho `Saving Rate` và truy xuất chuỗi 6 tháng từ `net_worth_snapshots`.
