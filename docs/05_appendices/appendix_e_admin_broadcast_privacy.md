# Phụ lục E — Phân hệ Quản trị Hệ thống `Admin`, `Broadcast` Khẩn cấp & Quyền Riêng tư (`UC12`, `UC13`)

> **Phân nhóm:** Phân hệ Bổ trợ Quản trị & Tuân thủ Pháp lý (*Supporting Module E*)  
> **Mã chuẩn ánh xạ:** `UC12`, `UC13` · Yêu cầu `UR01`, `UR10`, `UR11` · Quy tắc `BR11` (*Privacy-by-Design*), `BR18` (*Nghị định 13/2023/NĐ-CP & Luật Kế toán 2015*)  
> **Sơ đồ trực quan:** [uc_app_e_admin_broadcast_privacy.png](../02_elaboration/uml_modeling/usecase_diagram/uc_app_e_admin_broadcast_privacy.png) · [ad_app_e_admin_broadcast.png](../02_elaboration/uml_modeling/activity_diagram/ad_app_e_admin_broadcast.png) · [sq08_admin_user_broadcast.png](../02_elaboration/uml_modeling/sequence_diagram/sq08_admin_user_broadcast.png) · [cd_app_de_reports_admin_privacy.png](../02_elaboration/uml_modeling/class_diagram/cd_app_de_reports_admin_privacy.png) · [erd_app_de_audit_admin.png](../02_elaboration/database_design/erd_app_de_audit_admin.png)

---

## 1. Đặc tả Yêu cầu Thông báo, Quản trị Vĩ mô & Quyền Riêng tư (`UC12`, `UC13`)

### 1.1. Bảng Yêu cầu Chức năng Quản trị, Thông báo & Quyền Riêng tư (`FR13, FR14, FR01.05, FR12.05`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Ràng buộc pháp lý / bảo mật | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR13.01** | Quản lý Danh mục mẫu hệ thống (`Admin`) | Thêm, sửa tên/biểu tượng, bật/tắt các bản ghi `default_categories` (`INCOME`/`EXPENSE`) để tự động khởi tạo cho người dùng đăng ký mới. | `201`/`200 OK` · Trùng tên: `409 Conflict` |
| **FR13.02** | Cấu hình tham số vận hành động (`Admin`) | Cập nhật tham số hệ thống trong `system_settings` (ngưỡng cảnh báo mặc định `50%–95%`, giới hạn dòng xuất CSV...) kèm kiểm tra miền giá trị hợp lệ. | `200 OK` · Ngoài dải an toàn: `422` |
| **FR13.03** | Phát Thông báo `Broadcast` & Hộp thoại Khẩn cấp (`UC12`) | Admin tạo thông báo toàn cục (`INFO`, `WARNING`, `URGENT`/`MAINTENANCE`); đẩy tới hộp thư `notifications` của người dùng `ACTIVE` và tự động bật `Critical Modal` trên UI đối với mức khẩn cấp. | `201 Created` · Ghi nhận vào `audit_logs` |
| **FR14.01–02** | Thống kê Vĩ mô & Cô lập Tuyệt đối Sổ sách Cá nhân (`BR11`) | Admin chỉ xem chỉ số tổng hợp vĩ mô (tổng số tài khoản `ACTIVE`/`LOCKED`, đăng ký mới, phân bố `base_currency`); bị chặn cứng **`403 Forbidden`** trước 100% API ví, giao dịch, ngân sách, vàng, khoản vay cá nhân. | `200 OK` (vĩ mô) · Truy cập sổ cá nhân: `403` |
| **FR14.03–05** | Khóa / Mở khóa Tài khoản & Bảo vệ Admin cuối cùng | Khóa tài khoản vi phạm bắt buộc kèm lý do `lockReason >= 10` ký tự, thu hồi ngay mọi phiên `auth_sessions` và ghi `audit_logs`; chặn tự khóa chính mình hoặc khóa tài khoản `ADMIN` hoạt động cuối cùng. | `200 OK` · Thiếu lý do: `400`/`422` · Tự khóa Admin cuối: `403` |
| **FR12.05** | Xuất Gói Hồ sơ Dữ liệu Cá nhân JSON (`Data Portability`) | Kết xuất toàn bộ hồ sơ cá nhân (tài khoản không kèm password hash, ví, sổ cái kép, ngân sách, mục tiêu, vàng, khoản vay) ra tệp JSON chuẩn theo Nghị định 13/2023/NĐ-CP. | `200 OK` (`application/json` attachment) |
| **FR01.05** | Tự Đóng Tài khoản (`Soft Closure` hài hòa Luật Kế toán) | Xác thực mật khẩu + chuỗi xác nhận `DONG TAI KHOAN`, đặt `closed_at = NOW()`, thu hồi vĩnh viễn 100% phiên `auth_sessions` nhưng giữ đóng băng bất biến các bút toán lịch sử theo Điều 41 Luật Kế toán 2015. | `200 OK` · Sai xác nhận/mật khẩu: `400`/`422` |

