# Mô Hình Hóa Nghiệp Vụ & Tổ Chức Dự Án — WealthFlow (Pha Inception)

> **Đề tài:** Hệ thống Quản lý Tài chính Cá nhân, Tài sản Tích lũy & Tài chính Vi mô Thông minh (`WealthFlow`)  
> **Đơn vị:** Khoa Công nghệ Thông tin — Trường Đại học Tôn Đức Thắng · **Môn học:** Công nghệ Phần mềm (Lớp N3)  
> **Giảng viên hướng dẫn:** ThS. Võ Thị Kim Anh · **Nhóm thực hiện:** Nhóm Voz  
> **Tài liệu kế tiếp:** [Đặc tả Yêu cầu Phần mềm (SRS)](../02_elaboration/SRS.md)

---

## 1. Tổ chức Nhân sự Nhóm & Lộ trình 4 Pha Unified Process

### 1.1. Phân công Trách nhiệm Kỹ thuật (Nhóm 4 Sinh viên)
| Thành viên | Vai trò chính | Phân hệ Phụ trách Trọng tâm |
| :--- | :--- | :--- |
| **Võ Trịnh Quốc Huy** | Trưởng nhóm / Full-stack | Định danh Hybrid JWT/OTP (`UC01`), Quyền riêng tư NĐ 13/2023 (`UC13`), Dark Mode, Responsive UI, Hợp nhất nhánh `main`. |
| **Võ Văn Khôi Nguyên** | Backend / Data Analyst | Ví đa tiền tệ (`UC02`), Định giá Vàng tích lũy `WAC` (`UC08`), Dashboard Tài sản ròng `Net Worth` (`UC11`), Mục tiêu `Earmarking` (`UC09`). |
| **Nguyễn Thành Trung** | Kiến trúc sư / Lead QA | Kiến trúc `Modular Monolith BCE+D`, Mô hình hóa UML (`UC/AD/SQ/CD`), Đối soát CSV (`UC10`), Quản trị `Admin Broadcast` (`UC12–13`), Kiểm thử E2E. |
| **Phan Nguyễn Tuấn Kiệt** | Core Engine / Domain Logic | Động cơ Sổ cái Kế toán Kép ACID & Đảo bút toán (`UC03–04`), Tỷ giá Snapshot (`BR04`), Ngân sách `Jump-Over-Yellow` (`UC05`), Khoản vay Vi mô (`UC07`), Định kỳ (`UC06`). |

### 1.2. Lộ trình Phát triển theo Tiến trình Unified Process (UP)
| Pha / Sprint | Thời gian | Mục tiêu & Sản phẩm Bàn giao Trọng tâm |
| :--- | :---: | :--- |
| **Pha 1 — Inception** | `06/10 – 08/10/2026` | Khảo sát bài toán thực tiễn, xác định ranh giới phạm vi, mô hình hóa 4 trụ cột nghiệp vụ và khởi tạo cấu trúc kho mã nguồn. |
| **Pha 2 — Elaboration** | `09/10 – 17/10/2026` | Đặc tả `SRS` (`12 UR`, `18 BR`, `13 UC`), thiết kế đồng bộ sơ đồ UML (`UC, AD, SQ, CD`), CSDL vật lý `29 bảng InnoDB` và kiến trúc `BCE+D`. |
| **Pha 3 — Construction (S1–S3)** | `14/10 – 03/11/2026` | Hiện thực `54 lớp PHP 8.2` thuần + `BCMath`, giao diện Web Responsive/Dark Mode, tích hợp quyền riêng tư và vượt qua `170/170` ca kiểm thử tự động. |
| **Pha 4 — Transition** | `04/11 – 11/2026` | Kiểm định chéo toàn vẹn sổ cái, đóng gói kịch bản chạy 1-click và hoàn thiện hồ sơ báo cáo tổng kết đồ án. |

---

## 2. Bối cảnh Bài toán Thực tiễn & Đối tượng Người dùng

