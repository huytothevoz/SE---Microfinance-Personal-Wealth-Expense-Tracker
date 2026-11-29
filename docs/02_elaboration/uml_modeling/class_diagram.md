# Thiết Kế Sơ Đồ Lớp Trọng Tâm (Class Diagrams — PHP 8.2 BCE+D) — WealthFlow

> **Chuẩn mô hình hóa:** UML 2.5 Class Diagram đối chiếu trực tiếp **54 lớp PHP 8.2+ (`declare(strict_types=1)`)** trong `source/backend/src/` và **29 bảng MySQL/MariaDB `InnoDB`**  
> **Tham chiếu:** [SRS.md](../SRS.md) · [sequence_diagram.md](./sequence_diagram.md) · [component_design.md](../component_design.md) · [database_design.md](../database_design.md)

---

## 1. Mô hình Lớp Trọng tâm Tổng thể (`CD00 — Core Domain & Controllers`)

Sơ đồ Lớp Trọng tâm (`CD00`) mô hình hóa các thực thể cốt lõi (`<<Entity>>`) xoay quanh `User` kết hợp các `<<Controller>>` điều phối tương ứng: mọi biến động tài chính từ `Wallet`, `Budget`, `MicroLoan`, `GoldAsset` đều hội tụ về cặp thực thể bất biến **`FinancialTransaction` `◆-->` `LedgerEntry (2..*)`** thỏa phương trình kế toán kép $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ (`BR01`).

![Mô hình Lớp Trọng tâm Tổng thể CD00](./class_diagram/cd00_core_overview.png)

| Thực thể / Gốc Kết tập | Bảng Vật lý `InnoDB` | Kiểu Dữ liệu & Bất biến Nghiệp vụ Trọng tâm |
| :--- | :--- | :--- |
| **`User`** *(Aggregate Root)* | `users` | `id: int`, `email: string UNIQUE`, `baseCurrency: string`, `role: USER\|ADMIN`; cô lập dữ liệu chủ sở hữu (`BR11`). |
| **`Wallet`** *(Aggregate Root)* | `wallets` | `cachedBalance: string`, `earmarkedBalance: string`; kiểm tra khả dụng $\text{cached} - \text{earmarked} \ge 0$ (`BR04`), cấm xóa cứng khi đã có giao dịch (`BR02`). |
| **`FinancialTransaction` & `LedgerEntry`** | `financial_transactions`, `ledger_entries` | `amount: string`, `fxRateSnapshot: string`, `status: DRAFT\|POSTED\|REVERSED`; bất biến sau khi `POSTED` (`BR01, BR06, BR14`). |
| **`Budget`** *(Entity)* | `budgets` | `budgetMonth: string`, `limitAmount: string`, `alertLevel: string`; máy trạng thái `Jump-Over-Yellow` (`BR07, BR08`). |
| **`MicroLoan`** | `micro_loans`, `loan_payments`, `loan_repayment_schedules` | `loanDirection: BORROWED\|LENT`, `principalRemaining: string`; tách bạch giảm nợ gốc và chi phí/thu nhập lãi (`BR17`). |
| **`GoldAsset`** | `gold_assets`, `gold_transactions`, `net_worth_snapshots` | `quantityChi: string`, giá vốn bình quân `WAC` (`BR15`) và chụp tài sản ròng $\text{Assets} - \text{Liabilities}$ hàng đêm (`BR16`). |

---

## 2. Kiến trúc Phân tầng `PHP 8.2 BCE+D` & Danh mục Sơ đồ Lớp Thiết kế

Hệ thống hiện thực hóa đúng **54 lớp PHP 8.2** chia thành **10 lớp Hạ tầng Lõi (`src/Core/`)** và **44 lớp thuộc 12 Phân hệ Nghiệp vụ (`src/Modules/*`)** sử dụng 4 stereotype đơn chuẩn hóa:
1. **`<<Controller>>` (`*Controller`, `*Worker`):** Tiếp nhận `Request`, thẩm định ngữ cảnh xác thực qua `AuthContext`, chuẩn hóa đầu ra qua `JsonResponse` (không chứa công thức tài chính).
2. **`<<Service>>` (`*Service`):** Thực thi toàn bộ 18 quy tắc `BR01–BR18` bằng số học chính xác **`BCMath`**, quản lý ranh giới giao dịch nguyên tử `PDO::beginTransaction() / commit() / rollBack()` (`BR12`).
3. **`<<DAO>>` (`*DAO`):** Thực thi truy vấn tham số hóa `PDO Prepared Statements`, khóa dòng bi quan `SELECT ... FOR UPDATE` chống Race Condition / Deadlock và ánh xạ bản ghi `<<Entity>>`.

