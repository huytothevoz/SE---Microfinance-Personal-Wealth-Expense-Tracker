# Quy Chuẩn Mã Nguồn & Kỹ Nghệ Hiện Thực Pha Construction — WealthFlow

> **Nền tảng thực tế:** `PHP 8.2+` thuần (`declare(strict_types=1)`) · `PDO MySQL/MariaDB InnoDB` · `BCMath Decimal` · `Vanilla ES6+ SPA`  
> **Đối chiếu trực tiếp:** Mã nguồn thật tại `source/backend/src/` (`54` lớp) và `source/frontend/`  
> **Tham chiếu:** [component_design.md](../02_elaboration/component_design.md) · [database_design.md](../02_elaboration/database_design.md) · [testing_verification.md](./testing_verification.md)

---

## 1. Năm Nguyên Tắc Kỹ Thuật Bất Biến Trong Mã Nguồn

1. **Kiểu tĩnh nghiêm ngặt & Không phụ thuộc ORM nặng:** 100% tệp PHP mở đầu bằng `declare(strict_types=1);` dưới namespace `WealthFlow\Core` hoặc `WealthFlow\Modules\<Module>`, nạp tự động chuẩn PSR-4 qua `bootstrap.php`.
2. **Tách lớp `BCE+D` một chiều tuyệt đối:**
   - `*Controller.php` (`Boundary`): Đọc `Request`, kiểm tra phiên qua `AuthContext`, gọi `*Service` và trả `JsonResponse`.
   - `*Service.php` (`Control`): Chứa toàn bộ 18 quy tắc `BR01–BR18`, tính toán `BCMath` và làm chủ ranh giới `PDO::beginTransaction() / commit() / rollBack()`.
   - `*DAO.php` (`DataAccess`): Chỉ thực thi câu lệnh SQL tham số hóa (`PDO::ATTR_EMULATE_PREPARES => false`) và khóa dòng `SELECT ... FOR UPDATE`.
3. **Số học tiền tệ chính xác bằng `BCMath` (`BR03`):** Tuyệt đối không dùng toán tử dấu phẩy động nhị phân cho số dư sổ cái; mọi phép cộng/trừ/nhân/chia quy đổi dùng `bcadd`, `bcsub`, `bcmul`, `bcdiv`, `bccomp` khớp với `DECIMAL(24,8)` (tiền tệ), `DECIMAL(24,10)` (tỷ giá) và `DECIMAL(18,4)` (chỉ vàng).
4. **An toàn Tương tranh (`ACID` + `Lock ASC` + `Idempotency`):** Khóa dòng bi quan trên ví trước khi kiểm tra số dư; khi chuyển tiền giữa 2 ví luôn khóa theo thứ tự `min($fromId, $toId)` rồi mới tới `max($fromId, $toId)` để triệt tiêu Deadlock vòng tròn (`BR05, BR12`).
5. **Phòng vệ Bảo mật Theo Thiết kế (`Security & Privacy by Design`):** Mọi truy vấn dữ liệu cá nhân đều gắn `WHERE id = ? AND user_id = ?` chống IDOR (`BR11`); mật khẩu băm `bcrypt (cost=12)` kèm hash giả cố định chống dò email qua thời gian phản hồi.

---

## 2. Các Mẫu Hiện Thực Chuẩn Trích Từ Mã Nguồn Thực Tế

### 2.1. Kết nối `PDO` An toàn & Giả lập Kiểm thử Song hành (`Core/Database.php`)
Kết nối MySQL tắt hoàn toàn chế độ giả lập Prepared Statements để chặn tận gốc SQL Injection ở tầng giao thức, đồng thời ép múi giờ phiên về `+00:00` (UTC):

```php
$pdo = new PDO($dsn, $user, $password, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
]);
$pdo->exec("SET time_zone = '+00:00'");
```

### 2.2. Giao dịch Nguyên tử Bọc Khóa Chống Trùng `Idempotency-Key` (`LedgerService.php`)
Mọi thao tác ghi sổ tài chính đi qua mẫu `executeIdempotently()` kết hợp băm `SHA-256` nội dung request và tự động `rollBack()` sạch sẽ khi phát sinh bất kỳ ngoại lệ nào (`BR12, BR13`):