### 1.2. Đặc tả Kịch bản Use Case `UC12` (Trung tâm Thông báo) & `UC13` (Quản trị & Quyền Riêng tư)
- **Tác nhân:** Người dùng cá nhân (`A01` — nhận thông báo, xuất JSON, tự đóng tài khoản) và Quản trị viên (`A02` — thống kê vĩ mô, khóa/mở khóa tài khoản, cấu hình & phát `Broadcast`).
- **Luồng chính Khóa vi phạm & Phát Broadcast (`UC13` + `UC12`):**
  1. `Admin` xem Dashboard vĩ mô (chỉ thấy số đếm tài khoản, không thấy bất kỳ số tiền cá nhân nào theo `BR11`).
  2. Khi khóa tài khoản vi phạm với `lockReason >= 10` ký tự, `AdminService` chuyển trạng thái sang `LOCKED`, thu hồi tức thì toàn bộ dòng `auth_sessions` của tài khoản đó và ghi `audit_logs` bất biến.
  3. Khi `Admin` phát thông báo mức `URGENT`, bản ghi được lưu vào `system_announcements`, phân phối tới hộp thư `notifications` và kích hoạt hộp thoại cảnh báo nổi (`UC12`) ngay khi người dùng mở ứng dụng.
- **Luồng Quyền Riêng tư Người dùng (`UC13` — `PrivacyService`):**
  1. Người dùng tải gói JSON dữ liệu cá nhân qua `/api/privacy/export` (đã lọc sạch mọi trường nhạy cảm hệ thống).
  2. Khi gửi yêu cầu đóng tài khoản hợp lệ, hệ thống hủy toàn bộ phiên và chặn đăng nhập vĩnh viễn, đồng thời bảo toàn tính toàn vẹn toán học của sổ cái lịch sử (`privacy_test.php` `2/2 PASS`).

---

## 2. Mô hình hóa UML Phân hệ (`uc_app_e`, `ad_app_e`, `sq08`, `cd_app_de`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục E](../02_elaboration/uml_modeling/usecase_diagram/uc_app_e_admin_broadcast_privacy.png)
- **Sơ đồ Hoạt động & Tuần tự:**
  ![AD Phụ lục E](../02_elaboration/uml_modeling/activity_diagram/ad_app_e_admin_broadcast.png)
  ![SQ08 Admin & Broadcast](../02_elaboration/uml_modeling/sequence_diagram/sq08_admin_user_broadcast.png)
- **Sơ đồ Lớp Thiết kế (`Modules/Admin`, `Modules/Notifications`, `Modules/Privacy` — xem [cd_app_de_reports_admin_privacy.png](../02_elaboration/uml_modeling/class_diagram/cd_app_de_reports_admin_privacy.png)):**
  `AdminController` / `PrivacyController` (`<<Controller>>`) $\rightarrow$ `AdminService` / `AccountDataExportService` (`<<Service>>` thực thi cứng `Privacy-by-Design` `BR11` và đóng tài khoản mềm `BR18`) $\rightarrow$ `AdminDAO` / `NotificationDAO` (`<<DAO>>`).

## 3. Thiết kế Bảng Cơ sở Dữ liệu Vật lý (`erd_app_de_audit_admin` — 4 Bảng Quản trị & Thông báo)

![ERD Phụ lục D & E](../02_elaboration/database_design/erd_app_de_audit_admin.png)

