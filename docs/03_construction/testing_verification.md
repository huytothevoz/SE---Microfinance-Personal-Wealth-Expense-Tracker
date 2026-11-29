# Báo Cáo Kiểm Thử Tự Động & Nghiệm Thu Kỹ Thuật — WealthFlow

> **Tổng kết thực thi kiểm thử:** **`170 / 170` Ca Kiểm thử Tự động `PASSED` (`100%`)**  
> **Bao phủ nghiệp vụ:** `18/18` Quy tắc Nghiệp vụ (`BR01–BR18`) · `13/13` Use Cases (`UC01–UC13`)  
> **Tham chiếu:** [SRS.md](../02_elaboration/SRS.md) · [coding_standard.md](./coding_standard.md) · [Phụ lục F](../05_appendices/appendix_f_master_traceability.md)

---

## 1. Kiến Trúc Lưới Kiểm Thử Tự Động 3 Tầng (`Multi-Layer Verification Pyramid`)

Để đảm bảo độ chính xác kế toán tuyệt đối mà không phụ thuộc thủ công, dự án xây dựng 3 tầng kiểm thử tự động độc lập:
1. **Tầng 1 — Kiểm thử Đơn vị & Tích hợp Miền Nghiệp vụ (`PHP Domain & Integration Suites` — `121` tests):** Sử dụng lược đồ SQLite in-memory đồng cấu trúc qua `Database::initSqliteSchema()` để kiểm chứng cô lập từng giao dịch kế toán kép, khóa chống trùng, ngân sách, khoản vay, vàng `WAC`, mục tiêu `Earmarking` và quyền riêng tư.
2. **Tầng 2 — Kiểm thử Hợp đồng Giao tiếp (`Frontend–Backend Contract Smoke` — `10` tests):** Chạy bằng Node.js (`contract-smoke-test.mjs`) xác nhận cấu trúc DTO giữa tầng `live-data.js` phía trình duyệt và phản hồi JSON của các Controller PHP không bị lệch trường dữ liệu.
3. **Tầng 3 — Kiểm thử Trực quan Đầu-cuối trên Trình duyệt Thật (`PyTest Chrome Visual E2E` — `39` tests):** Tự động điều khiển trình duyệt Chrome kiểm tra trọn luồng từ giao diện người dùng xuống MySQL cho đối soát sổ cái, xuất CSV chống Formula Injection và quản trị `Broadcast`.

---

## 2. Bảng Thống Kê Kết Quả Thực Tế 6 Bộ Kiểm Thử (`170 / 170 PASS`)

| STT | Tệp Kịch bản Kiểm thử | Cấp độ | Chi tiết Các Nhóm Kịch bản Được Kiểm chứng | Số Ca | Kết quả |
| :---: | :--- | :---: | :--- | :---: | :---: |
| **1** | `source/backend/tests/run_tests.php` | PHP Unit & Integration | • Nhóm 0: Quản lý ví & bút toán mở sổ `Equity` (`24`)<br>• Nhóm 1: Cân bằng Sổ cái kép `Debit == Credit` & `Reversal` (`16`)<br>• Nhóm 2: Đa tiền tệ & chốt tỷ giá `FX Snapshot` (`4`)<br>• Nhóm 3: Ngân sách tháng & cảnh báo `80%/100%` (`14`)<br>• Nhóm 4: Lịch định kỳ & kẹp ngày `Date Clamping` (`9`)<br>• Nhóm 5: Hồi quy hợp đồng ví & Dashboard chi tiêu (`9`)<br>• Nhóm 6: Thống kê vĩ mô Admin & khóa tài khoản (`11`) | **87** | **`87/87 PASS`** |
| **2** | `source/backend/tests/wealth_goals_test.php` | PHP Domain Integration | • Ghi chú danh mục & cô lập dữ liệu người dùng (`2`)<br>• Mua/bán Vàng tích lũy, tính `WAC` & thanh lý lãi/lỗ (`12`)<br>• Phân bổ Mục tiêu tiết kiệm & phong tỏa `Earmarking` (`5`)<br>• Khoản vay vi mô, lịch trả nợ & tách bạch Gốc – Lãi (`9`)<br>• Tổng hợp Bảng cân đối `Net Worth` & `Saving Rate` (`4`) | **32** | **`32/32 PASS`** |
| **3** | `source/backend/tests/privacy_test.php` | PHP Security & Legal | • Xuất gói JSON dữ liệu cá nhân không rò rỉ `password_hash` (`1`)<br>• Tự đóng tài khoản (`Soft Closure`), thu hồi phiên & giữ sổ cái (`1`) | **2** | **`2/2 PASS`** |
| **4** | `source/frontend/tests/contract-smoke-test.mjs` | Node.js Contract Smoke | • Đối chiếu hợp đồng dữ liệu giữa `live-data.js` và DTO phản hồi của các phân hệ Backend | **10** | **`10/10 PASS`** |
| **5** | `source/tests/e2e/test_fr12_suite.py` | PyTest Chrome E2E | • Bộ lọc giao dịch đa tiêu chí & xem dòng Nợ/Có (`6`)<br>• Đối soát số dư ví độc lập & `Trial Balance` cân bằng (`8`)<br>• Xuất CSV `UTF-8 BOM`, giới hạn dòng & khử độc `OWASP` (`10`) | **24** | **`24/24 PASS`** |
| **6** | `source/tests/e2e/test_fr13_suite.py` | PyTest Chrome E2E | • CRUD danh mục mẫu hệ thống & chặn trùng `409` (`5`)<br>• Kiểm tra biên tham số `system_config` (`5`)<br>• Phát thông báo `Broadcast` khẩn cấp tới người dùng (`5`) | **15** | **`15/15 PASS`** |
| — | **TỔNG CỘNG TOÀN DỰ ÁN** | **3 Tầng Kiểm thử** | **Bao phủ 100% logic kế toán lõi, bảo mật và giao diện trọng yếu** | **170** | **`170/170 PASS`** |

