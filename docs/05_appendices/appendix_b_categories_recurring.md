# Phụ lục B — Phân hệ Danh mục Thu/Chi & Lịch Giao dịch Định kỳ `Date Clamping` (`UC06`, `SYS01`)

> **Phân nhóm:** Phân hệ Bổ trợ Tự động hóa (*Supporting Module B*)  
> **Mã chuẩn ánh xạ:** `UC06`, `SYS01` · Yêu cầu `UR02`, `UR04` · Quy tắc `BR02`, `BR09`, `BR11`, `BR12`, `BR13`  
> **Sơ đồ trực quan:** [uc_app_b_categories_recurring.png](../02_elaboration/uml_modeling/usecase_diagram/uc_app_b_categories_recurring.png) · [ad_app_b_recurring.png](../02_elaboration/uml_modeling/activity_diagram/ad_app_b_recurring.png) · [sq04_subscription_cron.png](../02_elaboration/uml_modeling/sequence_diagram/sq04_subscription_cron.png) · [cd_app_b_categories_recurring.png](../02_elaboration/uml_modeling/class_diagram/cd_app_b_categories_recurring.png) · [erd_app_b_categories_recurring.png](../02_elaboration/database_design/erd_app_b_categories_recurring.png)

---

## 1. Đặc tả Yêu cầu Chức năng, Danh mục & Kịch bản `UC06` / `SYS01`

### 1.1. Bảng Yêu cầu Chức năng Danh mục Cá nhân & Giao dịch Định kỳ (`FR03.05` & `FR06`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Thuật toán nghiệp vụ | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR03.05** | Quản lý Danh mục Thu/Chi cá nhân | Tạo mới, cập nhật tên/biểu tượng/màu sắc, ghi chú mô tả (`note` $\le 500$ ký tự) cho danh mục `INCOME` hoặc `EXPENSE`. Danh mục đã phát sinh giao dịch cấm xóa vật lý $\rightarrow$ chuyển `ARCHIVED` (`BR02`) để bảo toàn lịch sử báo cáo. | `201`/`200 OK` · Trùng tên cùng loại: `409 Conflict` |
| **FR06.01** | Thiết lập & Điều khiển Lịch định kỳ | Tạo mới, tạm dừng (`PAUSED`), kích hoạt lại (`ACTIVE`) hoặc hủy lịch thu/chi lặp lại hàng tháng/tuần gắn với ví, danh mục và ngày neo gốc `day_of_month` (`1..31`). | `201`/`200 OK` · Sai biên ngày `1..31` hoặc số tiền $\le 0$: `422` |
| **FR06.02** | Hai chế độ Xử lý Đến hạn (`auto_post`) | Hỗ trợ chế độ **Tạo nháp nhắc duyệt** (`auto_post = 0` $\rightarrow$ sinh giao dịch `DRAFT` + thông báo) và **Tự động ghi sổ** (`auto_post = 1` $\rightarrow$ ghi sổ kép `POSTED` nếu ví đủ số dư khả dụng, kích hoạt luôn kiểm tra ngân sách `SYS02`). | Ghi nhận đúng chế độ cấu hình của người dùng |
| **FR06.03** | Kẹp ngày cuối tháng (`BR09`) & Chống chạy lặp | Khi `day_of_month` $\in \{29, 30, 31\}$ rơi vào tháng thiếu ngày, tính ngày chạy thực tế $\text{ActualDay} = \min(\text{anchorDay}, \text{DaysInMonth}(Y, M))$ nhưng **bảo lưu `day_of_month` gốc** cho tháng kế tiếp (`31/01` $\rightarrow$ `28/02` $\rightarrow$ `31/03`). Bảng `recurring_executions` khóa duy nhất `(schedule_id, scheduled_for_date)` chống sinh đúp. | Mỗi chu kỳ đến hạn chỉ thực thi tối đa `01` lần |

