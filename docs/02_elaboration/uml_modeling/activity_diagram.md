# Sơ Đồ Hoạt Động Phân Làn Trọng Tâm (Activity Swimlane Diagrams) — WealthFlow

> **Chuẩn mô hình hóa:** UML 2.5 Activity Diagram with Swimlanes · **Tham chiếu:** [SRS.md](../SRS.md) · [usecase_diagram.md](./usecase_diagram.md) · [sequence_diagram.md](./sequence_diagram.md) · [class_diagram.md](./class_diagram.md)

---

## 1. Danh mục Tổng thể 11 Quy trình Hoạt động Phân làn (`AD01–AD11`)

Toàn bộ 11 sơ đồ được thiết kế phân làn trách nhiệm rõ ràng giữa **Người dùng / SPA**, **Hệ thống Backend (`BCE+D`)** và **Tác vụ Nền / Dịch vụ Ngoài**. Tài liệu chính tập trung phân tích sâu **06 quy trình thuộc 4 Trụ cột Core**; 05 quy trình bổ trợ được đặc tả tại `05_appendices/`:

| Mã AD | Tên Quy trình Hoạt động | Use Case | Quy tắc `BR` | Phân nhóm & Nơi Đặc tả Chi tiết |
| :---: | :--- | :---: | :---: | :--- |
| **AD01** | Đăng ký, xác thực `bcrypt (cost=12)` & cấp phiên Hybrid JWT | `UC01` | `BR11, BR18` | [Phụ lục A](../../05_appendices/appendix_a_auth_security.md) |
| **AD02** | Quản lý Ví đa tiền tệ, Mở sổ đối ứng `Equity` & Kiểm kê | `UC02` | `BR01, BR02, BR04` | **CORE 1** — Mục 2.1 dưới đây |
| **AD03** | Ghi nhận Chi tiêu & Máy trạng thái Ngân sách `Jump-Over-Yellow` | `UC03, UC05, SYS02` | `BR07, BR08` | **CORE 2** — Mục 2.3 dưới đây |
| **AD04** | Sổ cái Kép, Chuyển khoản `Lock ASC`, `FX Snapshot` & `Reversal` | `UC03, UC04` | `BR01, BR05, BR06, BR12–13` | **CORE 1** — Mục 2.2 dưới đây |
| **AD05** | Lịch Giao dịch Định kỳ tự động & Kẹp ngày cuối tháng `Date Clamping` | `UC06, SYS01` | `BR09, BR13` | [Phụ lục B](../../05_appendices/appendix_b_categories_recurring.md) |
| **AD06** | Khởi tạo Khoản vay Vi mô & Thanh toán Tách bạch Gốc – Lãi | `UC07` | `BR01, BR04, BR17` | **CORE 3** — Mục 2.4 dưới đây |
| **AD07** | Mua/Bán Vàng Tích lũy & Tính Giá vốn Bình quân Gia quyền `WAC` | `UC08` | `BR01, BR03, BR15` | **CORE 4** — Mục 2.5 dưới đây |
| **AD08** | Quản lý Mục tiêu Tài chính & Phong tỏa Số dư `Goal Earmarking` | `UC09` | `BR04, BR10` | [Phụ lục C](../../05_appendices/appendix_c_goals_earmarking.md) |
| **AD09** | Tổng hợp Dashboard Tài sản ròng (`Net Worth`) & Chụp `Snapshot` Nền | `UC11, SYS03` | `BR14, BR16, BR18` | **CORE 4** — Mục 2.6 dưới đây |
| **AD10** | Kiểm toán Đối soát Sổ cái Kép & Xuất CSV chống `OWASP Injection` | `UC10` | `BR01, BR13, BR14` | [Phụ lục D](../../05_appendices/appendix_d_reconciliation_csv.md) |
| **AD11** | Quản trị Hệ thống `Admin`, Thu hồi Phiên, `Broadcast` & Quyền Riêng tư | `UC12, UC13` | `BR11, BR18` | [Phụ lục E](../../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 2. Phân tích Chi tiết 06 Sơ đồ Hoạt động thuộc 4 Trụ cột Core

### 2.1. `AD02` — Quản lý Ví Đa tiền tệ & Hạch toán Mở sổ Kép (`UC02` — `Core 1`)
![AD02 Activity Diagram](./activity_diagram/ad02_wallets_equity.png)

- **Phân làn & Chốt kiểm soát:** Làn `Người dùng` gửi thông tin tạo ví / điều chỉnh số dư / lưu trữ ví $\rightarrow$ Làn `Hệ thống` mở giao dịch ACID, nếu `openingBalance > 0` tự động sinh bút toán `DEBIT` Ví (`ASSET`) / `CREDIT` `EQUITY_OPENING` (`BR01, BR02`); khi yêu cầu xóa ví đã phát sinh giao dịch, rẽ nhánh sang lưu trữ mềm `ARCHIVED` (chỉ cho phép khi `cached_balance == 0`).

### 2.2. `AD04` — Động cơ Sổ cái Kép, Chuyển khoản `Lock ASC` & Đảo Bút toán (`UC03, UC04` — `Core 1`)
![AD04 Activity Diagram](./activity_diagram/ad04_ledger_transfer_reversal.png)

- **Phân làn & Chốt kiểm soát:** Kiểm tra `Idempotency-Key` (`BR13`) ngay đầu luồng; khóa dòng ví theo thứ tự `min(id) -> max(id)` (`BR05, BR12`) để loại bỏ Deadlock; chốt cứng `fx_rate_snapshot` với ngoại tệ (`BR04`); kiểm tra bất biến $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ trước khi `commit()`. Nhánh hủy chứng từ `POSTED` sinh giao dịch đối ứng `REVERSAL` ngược chiều Nợ/Có (`BR06`), tuyệt đối cấm `DELETE`.

### 2.3. `AD03` — Giám sát Chi tiêu Ròng & Cảnh báo Ngân sách `Jump-Over-Yellow` (`UC05, SYS02` — `Core 2`)
![AD03 Activity Diagram](./activity_diagram/ad03_budget_alert.png)

- **Phân làn & Chốt kiểm soát:** Sau khi giao dịch `EXPENSE POSTED` được commit, bộ đánh giá `SYS02` tính lại tỷ lệ sử dụng ngân sách tháng (`BR07`) và rẽ nhánh 3 trạng thái (`BR08`):
  - `< 80%`: Giữ trạng thái an toàn (`NORMAL`).
  - `[80%, 100%)` và `notified_80 == 0`: Bật `notified_80 = 1`, đẩy 1 cảnh báo Vàng vào `notifications` kèm `dedup_key`.
  - `>= 100%` và `notified_100 == 0`: Bật đồng thời **`notified_80 = 1, notified_100 = 1`** và chỉ phát 1 cảnh báo Đỏ duy nhất (chống phát đúp Vàng + Đỏ khi chi vọt ngưỡng).

### 2.4. `AD06` — Tín dụng Vi mô & Thanh toán Tách bạch Gốc – Lãi (`UC07` — `Core 3`)
![AD06 Activity Diagram](./activity_diagram/ad06_loans_split.png)

- **Phân làn & Chốt kiểm soát:** Nhánh giải ngân ghi nhận đối ứng `ASSET` $\leftrightarrow$ `LIABILITY`/`RECEIVABLE` (loại trừ hoàn toàn khỏi `INCOME`/`EXPENSE`). Nhánh trả kỳ nợ thẩm định `principalPaid <= principal_remaining` và số dư khả dụng của ví (`BR04`), tách nguyên tử dòng giảm dư nợ gốc (`LOAN_PAYMENT`) và dòng chi phí lãi vay (`EXPENSE` theo `BR17`), tự động chuyển trạng thái hợp đồng sang `PAID_OFF` khi dư nợ gốc về `0`.

### 2.5. `AD07` — Mua/Bán Vàng Tích lũy & Định giá Bình quân Gia quyền `WAC` (`UC08` — `Core 4`)
![AD07 Activity Diagram](./activity_diagram/ad07_gold_wac.png)

- **Phân làn & Chốt kiểm soát:** Nhánh `BUY` trừ tiền ví, cộng khối lượng chỉ vàng (`DECIMAL(18,4)`) và cập nhật lại đơn giá vốn bình quân `WAC` (`BR15`). Nhánh `SELL` kiểm tra `sellQty <= quantity_chi`, giải phóng giá vốn theo `sellQty * WAC`, cộng tiền thu về ví và ghi nhận phần chênh lệch vào Lãi (`REVENUE`) hoặc Lỗ (`EXPENSE`).

### 2.6. `AD09` — Tổng hợp Tài sản ròng (`Net Worth`) & Chụp `Snapshot` Cuối ngày (`UC11, SYS03` — `Core 4`)
![AD09 Activity Diagram](./activity_diagram/ad09_networth_snapshot.png)

- **Phân làn & Chốt kiểm soát:** Hợp nhất thời gian thực `Total Assets` (Ví tài sản quy đổi + Vàng theo thị giá + Phải thu cho vay) trừ `Total Liabilities` (Ví tín dụng + Dư gốc đi vay) theo `BR16` (không cộng trùng tiền phong tỏa `Goals`); kiểm tra `TotalIncome <= 0` để trả `"N/A"` an toàn cho `Saving Rate` (`BR18`); làn `SYS03` chụp bất biến `net_worth_snapshots` lúc `23:59` phục vụ biểu đồ xu hướng 6 tháng.