```php
$hash = hash('sha256', json_encode($payload, JSON_THROW_ON_ERROR));
$record = $this->txDao->findIdempotency($userId, $key);
if ($record !== null) {
    if ($record['request_hash'] !== $hash) {
        throw new RuntimeException('IDEMPOTENCY_CONFLICT: Idempotency key đã được sử dụng với payload khác.', 409);
    }
    return ['cached' => true, 'response' => json_decode((string) $record['response_json'], true), 'code' => (int) $record['result_code']];
}
```

### 2.3. Băm `bcrypt (cost=12)` & Chống Dò Danh Tính Timing Attack (`AuthService.php`)
Khi đăng nhập với một email không tồn tại, hệ thống vẫn chạy `password_verify()` trên một chuỗi băm `cost=12` cố định để giữ thời gian CPU đồng nhất, đồng thời kiểm tra rành mạch trạng thái đóng tài khoản (`closed_at`) và khóa vi phạm (`LOCKED`):

```php
$user = $this->userDao->findByEmail($email, true);
// Hash cost-12 cố định giữ thời gian phản hồi đồng nhất khi email không tồn tại
$hash = $user['password_hash'] ?? '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.';
$valid = strlen($password) <= 72 && !str_contains($password, "\0") && password_verify($password, $hash);
```

### 2.4. Bảo vệ Same-Origin Chống CSRF & Khử Độc Xuất CSV (`index.php` & `ExportService.php`)
- **Chặn CSRF trên mọi lệnh ghi (`POST, PUT, DELETE`):** Yêu cầu đồng thời header tùy biến `HTTP_X_WEALTHFLOW === '1'`, khớp `Origin` với `APP_URL` và `Sec-Fetch-Site` hợp lệ trước khi định tuyến vào Controller.
- **Chống `OWASP CSV Formula Injection` (`BR13`):** Mọi chuỗi xuất ra tệp CSV nếu bắt đầu bằng `=, +, -, @, \t, \r` đều được tiền tố hóa bằng dấu nháy đơn `'` và đính kèm 3 byte `UTF-8 BOM` (`\xEF\xBB\xBF`) đầu tệp.

---

## 3. Quy Ước Đặt Tên, Frontend SPA & Quản Lý Phiên Bản Git

| Thành phần | Quy ước Chuẩn trong Kho Mã Nguồn | Ví dụ Thực tế |
| :--- | :--- | :--- |
| **Lớp PHP (`src/`)** | `PascalCase` kèm hậu tố vai trò (`*Controller`, `*Service`, `*DAO`, `*Worker`) | `LedgerService`, `LoanDAO`, `RecurringWorker` |
| **Phương thức & Biến PHP/JS** | `camelCase`; tham số và giá trị trả về khai báo kiểu tường minh | `checkIdempotency()`, `reconcileAllWallets()` |
| **Bảng & Cột SQL (`database/`)** | `snake_case`; tệp migration đánh số thứ tự tăng dần `NNN_ten_bang.sql` | `010_financial_transactions.sql`, `fx_rate_snapshot` |
| **Hằng số & Mã lỗi API** | `UPPER_SNAKE_CASE` tiếng Anh + thông điệp người dùng tiếng Việt có dấu | `INVALID_CREDENTIALS`, `CSRF_REJECTED` |
| **Frontend (`source/frontend/`)** | Tách biệt HTML Views (`views/*.html`), CSS thích ứng (`responsive.css`) và ES6 Modules (`js/data/live-data.js`, `js/app/*.js`, `theme-preference.js`) | Định dạng tiền tệ chuẩn `Intl.NumberFormat('vi-VN')` |
| **Quy trình Nhánh Git** | Nhánh tích hợp chính `main`, các nhánh phát triển thành viên/tính năng (`dev_*`, `feature/*`), bắt buộc vượt qua toàn bộ bộ test tự động trước khi merge | `170/170` ca kiểm thử tự động `PASS` |