### 1.2. Đặc tả Kịch bản Use Case `UC06` & Tiến trình Nền `SYS01`
- **Tác nhân:** Người dùng cá nhân (`A01`) thiết lập lịch; Tiến trình nền `RecurringWorker` (`SYS01` — quét lúc `00:05` hoặc kích hoạt theo đợt).
- **Tiền điều kiện:** Ví liên kết và danh mục thu/chi thuộc quyền sở hữu của `userId` (`BR11`) và đang ở trạng thái `ACTIVE`.
- **Hậu điều kiện:** Lưu lịch `recurring_schedules` kèm `next_run_date` chính xác; khi đến hạn sinh bản ghi thực thi `recurring_executions` và bút toán sổ cái kép tương ứng.

| Bước / Nhánh | Luồng xử lý chi tiết |
| :---: | :--- |
| **Luồng chính (`B1–B6`)** | **B1:** Người dùng tạo lịch chi định kỳ (ví dụ: Tiền thuê nhà `5.000.000 VND`, neo ngày `31` hàng tháng, `auto_post = 1`). **B2:** `RecurringService` lưu lịch `ACTIVE` và tính `next_run_date`. **B3 (`SYS01`):** Khi `next_run_date <= today`, `RecurringWorker` mở giao dịch ACID và chèn khóa chống trùng vào `recurring_executions(schedule_id, scheduled_for_date)`. **B4:** Gọi `TransactionService` khóa ví `FOR UPDATE`, sinh bút toán kép `POSTED` và trừ số dư ví. **B5:** Gọi `BudgetService` kiểm tra ngưỡng ngân sách tháng (`SYS02`). **B6:** Tính `next_run_date` kỳ kế tiếp theo thuật toán kẹp ngày `BR09` và phát thông báo hoàn tất. |
| **Luồng thay thế** | • **`AF06.01` (`auto_post = 0`):** Chỉ tạo giao dịch trạng thái `DRAFT` (không sinh `ledger_entries` theo `BR14`) và gửi thông báo nhắc người dùng xác nhận.<br>• **`AF06.02` (Tạm dừng / Kết thúc lịch):** Chuyển trạng thái sang `PAUSED` hoặc `CANCELLED`, bỏ qua trong các đợt quét tiếp theo của `SYS01`. |
| **Luồng ngoại lệ** | • **`EF06.01` (Tháng thiếu ngày 28/29/30):** Tự động kẹp về ngày cuối tháng hiện hành mà không làm trôi ngày neo `31` của các tháng 31 ngày kế tiếp.<br>• **`EF06.02` (Ví thiếu số dư khả dụng khi `auto_post = 1`):** Không trừ âm ví tài sản (`BR04`); ghi trạng thái kỳ thực thi thất bại/chờ nạp tiền và đẩy cảnh báo tới chuông thông báo người dùng. |

---

## 2. Mô hình hóa UML Phân hệ (`uc_app_b`, `ad_app_b`, `sq04`, `cd_app_b`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục B](../02_elaboration/uml_modeling/usecase_diagram/uc_app_b_categories_recurring.png)
- **Sơ đồ Hoạt động & Tuần tự:**
  ![AD Phụ lục B](../02_elaboration/uml_modeling/activity_diagram/ad_app_b_recurring.png)
  ![SQ04 Recurring Cron](../02_elaboration/uml_modeling/sequence_diagram/sq04_subscription_cron.png)
- **Sơ đồ Lớp Thiết kế:**
  ![CD Phụ lục B](../02_elaboration/uml_modeling/class_diagram/cd_app_b_categories_recurring.png)
  Mỗi bản ghi `recurring_schedules` đến hạn được `RecurringWorker::processDueSchedules()` xử lý trong một `PDO Transaction` cô lập lỗi độc lập, tính kỳ kế tiếp theo `Date Clamping` (`BR09`) và khóa chống chạy đúp qua `uk_recurring_once` (`BR13`).