---

## 3. Nghiệm Thu Các Kịch Bản Trọng Yếu Của 4 Trụ Cột Core

| Mã Ca Tiêu biểu | Trụ cột & Quy tắc | Tình huống Kiểm chứng Khắt khe | Kết quả Thực tế Đạt được |
| :---: | :---: | :--- | :--- |
| **`TC-CORE1-01`** | Core 1 (`BR01, BR06`) | Ghi chi tiêu, chuyển khoản khác ví rồi gọi đảo giao dịch (`reverse`) 2 lần liên tiếp. | Lần 1 sinh chứng từ `REVERSED` khôi phục đúng số dư ví; lần 2 bị chặn `422` chống đảo kép; $\sum \text{Debit} == \sum \text{Credit}$. |
| **`TC-CORE1-02`** | Core 1 (`BR13`) | Gửi lặp cùng `Idempotency-Key` với cùng payload vs. đổi số tiền khác. | Cùng payload trả kết quả cache không trừ tiền lần 2; khác payload ném ngay `409 Conflict`. |
| **`TC-CORE2-01`** | Core 2 (`BR07, BR08`) | Chi vọt một lần từ `0%` lên `105%` hạn mức ngân sách rồi đảo giao dịch về `85%`. | Chỉ phát đúng `01` cảnh báo Đỏ lúc vượt `100%` (khóa cả cờ Vàng & Đỏ), không phát bù cảnh báo Vàng sau khi đảo. |
| **`TC-CORE3-01`** | Core 3 (`BR17`) | Giải ngân khoản đi vay `5.000.000đ`, sau đó trả gốc `1.000.000đ` + lãi `50.000đ`. | Lúc giải ngân `Income = 0, Net Worth` không đổi; lúc trả nợ dư gốc còn `4.000.000đ` và tổng `Expense` tháng chỉ tăng đúng `50.000đ`. |
| **`TC-CORE4-01`** | Core 4 (`BR15, BR16, BR18`) | Mua 2 lô vàng khác giá, bán 1 phần, định giá lại thị trường khi `Income = 0` và có quỹ `Goal Earmark`. | Giá vốn `WAC` và lãi thực hiện tính chính xác đến `0.0001` chỉ; `Goal` không bị cộng trùng vào `Net Worth`; `Saving Rate` trả `"N/A"` không lỗi chia `0`. |

---

## 4. Lệnh Thực Thi Kiểm Chứng Nhanh

```powershell
# 1. Chạy toàn bộ 121 ca kiểm thử Backend & Miền tài chính (PHP 8.2+)
php source/backend/tests/run_tests.php
php source/backend/tests/wealth_goals_test.php
php source/backend/tests/privacy_test.php

# 2. Chạy kiểm thử hợp đồng giao tiếp Frontend - Backend (Node.js)
node source/frontend/tests/contract-smoke-test.mjs

# 3. Chạy bộ kiểm thử trực quan E2E trên trình duyệt Chrome (PyTest)
pytest source/tests/e2e/test_fr12_suite.py source/tests/e2e/test_fr13_suite.py
```
