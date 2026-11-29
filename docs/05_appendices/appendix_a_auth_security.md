# Phụ lục A — Phân hệ Định danh, Xác thực `bcrypt` & Quản lý Phiên Hybrid JWT (`UC01`)

> **Phân nhóm:** Phân hệ Bổ trợ Hạ tầng (*Supporting Module A*)  
> **Mã chuẩn ánh xạ:** `UC01` · Yêu cầu `UR01`, `UR11` · Quy tắc `BR11`, `BR18`  
> **Sơ đồ trực quan:** [uc_app_a_auth.png](../02_elaboration/uml_modeling/usecase_diagram/uc_app_a_auth.png) · [ad_app_a_auth.png](../02_elaboration/uml_modeling/activity_diagram/ad_app_a_auth.png) · [sq01_auth_jwt.png](../02_elaboration/uml_modeling/sequence_diagram/sq01_auth_jwt.png) · [cd_app_a_auth.png](../02_elaboration/uml_modeling/class_diagram/cd_app_a_auth.png) · [erd_app_a_auth.png](../02_elaboration/database_design/erd_app_a_auth.png)

---

## 1. Đặc tả Yêu cầu Chức năng & Kịch bản `UC01`

### 1.1. Bảng Yêu cầu Chức năng Định danh & Kiểm soát Truy cập (`FR01` & `FR15`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Ràng buộc bảo mật | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR01.01** | Đăng ký tài khoản & Khóa tiền cơ sở | Chuẩn hóa email (`trim, lowercase`), kiểm tra duy nhất, băm mật khẩu bằng **`bcrypt (cost=12)`**, khởi tạo tài khoản `ACTIVE`, khóa cố định `base_currency` và sao chép bộ danh mục mẫu từ `default_categories`. | `201 Created` · Trùng email: `409 Conflict` |
| **FR01.02** | Đăng nhập Hybrid JWT & Chống dò danh tính | Kiểm tra giới hạn thử sai (`login_rate_limits`), đối sánh `password_verify` (kèm `DUMMY_PASSWORD_HASH` khi không tìm thấy email để chống *Timing Enumeration*). Cấp `Access Token` (`HS256`, TTL `15 phút`) và `Refresh Token` (`7 ngày`, Cookie `HttpOnly, SameSite=Lax`, lưu băm `SHA-256` trong `auth_sessions`). | `200 OK` · Sai thông tin: `401 Unauthorized` chung · Tài khoản `LOCKED`: `403 Forbidden` |
| **FR01.03** | Làm mới phiên & Đăng xuất an toàn | Xoay vòng hoặc kiểm tra hiệu lực `Refresh Token` trong `auth_sessions`; khi đăng xuất thì đánh dấu thu hồi phiên (`revoked_at = NOW()`) và xóa Cookie `HttpOnly`. | `200 OK` · Phiên hết hạn/thu hồi: `401 Unauthorized` |
| **FR01.04** | Đổi mật khẩu & Khôi phục qua OTP | Xác minh mật khẩu hiện tại (hoặc mã OTP 6 chữ số băm `SHA-256` có hạn 10 phút trong `password_reset_otps`), cập nhật hash `bcrypt` mới và thu hồi toàn bộ phiên cũ trên thiết bị khác. | `200 OK` · Sai mật khẩu cũ / OTP quá hạn: `400`/`422` |
| **FR15.01** | Thẩm định JWT & Chống giả mạo `userId` | Trích xuất `userId` và `role` trực tiếp từ chữ ký `HS256` của `Access Token`; tuyệt đối bỏ qua mọi `userId` do client tự truyền trong query/body. | Thiếu/sai chữ ký/hết hạn: `401 Unauthorized` |
| **FR15.02** | Chống tấn công IDOR & Cô lập `Admin` (`BR11`) | Mọi truy vấn tài nguyên cá nhân đều gắn `WHERE id = ? AND user_id = ?` (trả `404 Not Found` nếu không thuộc sở hữu); tài khoản `ADMIN` bị chặn `403 Forbidden` trước 100% API tài chính cá nhân. | Khác chủ sở hữu: `404` · `ADMIN` gọi API cá nhân: `403` |