## 3. Thiết kế Bảng Cơ sở Dữ liệu Vật lý (`erd_app_b_categories_recurring` — 3 Bảng)

![ERD Phụ lục B](../02_elaboration/database_design/erd_app_b_categories_recurring.png)

| Tên Bảng (`Migration`) | Các Cột Dữ liệu & Khóa Chính/Ngoại | Ràng buộc Nghiệp vụ (`BR02, BR09, BR13`) |
| :--- | :--- | :--- |
| **`categories`** (`007, 031`) | `id BIGINT PK`, `user_id BIGINT FK`, `name VARCHAR(100)`, `category_type ENUM('INCOME','EXPENSE')`, `note VARCHAR(500) NULL`, `archived_at TIMESTAMP NULL` | Khóa duy nhất `uk_user_category(user_id, name, category_type)`; cấm xóa cứng khi đã có giao dịch (`ON DELETE RESTRICT` -> đặt `archived_at`). |
| **`recurring_schedules`** (`014`) | `id BIGINT PK`, `user_id FK`, `wallet_id FK`, `category_id FK`, `name VARCHAR(160)`, `amount DECIMAL(24,8)`, `currency CHAR(3)`, `frequency`, `day_of_month TINYINT` (`1..31`), `next_due_date DATE`, `execution_mode ENUM('DRAFT_REMINDER','AUTO_POST')`, `status ENUM('ACTIVE','PAUSED','CANCELLED')` | Bảo lưu nguyên vẹn `day_of_month` (`anchorDay`) để kẹp ngày tháng thiếu và khôi phục ở tháng đủ ngày (`BR09`). |
| **`recurring_executions`** (`015`) | `id BIGINT PK`, `recurring_schedule_id BIGINT FK`, `due_date DATE`, `transaction_id BIGINT FK NULL`, `status ENUM('PENDING','COMPLETED','FAILED')`, `executed_at`, `error_message` | Ràng buộc duy nhất `uk_recurring_once(recurring_schedule_id, due_date)` đảm bảo mỗi kỳ đến hạn chỉ chạy đúng `01` lần (`BR13`). |

---

## 4. Đặc tả Hợp đồng RESTful API (`/categories/*` & `/recurring/*` — 9 Endpoints)

| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc | Payload / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /categories` | Liệt kê danh mục `INCOME` & `EXPENSE` cá nhân đang hoạt động của `userId` (`BR11`). | `200`: `{ categories: [...] }` |
| `POST /categories` | Tạo danh mục thu/chi mới kèm ghi chú tùy chọn (`note <= 500` ký tự). | Body: `{ name, categoryType, note }` -> `201` · Trùng tên: `409` |
| `PUT /categories/{id}` | Cập nhật tên hoặc ghi chú `note` của danh mục cá nhân. | Body: `{ name, note }` -> `200` |
| `DELETE /categories/{id}` | Lưu trữ mềm (`archived_at = NOW()`) nếu đã có giao dịch, bảo toàn báo cáo lịch sử (`BR02`). | `200 OK` |
| `GET /recurring` | Danh sách các lịch thu/chi định kỳ kèm `nextDueDate`, chế độ thực thi và trạng thái. | `200`: `{ schedules: [...] }` |
| `POST /recurring` | Thiết lập lịch định kỳ mới (`dayOfMonth` `1..31`, `executionMode`: `AUTO_POST` hoặc `DRAFT_REMINDER`). | Body: `{ walletId, categoryId, name, amount, frequency, dayOfMonth, executionMode }` -> `201` |
| `POST /recurring/{id}/pause` & `POST /recurring/{id}/resume` | Tạm dừng (`PAUSED` — bỏ qua khi `SYS01` quét) hoặc kích hoạt lại (`ACTIVE` — tính lại `next_due_date` theo `BR09`). | `200 OK` |
| `DELETE /recurring/{id}` | Hủy lịch định kỳ (`status = 'CANCELLED'`). | `200 OK` |