### 2.1. Vấn đề Nghiệp vụ Cần Giải quyết
Cá nhân thường phân tán nguồn tiền ở nhiều kênh (tiền mặt, tài khoản ngân hàng, ví điện tử, tiết kiệm, vàng tích trữ) đồng thời mang các khoản vay trả góp hoặc mượn cá nhân. Các ứng dụng ghi thu chi đơn giản mắc **4 điểm mù kế toán phổ biến**:
1. **Sai lệch dòng tiền nội bộ:** Chuyển tiền từ ngân hàng sang ví điện tử hoặc sửa/xóa giao dịch cũ làm lệch số dư lịch sử và không có dấu vết kiểm toán.
2. **Nhận diện bội chi muộn:** Chỉ cộng tổng cuối tháng mà thiếu cảnh báo ngưỡng sớm theo từng danh mục chi tiêu.
3. **Nhầm lẫn giữa Công nợ và Thu/Chi:** Cộng tiền đi vay vào thu nhập hoặc gộp cả tiền trả gốc vay vào chi phí sinh hoạt làm méo mó báo cáo dòng tiền.
4. **Không thấy bức tranh Tài sản ròng thực chất:** Không kết hợp được tiền mặt đa tệ, vàng tích lũy theo giá vốn/thị giá và dư nợ vay để biết tài chính cá nhân đang tăng trưởng hay suy giảm.

### 2.2. Phân khúc Người dùng Mục tiêu
| Nhóm đối tượng | Nhu cầu quản trị tài chính đặc thù |
| :--- | :--- |
| **Sinh viên & Người mới đi làm** | Kiểm soát trợ cấp/lương, đặt hạn mức ngân sách ăn uống – sinh hoạt, tránh tiêu lố hạn mức tháng. |
| **Lao động tự do & Thu nhập trung bình** | Cân đối dòng tiền biến động, quản lý sát các khoản mua trả góp vi mô (laptop, xe máy) tách rõ gốc và lãi. |
| **Cá nhân & Hộ gia đình tích lũy nhỏ** | Theo dõi đồng thời ví đa tiền tệ (`VND/USD/EUR`), vàng nhẫn `9999`/vàng miếng `SJC` và tổng hợp Tài sản ròng (`Net Worth`). |

---

## 3. Bốn Trụ cột Nghiệp vụ Cốt lõi (`Core Business Pillars`)

Toàn bộ thiết kế trọng tâm của `WealthFlow` xoay quanh **4 Trụ cột Nghiệp vụ Cốt lõi**:

### 3.1. Trụ cột Core 1 — Quản lý Đa Ví & Sổ cái Kế toán Kép Bất biến (`UC02, UC03, UC04`)
- Mọi biến động tiền tệ đều tuân thủ phương trình kế toán kép ($\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$): số dư mở ví đối ứng Vốn chủ sở hữu (`EQUITY_OPENING`); kiểm kê chênh lệch đối ứng `EQUITY_SYSTEM_RECON`.
- Chuyển tiền giữa hai ví cá nhân chỉ hoán đổi nơi giữ tài sản, **không tính vào Thu nhập hay Chi phí**.
- Chứng từ đã ghi sổ mang tính bất biến; khi nhập sai, hệ thống sinh giao dịch **Đảo bút toán (`Reversal`)** ngược chiều thay vì xóa vật lý. Ngoại tệ được khóa cứng lát cắt tỷ giá (`fx_rate_snapshot`) ngay thời điểm giao dịch.

### 3.2. Trụ cột Core 2 — Kiểm soát Ngân sách Tháng & Cảnh báo Sớm (`UC05`)
- Người dùng đặt hạn mức tháng cho từng danh mục chi tiêu; hệ thống tự động tính chi tiêu ròng thời gian thực (loại trừ chuyển ví, nháp và trả gốc vay).
- Áp dụng chính sách **Hạn mức mềm (`Soft-Limit`)** kết hợp cảnh báo 2 ngưỡng chống làm phiền: **Vàng (`80%`)** để nhắc nhở điều chỉnh sớm và **Đỏ (`100%`)** khi vượt trần, không khóa cứng quyền chi tiêu thực tế của người dùng.