### 1.2. Đặc tả Kịch bản Use Case `UC01` — Đăng ký, Xác thực & Quản lý Phiên
- **Tác nhân:** Khách vãng lai (`A01-G`), Người dùng cá nhân (`A01`), Quản trị viên (`A02`).
- **Tiền điều kiện:** Kết nối HTTP/HTTPS hợp lệ; với đăng nhập, tài khoản ở trạng thái `ACTIVE` và chưa vượt ngưỡng khóa tạm `login_rate_limits`.
- **Hậu điều kiện:** Cấp cặp khóa phiên Hybrid JWT hợp lệ, ghi vết phiên trong `auth_sessions` và khởi tạo sẵn danh mục mặc định cho tài khoản mới.

| Bước / Nhánh | Luồng xử lý chi tiết |
| :---: | :--- |
| **Luồng chính (`B1–B5`)** | **B1:** Khách gửi thông tin đăng ký (`email`, `password`, `fullName`, `baseCurrency`). **B2:** `AuthService` kiểm tra chính sách mật khẩu ($\ge 8$ ký tự), băm `bcrypt (cost=12)`, tạo `users` và sao chép danh mục mẫu trong 1 giao dịch ACID. **B3:** Người dùng gửi yêu cầu đăng nhập. **B4:** Hệ thống kiểm tra `login_rate_limits`, xác thực `bcrypt`, kiểm tra trạng thái `ACTIVE`. **B5:** Cấp `Access Token` JSON + `Refresh Token` `HttpOnly Cookie` và lưu hash phiên vào `auth_sessions`. |
| **Luồng thay thế** | • **`AF01.01` (Làm mới phiên tự động):** Khi `Access Token` hết hạn 15 phút, client gọi `/api/auth/refresh` bằng Cookie `HttpOnly` để nhận token mới không gián đoạn thao tác.<br>• **`AF01.02` (Quên mật khẩu OTP):** Sinh mã OTP 6 số, lưu băm vào `password_reset_otps` (TTL 10 phút, giới hạn số lần nhập sai), gửi mail/file `.eml` và thu hồi toàn bộ phiên sau khi đặt lại mật khẩu.<br>• **`AF01.03` (Đổi mật khẩu / Đăng xuất):** Thu hồi tức thì bản ghi trong `auth_sessions` và xóa Cookie phiên. |
| **Luồng ngoại lệ** | • **`EF01.01` (`409`):** Email đã tồn tại.<br>• **`EF01.02` (`401`):** Sai email/mật khẩu — chạy `password_verify` trên `DUMMY_PASSWORD_HASH` để thời gian phản hồi đồng nhất, tăng bộ đếm `login_rate_limits`.<br>• **`EF01.03` (`429`):** Vượt ngưỡng thử đăng nhập sai liên tiếp — tạm khóa theo cửa sổ thời gian.<br>• **`EF01.04` (`403`):** Tài khoản đang ở trạng thái `LOCKED` hoặc đã `CLOSED`. |

---

## 2. Mô hình hóa UML Phân hệ (`uc_app_a`, `ad_app_a`, `sq01`, `cd_app_a`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục A](../02_elaboration/uml_modeling/usecase_diagram/uc_app_a_auth.png)
- **Sơ đồ Hoạt động & Tuần tự:**
  ![AD Phụ lục A](../02_elaboration/uml_modeling/activity_diagram/ad_app_a_auth.png)
  ![SQ01 Auth JWT](../02_elaboration/uml_modeling/sequence_diagram/sq01_auth_jwt.png)
- **Sơ đồ Lớp Thiết kế:**
  ![CD Phụ lục A](../02_elaboration/uml_modeling/class_diagram/cd_app_a_auth.png)
  Gồm `AuthController` (`<<Controller>>`) $\rightarrow$ `AuthService` & `TokenService` (`<<Service>>`) $\rightarrow$ `UserDAO` (`<<DAO>>`), kết hợp thực thể `AuthContext` trích xuất `userId`/`role` cho toàn bộ các module nghiệp vụ (`BR11`).

## 3. Thiết kế Bảng Cơ sở Dữ liệu Vật lý (`erd_app_a_auth` — 6 Bảng)

![ERD Phụ lục A](../02_elaboration/database_design/erd_app_a_auth.png)