### Danh mục Toàn cảnh 08 Sơ đồ Lớp Thiết kế (`Core & Appendices`)
| Tệp Sơ đồ | Tên Sơ đồ Lớp Thiết kế | Các Lớp PHP Thực tế trong `source/backend/src/` | Phân nhóm & Nơi Đặc tả |
| :---: | :--- | :--- | :--- |
| **`cd00_core_overview`** | Tổng quan Thực thể Miền & `Controller` Core | `User`, `Wallet`, `Category`, `Budget`, `FinancialTransaction`, `LedgerEntry`, `LedgerAccount`, `MicroLoan`, `GoldAsset` + 5 `*Controller` | **CORE 1–4** — Mục 1 trên đây |
| **`cd01_core_wallets_fx`** | Quản lý Ví Đa tiền tệ, `FX Snapshot` & Mở sổ `Equity` | `WalletController`, `WalletService`, `WalletDAO`, `ExchangeRateService`, `VietcombankRateProvider`, `Wallet` | **CORE 1** — Mục 3.1 dưới đây |
| **`cd02_core_ledger_budgets`** | Sổ cái Kế toán Kép, `Idempotency` & Ngân sách | `TransactionController`, `LedgerService`, `LedgerDAO`, `BudgetController`, `BudgetService`, `BudgetDAO` | **CORE 1 & 2** — Mục 3.2 dưới đây |
| **`cd03_core_loans_gold_networth`** | Tín dụng Vi mô (`Loans`), Vàng `WAC` & `Net Worth` | `LoanController/Service/DAO`, `GoldController`, `GoldAssetService`, `GoldHoldingDAO`, `AnalyticsDashboardController`, `NetWorthAnalyticsService`, `NetWorthSnapshotDAO` | **CORE 3 & 4** — Mục 3.3 dưới đây |
| **`cd_app_a_auth`** | Định danh, `bcrypt (cost=12)`, Hybrid JWT & `AuthContext` | `AuthController`, `AuthService`, `TokenService`, `AuthContext`, `UserDAO`, `User` | [Phụ lục A](../../05_appendices/appendix_a_auth_security.md) |
| **`cd_app_b_categories_recurring`** | Danh mục Thu/Chi & Lịch Định kỳ `Date Clamping` | `CategoryController`, `RecurringController`, `RecurringWorker`, `RecurringService`, `CategoryDAO`, `RecurringRuleDAO` | [Phụ lục B](../../05_appendices/appendix_b_categories_recurring.md) |
| **`cd_app_c_goals`** | Mục tiêu Tiết kiệm & Phong tỏa `Goal Earmarking` | `GoalController`, `GoalService`, `FinancialGoalDAO`, `WalletDAO`, `FinancialGoal`, `GoalAllocation` | [Phụ lục C](../../05_appendices/appendix_c_goals_earmarking.md) |
| **`cd_app_de_reports_admin_privacy`** | Đối soát Sổ cái, Xuất CSV `OWASP`, `Admin` & Quyền Riêng tư | `ReportController`, `ReconciliationService`, `ExportService`, `ReportDAO`, `AdminController/Service/DAO`, `NotificationDAO`, `PrivacyController`, `AccountDataExportService` | [Phụ lục D](../../05_appendices/appendix_d_reconciliation_csv.md) & [Phụ lục E](../../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 3. Phân tích Chi tiết 03 Sơ đồ Lớp Thiết kế thuộc 4 Trụ cột Core

### 3.1. `CD01` — Phân hệ Ví Đa tiền tệ, Chốt Tỷ giá & Mở sổ `Equity` (`Core 1` — `UC02`)
![CD01 Wallet & FX Management](./class_diagram/cd01_core_wallets_fx.png)

- **`WalletController` (`src/Modules/Wallets/WalletController.php`):** Cung cấp các action `list()`, `show()`, `create()`, `update()`, `archive()`, `adjustBalance()`, `history()`.
- **`WalletService` (`src/Modules/Wallets/WalletService.php`):**
  - Khi tạo ví có số dư đầu kỳ $> 0$, phối hợp `LedgerService` ghi bút toán mở sổ `DEBIT` Ví / `CREDIT` `EQUITY_OPENING` (`BR01, BR02`).
  - Khi điều chỉnh kiểm kê (`adjustBalance`), bắt buộc có `reason` và sinh bút toán đối ứng `EQUITY_SYSTEM_RECON` thay vì sửa đè số dư.
  - Thực thi quy tắc chống xóa cứng (`BR02`): ví đã phát sinh bút toán hoặc còn số dư / lịch định kỳ chỉ được chuyển `ARCHIVED` sau khi đưa số dư về `0`.
- **`ExchangeRateService` & `VietcombankRateProvider` (`src/Modules/Transactions/`):** Đồng bộ tỷ giá `USD/VND`, `EUR/VND` và cấp lát cắt tỷ giá bất biến `getSnapshotRate()` (`BR04`).
- **`WalletDAO` (`src/Modules/Wallets/WalletDAO.php`):** Cung cấp truy vấn gắn chặt `user_id` (`findByIdAndUser`) và khóa dòng `SELECT ... FOR UPDATE` bảo vệ `cached_balance` / `earmarked_balance`.

---

### 3.2. `CD02` — Phân hệ Lõi Sổ cái Kế toán Kép & Ngân sách `Jump-Over-Yellow` (`Core 1 & Core 2` — `UC03, UC04, UC05`)
![CD02 Double-Entry Ledger & Budgets](./class_diagram/cd02_core_ledger_budgets.png)

- **`TransactionController` & `LedgerService` (`src/Modules/Transactions/`):**
  - `checkIdempotency()`: Đối chiếu khóa chống trùng `(user_id, request_key)` và hash payload `SHA-256` trong bảng `idempotency_keys` (`BR13`).
  - `postDoubleEntry()` / `transferLockAsc()`: Khóa dòng ví theo thứ tự `ID ASC` (`BR05, BR12`), kiểm tra số dư khả dụng bằng `bccomp()` (`BR04`), sinh cặp dòng `ledger_entries` cân bằng tuyệt đối $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ (`BR01, BR03`).
  - `reverseTransaction()`: Thực thi bất biến chứng từ `POSTED` (`BR06`) — sinh giao dịch đảo ngược chiều Nợ/Có gắn `original_transaction_id` và khôi phục `cached_balance`.
- **`BudgetController`, `BudgetService` & `BudgetDAO` (`src/Modules/Budgets/`):**
  - Tính `NetSpend` từ các chứng từ `EXPENSE POSTED` trong kỳ `YYYY-MM` (`BR07`).
  - Thực thi máy trạng thái `Jump-Over-Yellow` (`BR08`): cập nhật cờ cảnh báo trên bảng `budgets` và gọi `NotificationDAO` kèm khóa chống trùng `dedup_key`.

---

### 3.3. `CD03` — Phân hệ Tín dụng Vi mô (`Loans`), Vàng `WAC` & Tài sản ròng `Net Worth` (`Core 3 & Core 4` — `UC07, UC08, UC11`)
![CD03 Loans, Gold WAC & Net Worth](./class_diagram/cd03_core_loans_gold_networth.png)

- **Cụm Tín dụng Vi mô (`src/Modules/Loans/LoanController.php`, `LoanService.php`, `LoanDAO.php` — `Core 3`):**
  - Quản lý hợp đồng hai chiều `BORROWED` / `LENT`, sinh lịch `loan_repayment_schedules` và giải ngân đối ứng Tài sản $\leftrightarrow$ Công nợ (cấm ghi vào `INCOME`/`EXPENSE`).
  - Khi ghi nhận trả nợ, khóa dòng `micro_loans` (`FOR UPDATE`), bóc tách `principalAmount` (`LOAN_PAYMENT` giảm `principal_remaining`) và `interestFeeAmount` (`EXPENSE`/`INCOME` theo `BR17`), tự đóng hợp đồng sang `PAID_OFF` khi dư gốc bằng `0`.
- **Cụm Vàng `WAC` & Tài sản ròng (`src/Modules/Wealth/` — `Core 4`):**
  - `GoldController`, `GoldAssetService`, `GoldHoldingDAO`: Mua vàng tính lại giá vốn bình quân gia quyền `WAC` (`BR15`) bằng `BCMath` trên khối lượng chỉ `DECIMAL(18,4)`; bán vàng giải phóng giá vốn theo `WAC` và ghi nhận lãi/lỗ thực hiện.
  - `AnalyticsDashboardController`, `NetWorthAnalyticsService`, `NetWorthSnapshotDAO`: Hợp nhất công thức $\text{Net Worth} = \text{Assets} - \text{Liabilities}$ (`BR16`), bảo vệ phép chia `Saving Rate` khi `Income <= 0` (`BR18`) và lưu chuỗi lịch sử 6 tháng vào `net_worth_snapshots` (`SYS03`).
  - *(Lưu ý: Nhánh lớp `GoalController / GoalService / FinancialGoalDAO` phục vụ `UC09` được phân tích chuyên biệt tại [Phụ lục C](../../05_appendices/appendix_c_goals_earmarking.md)).*