### 3.3. Trụ cột Core 3 — Tín dụng Vi mô Hai chiều & Tách bạch Gốc – Lãi (`UC07`)
- Hỗ trợ theo dõi cả khoản **Đi vay (`BORROWED` — Nợ phải trả)** và **Cho vay (`LENT` — Khoản phải thu)**.
- Nhận tiền giải ngân vay chỉ làm tăng Ví và tăng Nợ phải trả (**không phải Thu nhập**). Mỗi kỳ thanh toán được tách bạch bắt buộc thành **Tiền gốc** (giảm trực tiếp dư nợ gốc còn lại) và **Tiền lãi/phí** (ghi nhận vào Chi phí/Thu nhập tài chính).

### 3.4. Trụ cột Core 4 — Định giá Vàng Tích lũy `WAC` & Tài sản ròng `Net Worth` (`UC08, UC11`)
- Theo dõi vàng tích trữ theo đơn vị **Chỉ**, cập nhật giá vốn theo phương pháp **Bình quân Gia quyền (`WAC`)** khi mua thêm và hạch toán lãi/lỗ thực hiện khi bán thanh lý.
- Tổng hợp thời gian thực công thức cốt tử của sức khỏe tài chính cá nhân:
  $$\text{Net Worth} = (\text{Ví Tài sản quy đổi} + \text{Vàng theo Thị giá} + \text{Phải thu Cho vay}) - (\text{Dư nợ Thẻ tín dụng} + \text{Dư gốc Đi vay})$$

---

## 4. Tóm tắt 6 Nghiệp vụ Bổ trợ (Chi tiết tại Phụ lục Chuyên đề)

Để giữ trọng tâm cho 4 trụ cột kế toán – tài sản cốt lõi, 6 nghiệp vụ hỗ trợ vận hành được đặc tả khép kín tại thư mục `05_appendices/`:

| Phân hệ Bổ trợ | Vai trò trong Hệ thống | Tài liệu Đặc tả Chi tiết |
| :--- | :--- | :--- |
| **1. Định danh & Bảo mật Phiên (`UC01`)** | Đăng ký khóa tiền cơ sở, băm `bcrypt`, phiên Hybrid JWT & khôi phục mật khẩu OTP. | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **2. Danh mục & Giao dịch Định kỳ (`UC06`)** | Phân nhóm thu/chi cá nhân và tự động chạy hóa đơn lặp lại hàng tháng (`Date Clamping`). | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **3. Mục tiêu Tiết kiệm `Earmarking` (`UC09`)** | Khoanh giữ số dư khả dụng trên ví cho mục tiêu tương lai mà không cộng trùng vào `Net Worth`. | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| **4. Đối soát Sổ cái & Xuất CSV (`UC10`)** | Kiểm toán cân đối thử độc lập và xuất sao kê Excel chống lỗi font / mã độc công thức. | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| **5. Thông báo, `Admin` & Quyền Riêng tư (`UC12–13`)** | Thống kê vĩ mô cô lập dữ liệu cá nhân, phát `Broadcast` khẩn cấp, xuất JSON & đóng tài khoản. | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 5. Chu trình Nghiệp vụ Tổng quát của Người dùng

1. **Khởi tạo nền tảng:** Đăng ký tiền cơ sở (`VND`), khai báo các ví hiện có, danh mục vàng nắm giữ và các khoản vay tồn đọng.
2. **Thiết lập kỷ luật tài chính:** Đặt hạn mức ngân sách chi tiêu tháng (`Core 2`) và mục tiêu tiết kiệm (`Phụ lục C`).
3. **Ghi nhận phát sinh hàng ngày:** Nhập thu/chi, chuyển khoản đa ví (`Core 1`), trả kỳ nợ gốc/lãi (`Core 3`) hoặc mua/bán vàng (`Core 4`).
4. **Giám sát & Điều chỉnh:** Theo dõi cảnh báo ngân sách `80%/100%`, biến động dòng tiền thuần (`Net Cash Flow`), tỷ lệ tiết kiệm (`Saving Rate`) và xu hướng `Net Worth` 6 tháng để điều chỉnh hành vi tài chính kịp thời.
