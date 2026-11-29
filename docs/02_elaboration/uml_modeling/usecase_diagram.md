# Mô Hình Hóa Sơ Đồ Use Case Trọng Tâm — WealthFlow

> **Chuẩn mô hình hóa:** UML 2.5 Use Case Diagram · **Tham chiếu:** [SRS.md](../SRS.md) (`UC01–UC13`, `BR01–BR18`) · [activity_diagram.md](./activity_diagram.md) · [sequence_diagram.md](./sequence_diagram.md) · [class_diagram.md](./class_diagram.md)

---

## 1. Quy ước Ký hiệu & Sơ đồ Tổng thể Hệ thống (`UC00`)

- **Ranh giới & Phân vùng:** Hệ thống chia rõ **Vùng Trọng tâm Cốt lõi (`Core Financial` — 4 Trụ cột Core)** và **Vùng Bổ trợ & Quản trị (`Supporting` — Phụ lục A–E)**.
- **Quan hệ chuẩn UML 2.5:** `«include»` biểu diễn hành vi bắt buộc thi hành trong mọi lần gọi (khóa dòng `FOR UPDATE`, kiểm tra cân bằng Nợ/Có, khử trùng thông báo); `«extend»` biểu diễn nhánh mở rộng có điều kiện (mở sổ đối ứng `Equity` khi số dư $> 0$, chốt `FX Snapshot` ngoại tệ, đảo bút toán `Reversal`, phát cảnh báo `80%`/`100%`).

![Sơ đồ Tổng thể Use Case Trọng tâm UC00](./usecase_diagram/uc00_core_overview.png)

### Bảng Ánh xạ Toàn cục 13 Use Cases (`UC01–UC13`)
| Mã UC | Tên Use Case Chuẩn | Phân nhóm | Quy tắc `BR` | Activity | Sequence | Class | Nơi Đặc tả Sâu |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **UC01** | Đăng ký, Xác thực `bcrypt` & Phiên Hybrid JWT | Phụ lục A | `BR11, BR18` | `AD01` | `SQ01` | `CD01` | [Phụ lục A](../../05_appendices/appendix_a_auth_security.md) |
| **UC02** | Quản lý Ví Đa tiền tệ, Mở sổ `Equity` & Tỷ giá `FX` | **CORE 1** | `BR01–BR04` | `AD02` | — | `CD02` | Mục 2.1 dưới đây |
| **UC03** | Ghi nhận Thu/Chi & Chuyển khoản Nội bộ (`Lock ASC`) | **CORE 1** | `BR01, BR05, BR12–13` | `AD03, AD04` | `SQ02, SQ03` | `CD03` | Mục 2.2 dưới đây |
| **UC04** | Đảo Bút toán Sổ cái Bất biến (`Transaction Reversal`) | **CORE 1** | `BR01, BR06, BR12` | `AD04` | `SQ03` | `CD03` | Mục 2.2 dưới đây |
| **UC05** | Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow` | **CORE 2** | `BR07, BR08` | `AD03` | `SQ02` | `CD03` | Mục 2.3 dưới đây |
| **UC06** | Lịch Giao dịch Định kỳ & Kẹp ngày `Date Clamping` | Phụ lục B | `BR09, BR13` | `AD05` | `SQ04` | `CD05` | [Phụ lục B](../../05_appendices/appendix_b_categories_recurring.md) |
| **UC07** | Hợp đồng Vay/Cho vay Vi mô & Tách Gốc – Lãi | **CORE 3** | `BR01, BR12, BR17` | `AD06` | `SQ05` | `CD06` | Mục 2.4 dưới đây |
| **UC08** | Mua/Bán & Định giá Vàng Tích lũy `WAC` | **CORE 4** | `BR03, BR15, BR16` | `AD07` | `SQ06` | `CD06` | Mục 2.5 dưới đây |
| **UC09** | Mục tiêu Tài chính & Phong tỏa Số dư `Earmarking` | Phụ lục C | `BR04, BR10` | `AD08` | — | `CD06` | [Phụ lục C](../../05_appendices/appendix_c_goals_earmarking.md) |
| **UC10** | Kiểm toán Đối soát Sổ cái & Xuất Sao kê CSV (`OWASP`) | Phụ lục D | `BR01, BR13, BR14` | `AD10` | `SQ07` | `CD04` | [Phụ lục D](../../05_appendices/appendix_d_reconciliation_csv.md) |
| **UC11** | Dashboard Tài sản ròng (`Net Worth`) & Xu hướng 6 Tháng | **CORE 4** | `BR14, BR16, BR18` | `AD09` | `SQ06` | `CD06` | Mục 2.5 dưới đây |
| **UC12** | Hộp thư Thông báo & Hộp thoại Cảnh báo Khẩn cấp | Phụ lục E | `BR08, BR18` | `AD11` | `SQ08` | `CD01` | [Phụ lục E](../../05_appendices/appendix_e_admin_broadcast_privacy.md) |
| **UC13** | Quản trị `Admin`, `Broadcast` & Quyền Riêng tư Tài khoản | Phụ lục E | `BR11, BR18` | `AD11` | `SQ08` | `CD01` | [Phụ lục E](../../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 2. Phân tích Chi tiết 4 Trụ cột Core trên Sơ đồ Tổng thể `UC00`

### 2.1. `UC02` — Quản lý Ví Đa tiền tệ & Số dư Mở sổ Kép (`Core 1`)
- **Tác nhân:** `Người dùng (A01)`, `Bộ lập lịch & Dịch vụ Tỷ giá (SYS03 / VCB)`.
- **Cấu trúc `«include»` bắt buộc:** Tính số dư khả dụng thực $\text{Available} = \text{cached\_balance} - \text{earmarked\_balance}$ (`BR04`); kiểm tra điều kiện bảo toàn lịch sử trước khi lưu trữ `ARCHIVED` (`BR02`); sinh bút toán kép đối ứng `EQUITY_SYSTEM_RECON` khi điều chỉnh kiểm kê.
- **Cấu trúc `«extend»` có điều kiện:** Hạch toán đối ứng `EQUITY_OPENING` khi tạo ví có `openingBalance > 0` (`BR01, BR02`); chốt tỷ giá tham chiếu khi ví thuộc ngoại tệ `USD/EUR` (`BR04`).

### 2.2. `UC03` & `UC04` — Giao dịch Sổ cái Kép, Chuyển khoản `Lock ASC` & Đảo Bút toán (`Core 1`)
- **Tác nhân:** `Người dùng (A01)`.
- **Cấu trúc `«include»` bắt buộc:** Kiểm tra khóa chống trùng `Idempotency-Key` (`BR13`) + khóa dòng bi quan `SELECT ... FOR UPDATE` (`BR12`); kiểm định cân bằng tuyệt đối $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ bằng `BCMath` (`BR01, BR03`); khóa cặp ví theo thứ tự `ID ASC` khi chuyển tiền nội bộ (`BR05`).
- **Cấu trúc `«extend»` có điều kiện:** Sinh chứng từ `REVERSAL` đảo ngược dấu Nợ/Có gắn `original_transaction_id` khi hủy giao dịch `POSTED` (`UC04, BR06`).

### 2.3. `UC05` & `SYS02` — Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow` (`Core 2`)
- **Tác nhân:** `Người dùng (A01)`, `Bộ đánh giá ngưỡng SYS02`.
- **Cấu trúc `«include»` bắt buộc:** Ràng buộc `limit_amount > 0` duy nhất trên `(user_id, category_id, budget_month)` cho danh mục `EXPENSE` (`BR07`); tính chi tiêu ròng `NetSpend` loại trừ `DRAFT`, `REVERSED`, `TRANSFER` và trả gốc vay; khử trùng thông báo qua `dedup_key` (`BR08`) với cảnh báo Vàng `[80%, 100%)` và Đỏ `>= 100%` (bật đồng thời 2 cờ khi nhảy vọt).