| Tên Bảng (`Migration`) | Các Cột Dữ liệu & Khóa Chính/Ngoại | Ràng buộc Nghiệp vụ & Bảo mật (`BR08, BR11, BR18`) |
| :--- | :--- | :--- |
| **`default_categories`** (`008`) | `id BIGINT PK`, `name VARCHAR(100)`, `category_type ENUM('INCOME','EXPENSE')`, `is_active BOOLEAN` | Khóa duy nhất `uk_default_category(name, category_type)` phục vụ sao chép danh mục mẫu khi đăng ký tài khoản mới. |
| **`notifications`** (`025`) | `id BIGINT PK`, `user_id BIGINT FK`, `title VARCHAR(255)`, `body TEXT`, `notification_type ENUM('BUDGET','LOAN','RECURRING','BROADCAST','SYSTEM')`, `priority ENUM('INFO','WARNING','CRITICAL','MAINTENANCE','URGENT')`, `dedup_key VARCHAR(150)`, `read_at DATETIME NULL` | Khóa duy nhất `uk_notification_dedup(user_id, dedup_key)` chống gửi trùng cảnh báo ngân sách và hỗ trợ `Broadcast` diện rộng. |
| **`system_config`** (`026`) | `config_key VARCHAR(100) PK`, `config_value VARCHAR(500)`, `updated_at TIMESTAMP` | Lưu cấu hình vận hành động (`BUDGET_WARNING_THRESHOLD_PERCENT`, `CSV_EXPORT_MAX_ROWS`, `MAX_FAILED_LOGINS`, `OTP_EXPIRY_MINUTES`...). |
| **`admin_audit_logs`** (`027`) | `id BIGINT PK`, `admin_user_id BIGINT FK`, `action VARCHAR(80)`, `target_user_id BIGINT FK NULL`, `reason VARCHAR(500)`, `created_at TIMESTAMP` | Nhật ký kiểm toán bất biến ghi lại mọi hành động khóa/mở khóa tài khoản, đổi cấu hình và phát thông báo của `ADMIN`. |

---

## 4. Đặc tả Hợp đồng RESTful API (`/notifications/*`, `/admin/*`, `/privacy/*` — 18 Endpoints)

| Cụm API | Phương thức & Đường dẫn Đăng ký (`public/index.php`) | Hành vi Nghiệp vụ & Kiểm soát Quyền (`BR11, BR18`) |
| :--- | :--- | :--- |
| **Thông báo Người dùng (`3`)** | `GET /notifications` · `POST /notifications/{id}/read` · `POST /notifications/read-all` | Trả danh sách thông báo + `unreadCount` của `userId`, đánh dấu đã đọc và bật `Critical Modal` khi có tin `URGENT`/`MAINTENANCE` (`UC12`). |
| **Danh mục Mẫu Admin (`4`)** | `GET /admin/default-categories` · `POST /admin/default-categories` · `PUT /admin/default-categories/{id}` · `DELETE /admin/default-categories/{id}` | Chỉ `role == 'ADMIN'`; thêm/sửa/bật-tắt bộ danh mục mẫu toàn hệ thống (`409` nếu trùng tên cùng loại). |
| **Cấu hình & Broadcast (`4`)** | `GET /admin/system-config` · `PUT /admin/system-config` · `GET /admin/announcements` · `POST /admin/announcements` | Kiểm tra biên tham số cấu hình (`422` nếu ngoài ngưỡng); phát thông báo `Broadcast` $O(1)$ query tới toàn bộ `users` đang `ACTIVE` (`UC13`). |
| **Quản trị User & Audit (`5`)** | `GET /admin/overview` · `GET /admin/users` · `PUT /admin/users/{id}/lock` · `PUT /admin/users/{id}/unlock` · `GET /admin/audit-logs` | Thống kê vĩ mô cô lập 100% số liệu tài chính cá nhân (`BR11`); khóa user bắt buộc `reason >= 10` ký tự, chặn khóa Admin cuối cùng và thu hồi ngay `auth_sessions`. |
| **Quyền Riêng tư NĐ 13 (`2`)** | `GET /privacy/export` · `POST /auth/close-account` | Xuất trọn gói JSON dữ liệu cá nhân (lọc bỏ hash mật khẩu); đóng tài khoản mềm (`closed_at = NOW()`) thu hồi toàn bộ phiên và đóng băng bất biến lịch sử sổ cái. |