| Tên Bảng (`Migration`) | Các Cột Dữ liệu & Khóa Chính/Ngoại | Ràng buộc Bảo mật & Nghiệp vụ |
| :--- | :--- | :--- |
| **`users`** (`001, 032`) | `id BIGINT PK`, `full_name VARCHAR(150)`, `email VARCHAR(254) UK`, `password_hash VARCHAR(255)`, `role ENUM('USER','ADMIN')`, `status ENUM('ACTIVE','LOCKED')`, `closed_at TIMESTAMP NULL`, `base_currency CHAR(3)` | Lưu hash **`bcrypt (cost=12)`**; khóa cố định `base_currency`; `closed_at` phục vụ đóng tài khoản mềm (`BR18`). |
| **`auth_sessions`** (`002`) | `id CHAR(64) PK`, `user_id BIGINT FK`, `refresh_hash CHAR(64)`, `expires_at DATETIME`, `created_at` | Chỉ lưu băm `SHA-256` của Refresh Token; xóa tức thì khi đăng xuất hoặc bị khóa tài khoản. |
| **`registration_emails`** (`002`) | `id BIGINT PK`, `user_id BIGINT FK UK` (`uk_welcome_user`), trạng thái gửi | Hàng đợi gửi email chào mừng không chặn luồng đăng ký. |
| **`password_reset_tokens`** (`003`) | `user_id BIGINT PK/FK`, `token_hash CHAR(64) UK`, `expires_at DATETIME`, `attempts TINYINT` | Lưu băm `SHA-256` của OTP 6 số (TTL `10 phút`, hủy sau tối đa `5` lần nhập sai). |
| **`auth_rate_limits`** (`004`) | `bucket CHAR(64) PK`, `attempts INT`, `expires_at DATETIME` (`idx_limit_expiry`) | Chặn Brute-force theo khóa băm IP/Email (ví dụ tối đa `10` lần thử sai / `15 phút`). |
| **`security_audit_logs`** (`005`) | `id BIGINT PK`, `user_id BIGINT FK NULL`, `event VARCHAR(50)`, `created_at` | Lưu vết bất biến các sự kiện `REGISTER`, `LOGIN`, `LOGIN_FAILED`, `LOGIN_LOCKED`, `PASSWORD_RESET`. |

---

## 4. Đặc tả Hợp đồng RESTful API (`/auth/*` — 8 Endpoints Định danh)

| Phương thức & Đường dẫn | Quyền | Đầu vào Chính & Hành vi Xử lý | Mã Phản hồi |
| :--- | :---: | :--- | :--- |
| `POST /auth/register` | Guest | `{ fullName, email, password, passwordConfirmation, baseCurrency }` -> Tạo `users` + chép `default_categories` ACID. | `201` · Trùng email: `409` · Sai miền: `422` |
| `POST /auth/login` | Guest | `{ email, password }` -> Kiểm tra `auth_rate_limits`, `bcrypt` + dummy hash, cấp Cookie `wf_access` (`15m`) & `wf_refresh` (`7d`). | `200` · Sai: `401` · Bị khóa/đóng: `403` |
| `GET /auth/me` | User/Admin | Trả về hồ sơ tài khoản đang đăng nhập từ phiên sống `AuthService::authenticate()`. | `200` · Hết hạn phiên: `401` |
| `POST /auth/refresh` | Cookie `wf_refresh` | Đối chiếu `SHA-256` với `auth_sessions.refresh_hash`, xoay vòng/cấp lại `Access Token` mới. | `200` · Phiên thu hồi: `401` |
| `POST /auth/logout` | User/Admin | Thu hồi phiên hiện tại trong `auth_sessions` và xóa cặp Cookie `HttpOnly`. | `200 OK` |
| `POST /auth/change-password` | User/Admin | `{ currentPassword, newPassword }` -> Xác minh mật khẩu cũ, cập nhật hash `bcrypt` mới & thu hồi các phiên khác. | `200` · Sai mật khẩu cũ: `400/422` |
| `POST /auth/password/forgot` | Guest | `{ email }` -> Sinh OTP 6 chữ số, lưu băm `SHA-256` vào `password_reset_tokens` và gửi email. | `200 OK` (Chống lộ sự tồn tại email) |
| `POST /auth/password/reset` | Guest | `{ email, otp, newPassword }` -> Xác thực OTP còn hạn (`attempts <= 5`), đặt lại mật khẩu và xóa OTP. | `200` · OTP sai/quá hạn: `400/422` |