### 2.4. `UC07` — Hợp đồng Tín dụng Vi mô & Thanh toán Tách bạch Gốc – Lãi (`Core 3`)
- **Tác nhân:** `Người dùng (A01 — Đi vay BORROWED / Cho vay LENT)`.
- **Cấu trúc `«include»` bắt buộc:** Khởi tạo lịch phân kỳ `loan_repayment_schedules`; giải ngân chỉ biến động `ASSET` $\leftrightarrow$ `LIABILITY`; thanh toán kỳ nợ hạch toán tách bạch phần Gốc (`LOAN_PAYMENT` giảm `principal_remaining`, không tính vào ngân sách chi tiêu) và phần Lãi/Phí (`EXPENSE` hoặc `INCOME`) trong giao dịch nguyên tử (`BR17`); tự chuyển `PAID_OFF` khi `principal_remaining == 0`.

### 2.5. `UC08` & `UC11` — Định giá Vàng `WAC` & Dashboard Tài sản ròng `Net Worth` (`Core 4`)
- **Phạm vi mô hình hóa trên `UC00`:** Kết hợp quản lý danh mục vàng vật chất (`UC08`: mua tính lại `WAC`, bán hạch toán lãi/lỗ thực hiện theo `BR15`) với bộ tổng hợp bảng cân đối tài sản cá nhân (`UC11` & `SYS03`: $\text{Net Worth} = \text{Assets} - \text{Liabilities}$ theo `BR16`, tính `Saving Rate` chống chia cho `0` theo `BR18`). Chi tiết luồng động xem tại [activity_diagram.md](./activity_diagram.md) và [sequence_diagram.md](./sequence_diagram.md).
