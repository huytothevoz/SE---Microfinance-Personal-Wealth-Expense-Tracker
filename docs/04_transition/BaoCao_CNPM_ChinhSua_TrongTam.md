# BÁO CÁO ĐỒ ÁN CUỐI KỲ CÔNG NGHỆ PHẦN MỀM (BẢN CHỈNH SỬA TRỌNG TÂM)
## ĐỀ TÀI: HỆ THỐNG QUẢN LÝ TÀI CHÍNH CÁ NHÂN, TÀI SẢN TÍCH LŨY VÀ TÍN DỤNG VI MÔ DỰA TRÊN SỔ CÁI KẾ TOÁN KÉP (`WEALTHFLOW`)

> **Đơn vị đào tạo:** Trường Đại học Tôn Đức Thắng — Khoa Công nghệ Thông tin  
> **Môn học:** Công nghệ Phần mềm (Lớp N3) · **Giảng viên hướng dẫn:** ThS. Võ Thị Kim Anh  
> **Nhóm sinh viên thực hiện:**  
> 1. **Nguyễn Thành Trung** — MSSV: `52400060`  
> 2. **Võ Trịnh Quốc Huy** — MSSV: `52400273`  
> 3. **Võ Văn Khôi Nguyên** — MSSV: `52400297`  
> 4. **Phạm Nguyễn Tuấn Kiệt** — MSSV: `52400207`  
> **Thời gian hoàn thành:** Thành phố Hồ Chí Minh, Năm `2026`

---

## TÓM TẮT ĐỒ ÁN (`EXECUTIVE SUMMARY`)

Đồ án trình bày quy trình kỹ nghệ phần mềm toàn diện theo tiến trình **Unified Process (UP)** — từ khảo sát mô hình nghiệp vụ, đặc tả yêu cầu phần mềm (`SRS`), phân tích thiết kế hướng đối tượng bằng `UML 2.5`, thiết kế cơ sở dữ liệu quan hệ đến hiện thực hóa và kiểm thử tự động — cho hệ thống **WealthFlow: Quản lý Tài chính Cá nhân, Tài sản Tích lũy và Tín dụng Vi mô Thông minh**.

Để giải quyết triệt để sai số dấu phẩy động nhị phân và tình trạng mất dấu vết kiểm toán của các ứng dụng ghi thu chi đơn lẻ, `WealthFlow` được thiết kế xoay quanh **Bốn Trụ cột Nghiệp vụ Cốt lõi (`Core Pillars`)**:
1. **Động cơ Sổ cái Kế toán Kép Đa tiền tệ (`Double-Entry Ledger`):** Đảm bảo cân bằng tuyệt đối Tổng Nợ bằng Tổng Có bằng thư viện số học thập phân `BCMath` (`DECIMAL(24,8)`), chốt cứng tỷ giá `fx_rate_snapshot` (`DECIMAL(24,10)`), khóa dòng ví theo thứ tự tăng dần (`ID ASC`) chống Deadlock và đảo bút toán bất biến (`Transaction Reversal`).
2. **Kiểm soát Ngân sách Tháng & Máy Trạng thái `Jump-Over-Yellow`:** Theo dõi chi tiêu ròng thời gian thực theo chính sách hạn mức mềm (`Soft-Limit`), cảnh báo sớm ngưỡng `80%` (Vàng) và `100%` (Đỏ) chống bão thông báo trùng lặp.
3. **Tín dụng Vi mô Hai chiều (`BORROWED` / `LENT`) & Tách bạch Gốc – Lãi:** Tách biệt hoàn toàn giao dịch giải ngân và trả nợ gốc (`LOAN_PAYMENT`) khỏi dòng Thu nhập / Chi phí sinh hoạt, chỉ hạch toán phần lãi/phí vào kết quả hoạt động tài chính.
4. **Định giá Vàng Tích lũy theo Bình quân Gia quyền (`WAC`) & Tài sản ròng (`Net Worth`):** Quản lý khối lượng vàng chính xác đến `0.0001` chỉ (`DECIMAL(18,4)`), tính giá vốn `WAC` và hợp nhất thời gian thực bảng cân đối `Net Worth = Total Assets - Total Liabilities`.

Bên cạnh 6 chương chính đi sâu vào 4 trụ cột cốt lõi, toàn bộ đặc tả kỹ thuật của **Sáu Phân hệ Bổ trợ** (*Định danh `bcrypt` & Hybrid JWT*, *Danh mục & Lịch định kỳ `Date Clamping`*, *Mục tiêu tiết kiệm `Goal Earmarking`*, *Kiểm toán đối soát & Xuất CSV chống `OWASP Formula Injection`*, *Quản trị `Admin Broadcast` & Quyền riêng tư Nghị định 13/2023/NĐ-CP*, cùng *Ma trận Truy vết Toàn cục*) được đóng gói khép kín tại **Phụ lục A – Phụ lục F**. Hệ thống hiện thực gồm **54 lớp PHP 8.2+ thuần** theo mẫu kiến trúc **`BCE+D`**, **29 bảng MySQL/MariaDB `InnoDB`**, **63 RESTful API endpoints** và vượt qua tuyệt đối **`170 / 170` ca kiểm thử tự động (`100% PASS`)** trên 3 tầng kiểm thử.

---

## ABSTRACT

This capstone project presents the end-to-end Software Engineering lifecycle following the **Unified Process (UP)** for **WealthFlow**, a Personal Wealth, Microfinance, and Expense Tracking System built upon an **Immutable Double-Entry Bookkeeping Engine**. Unlike conventional single-column expense trackers prone to IEEE-754 floating-point drift and destructive edits, WealthFlow centers its main architectural chapters on **Four Core Domain Pillars**: (1) Multi-Currency Double-Entry Ledger with `BCMath` (`DECIMAL(24,8)`), immutable `FX Rate Snapshots`, deadlock-free `ID ASC` pessimistic locking (`SELECT ... FOR UPDATE`), and compensating `Reversal` entries; (2) Monthly Expense Budgets featuring the stateful `Jump-Over-Yellow` (`80%`/`100%`) anti-spam alert machine; (3) Bidirectional Microfinance Loans (`BORROWED`/`LENT`) strictly separating principal amortization from interest revenue/expense; and (4) Weighted Average Cost (`WAC`) Gold Portfolio valuation integrated into real-time `Net Worth` analytics. Six supporting subsystems—Authentication (`bcrypt cost=12` & Hybrid JWT), Categories & End-of-Month Clamped Recurring Schedules, Goal Earmarking, Independent Trial-Balance Reconciliation & OWASP-Safe CSV Export, Privacy-Preserving System Administration (`Decree 13/2023/ND-CP`), and Bidirectional Traceability—are thoroughly documented in **Appendices A–F**. Implemented across **54 strict-typed PHP 8.2 classes (`BCE+D`)**, **29 MySQL `InnoDB` tables**, and **63 RESTful endpoints**, the system achieves a **100% pass rate across 170 automated tests** (PHP Unit/Integration, Node.js Contract Smoke, and Chrome PyTest E2E).

---

## DANH MỤC CÁC CHỮ VIẾT TẮT (`ACRONYMS & ABBREVIATIONS`)

| Từ viết tắt | Thuật ngữ Tiếng Anh đầy đủ | Giải nghĩa Tiếng Việt trong Ngữ cảnh Đề tài |
| :---: | :--- | :--- |
| **ACID** | Atomicity, Consistency, Isolation, Durability | Bốn tính chất đảm bảo an toàn giao dịch cơ sở dữ liệu nguyên tử. |
| **BCE+D** | Boundary – Control – Entity + DataAccess | Mẫu kiến trúc phân tách lớp điều phối, nghiệp vụ, thực thể và truy xuất dữ liệu. |
| **BCMath** | Binary Calculator Arbitrary Precision Mathematics | Thư viện tính toán số học thập phân độ chính xác tùy ý trong PHP 8.2+. |
| **COA** | Chart of Accounts | Hệ thống danh mục 5 nhóm tài khoản kế toán (`ASSET, LIABILITY, EQUITY, REVENUE, EXPENSE`). |
| **CSRF** | Cross-Site Request Forgery | Lỗ hổng giả mạo yêu cầu liên trang trên trình duyệt Web. |
| **DAO / DTO** | Data Access Object / Data Transfer Object | Đối tượng truy xuất CSDL qua `PDO` và cấu trúc truyền tải dữ liệu liên tầng. |
| **ERD** | Entity-Relationship Diagram | Sơ đồ thực thể – mối quan hệ biểu diễn lược đồ CSDL vật lý `MySQL InnoDB`. |
| **FX** | Foreign Exchange | Tỷ giá hối đoái ngoại tệ (`VND`, `USD`, `EUR`) và cơ chế chốt tỷ giá `Snapshot`. |
| **IDOR** | Insecure Direct Object Reference | Lỗ hổng tham chiếu đối tượng trực tiếp không kiểm tra quyền sở hữu `user_id`. |
| **JWT** | JSON Web Token (`RFC 7519`) | Chuẩn mã thông báo chữ ký số `HS256` phục vụ xác thực phiên phi trạng thái. |
| **OWASP** | Open Worldwide Application Security Project | Tổ chức chuẩn hóa an ninh ứng dụng Web (chống SQLi, XSS, CSV Formula Injection). |
| **SPA** | Single-Page Application | Ứng dụng giao diện Web đơn trang viết bằng Vanilla JavaScript ES6+ Modules. |
| **SRS** | Software Requirements Specification | Tài liệu Đặc tả Yêu cầu Phần mềm theo chuẩn `IEEE 29148` & `ISO/IEC 25010`. |
| **UP / UML** | Unified Process / Unified Modeling Language 2.5 | Tiến trình phát triển phần mềm hợp nhất và ngôn ngữ mô hình hóa chuẩn hóa. |
| **WAC** | Weighted Average Cost | Phương pháp tính đơn giá vốn bình quân gia quyền cho danh mục vàng tích lũy. |

---

# CHƯƠNG 1. GIỚI THIỆU ĐỀ TÀI VÀ MÔ HÌNH HÓA NGHIỆP VỤ TRỌNG TÂM

## 1.1. Tổ chức Nhân sự Nhóm & Lộ trình 4 Pha Unified Process

### 1.1.1. Phân công Trách nhiệm Kỹ thuật (Nhóm 4 Sinh viên)
| Thành viên | Vai trò chính | Phân hệ Phụ trách Trọng tâm |
| :--- | :--- | :--- |
| **Võ Trịnh Quốc Huy** | Trưởng nhóm / Full-stack | Định danh Hybrid JWT/OTP (`UC01`), Quyền riêng tư NĐ 13/2023 (`UC13`), Dark Mode, Responsive UI, Hợp nhất nhánh `main`. |
| **Võ Văn Khôi Nguyên** | Backend / Data Analyst | Ví đa tiền tệ (`UC02`), Định giá Vàng tích lũy `WAC` (`UC08`), Dashboard Tài sản ròng `Net Worth` (`UC11`), Mục tiêu `Earmarking` (`UC09`). |
| **Nguyễn Thành Trung** | Kiến trúc sư / Lead QA | Kiến trúc `Modular Monolith BCE+D`, Mô hình hóa UML (`UC/AD/SQ/CD`), Đối soát CSV (`UC10`), Quản trị `Admin Broadcast` (`UC12–13`), Kiểm thử E2E. |
| **Phan Nguyễn Tuấn Kiệt** | Core Engine / Domain Logic | Động cơ Sổ cái Kế toán Kép ACID & Đảo bút toán (`UC03–04`), Tỷ giá Snapshot (`BR04`), Ngân sách `Jump-Over-Yellow` (`UC05`), Khoản vay Vi mô (`UC07`), Định kỳ (`UC06`). |

### 1.1.2. Lộ trình Phát triển theo Tiến trình Unified Process (UP)
| Pha / Sprint | Thời gian | Mục tiêu & Sản phẩm Bàn giao Trọng tâm |
| :--- | :---: | :--- |
| **Pha 1 — Inception** | `06/10 – 08/10/2026` | Khảo sát bài toán thực tiễn, xác định ranh giới phạm vi, mô hình hóa 4 trụ cột nghiệp vụ và khởi tạo cấu trúc kho mã nguồn. |
| **Pha 2 — Elaboration** | `09/10 – 17/10/2026` | Đặc tả `SRS` (`12 UR`, `18 BR`, `13 UC`), thiết kế đồng bộ sơ đồ UML (`UC, AD, SQ, CD`), CSDL vật lý `29 bảng InnoDB` và kiến trúc `BCE+D`. |
| **Pha 3 — Construction (S1–S3)** | `14/10 – 03/11/2026` | Hiện thực `54 lớp PHP 8.2` thuần + `BCMath`, giao diện Web Responsive/Dark Mode, tích hợp quyền riêng tư và vượt qua `170/170` ca kiểm thử tự động. |
| **Pha 4 — Transition** | `04/11 – 11/2026` | Kiểm định chéo toàn vẹn sổ cái, đóng gói kịch bản chạy 1-click và hoàn thiện hồ sơ báo cáo tổng kết đồ án. |

---

## 1.2. Bối cảnh Bài toán Thực tiễn & Đối tượng Người dùng

### 1.2.1. Vấn đề Nghiệp vụ Cần Giải quyết
Cá nhân thường phân tán nguồn tiền ở nhiều kênh (tiền mặt, tài khoản ngân hàng, ví điện tử, tiết kiệm, vàng tích trữ) đồng thời mang các khoản vay trả góp hoặc mượn cá nhân. Các ứng dụng ghi thu chi đơn giản mắc **4 điểm mù kế toán phổ biến**:
1. **Sai lệch dòng tiền nội bộ:** Chuyển tiền từ ngân hàng sang ví điện tử hoặc sửa/xóa giao dịch cũ làm lệch số dư lịch sử và không có dấu vết kiểm toán.
2. **Nhận diện bội chi muộn:** Chỉ cộng tổng cuối tháng mà thiếu cảnh báo ngưỡng sớm theo từng danh mục chi tiêu.
3. **Nhầm lẫn giữa Công nợ và Thu/Chi:** Cộng tiền đi vay vào thu nhập hoặc gộp cả tiền trả gốc vay vào chi phí sinh hoạt làm méo mó báo cáo dòng tiền.
4. **Không thấy bức tranh Tài sản ròng thực chất:** Không kết hợp được tiền mặt đa tệ, vàng tích lũy theo giá vốn/thị giá và dư nợ vay để biết tài chính cá nhân đang tăng trưởng hay suy giảm.

### 1.2.2. Phân khúc Người dùng Mục tiêu
| Nhóm đối tượng | Nhu cầu quản trị tài chính đặc thù |
| :--- | :--- |
| **Sinh viên & Người mới đi làm** | Kiểm soát trợ cấp/lương, đặt hạn mức ngân sách ăn uống – sinh hoạt, tránh tiêu lố hạn mức tháng. |
| **Lao động tự do & Thu nhập trung bình** | Cân đối dòng tiền biến động, quản lý sát các khoản mua trả góp vi mô (laptop, xe máy) tách rõ gốc và lãi. |
| **Cá nhân & Hộ gia đình tích lũy nhỏ** | Theo dõi đồng thời ví đa tiền tệ (`VND/USD/EUR`), vàng nhẫn `9999`/vàng miếng `SJC` và tổng hợp Tài sản ròng (`Net Worth`). |

---

## 1.3. Bốn Trụ cột Nghiệp vụ Cốt lõi (`Core Business Pillars`)

Toàn bộ thiết kế trọng tâm của `WealthFlow` xoay quanh **4 Trụ cột Nghiệp vụ Cốt lõi**:

### 1.3.1. Trụ cột Core 1 — Quản lý Đa Ví & Sổ cái Kế toán Kép Bất biến (`UC02, UC03, UC04`)
- Mọi biến động tiền tệ đều tuân thủ phương trình kế toán kép ($\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$): số dư mở ví đối ứng Vốn chủ sở hữu (`EQUITY_OPENING`); kiểm kê chênh lệch đối ứng `EQUITY_SYSTEM_RECON`.
- Chuyển tiền giữa hai ví cá nhân chỉ hoán đổi nơi giữ tài sản, **không tính vào Thu nhập hay Chi phí**.
- Chứng từ đã ghi sổ mang tính bất biến; khi nhập sai, hệ thống sinh giao dịch **Đảo bút toán (`Reversal`)** ngược chiều thay vì xóa vật lý. Ngoại tệ được khóa cứng lát cắt tỷ giá (`fx_rate_snapshot`) ngay thời điểm giao dịch.

### 1.3.2. Trụ cột Core 2 — Kiểm soát Ngân sách Tháng & Cảnh báo Sớm (`UC05`)
- Người dùng đặt hạn mức tháng cho từng danh mục chi tiêu; hệ thống tự động tính chi tiêu ròng thời gian thực (loại trừ chuyển ví, nháp và trả gốc vay).
- Áp dụng chính sách **Hạn mức mềm (`Soft-Limit`)** kết hợp cảnh báo 2 ngưỡng chống làm phiền: **Vàng (`80%`)** để nhắc nhở điều chỉnh sớm và **Đỏ (`100%`)** khi vượt trần, không khóa cứng quyền chi tiêu thực tế của người dùng.

### 1.3.3. Trụ cột Core 3 — Tín dụng Vi mô Hai chiều & Tách bạch Gốc – Lãi (`UC07`)
- Hỗ trợ theo dõi cả khoản **Đi vay (`BORROWED` — Nợ phải trả)** và **Cho vay (`LENT` — Khoản phải thu)**.
- Nhận tiền giải ngân vay chỉ làm tăng Ví và tăng Nợ phải trả (**không phải Thu nhập**). Mỗi kỳ thanh toán được tách bạch bắt buộc thành **Tiền gốc** (giảm trực tiếp dư nợ gốc còn lại) và **Tiền lãi/phí** (ghi nhận vào Chi phí/Thu nhập tài chính).

### 1.3.4. Trụ cột Core 4 — Định giá Vàng Tích lũy `WAC` & Tài sản ròng `Net Worth` (`UC08, UC11`)
- Theo dõi vàng tích trữ theo đơn vị **Chỉ**, cập nhật giá vốn theo phương pháp **Bình quân Gia quyền (`WAC`)** khi mua thêm và hạch toán lãi/lỗ thực hiện khi bán thanh lý.
- Tổng hợp thời gian thực công thức cốt tử của sức khỏe tài chính cá nhân:
  $$\text{Net Worth} = (\text{Ví Tài sản quy đổi} + \text{Vàng theo Thị giá} + \text{Phải thu Cho vay}) - (\text{Dư nợ Thẻ tín dụng} + \text{Dư gốc Đi vay})$$

---

## 1.4. Tóm tắt 6 Nghiệp vụ Bổ trợ (Chi tiết tại Phụ lục Chuyên đề)

Để giữ trọng tâm cho 4 trụ cột kế toán – tài sản cốt lõi, 6 nghiệp vụ hỗ trợ vận hành được đặc tả khép kín tại thư mục `05_appendices/`:

| Phân hệ Bổ trợ | Vai trò trong Hệ thống | Tài liệu Đặc tả Chi tiết |
| :--- | :--- | :--- |
| **1. Định danh & Bảo mật Phiên (`UC01`)** | Đăng ký khóa tiền cơ sở, băm `bcrypt`, phiên Hybrid JWT & khôi phục mật khẩu OTP. | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **2. Danh mục & Giao dịch Định kỳ (`UC06`)** | Phân nhóm thu/chi cá nhân và tự động chạy hóa đơn lặp lại hàng tháng (`Date Clamping`). | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **3. Mục tiêu Tiết kiệm `Earmarking` (`UC09`)** | Khoanh giữ số dư khả dụng trên ví cho mục tiêu tương lai mà không cộng trùng vào `Net Worth`. | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| **4. Đối soát Sổ cái & Xuất CSV (`UC10`)** | Kiểm toán cân đối thử độc lập và xuất sao kê Excel chống lỗi font / mã độc công thức. | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| **5. Thông báo, `Admin` & Quyền Riêng tư (`UC12–13`)** | Thống kê vĩ mô cô lập dữ liệu cá nhân, phát `Broadcast` khẩn cấp, xuất JSON & đóng tài khoản. | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 1.5. Chu trình Nghiệp vụ Tổng quát của Người dùng

1. **Khởi tạo nền tảng:** Đăng ký tiền cơ sở (`VND`), khai báo các ví hiện có, danh mục vàng nắm giữ và các khoản vay tồn đọng.
2. **Thiết lập kỷ luật tài chính:** Đặt hạn mức ngân sách chi tiêu tháng (`Core 2`) và mục tiêu tiết kiệm (`Phụ lục C`).
3. **Ghi nhận phát sinh hàng ngày:** Nhập thu/chi, chuyển khoản đa ví (`Core 1`), trả kỳ nợ gốc/lãi (`Core 3`) hoặc mua/bán vàng (`Core 4`).
4. **Giám sát & Điều chỉnh:** Theo dõi cảnh báo ngân sách `80%/100%`, biến động dòng tiền thuần (`Net Cash Flow`), tỷ lệ tiết kiệm (`Saving Rate`) và xu hướng `Net Worth` 6 tháng để điều chỉnh hành vi tài chính kịp thời.

---

# CHƯƠNG 2. ĐẶC TẢ YÊU CẦU PHẦN MỀM TRỌNG TÂM (SRS)

## 2.1. Giới thiệu, Ranh giới Hệ thống & Yêu cầu Người dùng (`UR01–UR12`)

### 2.1.1. Tầm nhìn Sản phẩm
**WealthFlow** chuyển dịch quản lý tài chính cá nhân từ *"Ghi chép thu chi thụ động" (`Passive Expense Tracking`)* sang *"Quản trị tài sản ròng, kiểm soát ngân sách và công nợ vi mô chủ động" (`Active Personal Wealth & Microfinance Management`)* dựa trên nền tảng **Sổ cái Kế toán Kép (`Double-Entry Bookkeeping`)** chuẩn xác tuyệt đối.

### 2.1.2. Ranh giới Hệ thống (`In-Scope` vs. `Out-of-Scope`)
| Hạng mục | Phạm vi Hệ thống Thực hiện (`In-Scope`) | Ngoài Phạm vi (`Out-of-Scope / Non-Goals`) |
| :--- | :--- | :--- |
| **1. Đa ví & Sổ cái Kép** | Quản lý ví Tiền mặt, Ngân hàng, Ví điện tử, Tiết kiệm, Thẻ tín dụng (`VND/USD/EUR`), chốt tỷ giá `Snapshot` và đảo bút toán bất biến (`Reversal`). | Không kết nối Napas/VietQR hay ngân hàng để chuyển tiền thật ngoài đời; không tự động cào sao kê Open Banking. |
| **2. Ngân sách Tháng** | Đặt hạn mức tháng theo danh mục chi tiêu, giám sát chi ròng thời gian thực, cảnh báo mềm `80%` (Vàng) và `100%` (Đỏ) chống gửi trùng. | Không can thiệp khóa thẻ ngân hàng hay chặn cứng quyền chi tiêu thực tế của người dùng (*Soft-Limit Policy*). |
| **3. Tín dụng Vi mô** | Quản lý hợp đồng Đi vay (`BORROWED`) & Cho vay (`LENT`), lịch trả nợ, tách bạch bắt buộc phần Gốc và phần Lãi/Phí trong từng lần thanh toán. | Không phải sàn P2P Lending hay tổ chức tín dụng; không thẩm định tín dụng hay giải ngân tiền thật. |
| **4. Vàng & `Net Worth`** | Theo dõi vàng tích lũy (`RING_9999`, `SJC_BAR`, `GOLD_24K`) theo đơn vị **Chỉ**, tính giá vốn bình quân gia quyền (`WAC`) và hợp nhất `Net Worth`. | Không định giá bất động sản, phương tiện hay các tài sản chịu khấu hao vật lý phức tạp. |
| **5. Quản trị & Tuân thủ** | Quản trị tài khoản vi phạm, thống kê vĩ mô cô lập dữ liệu cá nhân (`BR11`), phát `Broadcast`, xuất dữ liệu JSON & tự đóng tài khoản (NĐ 13/2023). | Không cung cấp giao diện sao lưu/phục hồi CSDL vật lý cấp hệ điều hành trên Web UI. |

### 2.1.3. Danh mục 12 Yêu cầu Người dùng (`UR01–UR12`)
| Mã UR | Nội dung Yêu cầu Người dùng | Phân tầng Trọng tâm | Ánh xạ Use Case | Quy tắc `BR` |
| :---: | :--- | :---: | :---: | :---: |
| **UR01** | Đăng ký, xác thực an toàn và bảo vệ quyền tự quyết dữ liệu cá nhân. | Phụ lục A & E | `UC01`, `UC13` | `BR11`, `BR18` |
| **UR02** | Quản lý tiền ở nhiều ví đa tiền tệ, ghi thu/chi/chuyển khoản cân bằng sổ kép và đảo giao dịch sai. | **CORE 1** | `UC02`, `UC03`, `UC04` | `BR01–BR06`, `BR12–BR15` |
| **UR03** | Thiết lập hạn mức ngân sách tháng và nhận cảnh báo sớm (`80%` / `100%`) không bị spam lặp lại. | **CORE 2** | `UC05`, `SYS02` | `BR07`, `BR08` |
| **UR04** | Tự động hóa các khoản thu/chi lặp lại định kỳ hàng tháng, xử lý an toàn tháng thiếu ngày (`28–31`). | Phụ lục B | `UC06`, `SYS01` | `BR09`, `BR12`, `BR13` |
| **UR05** | Khoanh giữ số dư ví cho các mục tiêu tiết kiệm dài hạn mà không làm phình ảo tổng tài sản. | Phụ lục C | `UC09` | `BR04`, `BR10`, `BR16` |
| **UR06** | Theo dõi vàng tích lũy theo giá vốn bình quân (`WAC`) và thị giá để phản ánh đúng vào tổng tài sản. | **CORE 4** | `UC08`, `UC11` | `BR03`, `BR15`, `BR16` |
| **UR07** | Quản lý hợp đồng đi vay / cho vay vi mô, lịch trả nợ và bóc tách chính xác nợ gốc với lãi vay. | **CORE 3** | `UC07` | `BR01`, `BR12`, `BR17` |
| **UR08** | Xem bảng điều khiển sức khỏe tài chính hợp nhất: `Net Worth`, dòng tiền thuần và `Saving Rate`. | **CORE 4** | `UC11`, `SYS03` | `BR14`, `BR16`, `BR18` |
| **UR09** | Tự kiểm toán đối soát số dư ví với sổ cái kép và xuất sao kê CSV tiếng Việt an toàn cho Excel. | Phụ lục D | `UC10` | `BR01`, `BR13`, `BR14` |
| **UR10** | Quản trị viên giám sát thống kê vĩ mô, khóa tài khoản vi phạm và phát thông báo mà không thấy tiền cá nhân. | Phụ lục E | `UC12`, `UC13` | `BR11`, `BR18` |
| **UR11** | Chống trừ tiền trùng lặp khi mạng lỗi và cô lập tuyệt đối dữ liệu giữa các người dùng cá nhân. | Toàn hệ thống | `UC01–UC13` | `BR11`, `BR12`, `BR13` |
| **UR12** | Tốc độ phản hồi tức thời, hiển thị chuẩn tiền tệ Việt Nam và tương thích đa thiết bị (Dark/Light Mode). | Toàn hệ thống | `NFR01–NFR07` | `BR03`, `BR18` |

---

## 2.2. Bối cảnh Hệ thống, Kiến trúc Nền tảng & 18 Quy tắc Nghiệp vụ (`BR01–BR18`)

### 2.2.1. Định nghĩa Tác nhân (`Actors`) & Giao diện Tích hợp (`Interfaces`)
![Sơ đồ Ngữ cảnh Hệ thống WealthFlow](../02_elaboration/architecture/arch01_system_context.png)

| Mã | Tên Tác nhân / Giao diện | Vai trò & Ranh giới Quyền hạn |
| :---: | :--- | :--- |
| **`A01`** | **Người dùng cá nhân (`User`)** | Sở hữu và thao tác toàn bộ ví, sổ cái thu/chi, ngân sách, khoản vay, vàng và mục tiêu của riêng mình; bị cô lập tuyệt đối khỏi dữ liệu của người dùng khác (`BR11`). |
| **`A02`** | **Quản trị viên (`System Admin`)** | Quản lý trạng thái tài khoản (`ACTIVE`/`LOCKED`), danh mục mẫu, cấu hình hệ thống và phát `Broadcast`; bị chặn cứng `403 Forbidden` trước mọi API sổ sách cá nhân (`BR11`). |
| **`A03`** | **Nguồn Tỷ giá Ngoại tệ (`Rates API`)** | Cung cấp tỷ giá tham chiếu `USD/VND`, `EUR/VND` (Vietcombank XML/JSON qua giao tiếp `IF02`) để lưu bảng lịch sử `exchange_rates` mà không ghi đè các `fx_rate_snapshot` cũ. |
| **`SYS`** | **Bộ thực thi Tác vụ nền (`Workers`)** | Vận hành 3 luồng tự động: `SYS01` (quét lịch định kỳ `00:05`), `SYS02` (đánh giá ngưỡng ngân sách sau ghi sổ), `SYS03` (đồng bộ tỷ giá & chụp `Net Worth Snapshot` `23:59`). |
| **`IF01`** | **Giao diện Web / RESTful JSON API** | Chuẩn JSON Envelope `{ success, data, error }`, xác thực bằng `Access Token HS256` (`15m`) + `Refresh Cookie HttpOnly` (`7d`) và header chống trùng `Idempotency-Key`. |

### 2.2.2. Kiến trúc Nền tảng & Mô hình 5 Nhóm Tài khoản Kế toán Cá nhân (`5-Class COA`)
- **Kiến trúc kỹ thuật:** `Modular Monolith` kết hợp mẫu **`BCE+D`** (`Boundary` Controller/Worker $\rightarrow$ `Control` Service $\rightarrow$ `Entity`/DTO $\rightarrow$ `DataAccess` PDO DAO) viết bằng **PHP 8.2+ thuần (`declare(strict_types=1)`)** trên hệ quản trị **MySQL 8.2+ / MariaDB 10.4+ `InnoDB` (`utf8mb4`, `29` bảng vật lý)** và thư viện số học thập phân **`BCMath`**.
- **Hệ thống 5 Nhóm Tài khoản Kế toán Cốt lõi (`ledger_accounts.account_type`):**
  1. **`ASSET` (Tài sản — Dư Nợ `DEBIT`):** Ví tiền mặt, ngân hàng, ví điện tử, tiết kiệm, vàng nắm giữ, khoản cho vay phải thu (`LENT`).
  2. **`LIABILITY` (Nợ phải trả — Dư Có `CREDIT`):** Dư nợ thẻ tín dụng (`CREDIT` wallet), dư nợ gốc khoản đi vay (`BORROWED`).
  3. **`EQUITY` (Vốn chủ sở hữu — Dư Có `CREDIT`):** Vốn mở sổ ban đầu (`EQUITY_OPENING`), tài khoản đối ứng điều chỉnh kiểm kê (`EQUITY_SYSTEM_RECON`).
  4. **`REVENUE` (Thu nhập — Dư Có `CREDIT`):** Lương, thưởng, thu lãi cho vay vi mô, lãi thực hiện khi bán vàng.
  5. **`EXPENSE` (Chi phí — Dư Nợ `DEBIT`):** Sinh hoạt phí, chi phí lãi đi vay vi mô, lỗ thực hiện khi bán vàng.

### 2.2.3. Bảng Khóa Chuẩn 18 Quy tắc Nghiệp vụ Bất biến (`BR01–BR18`)
| Mã BR | Tên Quy tắc | Đặc tả Toán học & Ràng buộc Kỹ thuật Bắt buộc |
| :---: | :--- | :--- |
| <a id="br01"></a>**BR01** | **Cân bằng Sổ cái Kế toán Kép** | Mọi chứng từ `POSTED`/`REVERSED` phải sinh ít nhất 1 dòng `DEBIT` và 1 dòng `CREDIT` thỏa mãn tuyệt đối $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}} > 0$. |
| <a id="br02"></a>**BR02** | **Đối ứng Vốn chủ & Chống xóa cứng** | Số dư mở ví đối ứng `EQUITY_OPENING`; điều chỉnh kiểm kê đối ứng `EQUITY_SYSTEM_RECON`. Cấm xóa vật lý Ví/Danh mục đã có giao dịch $\rightarrow$ chuyển trạng thái `ARCHIVED`. |
| <a id="br03"></a>**BR03** | **Độ chính xác Số học `BCMath`** | Cấm dùng `float`/`double` nhị phân cho tiền tệ; bắt buộc dùng `BCMath` với `DECIMAL(24,8)` cho số tiền (`scale=8`), `DECIMAL(24,10)` cho tỷ giá (`scale=10`) và `DECIMAL(18,4)` cho chỉ vàng. |
| <a id="br04"></a>**BR04** | **Số dư Khả dụng & `FX Snapshot`** | Ví tài sản phải thỏa $\text{Available} = \text{cached\_balance} - \text{earmarked\_balance} \ge \text{Chi/Chuyển}$ (ví `CREDIT` kiểm tra trong hạn mức tín dụng). Ngoại tệ khóa cứng `fx_rate_snapshot` lúc ghi sổ. |
| <a id="br05"></a>**BR05** | **Chuyển khoản Nội bộ & `Lock ASC`** | Chuyển tiền giữa 2 ví cùng chủ sở hữu (`fromWalletId != toWalletId`) ghi `CREDIT` ví nguồn / `DEBIT` ví đích, khóa dòng 2 ví theo thứ tự **`ID ASC`** chống Deadlock; không tính vào Thu/Chi hay làm đổi `Net Worth`. |
| <a id="br06"></a>**BR06** | **Bất biến Chứng từ & Đảo Bút toán** | Chứng từ đã `POSTED` cấm sửa tiền hoặc `DELETE`. Hủy/sửa sai bắt buộc sinh giao dịch `REVERSAL` đảo ngược chiều `DEBIT` $\leftrightarrow$ `CREDIT` gắn `reversal_of_id` (mỗi giao dịch gốc chỉ đảo tối đa 1 lần). |
| <a id="br07"></a>**BR07** | **Chi tiêu Ròng Ngân sách Tháng** | Mỗi `(user_id, category_id, budget_month)` chỉ có 1 ngân sách `ACTIVE` cho danh mục `EXPENSE` (`limit_amount > 0`). $\text{NetSpend}$ chỉ cộng `EXPENSE POSTED` trong kỳ (loại trừ `DRAFT`, `REVERSED`, `TRANSFER`, trả gốc vay). |
| <a id="br08"></a>**BR08** | **Máy Trạng thái `Jump-Over-Yellow`** | `<80%`: Xanh (`NORMAL`); `80%–99.9%`: Vàng (`YELLOW_80`); $\ge 100\%$: Đỏ (`RED_100`). Nếu 1 giao dịch đẩy mức dùng nhảy vọt từ `<80%` lên $\ge 100\%$, chỉ phát **01** cảnh báo Đỏ và bật đồng thời `notified_80 = 1, notified_100 = 1` kèm `dedup_key`. |
| <a id="br09"></a>**BR09** | **Kẹp Ngày Cuối Tháng (`Date Clamping`)** | Lịch định kỳ có `anchorDay` $\in \{29,30,31\}$ gặp tháng thiếu ngày tự động kẹp về $\min(\text{anchorDay}, \text{DaysInMonth})$ và khôi phục lại `anchorDay` gốc ở tháng sau; khóa duy nhất `(schedule_id, scheduled_for_date)`. |
| <a id="br10"></a>**BR10** | **Phong tỏa Logic Mục tiêu (`Earmarking`)** | Phân bổ mục tiêu chỉ tăng/giảm `wallets.earmarked_balance` và `financial_goals.current_amount`, không sinh chi tiêu giả và tuyệt đối không cộng trùng vào `Total Assets` / `Net Worth`. |
| <a id="br11"></a>**BR11** | **Cô lập Đa người dùng & `Privacy-by-Design`** | 100% truy vấn dữ liệu cá nhân gắn `user_id` từ JWT (trả `404` chống IDOR nếu khác chủ sở hữu). Tài khoản `ADMIN` bị chặn `403 Forbidden` trước toàn bộ API sổ sách tài chính cá nhân. |
| <a id="br12"></a>**BR12** | **Giao dịch Nguyên tử `ACID` & `FOR UPDATE`** | Ghi chứng từ, sinh `ledger_entries`, cập nhật `cached_balance` và lưu khóa chống trùng thực thi trong 1 `PDO Transaction` duy nhất kết hợp `SELECT ... FOR UPDATE`; lỗi bất kỳ bước nào đều `rollBack()` 100%. |
| <a id="br13"></a>**BR13** | **`Idempotency-Key` & Chống `CSV Injection`** | Cùng `(user_id, request_key)` + khớp băm `SHA-256` payload thì trả lại kết quả cũ không trừ tiền lần 2 (lệch payload trả `409`). Xuất CSV gắn `UTF-8 BOM` và chèn `'` trước chuỗi bắt đầu bằng `=, +, -, @, \t, \r`. |
| <a id="br14"></a>**BR14** | **Tách biệt Chứng từ Nháp (`DRAFT`)** | Giao dịch `DRAFT` chưa sinh dòng `ledger_entries`, không biến động `cached_balance` và bị loại trừ hoàn toàn khỏi ngân sách, đối soát và báo cáo tài chính. |
| <a id="br15"></a>**BR15** | **Định giá Vàng Bình quân Gia quyền (`WAC`)** | Mua vàng (`BUY`) tính lại giá vốn bình quân $\text{WAC} = \frac{\text{OldCost} + \text{BuyQty} \times \text{Price}}{\text{OldQty} + \text{BuyQty}}$; bán vàng (`SELL` $\le$ số nắm giữ) giữ nguyên `WAC` và hạch toán chênh lệch giá bán vào `REVENUE`/`EXPENSE`. |
| <a id="br16"></a>**BR16** | **Công thức Bất biến Tài sản ròng** | $\text{Net Worth} = (\sum \text{Ví Tài sản}_{\text{Base}} + \sum \text{Vàng}_{\text{Thị giá}} + \sum \text{Gốc Cho vay}) - (\sum |\text{Ví Tín dụng}| + \sum \text{Gốc Đi vay})$. Mỗi đồng tiền trong ví chỉ tính đúng 1 lần. |
| <a id="br17"></a>**BR17** | **Tách bạch Gốc – Lãi Tín dụng Vi mô** | Giải ngân vay ghi đối ứng Tài sản $\leftrightarrow$ Công nợ (cấm ghi vào `INCOME`/`EXPENSE`). Thanh toán kỳ nợ tách 2 bút toán độc lập: phần Gốc (`LOAN_PAYMENT` giảm `principal_remaining`) và phần Lãi/Phí (`EXPENSE` hoặc `INCOME`). |
| <a id="br18"></a>**BR18** | **An toàn `Saving Rate`, Quyền Riêng tư & Audit** | Khi $\text{Income} \le 0 \Rightarrow \text{Saving Rate} = \text{null}$ (`"N/A"` chống chia cho 0). Hỗ trợ xuất gói JSON dữ liệu cá nhân, đóng tài khoản (`DONG TAI KHOAN` + đóng băng sổ cái) và ghi `audit_logs` bất biến. |

---

## 2.3. Đặc tả Yêu cầu Chức năng Trọng tâm (`4 Cụm Trụ cột Core`)

### 2.3.1. Cụm Core 1 — Ví Đa tiền tệ, Tỷ giá Snapshot & Sổ cái Kế toán Kép (`FR02, FR03, FR04`)
| Mã ID | Yêu cầu Chức năng Cốt lõi | Ràng buộc Đầu vào & Xử lý Nghiệp vụ | Kết quả & Mã HTTP |
| :---: | :--- | :--- | :--- |
| **FR02.01–02** | Tạo ví đa tiền tệ & Mở sổ đối ứng | Tạo ví (`CASH, BANK, EWALLET, SAVING, CREDIT`) với `currency` (`VND/USD/EUR`). Nếu số dư ban đầu $> 0$, mở giao dịch ACID sinh bút toán `DEBIT` Ví / `CREDIT` `EQUITY_OPENING` (`BR01, BR02`). | `201 Created` · Trùng tên ví: `409` · Số dư âm sai loại ví: `422` |
| **FR02.03–05** | Điều chỉnh kiểm kê & Lưu trữ ví | Kiểm kê chênh lệch qua `/api/wallets/{id}/adjustments` bắt buộc có `reason`, sinh bút toán kép đối ứng `EQUITY_SYSTEM_RECON`. Lưu trữ ví (`ARCHIVED`) chỉ cho phép khi `cached_balance == 0` và không còn lịch định kỳ hoạt động. | `200 OK` · Còn số dư hoặc lịch định kỳ: `400`/`422` |
| **FR03.01** | Ghi nhận Thu/Chi cân bằng Sổ kép | Khóa dòng ví `SELECT ... FOR UPDATE` (`BR12`), kiểm tra số dư khả dụng (`BR04`), sinh cặp dòng `ledger_entries` thỏa $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ bằng `BCMath` (`BR01, BR03`) và cập nhật `cached_balance`. | `201 Created` · Thiếu số dư hoặc số tiền $\le 0$: `422` |
| **FR03.02** | Chuyển khoản nội bộ đa ví (`Lock ASC`) | Kiểm tra `fromWalletId != toWalletId` cùng `userId`, khóa cả 2 ví theo thứ tự `ID ASC` chống Deadlock (`BR05`), quy đổi tỷ giá nếu khác tiền tệ và ghi `CREDIT` ví nguồn / `DEBIT` ví đích. | `201 Created` · Không làm tăng Thu/Chi hay đổi `Net Worth` |
| **FR03.03–04** | Đảo bút toán bất biến & `Idempotency` | Hủy chứng từ `POSTED` sinh giao dịch `REVERSAL` đảo chiều Nợ/Có giữ nguyên `fx_rate_snapshot` gốc (`BR06`). Kiểm tra header `Idempotency-Key` (`BR13`) để chặn ghi đúp khi mạng chập chờn. | `200`/`201` · Đã đảo trước đó: `422` · Lệch payload cùng key: `409` |
| **FR04.01–03** | Chốt tỷ giá `Snapshot` & Xuất ngoại tệ | Lưu lịch sử tỷ giá từ nguồn Vietcombank (`exchange_rates`); khóa cứng `fx_rate_snapshot` vào từng giao dịch ngoại tệ (`BR04`) để bảo toàn vĩnh viễn số liệu lịch sử. | `200 OK` |

### 2.3.2. Cụm Core 2 — Ngân sách Chi tiêu Tháng & Cảnh báo `Jump-Over-Yellow` (`FR05`)
| Mã ID | Yêu cầu Chức năng Cốt lõi | Ràng buộc Đầu vào & Xử lý Nghiệp vụ | Kết quả & Mã HTTP |
| :---: | :--- | :--- | :--- |
| **FR05.01** | Thiết lập & Lưu trữ hạn mức tháng | Tạo/cập nhật/lưu trữ ngân sách theo `(categoryId, month YYYY-MM)` với `limitAmount > 0`, chỉ áp dụng cho danh mục loại `EXPENSE` (`BR07`). Khôi phục bản ghi nếu tháng đó từng `ARCHIVED`. | `201`/`200 OK` · Trùng ngân sách `ACTIVE` cùng tháng: `409` |
| **FR05.02** | Tính chi tiêu ròng thời gian thực | Tổng hợp $\text{NetSpend} = \sum (\text{EXPENSE POSTED} \times \text{fx\_rate\_snapshot})$ trong tháng; loại trừ tuyệt đối `DRAFT`, giao dịch đã `REVERSED`, `TRANSFER` và trả gốc vay (`BR07`). | `200 OK` kèm `spentAmount, remainingAmount, usagePercent` |
| **FR05.03** | Cảnh báo `80% / 100%` chống gửi trùng | Ngay sau khi ghi sổ chi tiêu (`SYS02`), đánh giá máy trạng thái `BR08`: đạt `80%–99.9%` phát tối đa 1 cảnh báo Vàng; đạt $\ge 100\%$ phát tối đa 1 cảnh báo Đỏ (nhảy vọt `<80% -> >=100%` bật cả 2 cờ `notified_80, notified_100` để chống phát bù cảnh báo Vàng khi đảo giao dịch). | Chính sách *Soft-Limit*: phát cảnh báo, không chặn ghi sổ chi tiêu |

### 2.3.3. Cụm Core 3 — Hợp đồng Tín dụng Vi mô & Thanh toán Tách Gốc – Lãi (`FR09`)
| Mã ID | Yêu cầu Chức năng Cốt lõi | Ràng buộc Đầu vào & Xử lý Nghiệp vụ | Kết quả & Mã HTTP |
| :---: | :--- | :--- | :--- |
| **FR09.01–02** | Khởi tạo hợp đồng & Giải ngân chuẩn kế toán | Tạo khoản Đi vay (`BORROWED`) hoặc Cho vay (`LENT`) kèm lãi suất năm, kỳ hạn và lịch phân kỳ `loan_repayment_schedules`. Nếu chọn giải ngân vào ví, sinh bút toán `ASSET` $\leftrightarrow$ `LIABILITY`/`RECEIVABLE` (**cấm ghi vào `INCOME`/`EXPENSE`** theo `BR17`). | `201 Created` (`Net Worth` không biến động ảo khi giải ngân) |
| **FR09.03–05** | Thanh toán tách Gốc – Lãi & Tất toán tự động | Mỗi lần trả/thu nợ kiểm tra `principalAmount <= principal_remaining`, thực thi nguyên tử 2 phần: `principalAmount` (`LOAN_PAYMENT` giảm `principal_remaining`, không tính vào ngân sách chi tiêu) và `interestFeeAmount` (`EXPENSE` lãi vay hoặc `INCOME` lãi cho vay). Khi `principal_remaining == 0`, tự chuyển `PAID_OFF`. | `200 OK` · Trả lố dư nợ gốc hoặc ví thiếu tiền: `422` |

### 2.3.4. Cụm Core 4 — Vàng Tích lũy `WAC`, Tài sản ròng `Net Worth` & Dòng tiền (`FR08, FR10, FR11`)
| Mã ID | Yêu cầu Chức năng Cốt lõi | Ràng buộc Đầu vào & Xử lý Nghiệp vụ | Kết quả & Mã HTTP |
| :---: | :--- | :--- | :--- |
| **FR08.01** | Mua/Bán Vàng & Giá vốn `WAC` | Quản lý khối lượng vàng (`quantity_chi`, `DECIMAL(18,4)`); khi `BUY` tính lại giá vốn bình quân `WAC` (`BR15`); khi `SELL` kiểm tra `sellQty <= heldQty`, giữ nguyên `WAC` và hạch toán lãi/lỗ thực hiện vào `REVENUE`/`EXPENSE`. | `201`/`200 OK` · Bán vượt số chỉ nắm giữ: `422` |
| **FR08.02–05 & FR10** | Bảng cân đối `Net Worth` & Biểu đồ 6 tháng | Hợp nhất thời gian thực `Total Assets`, `Total Liabilities` và `Net Worth = Assets - Liabilities` (`BR16`, không cộng trùng tiền trong `financial_goals`); chụp `net_worth_snapshots` định kỳ (`SYS03`) phục vụ biểu đồ xu hướng 6 tháng. | `200 OK` |
| **FR11.01–03** | Dòng tiền thuần & `Saving Rate` an toàn | Tính $\text{NetCashFlow} = \text{Income} - \text{Expense}$ và $\text{SavingRate} = \frac{\text{Income} - \text{Expense}}{\text{Income}} \times 100\%$; khi $\text{Income} \le 0$ trả về `"N/A"` (`null`) chống lỗi chia cho `0` (`BR18`). | `200 OK` |

### 2.3.5. Bảng Điều hướng 6 Phân hệ Bổ trợ (Đặc tả Chi tiết tại `05_appendices/`)
| Mã nhóm FR | Phân hệ Bổ trợ | Use Case | Liên kết Đặc tả Đầy đủ |
| :---: | :--- | :---: | :--- |
| **FR01, FR15** | Định danh, xác thực `bcrypt (cost=12)`, phiên Hybrid JWT, OTP & chống IDOR | `UC01` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **FR03.05, FR06** | Quản lý Danh mục Thu/Chi cá nhân & Lịch Giao dịch Định kỳ `Date Clamping` | `UC06, SYS01` | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **FR07** | Quản lý Mục tiêu Tiết kiệm & Phong tỏa Số dư khả dụng (`Goal Earmarking`) | `UC09` | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| **FR12.01–04** | Kiểm toán Đối soát Sổ cái (`Trial Balance`) & Xuất Sao kê CSV chống `OWASP Injection` | `UC10` | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| **FR13, FR14, FR01.05, FR12.05** | Quản trị `Admin` vĩ mô, Thông báo `Broadcast` khẩn cấp, Xuất JSON & Đóng tài khoản | `UC12, UC13` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 2.4. Mô hình Tương tác, Đặc tả 7 Use Cases Core & Ma trận Bút toán Kép

### 2.4.1. Sơ đồ Tổng thể Use Case Trọng tâm (`UC00`) & Danh mục Khóa Chuẩn `UC01–UC13`
*(Sơ đồ trực quan tổng thể 4 Trụ cột Core được trình bày chi tiết tại Chương 3 — xem [uc00_core_overview.png](../02_elaboration/uml_modeling/usecase_diagram/uc00_core_overview.png))*

### 2.4.2. Đặc tả Chi tiết 7 Use Cases thuộc 4 Trụ cột Core

#### <a id="uc02"></a>1. `UC02` — Quản lý Ví Đa tiền tệ, Số dư Mở sổ (`Equity`) & Chốt Tỷ giá (`Core 1`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR02, BR03, BR04, BR11` · **Sơ đồ:** [uc00_core_overview.png](../02_elaboration/uml_modeling/usecase_diagram/uc00_core_overview.png).
- **Luồng chính:** (1) Người dùng nhập tên ví, loại ví, tiền tệ (`VND/USD/EUR`) và số dư mở sổ $\ge 0$. (2) `WalletService` kiểm tra không trùng tên ví trong cùng `userId`, mở giao dịch ACID tạo bản ghi `wallets` và tài khoản sổ cái `ledger_accounts` tương ứng. (3) Nếu số dư đầu kỳ $> 0$, tự động chốt tỷ giá hiệu lực (`fx_rate_snapshot`) và sinh chứng từ mở sổ ghi `DEBIT` Ví (`ASSET`) / `CREDIT` Vốn đầu kỳ (`EQUITY_OPENING`). (4) Commit giao dịch và cập nhật tổng tài sản.
- **Nhánh thay thế & Ngoại lệ:**
  - *`AF02.01` (Điều chỉnh kiểm kê):* Nhập số dư thực tế + `reason` $\rightarrow$ sinh bút toán kép đối ứng `EQUITY_SYSTEM_RECON` thay vì ghi đè cột số dư.
  - *`AF02.02` / `EF02.03` (Lưu trữ ví `ARCHIVED`):* Chặn `400/422` nếu `cached_balance != 0` hoặc còn lịch định kỳ `ACTIVE` đang trỏ tới ví.

#### <a id="uc03"></a>2. `UC03` — Ghi nhận Thu/Chi & Chuyển khoản Nội bộ Sổ cái Kép (`Core 1`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR03, BR04, BR05, BR12, BR13` · **Tuần tự:** [sq02_expense_budget.png](../02_elaboration/uml_modeling/sequence_diagram/sq02_expense_budget.png), [sq03_transfer_reversal.png](../02_elaboration/uml_modeling/sequence_diagram/sq03_transfer_reversal.png).
- **Luồng chính (Ghi nhận Thu/Chi):** (1) Client gửi yêu cầu kèm `Idempotency-Key` (`UUID v4`). (2) `TransactionService` kiểm tra khóa chống trùng (`BR13`), mở `PDO Transaction` và khóa dòng ví bằng `SELECT ... FOR UPDATE` (`BR12`). (3) Kiểm tra số dư khả dụng $\text{cached} - \text{earmarked} \ge \text{amount}$ (`BR04`), chốt `fx_rate_snapshot`, tạo chứng từ `POSTED` và cặp dòng `ledger_entries` cân bằng tuyệt đối bằng `BCMath` (`BR01, BR03`). (4) Cập nhật `cached_balance`, lưu kết quả `idempotency_keys`, commit và kích hoạt `SYS02` kiểm tra ngân sách nếu là `EXPENSE`.
- **Nhánh Chuyển khoản Nội bộ (`AF03.01` — `Lock ASC`):** Kiểm tra `fromWalletId != toWalletId`, sắp xếp thứ tự khóa `min(id)` trước `max(id)` để triệt tiêu Deadlock khi chuyển chéo đồng thời (`BR05`), ghi `CREDIT` ví nguồn / `DEBIT` ví đích mà không ảnh hưởng báo cáo Thu/Chi.
- **Ngoại lệ cốt lõi:** Trùng `Idempotency-Key` cùng payload trả lại phản hồi cũ `200 OK` không trừ tiền lần 2; khác payload trả `409 Conflict`; lỗi giữa chừng `rollBack()` sạch 100%.

#### <a id="uc04"></a>3. `UC04` — Đảo Bút toán Giao dịch Sổ cái Bất biến (`Transaction Reversal` — `Core 1`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR06, BR07, BR12, BR13` · **Tuần tự:** [sq03_transfer_reversal.png](../02_elaboration/uml_modeling/sequence_diagram/sq03_transfer_reversal.png).
- **Luồng chính:** (1) Người dùng chọn chứng từ `POSTED` cần hủy và nhập lý do đảo. (2) Hệ thống mở giao dịch ACID, khóa dòng chứng từ gốc và các ví liên quan `FOR UPDATE`, xác minh chứng từ gốc đang `POSTED` và chưa từng bị đảo (`BR06`). (3) Tạo chứng từ đảo mới liên kết `reversal_of_id`, đảo ngược toàn bộ các dòng `DEBIT` $\leftrightarrow$ `CREDIT` giữ nguyên `fx_rate_snapshot` lịch sử, khôi phục chính xác `cached_balance` của ví và đánh dấu chứng từ gốc sang `REVERSED`. (4) Cập nhật lại chi tiêu ròng ngân sách tháng (`BR07`).
- **Ngoại lệ:** Chặn `400/422` nếu cố đảo giao dịch `DRAFT`, giao dịch đã `REVERSED`, hoặc nếu việc đảo khoản Thu làm số dư khả dụng của ví tài sản bị âm (`BR04`).

#### <a id="uc05"></a>4. `UC05` & `SYS02` — Thiết lập Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow` (`Core 2`)
- **Tác nhân:** Người dùng (`A01`), Bộ đánh giá ngưỡng (`SYS02`) · **Quy tắc:** `BR07, BR08` · **Tuần tự:** [sq02_expense_budget.png](../02_elaboration/uml_modeling/sequence_diagram/sq02_expense_budget.png).
- **Luồng chính:** (1) Người dùng thiết lập hạn mức `limit_amount > 0` cho một danh mục `EXPENSE` trong kỳ `YYYY-MM`. (2) `BudgetService` lưu bản ghi `budgets` và truy vấn chi tiêu ròng `NetSpend` từ đầu tháng để trả về `usagePercent` và mức màu ban đầu. (3) Mỗi khi phát sinh giao dịch `EXPENSE POSTED` thuộc danh mục đó, `SYS02` tính lại `usagePercent`:
  - Đạt `[80%, 100%)` và `notified_80 == 0`: bật `notified_80 = 1`, phát **01** cảnh báo Vàng với khóa `BUDGET_YELLOW_{userId}_{catId}_{YYYY-MM}`.
  - Đạt `>= 100%` và `notified_100 == 0`: bật đồng thời **`notified_80 = 1, notified_100 = 1`**, phát **01** cảnh báo Đỏ (`BUDGET_RED_...`) — đảm bảo kịch bản nhảy vọt từ `<80%` thẳng lên `>=100%` không spam 2 thông báo cùng lúc và không phát bù cảnh báo Vàng nếu giao dịch sau đó bị đảo giảm về `85%`.

#### <a id="uc07"></a>5. `UC07` — Quản lý Hợp đồng Vay/Cho vay Vi mô & Thanh toán Tách Gốc – Lãi (`Core 3`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR04, BR12, BR17` · **Tuần tự:** [sq05_microfinance_loan.png](../02_elaboration/uml_modeling/sequence_diagram/sq05_microfinance_loan.png).
- **Luồng Khởi tạo & Giải ngân:** Người dùng tạo hợp đồng `BORROWED` (Đi vay) hoặc `LENT` (Cho vay) kèm gốc ban đầu, lãi suất năm và kỳ hạn $\rightarrow$ sinh bảng `micro_loans` và lịch `loan_repayment_schedules`. Nếu bật giải ngân vào ví, sinh bút toán kép `ASSET` $\leftrightarrow$ `LIABILITY`/`RECEIVABLE` (`Net Worth` không đổi, Thu/Chi = `0`).
- **Luồng Thanh toán Tách Gốc – Lãi (`BR17`):** (1) Người dùng nhập `principalAmount` và `interestFeeAmount` thanh toán từ ví. (2) `LoanService` khóa dòng khoản vay và ví `FOR UPDATE`, kiểm tra `principalAmount <= principal_remaining` và ví đủ tổng tiền. (3) Ghi nhận bản ghi `loan_payments`, giảm `principal_remaining` bằng `LOAN_PAYMENT` (không cộng vào `EXPENSE`) và ghi riêng phần `interestFeeAmount` vào `EXPENSE` (nếu đi vay) hoặc `INCOME` (nếu cho vay). (4) Nếu `principal_remaining == 0`, tự động chuyển hợp đồng sang `PAID_OFF`.

#### <a id="uc08"></a>6. `UC08` — Mua/Bán & Định giá Danh mục Vàng Tích lũy `WAC` (`Core 4`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR03, BR12, BR15, BR16` · **Tuần tự:** [sq06_gold_networth.png](../02_elaboration/uml_modeling/sequence_diagram/sq06_gold_networth.png).
- **Luồng chính:** (1) Khi mua vàng (`BUY`), hệ thống khóa ví thanh toán và bản ghi `gold_assets`, trừ tiền ví, cộng khối lượng chỉ vàng (`DECIMAL(18,4)`), cộng giá vốn gốc và tính lại đơn giá vốn bình quân gia quyền `WAC` (`BR15`). (2) Khi cập nhật thị giá (`valuation_per_chi`), hệ thống tính lại `MarketValue = quantity_chi * valuation_per_chi` phản ánh ngay vào `Total Assets`. (3) Khi bán vàng (`SELL`), kiểm tra `sellQty <= quantity_chi`, xuất giá vốn theo tỷ lệ `sellQty * WAC`, cộng tiền thu về ví và hạch toán phần chênh lệch giữa giá bán thực tế với giá vốn `WAC` vào Lãi (`REVENUE`) hoặc Lỗ (`EXPENSE`).

#### <a id="uc11"></a>7. `UC11` & `SYS03` — Dashboard Tài sản ròng (`Net Worth`), Dòng tiền & Xu hướng 6 Tháng (`Core 4`)
- **Tác nhân:** Người dùng (`A01`), Tiến trình nền (`SYS03`) · **Quy tắc:** `BR14, BR16, BR18` · **Tuần tự:** [sq06_gold_networth.png](../02_elaboration/uml_modeling/sequence_diagram/sq06_gold_networth.png).
- **Luồng chính:** (1) Truy vấn hợp nhất các chứng từ `POSTED` và danh mục tài sản/nợ của `userId` để tính tức thời `Total Assets`, `Total Liabilities`, `Net Worth` (`BR16`), `Net Cash Flow` và `Saving Rate` (trả `"N/A"` an toàn khi `Income <= 0` theo `BR18`). (2) Kết hợp dữ liệu chụp định kỳ hàng đêm từ `net_worth_snapshots` (`SYS03`) để hiển thị biểu đồ đường xu hướng 6 tháng, cơ cấu phân bổ tài sản và cảnh báo nhanh các ngân sách tiệm cận trần / khoản vay sắp đến hạn.

### 2.4.3. Ma trận Bút toán Kế toán Kép Minh họa (`Ledger Posting Matrix`)
| Nghiệp vụ phát sinh | Ghi Nợ (`DEBIT`) | Ghi Có (`CREDIT`) | Biến động `Net Worth` | Ghi chú quy tắc |
| :--- | :--- | :--- | :---: | :--- |
| **1. Mở ví tiền mặt `2.000.000đ`** | Ví Tiền mặt (`ASSET`): `2tr` | Vốn đầu kỳ (`EQUITY_OPENING`): `2tr` | `+2.000.000đ` | `BR01, BR02` (Thu/Chi = 0) |
| **2. Kiểm kê ví thiếu `50.000đ`** | Điều chỉnh vốn (`EQUITY_SYSTEM_RECON`): `50k` | Ví Tiền mặt (`ASSET`): `50k` | `-50.000đ` | `BR02` (Có lý do bắt buộc) |
| **3. Chi ăn uống `100.000đ`** | Chi phí Ăn uống (`EXPENSE`): `100k` | Ví Tiền mặt (`ASSET`): `100k` | `-100.000đ` | `BR01, BR07` (+Chi ròng ngân sách) |
| **4. Chuyển `1.000.000đ` NH -> MoMo** | Ví MoMo (`ASSET`): `1tr` | Ví Ngân hàng (`ASSET`): `1tr` | `0đ` (Không đổi) | `BR05` (`Lock ASC`, Thu/Chi = 0) |
| **5. Đảo khoản chi ăn uống `100.000đ`** | Ví Tiền mặt (`ASSET`): `100k` | Chi phí Ăn uống (`EXPENSE`): `100k` | `+100.000đ` | `BR06` (Khôi phục ví & ngân sách) |
| **6. Nhận giải ngân vay `10.000.000đ`** | Ví Ngân hàng (`ASSET`): `10tr` | Nợ gốc đi vay (`LIABILITY`): `10tr` | `0đ` (Không đổi) | `BR17` (Cấm ghi vào `INCOME`) |
| **7. Trả nợ vay: `2tr` gốc + `100k` lãi** | Nợ gốc vay (`LIABILITY`): `2tr`<br>Chi phí lãi vay (`EXPENSE`): `100k` | Ví Ngân hàng (`ASSET`): `2,1tr` | `-100.000đ` | `BR17` (Chỉ `100k` lãi tính vào Chi) |
| **8. Mua `1` chỉ vàng giá `8.500.000đ`** | Vàng tích lũy (`ASSET`): `8,5tr` | Ví Ngân hàng (`ASSET`): `8,5tr` | `0đ` (Lúc mua) | `BR15` (Cập nhật giá vốn `WAC`) |
| **9. Bán `1` chỉ vàng (`WAC 8,5tr`) giá `8,8tr`** | Ví Ngân hàng (`ASSET`): `8,8tr` | Vàng tích lũy (`ASSET`): `8,5tr`<br>Lãi bán vàng (`REVENUE`): `300k` | `+300.000đ` | `BR15, BR16` (Hạch toán lãi thực hiện) |

---

## 2.5. Yêu cầu Phi chức năng Lượng hóa (`ISO/IEC 25010`) & Nghiệm thu

### 2.5.1. Môi trường Kiểm chuẩn (`Standard Evaluation Baselines`)
- **`E1` (Mạng):** Độ trễ vòng lặp tiêu chuẩn `RTT = 100 ms` qua HTTP/TLS 1.3.
- **`D1` (Quy mô dữ liệu):** CSDL MySQL `InnoDB` chứa `50.000` giao dịch và `1.000` tài khoản ví.
- **`L1` (Tải đồng thời):** `50` người dùng ảo (`50 VU`) thao tác đọc Dashboard và ghi sổ kép liên tục trong `10 phút`.

### 2.5.2. Bảng Lượng hóa 7 Nhóm Yêu cầu Phi chức năng (`NFR01–NFR07`)
| Mã NFR | Phân loại `ISO/IEC 25010` | Chỉ tiêu Định lượng Cam kết (`Measurable Target`) | Phương thức Kiểm chứng Thực tế |
| :---: | :--- | :--- | :--- |
| <a id="nfr01"></a>**NFR01** | **Hiệu năng (`Performance`)** | • $95\%$ API đọc (Ví, Dashboard, Ngân sách): $T_{\text{resp}} \le 200\text{ ms}$.<br>• $95\%$ API ghi sổ kép có khóa `FOR UPDATE` & `Idempotency`: $T_{\text{write}} \le 500\text{ ms}$.<br>• Tải giao diện lần đầu `FCP <= 1.5s`; tỷ lệ lỗi dưới tải `L1` $< 0.1\%$. | Đo kiểm thời gian phản hồi API, Lighthouse Audit & kiểm thử chịu tải. |
| <a id="nfr02"></a>**NFR02** | **Bảo mật (`Security`)** | • Mật khẩu băm **`bcrypt (cost=12)`** + `DUMMY_PASSWORD_HASH` chống dò tài khoản.<br>• `Access Token HS256` (`15m`) + `Refresh Cookie HttpOnly` (`7d`, lưu hash `SHA-256`).<br>• Triệt tiêu `100%` SQLi (`PDO Prepared Statements`), XSS, IDOR (`404`) và `CSV Formula Injection` (`BR13`); cô lập `100%` dữ liệu cá nhân khỏi `Admin` (`403`). | Kiểm thử tự động trong `run_tests.php`, `privacy_test.php` và bộ E2E `test_fr12_suite.py`. |
| <a id="nfr03"></a>**NFR03** | **Độ tin cậy (`Reliability`)** | • Tỷ lệ cân bằng $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ đạt tuyệt đối **`100.000%`**.<br>• `100%` giao dịch lỗi giữa chừng được `rollBack()` nguyên tử, `0` bút toán mồ côi.<br>• Độ sẵn sàng vận hành $\ge 99.5\%$; mục tiêu sao lưu `RPO <= 24h`, khôi phục `RTO <= 60m`. | Bộ kiểm thử tích hợp sổ cái kép (`87/87` & `32/32` assertions) và endpoint `/api/reports/reconciliation`. |
| <a id="nfr04"></a>**NFR04** | **Khả năng bảo trì (`Maintainability`)** | • Kiến trúc tách lớp nghiêm ngặt `BCE+D` trên `54` lớp PHP độc lập theo 12 module.<br>• `100%` biến động nhạy cảm được ghi vết cấu trúc chuẩn vào bảng `audit_logs`.<br>• Bộ kiểm thử tự động đa tầng đạt `170/170 PASS` bao phủ toàn bộ 18 quy tắc `BR01–BR18`. | Kiểm tra kiến trúc module và chạy 6 bộ test tự động (`PHP + Node.js + PyTest`). |
| <a id="nfr05"></a>**NFR05** | **Tương thích (`Compatibility`)** | • Hoạt động đồng nhất trên Chrome, Edge, Firefox, Safari hiện đại.<br>• Giao diện Responsive 3 dải màn hình: Mobile (`375–430px`), Tablet (`768–1024px`), Desktop (`1280–1920px`) kèm chế độ giao diện Sáng/Tối (`Dark/Light Mode`). | Kiểm tra hiển thị đa viewport (`responsive.css`, `theme-preference.js`) và PyTest Chrome E2E. |
| <a id="nfr06"></a>**NFR06** | **Khả dụng (`Usability`)** | • Hoàn tất ghi nhận 1 khoản chi tiêu thông thường trong tối đa **$\le 4$ thao tác**.<br>• `100%` thông báo lỗi tiếng Việt rõ nghĩa, `0%` lộ Stack Trace PHP/SQL ra giao diện. | Kiểm tra luồng UI thực tế và đối soát chuẩn phản hồi lỗi `JsonResponse`. |
| <a id="nfr07"></a>**NFR07** | **Tuân thủ (`Compliance`)** | • Tiền `VND` định dạng dấu chấm phân cách nghìn không số lẻ; số học `DECIMAL(24,8)` + `BCMath` triệt tiêu sai số dấu phẩy động.<br>• Hài hòa Nghị định `13/2023/NĐ-CP` (xuất JSON, tự đóng tài khoản) và Luật Kế toán `2015` (đóng băng bất biến chứng từ sổ cái lịch sử). | Kiểm thử định dạng tiền tệ `Intl.NumberFormat('vi-VN')` và `privacy_test.php` (`2/2 PASS`). |

### 2.5.3. Truy vết Tổng thể & Tiêu chí Nghiệm thu Pha Elaboration
- **Tiêu chí nghiệm thu:** `100%` yêu cầu người dùng (`UR01–UR12`) được ánh xạ không đứt gãy sang 18 quy tắc `BR01–BR18`, 13 Use Cases (`UC01–UC13`), 29 bảng CSDL `InnoDB`, hệ thống API RESTful và `170` ca kiểm thử tự động.
- **Ma trận truy vết toàn cục hai chiều:** Xem bảng ánh xạ chi tiết toàn hệ thống tại **[Phụ lục F — Master Traceability Matrix](../05_appendices/appendix_f_master_traceability.md)**.

---

# CHƯƠNG 3. PHÂN TÍCH VÀ MÔ HÌNH HÓA HỆ THỐNG THEO CHUẨN UML 2.5 (TRỌNG TÂM CORE)

## 3.1. Mô hình hóa Sơ đồ Use Case Trọng tâm (`UC00`)

### 3.1.1. Quy ước Ký hiệu & Sơ đồ Tổng thể Hệ thống (`UC00`)

- **Ranh giới & Phân vùng:** Hệ thống chia rõ **Vùng Trọng tâm Cốt lõi (`Core Financial` — 4 Trụ cột Core)** và **Vùng Bổ trợ & Quản trị (`Supporting` — Phụ lục A–E)**.
- **Quan hệ chuẩn UML 2.5:** `«include»` biểu diễn hành vi bắt buộc thi hành trong mọi lần gọi (khóa dòng `FOR UPDATE`, kiểm tra cân bằng Nợ/Có, khử trùng thông báo); `«extend»` biểu diễn nhánh mở rộng có điều kiện (mở sổ đối ứng `Equity` khi số dư $> 0$, chốt `FX Snapshot` ngoại tệ, đảo bút toán `Reversal`, phát cảnh báo `80%`/`100%`).

![Sơ đồ Tổng thể Use Case Trọng tâm UC00](../02_elaboration/uml_modeling/usecase_diagram/uc00_core_overview.png)

#### Bảng Ánh xạ Toàn cục 13 Use Cases (`UC01–UC13`)
| Mã UC | Tên Use Case Chuẩn | Phân nhóm | Quy tắc `BR` | Activity | Sequence | Class | Nơi Đặc tả Sâu |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **UC01** | Đăng ký, Xác thực `bcrypt` & Phiên Hybrid JWT | Phụ lục A | `BR11, BR18` | `AD01` | `SQ01` | `CD01` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **UC02** | Quản lý Ví Đa tiền tệ, Mở sổ `Equity` & Tỷ giá `FX` | **CORE 1** | `BR01–BR04` | `AD02` | — | `CD02` | Mục 2.1 dưới đây |
| **UC03** | Ghi nhận Thu/Chi & Chuyển khoản Nội bộ (`Lock ASC`) | **CORE 1** | `BR01, BR05, BR12–13` | `AD03, AD04` | `SQ02, SQ03` | `CD03` | Mục 2.2 dưới đây |
| **UC04** | Đảo Bút toán Sổ cái Bất biến (`Transaction Reversal`) | **CORE 1** | `BR01, BR06, BR12` | `AD04` | `SQ03` | `CD03` | Mục 2.2 dưới đây |
| **UC05** | Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow` | **CORE 2** | `BR07, BR08` | `AD03` | `SQ02` | `CD03` | Mục 2.3 dưới đây |
| **UC06** | Lịch Giao dịch Định kỳ & Kẹp ngày `Date Clamping` | Phụ lục B | `BR09, BR13` | `AD05` | `SQ04` | `CD05` | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **UC07** | Hợp đồng Vay/Cho vay Vi mô & Tách Gốc – Lãi | **CORE 3** | `BR01, BR12, BR17` | `AD06` | `SQ05` | `CD06` | Mục 2.4 dưới đây |
| **UC08** | Mua/Bán & Định giá Vàng Tích lũy `WAC` | **CORE 4** | `BR03, BR15, BR16` | `AD07` | `SQ06` | `CD06` | Mục 2.5 dưới đây |
| **UC09** | Mục tiêu Tài chính & Phong tỏa Số dư `Earmarking` | Phụ lục C | `BR04, BR10` | `AD08` | — | `CD06` | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| **UC10** | Kiểm toán Đối soát Sổ cái & Xuất Sao kê CSV (`OWASP`) | Phụ lục D | `BR01, BR13, BR14` | `AD10` | `SQ07` | `CD04` | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| **UC11** | Dashboard Tài sản ròng (`Net Worth`) & Xu hướng 6 Tháng | **CORE 4** | `BR14, BR16, BR18` | `AD09` | `SQ06` | `CD06` | Mục 2.5 dưới đây |
| **UC12** | Hộp thư Thông báo & Hộp thoại Cảnh báo Khẩn cấp | Phụ lục E | `BR08, BR18` | `AD11` | `SQ08` | `CD01` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |
| **UC13** | Quản trị `Admin`, `Broadcast` & Quyền Riêng tư Tài khoản | Phụ lục E | `BR11, BR18` | `AD11` | `SQ08` | `CD01` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

### 3.1.2. Phân tích Chi tiết 4 Trụ cột Core trên Sơ đồ Tổng thể `UC00`

#### 3.1.2.1. `UC02` — Quản lý Ví Đa tiền tệ & Số dư Mở sổ Kép (`Core 1`)
- **Tác nhân:** `Người dùng (A01)`, `Bộ lập lịch & Dịch vụ Tỷ giá (SYS03 / VCB)`.
- **Cấu trúc `«include»` bắt buộc:** Tính số dư khả dụng thực $\text{Available} = \text{cached\_balance} - \text{earmarked\_balance}$ (`BR04`); kiểm tra điều kiện bảo toàn lịch sử trước khi lưu trữ `ARCHIVED` (`BR02`); sinh bút toán kép đối ứng `EQUITY_SYSTEM_RECON` khi điều chỉnh kiểm kê.
- **Cấu trúc `«extend»` có điều kiện:** Hạch toán đối ứng `EQUITY_OPENING` khi tạo ví có `openingBalance > 0` (`BR01, BR02`); chốt tỷ giá tham chiếu khi ví thuộc ngoại tệ `USD/EUR` (`BR04`).

#### 3.1.2.2. `UC03` & `UC04` — Giao dịch Sổ cái Kép, Chuyển khoản `Lock ASC` & Đảo Bút toán (`Core 1`)
- **Tác nhân:** `Người dùng (A01)`.
- **Cấu trúc `«include»` bắt buộc:** Kiểm tra khóa chống trùng `Idempotency-Key` (`BR13`) + khóa dòng bi quan `SELECT ... FOR UPDATE` (`BR12`); kiểm định cân bằng tuyệt đối $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ bằng `BCMath` (`BR01, BR03`); khóa cặp ví theo thứ tự `ID ASC` khi chuyển tiền nội bộ (`BR05`).
- **Cấu trúc `«extend»` có điều kiện:** Sinh chứng từ `REVERSAL` đảo ngược dấu Nợ/Có gắn `original_transaction_id` khi hủy giao dịch `POSTED` (`UC04, BR06`).

#### 3.1.2.3. `UC05` & `SYS02` — Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow` (`Core 2`)
- **Tác nhân:** `Người dùng (A01)`, `Bộ đánh giá ngưỡng SYS02`.
- **Cấu trúc `«include»` bắt buộc:** Ràng buộc `limit_amount > 0` duy nhất trên `(user_id, category_id, budget_month)` cho danh mục `EXPENSE` (`BR07`); tính chi tiêu ròng `NetSpend` loại trừ `DRAFT`, `REVERSED`, `TRANSFER` và trả gốc vay; khử trùng thông báo qua `dedup_key` (`BR08`) với cảnh báo Vàng `[80%, 100%)` và Đỏ `>= 100%` (bật đồng thời 2 cờ khi nhảy vọt).

#### 3.1.2.4. `UC07` — Hợp đồng Tín dụng Vi mô & Thanh toán Tách bạch Gốc – Lãi (`Core 3`)
- **Tác nhân:** `Người dùng (A01 — Đi vay BORROWED / Cho vay LENT)`.
- **Cấu trúc `«include»` bắt buộc:** Khởi tạo lịch phân kỳ `loan_repayment_schedules`; giải ngân chỉ biến động `ASSET` $\leftrightarrow$ `LIABILITY`; thanh toán kỳ nợ hạch toán tách bạch phần Gốc (`LOAN_PAYMENT` giảm `principal_remaining`, không tính vào ngân sách chi tiêu) và phần Lãi/Phí (`EXPENSE` hoặc `INCOME`) trong giao dịch nguyên tử (`BR17`); tự chuyển `PAID_OFF` khi `principal_remaining == 0`.

#### 3.1.2.5. `UC08` & `UC11` — Định giá Vàng `WAC` & Dashboard Tài sản ròng `Net Worth` (`Core 4`)
- **Phạm vi mô hình hóa trên `UC00`:** Kết hợp quản lý danh mục vàng vật chất (`UC08`: mua tính lại `WAC`, bán hạch toán lãi/lỗ thực hiện theo `BR15`) với bộ tổng hợp bảng cân đối tài sản cá nhân (`UC11` & `SYS03`: $\text{Net Worth} = \text{Assets} - \text{Liabilities}$ theo `BR16`, tính `Saving Rate` chống chia cho `0` theo `BR18`). Chi tiết luồng động xem tại [activity_diagram.md](../02_elaboration/uml_modeling/activity_diagram.md) và [sequence_diagram.md](../02_elaboration/uml_modeling/sequence_diagram.md).

---

## 3.2. Mô hình hóa Sơ đồ Hoạt động Phân làn Trọng tâm (`Activity Swimlanes`)

### 3.2.1. Danh mục Tổng thể 11 Quy trình Hoạt động Phân làn (`AD01–AD11`)

Toàn bộ 11 sơ đồ được thiết kế phân làn trách nhiệm rõ ràng giữa **Người dùng / SPA**, **Hệ thống Backend (`BCE+D`)** và **Tác vụ Nền / Dịch vụ Ngoài**. Tài liệu chính tập trung phân tích sâu **06 quy trình thuộc 4 Trụ cột Core**; 05 quy trình bổ trợ được đặc tả tại `05_appendices/`:

| Mã AD | Tên Quy trình Hoạt động | Use Case | Quy tắc `BR` | Phân nhóm & Nơi Đặc tả Chi tiết |
| :---: | :--- | :---: | :---: | :--- |
| **AD01** | Đăng ký, xác thực `bcrypt (cost=12)` & cấp phiên Hybrid JWT | `UC01` | `BR11, BR18` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **AD02** | Quản lý Ví đa tiền tệ, Mở sổ đối ứng `Equity` & Kiểm kê | `UC02` | `BR01, BR02, BR04` | **CORE 1** — Mục 2.1 dưới đây |
| **AD03** | Ghi nhận Chi tiêu & Máy trạng thái Ngân sách `Jump-Over-Yellow` | `UC03, UC05, SYS02` | `BR07, BR08` | **CORE 2** — Mục 2.3 dưới đây |
| **AD04** | Sổ cái Kép, Chuyển khoản `Lock ASC`, `FX Snapshot` & `Reversal` | `UC03, UC04` | `BR01, BR05, BR06, BR12–13` | **CORE 1** — Mục 2.2 dưới đây |
| **AD05** | Lịch Giao dịch Định kỳ tự động & Kẹp ngày cuối tháng `Date Clamping` | `UC06, SYS01` | `BR09, BR13` | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **AD06** | Khởi tạo Khoản vay Vi mô & Thanh toán Tách bạch Gốc – Lãi | `UC07` | `BR01, BR04, BR17` | **CORE 3** — Mục 2.4 dưới đây |
| **AD07** | Mua/Bán Vàng Tích lũy & Tính Giá vốn Bình quân Gia quyền `WAC` | `UC08` | `BR01, BR03, BR15` | **CORE 4** — Mục 2.5 dưới đây |
| **AD08** | Quản lý Mục tiêu Tài chính & Phong tỏa Số dư `Goal Earmarking` | `UC09` | `BR04, BR10` | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| **AD09** | Tổng hợp Dashboard Tài sản ròng (`Net Worth`) & Chụp `Snapshot` Nền | `UC11, SYS03` | `BR14, BR16, BR18` | **CORE 4** — Mục 2.6 dưới đây |
| **AD10** | Kiểm toán Đối soát Sổ cái Kép & Xuất CSV chống `OWASP Injection` | `UC10` | `BR01, BR13, BR14` | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| **AD11** | Quản trị Hệ thống `Admin`, Thu hồi Phiên, `Broadcast` & Quyền Riêng tư | `UC12, UC13` | `BR11, BR18` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

### 3.2.2. Phân tích Chi tiết 06 Sơ đồ Hoạt động thuộc 4 Trụ cột Core

#### 3.2.2.1. `AD02` — Quản lý Ví Đa tiền tệ & Hạch toán Mở sổ Kép (`UC02` — `Core 1`)
![AD02 Activity Diagram](../02_elaboration/uml_modeling/activity_diagram/ad02_wallets_equity.png)

- **Phân làn & Chốt kiểm soát:** Làn `Người dùng` gửi thông tin tạo ví / điều chỉnh số dư / lưu trữ ví $\rightarrow$ Làn `Hệ thống` mở giao dịch ACID, nếu `openingBalance > 0` tự động sinh bút toán `DEBIT` Ví (`ASSET`) / `CREDIT` `EQUITY_OPENING` (`BR01, BR02`); khi yêu cầu xóa ví đã phát sinh giao dịch, rẽ nhánh sang lưu trữ mềm `ARCHIVED` (chỉ cho phép khi `cached_balance == 0`).

#### 3.2.2.2. `AD04` — Động cơ Sổ cái Kép, Chuyển khoản `Lock ASC` & Đảo Bút toán (`UC03, UC04` — `Core 1`)
![AD04 Activity Diagram](../02_elaboration/uml_modeling/activity_diagram/ad04_ledger_transfer_reversal.png)

- **Phân làn & Chốt kiểm soát:** Kiểm tra `Idempotency-Key` (`BR13`) ngay đầu luồng; khóa dòng ví theo thứ tự `min(id) -> max(id)` (`BR05, BR12`) để loại bỏ Deadlock; chốt cứng `fx_rate_snapshot` với ngoại tệ (`BR04`); kiểm tra bất biến $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ trước khi `commit()`. Nhánh hủy chứng từ `POSTED` sinh giao dịch đối ứng `REVERSAL` ngược chiều Nợ/Có (`BR06`), tuyệt đối cấm `DELETE`.

#### 3.2.2.3. `AD03` — Giám sát Chi tiêu Ròng & Cảnh báo Ngân sách `Jump-Over-Yellow` (`UC05, SYS02` — `Core 2`)
![AD03 Activity Diagram](../02_elaboration/uml_modeling/activity_diagram/ad03_budget_alert.png)

- **Phân làn & Chốt kiểm soát:** Sau khi giao dịch `EXPENSE POSTED` được commit, bộ đánh giá `SYS02` tính lại tỷ lệ sử dụng ngân sách tháng (`BR07`) và rẽ nhánh 3 trạng thái (`BR08`):
  - `< 80%`: Giữ trạng thái an toàn (`NORMAL`).
  - `[80%, 100%)` và `notified_80 == 0`: Bật `notified_80 = 1`, đẩy 1 cảnh báo Vàng vào `notifications` kèm `dedup_key`.
  - `>= 100%` và `notified_100 == 0`: Bật đồng thời **`notified_80 = 1, notified_100 = 1`** và chỉ phát 1 cảnh báo Đỏ duy nhất (chống phát đúp Vàng + Đỏ khi chi vọt ngưỡng).

#### 3.2.2.4. `AD06` — Tín dụng Vi mô & Thanh toán Tách bạch Gốc – Lãi (`UC07` — `Core 3`)
![AD06 Activity Diagram](../02_elaboration/uml_modeling/activity_diagram/ad06_loans_split.png)

- **Phân làn & Chốt kiểm soát:** Nhánh giải ngân ghi nhận đối ứng `ASSET` $\leftrightarrow$ `LIABILITY`/`RECEIVABLE` (loại trừ hoàn toàn khỏi `INCOME`/`EXPENSE`). Nhánh trả kỳ nợ thẩm định `principalPaid <= principal_remaining` và số dư khả dụng của ví (`BR04`), tách nguyên tử dòng giảm dư nợ gốc (`LOAN_PAYMENT`) và dòng chi phí lãi vay (`EXPENSE` theo `BR17`), tự động chuyển trạng thái hợp đồng sang `PAID_OFF` khi dư nợ gốc về `0`.

#### 3.2.2.5. `AD07` — Mua/Bán Vàng Tích lũy & Định giá Bình quân Gia quyền `WAC` (`UC08` — `Core 4`)
![AD07 Activity Diagram](../02_elaboration/uml_modeling/activity_diagram/ad07_gold_wac.png)

- **Phân làn & Chốt kiểm soát:** Nhánh `BUY` trừ tiền ví, cộng khối lượng chỉ vàng (`DECIMAL(18,4)`) và cập nhật lại đơn giá vốn bình quân `WAC` (`BR15`). Nhánh `SELL` kiểm tra `sellQty <= quantity_chi`, giải phóng giá vốn theo `sellQty * WAC`, cộng tiền thu về ví và ghi nhận phần chênh lệch vào Lãi (`REVENUE`) hoặc Lỗ (`EXPENSE`).

#### 3.2.2.6. `AD09` — Tổng hợp Tài sản ròng (`Net Worth`) & Chụp `Snapshot` Cuối ngày (`UC11, SYS03` — `Core 4`)
![AD09 Activity Diagram](../02_elaboration/uml_modeling/activity_diagram/ad09_networth_snapshot.png)

- **Phân làn & Chốt kiểm soát:** Hợp nhất thời gian thực `Total Assets` (Ví tài sản quy đổi + Vàng theo thị giá + Phải thu cho vay) trừ `Total Liabilities` (Ví tín dụng + Dư gốc đi vay) theo `BR16` (không cộng trùng tiền phong tỏa `Goals`); kiểm tra `TotalIncome <= 0` để trả `"N/A"` an toàn cho `Saving Rate` (`BR18`); làn `SYS03` chụp bất biến `net_worth_snapshots` lúc `23:59` phục vụ biểu đồ xu hướng 6 tháng.

---

## 3.3. Thiết kế Tương tác Động — Sơ đồ Tuần tự `BCE+D` Trọng tâm (`Sequence Diagrams`)

### 3.3.1. Kiến trúc Tương tác Động `BCE+D` & Danh mục 08 Sơ đồ Tuần tự (`SQ01–SQ08`)

Mọi luồng thông điệp tuần tự trong `WealthFlow` tuân thủ quy tắc điều phối một chiều nghiêm ngặt trên nền **PHP 8.2+ thuần** và **MySQL 8.2+ / MariaDB 10.4+ `InnoDB`**:
`Actor` $\rightarrow$ `«Boundary» *Controller / *Worker` $\rightarrow$ `«Control» *Service (BCMath + PDO Transaction)` $\rightarrow$ `«DataAccess» *DAO (SELECT ... FOR UPDATE)` $\rightarrow$ `MySQL InnoDB`.

| Mã SQ | Tên Kịch bản Tuần tự | Use Cases | Quy tắc `BR` | Các Lớp PHP Tham gia Chính | Nơi Đặc tả Chi tiết |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **SQ01** | Đăng ký, băm `bcrypt (cost=12)` & cấp phát Hybrid JWT | `UC01` | `BR11, BR18` | `AuthController`, `AuthService`, `TokenService`, `UserDAO` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **SQ02** | Ghi nhận Chi tiêu, Khóa `FOR UPDATE` & Cảnh báo Ngân sách | `UC03, UC05, SYS02` | `BR01, BR04, BR07–08, BR12–13` | `TransactionController`, `LedgerService`, `BudgetService`, `NotificationService` | **CORE 1 & 2** — Mục 2.1 |
| **SQ03** | Chuyển khoản Chống Deadlock (`Lock ASC`) & Đảo Bút toán | `UC03, UC04` | `BR01, BR05, BR06, BR12–13` | `TransactionController`, `LedgerService`, `ExchangeRateService`, `WalletDAO`, `LedgerDAO` | **CORE 1** — Mục 2.2 |
| **SQ04** | Tiến trình Giao dịch Định kỳ & Kẹp ngày cuối tháng | `UC06, SYS01` | `BR09, BR12, BR13` | `RecurringWorker`, `RecurringService`, `RecurringRuleDAO`, `LedgerService` | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **SQ05** | Hợp đồng Vay Vi mô & Thanh toán Tách bạch Gốc – Lãi | `UC07` | `BR01, BR04, BR12, BR17` | `LoanController`, `LoanService`, `LoanDAO`, `LedgerService`, `WalletDAO` | **CORE 3** — Mục 2.3 |
| **SQ06** | Mua/Bán Vàng `WAC` & Tổng hợp Dashboard `Net Worth` | `UC08, UC11, SYS03` | `BR03, BR15, BR16, BR18` | `GoldController`, `GoldAssetService`, `AnalyticsDashboardController`, `NetWorthAnalyticsService` | **CORE 4** — Mục 2.4 |
| **SQ07** | Kiểm toán Đối soát Sổ cái & Xuất CSV chống `OWASP` | `UC10` | `BR01, BR13, BR14` | `ReportController`, `ReconciliationService`, `ExportService`, `ReportDAO` | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| **SQ08** | Quản trị Khóa Tài khoản, Thu hồi Phiên & Phát `Broadcast` | `UC12, UC13` | `BR11, BR18` | `AdminController`, `AdminService`, `NotificationService`, `AdminDAO`, `AuditLogDAO` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

### 3.3.2. Đặc tả Chi tiết 04 Sơ đồ Tuần tự thuộc 4 Trụ cột Core

#### 3.3.2.1. `SQ02` — Ghi nhận Chi tiêu Sổ cái Kép, Khóa `FOR UPDATE` & Ngân sách `Jump-Over-Yellow` (`Core 1 & Core 2`)
![SQ02 Sequence Diagram](../02_elaboration/uml_modeling/sequence_diagram/sq02_expense_budget.png)

- **Lifelines (`PHP 8.2`):** `User` $\rightarrow$ `TransactionController` $\rightarrow$ `LedgerService` $\rightarrow$ `WalletDAO` / `LedgerDAO` $\rightarrow$ `BudgetService` $\rightarrow$ `BudgetDAO` / `NotificationDAO` $\rightarrow$ `MySQL InnoDB`.
- **Trình tự xử lý kỹ thuật cốt lõi:**
  1. **Kiểm tra `Idempotency-Key` (`BR13`):** `LedgerService::checkIdempotency()` đối chiếu cặp `(user_id, request_key)` và mã băm `SHA-256` payload trong `idempotency_keys`; nếu gửi lặp do nghẽn mạng, trả ngay kết quả đã lưu mà không trừ tiền lần hai.
  2. **Khóa bi quan & Hạch toán Kép (`BR01, BR04, BR12`):** Mở `PDO::beginTransaction()`, gọi `WalletDAO` thực thi `SELECT ... FOR UPDATE` trên ví chi trả, thẩm định $\text{cached\_balance} - \text{earmarked\_balance} \ge \text{amount}$, ghi chứng từ `POSTED` cùng 2 dòng `ledger_entries` (`DEBIT` Chi phí / `CREDIT` Ví) cân bằng bằng `BCMath`, cập nhật `cached_balance` và `commit()`.
  3. **Đánh giá Ngân sách không chặn (`SYS02, BR07, BR08`):** Ngay sau khi commit sổ cái, `BudgetService` tính lại `NetSpend` của danh mục trong tháng `YYYY-MM`; nếu chạm `[80%, 100%)` hoặc `>= 100%`, cập nhật cờ `notified_80` / `notified_100` (bật đồng thời cả 2 cờ khi nhảy vọt `<80% -> >=100%`) và chèn thông báo kèm `dedup_key` vào `notifications`.

---

#### 3.3.2.2. `SQ03` — Chuyển khoản Chống Deadlock (`Lock ASC`) & Đảo Bút toán `Reversal` (`Core 1`)
![SQ03 Sequence Diagram](../02_elaboration/uml_modeling/sequence_diagram/sq03_transfer_reversal.png)

- **Lifelines (`PHP 8.2`):** `User` $\rightarrow$ `TransactionController` $\rightarrow$ `LedgerService` / `ExchangeRateService` $\rightarrow$ `WalletDAO` / `LedgerDAO` $\rightarrow$ `MySQL InnoDB`.
- **Trình tự xử lý kỹ thuật cốt lõi:**
  1. **Giai đoạn A — Chuyển khoản Nội bộ Khóa Thứ tự Tăng dần (`BR05, BR12`):** Xác minh `fromWalletId != toWalletId` cùng `userId`, sắp xếp `$firstId = min($fromId, $toId)` và `$secondId = max($fromId, $toId)` trước khi gọi `SELECT ... FOR UPDATE`. Mọi luồng chuyển tiền chéo đồng thời (Ví 1 $\rightarrow$ Ví 2 và Ví 2 $\rightarrow$ Ví 1) đều xếp hàng theo cùng một thứ tự khóa toàn cục, **triệt tiêu 100% nguy cơ Deadlock vòng tròn**. Nếu khác tiền tệ, `ExchangeRateService` chốt `fx_rate_snapshot` (`BR04`) trước khi ghi `CREDIT` ví nguồn / `DEBIT` ví đích.
  2. **Giai đoạn B — Đảo Bút toán Bất biến (`UC04, BR06`):** Khóa chứng từ gốc `POSTED` (xác nhận chưa bị đảo), sinh chứng từ mới trạng thái `REVERSED` gắn `reversal_of_id`, đảo ngược toàn bộ dòng `DEBIT` $\leftrightarrow$ `CREDIT` theo đúng `fx_rate_snapshot` lịch sử, khôi phục số dư ví và đánh dấu chứng từ gốc sang `REVERSED`.

---

#### 3.3.2.3. `SQ05` — Hợp đồng Khoản vay Vi mô & Thanh toán Tách bạch Gốc – Lãi (`Core 3`)
![SQ05 Sequence Diagram](../02_elaboration/uml_modeling/sequence_diagram/sq05_microfinance_loan.png)

- **Lifelines (`PHP 8.2`):** `User` $\rightarrow$ `LoanController` $\rightarrow$ `LoanService` $\rightarrow$ `LoanDAO` / `LedgerService` / `WalletDAO` $\rightarrow$ `MySQL InnoDB`.
- **Trình tự xử lý kỹ thuật cốt lõi:**
  1. **Khởi tạo & Giải ngân (`BR17`):** `LoanService` tạo hợp đồng `micro_loans` (`BORROWED` hoặc `LENT`) và sinh lịch `loan_repayment_schedules`. Nếu có giải ngân vào ví, ủy quyền `LedgerService` ghi `DEBIT` Ví / `CREDIT` Nợ vay (tuyệt đối không ghi vào `INCOME`, bảo toàn `Net Worth` không đổi).
  2. **Thanh toán Kỳ nợ Tách Gốc – Lãi (`BR12, BR17`):** Mở giao dịch ACID, khóa dòng `micro_loans` và `wallets` (`FOR UPDATE`), kiểm tra `principalPaid <= principal_remaining` bằng `bccomp()`. Lưu `loan_payments`, giảm `principal_remaining` qua giao dịch `LOAN_PAYMENT` (không tính vào `EXPENSE`) và ghi riêng phần `interestPaid > 0` thành giao dịch `EXPENSE` (hoặc `INCOME` với khoản cho vay). Nếu `principal_remaining == 0`, tự động chuyển hợp đồng sang `PAID_OFF`.

---

#### 3.3.2.4. `SQ06` — Định giá Vàng Bình quân Gia quyền (`WAC`) & Dashboard `Net Worth` (`Core 4`)
![SQ06 Sequence Diagram](../02_elaboration/uml_modeling/sequence_diagram/sq06_gold_networth.png)

- **Lifelines (`PHP 8.2`):** `User` $\rightarrow$ `GoldController` / `AnalyticsDashboardController` $\rightarrow$ `GoldAssetService` / `NetWorthAnalyticsService` $\rightarrow$ `GoldHoldingDAO`, `WalletDAO`, `LoanDAO`, `NetWorthSnapshotDAO` $\rightarrow$ `MySQL InnoDB`.
- **Trình tự xử lý kỹ thuật cốt lõi:**
  1. **Luồng A — Giao dịch Vàng `WAC` (`UC08, BR03, BR15`):** Khi `BUY`, khóa ví thanh toán và bản ghi `gold_assets`, tính lại đơn giá vốn bình quân gia quyền `WAC` bằng `bcadd`/`bcdiv` trên khối lượng chỉ vàng `DECIMAL(18,4)` và ghi nhật ký `gold_transactions`. Khi `SELL`, xuất giá vốn theo `sellQty * WAC` và hạch toán lãi/lỗ thực hiện vào sổ cái.
  2. **Luồng B — Tổng hợp `Net Worth` & `Saving Rate` An toàn (`UC11, SYS03, BR16, BR18`):** `NetWorthAnalyticsService` tổng hợp `Total Assets` (ví tài sản quy đổi + thị giá vàng + phải thu `LENT`) trừ `Total Liabilities` (ví tín dụng + dư gốc `BORROWED`), loại trừ hoàn toàn việc cộng trùng `financial_goals`; kiểm tra `Income <= 0` trả về `null` (`"N/A"`) cho `Saving Rate` và truy xuất chuỗi 6 tháng từ `net_worth_snapshots`.

---

## 3.4. Thiết kế Tĩnh — Mô hình Miền & Sơ đồ Lớp `PHP 8.2 BCE+D` (`Class Diagrams`)

### 3.4.1. Mô hình Lớp Trọng tâm Tổng thể (`CD00 — Core Domain & Controllers`)

Sơ đồ Lớp Trọng tâm (`CD00`) mô hình hóa các thực thể cốt lõi (`<<Entity>>`) xoay quanh `User` kết hợp các `<<Controller>>` điều phối tương ứng: mọi biến động tài chính từ `Wallet`, `Budget`, `MicroLoan`, `GoldAsset` đều hội tụ về cặp thực thể bất biến **`FinancialTransaction` `◆-->` `LedgerEntry (2..*)`** thỏa phương trình kế toán kép $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ (`BR01`).

![Mô hình Lớp Trọng tâm Tổng thể CD00](../02_elaboration/uml_modeling/class_diagram/cd00_core_overview.png)

| Thực thể / Gốc Kết tập | Bảng Vật lý `InnoDB` | Kiểu Dữ liệu & Bất biến Nghiệp vụ Trọng tâm |
| :--- | :--- | :--- |
| **`User`** *(Aggregate Root)* | `users` | `id: int`, `email: string UNIQUE`, `baseCurrency: string`, `role: USER\|ADMIN`; cô lập dữ liệu chủ sở hữu (`BR11`). |
| **`Wallet`** *(Aggregate Root)* | `wallets` | `cachedBalance: string`, `earmarkedBalance: string`; kiểm tra khả dụng $\text{cached} - \text{earmarked} \ge 0$ (`BR04`), cấm xóa cứng khi đã có giao dịch (`BR02`). |
| **`FinancialTransaction` & `LedgerEntry`** | `financial_transactions`, `ledger_entries` | `amount: string`, `fxRateSnapshot: string`, `status: DRAFT\|POSTED\|REVERSED`; bất biến sau khi `POSTED` (`BR01, BR06, BR14`). |
| **`Budget`** *(Entity)* | `budgets` | `budgetMonth: string`, `limitAmount: string`, `alertLevel: string`; máy trạng thái `Jump-Over-Yellow` (`BR07, BR08`). |
| **`MicroLoan`** | `micro_loans`, `loan_payments`, `loan_repayment_schedules` | `loanDirection: BORROWED\|LENT`, `principalRemaining: string`; tách bạch giảm nợ gốc và chi phí/thu nhập lãi (`BR17`). |
| **`GoldAsset`** | `gold_assets`, `gold_transactions`, `net_worth_snapshots` | `quantityChi: string`, giá vốn bình quân `WAC` (`BR15`) và chụp tài sản ròng $\text{Assets} - \text{Liabilities}$ hàng đêm (`BR16`). |

---

### 3.4.2. Kiến trúc Phân tầng `PHP 8.2 BCE+D` & Danh mục Sơ đồ Lớp Thiết kế

Hệ thống hiện thực hóa đúng **54 lớp PHP 8.2** chia thành **10 lớp Hạ tầng Lõi (`src/Core/`)** và **44 lớp thuộc 12 Phân hệ Nghiệp vụ (`src/Modules/*`)** sử dụng 4 stereotype đơn chuẩn hóa:
1. **`<<Controller>>` (`*Controller`, `*Worker`):** Tiếp nhận `Request`, thẩm định ngữ cảnh xác thực qua `AuthContext`, chuẩn hóa đầu ra qua `JsonResponse` (không chứa công thức tài chính).
2. **`<<Service>>` (`*Service`):** Thực thi toàn bộ 18 quy tắc `BR01–BR18` bằng số học chính xác **`BCMath`**, quản lý ranh giới giao dịch nguyên tử `PDO::beginTransaction() / commit() / rollBack()` (`BR12`).
3. **`<<DAO>>` (`*DAO`):** Thực thi truy vấn tham số hóa `PDO Prepared Statements`, khóa dòng bi quan `SELECT ... FOR UPDATE` chống Race Condition / Deadlock và ánh xạ bản ghi `<<Entity>>`.

#### Danh mục Toàn cảnh 08 Sơ đồ Lớp Thiết kế (`Core & Appendices`)
| Tệp Sơ đồ | Tên Sơ đồ Lớp Thiết kế | Các Lớp PHP Thực tế trong `source/backend/src/` | Phân nhóm & Nơi Đặc tả |
| :---: | :--- | :--- | :--- |
| **`cd00_core_overview`** | Tổng quan Thực thể Miền & `Controller` Core | `User`, `Wallet`, `Category`, `Budget`, `FinancialTransaction`, `LedgerEntry`, `LedgerAccount`, `MicroLoan`, `GoldAsset` + 5 `*Controller` | **CORE 1–4** — Mục 1 trên đây |
| **`cd01_core_wallets_fx`** | Quản lý Ví Đa tiền tệ, `FX Snapshot` & Mở sổ `Equity` | `WalletController`, `WalletService`, `WalletDAO`, `ExchangeRateService`, `VietcombankRateProvider`, `Wallet` | **CORE 1** — Mục 3.1 dưới đây |
| **`cd02_core_ledger_budgets`** | Sổ cái Kế toán Kép, `Idempotency` & Ngân sách | `TransactionController`, `LedgerService`, `LedgerDAO`, `BudgetController`, `BudgetService`, `BudgetDAO` | **CORE 1 & 2** — Mục 3.2 dưới đây |
| **`cd03_core_loans_gold_networth`** | Tín dụng Vi mô (`Loans`), Vàng `WAC` & `Net Worth` | `LoanController/Service/DAO`, `GoldController`, `GoldAssetService`, `GoldHoldingDAO`, `AnalyticsDashboardController`, `NetWorthAnalyticsService`, `NetWorthSnapshotDAO` | **CORE 3 & 4** — Mục 3.3 dưới đây |
| **`cd_app_a_auth`** | Định danh, `bcrypt (cost=12)`, Hybrid JWT & `AuthContext` | `AuthController`, `AuthService`, `TokenService`, `AuthContext`, `UserDAO`, `User` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **`cd_app_b_categories_recurring`** | Danh mục Thu/Chi & Lịch Định kỳ `Date Clamping` | `CategoryController`, `RecurringController`, `RecurringWorker`, `RecurringService`, `CategoryDAO`, `RecurringRuleDAO` | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **`cd_app_c_goals`** | Mục tiêu Tiết kiệm & Phong tỏa `Goal Earmarking` | `GoalController`, `GoalService`, `FinancialGoalDAO`, `WalletDAO`, `FinancialGoal`, `GoalAllocation` | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| **`cd_app_de_reports_admin_privacy`** | Đối soát Sổ cái, Xuất CSV `OWASP`, `Admin` & Quyền Riêng tư | `ReportController`, `ReconciliationService`, `ExportService`, `ReportDAO`, `AdminController/Service/DAO`, `NotificationDAO`, `PrivacyController`, `AccountDataExportService` | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) & [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

### 3.4.3. Phân tích Chi tiết 03 Sơ đồ Lớp Thiết kế thuộc 4 Trụ cột Core

#### 3.4.3.1. `CD01` — Phân hệ Ví Đa tiền tệ, Chốt Tỷ giá & Mở sổ `Equity` (`Core 1` — `UC02`)
![CD01 Wallet & FX Management](../02_elaboration/uml_modeling/class_diagram/cd01_core_wallets_fx.png)

- **`WalletController` (`src/Modules/Wallets/WalletController.php`):** Cung cấp các action `list()`, `show()`, `create()`, `update()`, `archive()`, `adjustBalance()`, `history()`.
- **`WalletService` (`src/Modules/Wallets/WalletService.php`):**
  - Khi tạo ví có số dư đầu kỳ $> 0$, phối hợp `LedgerService` ghi bút toán mở sổ `DEBIT` Ví / `CREDIT` `EQUITY_OPENING` (`BR01, BR02`).
  - Khi điều chỉnh kiểm kê (`adjustBalance`), bắt buộc có `reason` và sinh bút toán đối ứng `EQUITY_SYSTEM_RECON` thay vì sửa đè số dư.
  - Thực thi quy tắc chống xóa cứng (`BR02`): ví đã phát sinh bút toán hoặc còn số dư / lịch định kỳ chỉ được chuyển `ARCHIVED` sau khi đưa số dư về `0`.
- **`ExchangeRateService` & `VietcombankRateProvider` (`src/Modules/Transactions/`):** Đồng bộ tỷ giá `USD/VND`, `EUR/VND` và cấp lát cắt tỷ giá bất biến `getSnapshotRate()` (`BR04`).
- **`WalletDAO` (`src/Modules/Wallets/WalletDAO.php`):** Cung cấp truy vấn gắn chặt `user_id` (`findByIdAndUser`) và khóa dòng `SELECT ... FOR UPDATE` bảo vệ `cached_balance` / `earmarked_balance`.

---

#### 3.4.3.2. `CD02` — Phân hệ Lõi Sổ cái Kế toán Kép & Ngân sách `Jump-Over-Yellow` (`Core 1 & Core 2` — `UC03, UC04, UC05`)
![CD02 Double-Entry Ledger & Budgets](../02_elaboration/uml_modeling/class_diagram/cd02_core_ledger_budgets.png)

- **`TransactionController` & `LedgerService` (`src/Modules/Transactions/`):**
  - `checkIdempotency()`: Đối chiếu khóa chống trùng `(user_id, request_key)` và hash payload `SHA-256` trong bảng `idempotency_keys` (`BR13`).
  - `postDoubleEntry()` / `transferLockAsc()`: Khóa dòng ví theo thứ tự `ID ASC` (`BR05, BR12`), kiểm tra số dư khả dụng bằng `bccomp()` (`BR04`), sinh cặp dòng `ledger_entries` cân bằng tuyệt đối $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ (`BR01, BR03`).
  - `reverseTransaction()`: Thực thi bất biến chứng từ `POSTED` (`BR06`) — sinh giao dịch đảo ngược chiều Nợ/Có gắn `original_transaction_id` và khôi phục `cached_balance`.
- **`BudgetController`, `BudgetService` & `BudgetDAO` (`src/Modules/Budgets/`):**
  - Tính `NetSpend` từ các chứng từ `EXPENSE POSTED` trong kỳ `YYYY-MM` (`BR07`).
  - Thực thi máy trạng thái `Jump-Over-Yellow` (`BR08`): cập nhật cờ cảnh báo trên bảng `budgets` và gọi `NotificationDAO` kèm khóa chống trùng `dedup_key`.

---

#### 3.4.3.3. `CD03` — Phân hệ Tín dụng Vi mô (`Loans`), Vàng `WAC` & Tài sản ròng `Net Worth` (`Core 3 & Core 4` — `UC07, UC08, UC11`)
![CD03 Loans, Gold WAC & Net Worth](../02_elaboration/uml_modeling/class_diagram/cd03_core_loans_gold_networth.png)

- **Cụm Tín dụng Vi mô (`src/Modules/Loans/LoanController.php`, `LoanService.php`, `LoanDAO.php` — `Core 3`):**
  - Quản lý hợp đồng hai chiều `BORROWED` / `LENT`, sinh lịch `loan_repayment_schedules` và giải ngân đối ứng Tài sản $\leftrightarrow$ Công nợ (cấm ghi vào `INCOME`/`EXPENSE`).
  - Khi ghi nhận trả nợ, khóa dòng `micro_loans` (`FOR UPDATE`), bóc tách `principalAmount` (`LOAN_PAYMENT` giảm `principal_remaining`) và `interestFeeAmount` (`EXPENSE`/`INCOME` theo `BR17`), tự đóng hợp đồng sang `PAID_OFF` khi dư gốc bằng `0`.
- **Cụm Vàng `WAC` & Tài sản ròng (`src/Modules/Wealth/` — `Core 4`):**
  - `GoldController`, `GoldAssetService`, `GoldHoldingDAO`: Mua vàng tính lại giá vốn bình quân gia quyền `WAC` (`BR15`) bằng `BCMath` trên khối lượng chỉ `DECIMAL(18,4)`; bán vàng giải phóng giá vốn theo `WAC` và ghi nhận lãi/lỗ thực hiện.
  - `AnalyticsDashboardController`, `NetWorthAnalyticsService`, `NetWorthSnapshotDAO`: Hợp nhất công thức $\text{Net Worth} = \text{Assets} - \text{Liabilities}$ (`BR16`), bảo vệ phép chia `Saving Rate` khi `Income <= 0` (`BR18`) và lưu chuỗi lịch sử 6 tháng vào `net_worth_snapshots` (`SYS03`).
  - *(Lưu ý: Nhánh lớp `GoalController / GoalService / FinancialGoalDAO` phục vụ `UC09` được phân tích chuyên biệt tại [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md)).*

---

# CHƯƠNG 4. THIẾT KẾ KIẾN TRÚC THÀNH PHẦN, CƠ SỞ DỮ LIỆU VẬT LÝ VÀ HỢP ĐỒNG API CỐT LÕI

## 4.1. Thiết kế Kiến trúc Thành phần `Modular Monolith + BCE+D` & Cây Triển khai

### 4.1.1. Mô Hình Kiến Trúc Phần Mềm (`Modular Monolith + BCE+D`)

Để tối ưu hiệu năng triển khai và phân rã độc lập cho nhóm 4 thành viên không xung đột mã nguồn, `WealthFlow` áp dụng kiến trúc **Đơn khối Phân mô-đun (`Modular Monolith`)** kết hợp quy tắc phân tầng một chiều **`BCE+D`**:

![Kiến trúc Phân tầng Modular Monolith BCE+D](../02_elaboration/architecture/arch02_layered_bced.png)

- **Quy tắc phụ thuộc bất biến:** `Controller` không được viết truy vấn SQL hay công thức kế toán; `DAO` chỉ thực thi câu lệnh `PDO` tham số hóa và khóa dòng `SELECT ... FOR UPDATE`, tuyệt đối không tự ý `commit()` giao dịch đang mở của `Service`.

---

### 4.1.2. Tầng Hạ Tầng Kỹ Thuật Dùng Chung (`source/backend/src/Core/` — 10 Lớp)

| Tên Lớp (`WealthFlow\Core`) | Tệp Vật lý | Vai trò trong Chu trình Xử lý Request |
| :--- | :--- | :--- |
| `Config` | `src/Core/Config.php` | Nạp và thẩm định cấu hình môi trường (`DB_*`, `APP_KEY`, `APP_URL`, `MAIL_TRANSPORT`). |
| `Database` | `src/Core/Database.php` | Quản lý kết nối Singleton `PDO` (`ERRMODE_EXCEPTION`, `EMULATE_PREPARES = false`, `UTC`) & dựng lược đồ SQLite in-memory cho kiểm thử tự động. |
| `Router` & `Request` | `src/Core/{Router,Request}.php` | Định tuyến `63` endpoints `/api/*`, giải mã JSON body và đọc header `Idempotency-Key`. |
| `JsonResponse` & `ApiException` | `src/Core/{JsonResponse,ApiException}.php` | Đóng gói đồng nhất phản hồi JSON Envelope (`success, data, error`) và ánh xạ mã lỗi HTTP chuẩn (`400..503`). |
| `AuthContext` & `TokenService` | `src/Core/{AuthContext,TokenService}.php` | Ký/giải mã JWT `HS256`, quản lý Cookie `HttpOnly` và thực thi phân quyền `USER` vs. `ADMIN` (`BR11`). |
| `EmailService` & `WelcomeEmailQueue` | `src/Core/{EmailService,WelcomeEmailQueue}.php` | Vận chuyển email OTP / chào mừng qua SMTP hoặc ghi tệp `.eml` cục bộ khi kiểm thử. |

---

### 4.1.3. Ánh Xạ Thành Phần Vật Lý của 4 Trụ Cột Core (`src/Modules/`)

#### 4.1.3.1. Trụ cột Core 1 — Ví Đa tiền tệ & Động cơ Sổ cái Kế toán Kép (`Wallets` & `Transactions`)
| Lớp / Mô-đun Vật lý | Đường dẫn trong `source/` | Tầng `BCE+D` | Trách nhiệm Kỹ thuật Cốt lõi |
| :--- | :--- | :---: | :--- |
| `WalletController` | `backend/src/Modules/Wallets/WalletController.php` | `Boundary` | Tiếp nhận 8 endpoints ví (`list, create, show, history, update, adjust, archive, delete`). |
| `WalletService` & `WalletDAO` | `backend/src/Modules/Wallets/{WalletService,WalletDAO}.php` | `Control / DAO` | Mở sổ đối ứng `EQUITY_OPENING`, điều chỉnh `EQUITY_SYSTEM_RECON` (`BR02`), khóa dòng ví `FOR UPDATE` (`BR04`). |
| `TransactionController` | `backend/src/Modules/Transactions/TransactionController.php` | `Boundary` | Tiếp nhận ghi nhận thu/chi, chuyển khoản nội bộ, đảo giao dịch và tỷ giá ngoại tệ. |
| `LedgerService` | `backend/src/Modules/Transactions/LedgerService.php` | `Control` | **Trái tim kế toán:** thực thi `executeIdempotently()` (`BR13`), khóa cặp ví `ID ASC` (`BR05`), cân bằng $\sum \text{Debit} = \sum \text{Credit}$ bằng `BCMath` (`BR01, BR03`) và đảo bút toán `Reversal` (`BR06`). |
| `ExchangeRateService` & `VietcombankRateProvider` | `backend/src/Modules/Transactions/*.php` | `Control` | Đồng bộ tỷ giá ngoại tệ và chốt cứng `fx_rate_snapshot` tại thời điểm giao dịch (`BR04`). |
| `LedgerDAO` & `CategoryDAO` | `backend/src/Modules/Transactions/{LedgerDAO,CategoryDAO}.php` | `DataAccess` | Ghi nguyên tử `financial_transactions`, `ledger_entries`, `idempotency_keys` và tài khoản sổ cái `ledger_accounts`. |

#### 4.1.3.2. Trụ cột Core 2 — Kiểm soát Ngân sách Tháng & Cảnh báo (`Modules/Budgets/`)
| Lớp / Mô-đun Vật lý | Đường dẫn trong `source/` | Tầng `BCE+D` | Trách nhiệm Kỹ thuật Cốt lõi |
| :--- | :--- | :---: | :--- |
| `BudgetController` | `backend/src/Modules/Budgets/BudgetController.php` | `Boundary` | Phục vụ 5 endpoints quản lý và tổng hợp hạn mức ngân sách theo kỳ `YYYY-MM`. |
| `BudgetService` & `BudgetDAO` | `backend/src/Modules/Budgets/{BudgetService,BudgetDAO}.php` | `Control / DAO` | Tính chi tiêu ròng `NetSpend` (`BR07`) và vận hành máy trạng thái `Jump-Over-Yellow` (`80%/100%`, bật kép `notified_80, notified_100` kèm `dedup_key` theo `BR08`). |

#### 4.1.3.3. Trụ cột Core 3 — Tín dụng Vi mô & Tách Gốc – Lãi (`Modules/Loans/`)
| Lớp / Mô-đun Vật lý | Đường dẫn trong `source/` | Tầng `BCE+D` | Trách nhiệm Kỹ thuật Cốt lõi |
| :--- | :--- | :---: | :--- |
| `LoanController` | `backend/src/Modules/Loans/LoanController.php` | `Boundary` | Phục vụ 4 endpoints hợp đồng vay/cho vay và ghi nhận thanh toán kỳ nợ. |
| `LoanService` & `LoanDAO` | `backend/src/Modules/Loans/{LoanService,LoanDAO}.php` | `Control / DAO` | Sinh lịch trả nợ, giải ngân đối ứng Tài sản $\leftrightarrow$ Công nợ và bóc tách thanh toán thành `LOAN_PAYMENT` (giảm gốc) + `EXPENSE`/`INCOME` (lãi/phí theo `BR17`). |

#### 4.1.3.4. Trụ cột Core 4 — Vàng Tích lũy `WAC` & Phân tích Tài sản ròng (`Modules/Wealth/`)
| Lớp / Mô-đun Vật lý | Đường dẫn trong `source/` | Tầng `BCE+D` | Trách nhiệm Kỹ thuật Cốt lõi |
| :--- | :--- | :---: | :--- |
| `GoldController`, `GoldAssetService`, `GoldHoldingDAO` | `backend/src/Modules/Wealth/Gold*.php` | `B / C / D` | Quản lý khối lượng vàng `DECIMAL(18,4)`, tính giá vốn bình quân gia quyền `WAC` khi mua và hạch toán lãi/lỗ thực hiện khi bán (`BR15`). |
| `AnalyticsDashboardController`, `NetWorthAnalyticsService`, `NetWorthSnapshotDAO` | `backend/src/Modules/Wealth/{Analytics*,NetWorth*}.php` | `B / C / D` | Tổng hợp thời gian thực $\text{Net Worth} = \text{Assets} - \text{Liabilities}$ (`BR16`), bảo vệ `Saving Rate` khi `Income <= 0` (`BR18`) và lưu chuỗi lịch sử 6 tháng. |

#### 4.1.3.5. Bảng Điều hướng Thành phần của 6 Phân hệ Bổ trợ
| Thư mục Module | Các Lớp PHP Thành phần | Số lớp | Đặc tả Chi tiết |
| :--- | :--- | :---: | :--- |
| `src/Modules/Auth/` | `AuthController`, `AuthService`, `UserDAO` | `3` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| `src/Modules/Recurring/` | `RecurringController`, `RecurringService`, `RecurringWorker`, `RecurringRuleDAO` | `4` | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| `src/Modules/Goals/` | `GoalController`, `GoalService`, `FinancialGoalDAO` | `3` | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| `src/Modules/Reports/` | `ReportController`, `ReconciliationService`, `ExportService`, `ReportDAO` | `4` | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| `src/Modules/{Notifications,Admin,Privacy}/` | `Notification*` (3), `Admin*` + `AuditLogDAO` (4), `PrivacyController` + `AccountDataExportService` (2) | `9` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

### 4.1.4. Cấu Trúc Thư Mục Triển Khai Vật Lý Rút Gọn (`source/`)

```text
source/
├── app.html, index.html, router.php         # Shell giao diện SPA, Landing page & Dev Router
├── database/                                # 32 tệp SQL Migrations (001_users.sql -> 032_account_closure.sql)
├── frontend/
│   ├── css/                                 # base.css, app.css, responsive.css (hỗ trợ Dark/Light Mode)
│   ├── views/                               # 16 HTML templates độc lập theo từng màn hình nghiệp vụ
│   └── js/                                  # ES6+ Modules: data/live-data.js, app/*.js (UI logic), theme-*.js
├── backend/
│   ├── public/index.php                     # Front Controller duy nhất đăng ký 63 RESTful API routes
│   ├── bin/                                 # CLI Workers (setup, process_recurring, daily_snapshot, mail)
│   ├── src/Core/                            # 10 lớp hạ tầng kỹ thuật dùng chung
│   ├── src/Modules/                         # 12 thư mục phân hệ nghiệp vụ (44 lớp BCE+D)
│   └── tests/                               # Bộ kiểm thử PHP tự động (run_tests, wealth_goals_test, privacy_test)
└── tests/                                   # Bộ kiểm thử tích hợp giao diện PyTest Chrome E2E (FR12, FR13)
```

---

## 4.2. Thiết kế Cơ sở Dữ liệu Vật lý `MySQL InnoDB` Trọng tâm (`29 Bảng`)

### 4.2.1. Quy Ước Kỹ Nghệ & Độ Chính Xác Số Học Tài Chính (`BR03`)

1. **Khóa chính & Toàn vẹn tham chiếu:** Sử dụng `BIGINT UNSIGNED AUTO_INCREMENT` (trừ bảng phiên/rọ giới hạn dùng khóa băm `CHAR(64)`); các bảng chứng từ kế toán cốt lõi áp dụng `ON DELETE RESTRICT` để ngăn chặn tuyệt đối việc xóa mồ côi lịch sử sổ cái (`BR02, BR06`).
2. **Kiểu dữ liệu thập phân chính xác tuyệt đối (Loại trừ 100% sai số `FLOAT`/`DOUBLE`):**
   - **Số tiền & Số dư (`amount`, `cached_balance`, `principal_remaining`):** `DECIMAL(24,8)` (tính toán qua `BCMath scale=8`).
   - **Tỷ giá ngoại tệ (`rate`, `fx_rate_snapshot`):** `DECIMAL(24,10)` (`BCMath scale=10`).
   - **Khối lượng vàng tích lũy (`quantity_chi`):** `DECIMAL(18,4)` (chính xác tới `0.0001` chỉ vàng).
3. **Chỉ mục chống trùng lặp nghiệp vụ (`Unique Constraints`):** Khóa cứng ngay tại tầng CSDL cho `uk_idempotency(user_id, request_key)`, `uk_budget_month(user_id, category_id, budget_month)`, `uk_recurring_once(recurring_schedule_id, due_date)` và `uk_notification_dedup(user_id, dedup_key)`.

---

### 4.2.2. Sơ Đồ Thực Thể – Mối Quan Hệ Trọng Tâm (`ERD00` & `ERD01`)

#### 4.2.2.1. Lược đồ Thực thể Trọng tâm Tổng quan (`ERD00` — Sổ cái Kép, Ngân sách & Tài sản)
![ERD00 Core Overview](../02_elaboration/database_design/erd00_core_overview.png)

#### 4.2.2.2. Lược đồ Vật lý Chi tiết Đa tiền tệ, `Idempotency`, Tín dụng Vi mô & Vàng `WAC` (`ERD01`)
![ERD01 Core Wealth & Loans](../02_elaboration/database_design/erd01_core_wealth_loans.png)

---

### 4.2.3. Từ Điển Dữ Liệu Chi Tiết của 13 Bảng Thuộc 4 Trụ Cột Core

#### 4.2.3.1. Cụm Core 1 — Ví, Hệ thống Tài khoản Sổ cái, Giao dịch, Tỷ giá & `Idempotency` (6 Bảng)

##### 1. Bảng `wallets` (`006_wallets.sql`) — Nguồn tiền đa tiền tệ
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `user_id` | `BIGINT UNSIGNED` | `PK`, `FK` | Thuộc sở hữu `users(id)` (`ON DELETE RESTRICT`); tên ví duy nhất theo `uk_wallet_user_name`. |
| `wallet_type`, `currency` | `ENUM(...)`, `CHAR(3)` | — | `CASH, BANK, E_WALLET, SAVINGS, CREDIT`; mã tiền ISO 4217 (`VND, USD, EUR`). |
| `cached_balance` | `DECIMAL(24,8)` | — | Số dư sổ sách hiện hành, khóa bằng `SELECT ... FOR UPDATE` khi ghi sổ (`BR12`). |
| `earmarked_balance` | `DECIMAL(24,8)` | — | Số dư đang phong tỏa cho mục tiêu tiết kiệm; khả dụng $\text{cached} - \text{earmarked}$ (`BR04, BR10`). |
| `status` | `ENUM('ACTIVE','ARCHIVED')` | `idx_wallet_user_status` | Cấm xóa vật lý khi đã phát sinh bút toán (`BR02`). |

##### 2. Bảng `ledger_accounts` (`009_ledger_accounts.sql`) — Danh mục tài khoản kế toán 5 nhóm
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `user_id`, `wallet_id` | `BIGINT UNSIGNED` | `PK`, `FK` | Liên kết người dùng và ví vật lý (nếu là tài khoản ví). |
| `code` | `VARCHAR(90)` | `uk_ledger_account` | Mã định danh duy nhất theo user (`WAL_1`, `EQUITY_OPENING`, `EQUITY_SYSTEM_RECON`...). |
| `account_type` | `ENUM(...)` | — | 5 nhóm chuẩn COA: `ASSET, LIABILITY, EQUITY, INCOME, EXPENSE` (`BR02`). |

##### 3. Bảng `financial_transactions` (`010_financial_transactions.sql`) — Chứng từ kế toán gốc
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `user_id`, `category_id` | `BIGINT UNSIGNED` | `PK`, `FK` | `idx_tx_user_date(user_id, occurred_on)` tối ưu lọc báo cáo & ngân sách tháng. |
| `transaction_type` | `ENUM(...)` | — | `INCOME, EXPENSE, TRANSFER, LOAN_DISBURSEMENT, LOAN_PAYMENT, GOLD_PURCHASE, GOLD_SALE, OTHER`. |
| `status` | `ENUM('DRAFT','POSTED','REVERSED')` | — | `DRAFT` chưa sinh dòng sổ cái (`BR14`); `POSTED` bất biến (`BR06`). |
| `amount`, `currency` | `DECIMAL(24,8)`, `CHAR(3)` | `CHECK > 0` | Giá trị nguyên tệ dương tuyệt đối (`BR01, BR03`). |
| `fx_rate_snapshot` | `DECIMAL(24,10)` | — | Lát cắt tỷ giá cố định tại thời điểm giao dịch (`BR04`). |
| `original_transaction_id` | `BIGINT UNSIGNED NULL` | `FK` | Trỏ về chứng từ gốc bị đảo bút toán (`ON DELETE RESTRICT`, `BR06`). |

##### 4. Bảng `ledger_entries` (`011_ledger_entries.sql`) — Dòng bút toán kép Nợ / Có bất biến
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `transaction_id`, `ledger_account_id` | `BIGINT UNSIGNED` | `PK`, `FK` | Gắn chặt với chứng từ và tài khoản kế toán (`ON DELETE RESTRICT`). |
| `entry_side` | `ENUM('DEBIT','CREDIT')` | `idx_ledger_tx` | Chiều hạch toán; tổng `DEBIT` cơ sở == tổng `CREDIT` cơ sở trên từng `transaction_id` (`BR01`). |
| `amount_original`, `amount_base` | `DECIMAL(24,8)` | `CHECK > 0` | Số tiền nguyên tệ và số tiền quy đổi sang `base_currency` theo `fx_rate_snapshot`. |

##### 5. Bảng `idempotency_keys` (`012_idempotency_keys.sql`) & 6. Bảng `exchange_rates` (`021_exchange_rates.sql`)
- **`idempotency_keys`:** `uk_idempotency(user_id, request_key CHAR(36))`, `request_hash CHAR(64)` (`SHA-256`), `transaction_id`, `result_code`, `response_json` — chống trừ tiền đúp trong TTL 24h (`BR13`).
- **`exchange_rates`:** `from_currency CHAR(3)`, `to_currency CHAR(3)`, `rate DECIMAL(24,10) CHECK > 0`, `effective_at DATETIME`, `provider VARCHAR(100)` (`idx_rate_pair_date`).

---

#### 4.2.3.2. Cụm Core 2 — Ngân sách Chi tiêu Tháng (`013_budgets.sql` — 1 Bảng)

##### 7. Bảng `budgets`
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `user_id`, `category_id` | `BIGINT UNSIGNED` | `PK`, `FK` | Khóa duy nhất `uk_budget_month(user_id, category_id, budget_month)` (`BR07`). |
| `budget_month` | `DATE` | `uk_budget_month` | Quy ước ngày đầu tháng (`YYYY-MM-01`). |
| `limit_amount`, `spent_amount` | `DECIMAL(24,8)` | `CHECK > 0` | Hạn mức trần ($>0$) và chi tiêu ròng lũy kế trong kỳ. |
| `alert_level` | `ENUM('NORMAL','YELLOW_80','RED_100')` | — | Trạng thái màu cảnh báo hiện tại (`BR08`). |
| `is_yellow_sent`, `is_red_sent` | `BOOLEAN` | — | Bộ cờ máy trạng thái `Jump-Over-Yellow` chống phát trùng/phát bù cảnh báo (`BR08`). |

---

#### 4.2.3.3. Cụm Core 3 — Tín dụng Vi mô & Lịch Trả nợ (`016–018` — 3 Bảng)

##### 8. Bảng `micro_loans`, 9. `loan_repayment_schedules` & 10. `loan_payments`
| Tên Bảng | Các Cột Dữ liệu & Khóa Trọng tâm | Ràng buộc Nghiệp vụ (`BR17`) |
| :--- | :--- | :--- |
| **`micro_loans`** | `id PK`, `user_id FK`, `wallet_id FK`, `loan_direction ENUM('BORROWED','LENT')`, `principal_original DECIMAL(24,8)`, `principal_remaining DECIMAL(24,8)`, `interest_rate_year DECIMAL(8,4)`, `term_months`, `next_due_date`, `status ENUM('ACTIVE','PAID_OFF','DEFAULTED')` | `principal_original > 0`, `principal_remaining >= 0`; tự chuyển `PAID_OFF` khi dư gốc bằng `0`. |
| **`loan_repayment_schedules`** | `id PK`, `loan_id FK`, `period_number`, `due_date`, `principal_due`, `interest_due`, `principal_paid`, `interest_paid`, `status ENUM('PENDING','PARTIAL','PAID','OVERDUE')` | Bảng phân kỳ gốc/lãi dự kiến và tiến độ thực trả từng kỳ. |
| **`loan_payments`** | `id PK`, `loan_id FK`, `transaction_id FK`, `principal_amount DECIMAL(24,8)`, `interest_fee_amount DECIMAL(24,8)`, `paid_on DATE` | Lưu tách bạch tuyệt đối phần trả gốc (`principal_amount`) và phần lãi/phí (`interest_fee_amount`). |

---

#### 4.2.3.4. Cụm Core 4 — Danh mục Vàng `WAC` & Lịch sử `Net Worth` (`019, 020, 024, 030` — 3 Bảng)

##### 11. Bảng `gold_assets`, 12. `gold_transactions` & 13. `net_worth_snapshots`
| Tên Bảng | Các Cột Dữ liệu & Khóa Trọng tâm | Ràng buộc Nghiệp vụ (`BR15, BR16`) |
| :--- | :--- | :--- |
| **`gold_assets`** | `id PK`, `user_id FK`, `gold_type ENUM('RING_9999','SJC_BAR','GOLD_24K')`, `quantity_chi DECIMAL(18,4)`, `total_cost_basis DECIMAL(24,8)`, `weighted_avg_cost DECIMAL(24,8)`, `valuation_per_chi DECIMAL(24,8)`, `status ENUM('HELD','LIQUIDATED')` | Lưu khối lượng chính xác đến `0.0001` chỉ và đơn giá vốn bình quân gia quyền `WAC`. |
| **`gold_transactions`** | `id PK`, `gold_asset_id FK`, `user_id FK`, `wallet_id FK`, `transaction_type ENUM('BUY','SELL','REVALUATION')`, `quantity_chi DECIMAL(18,4)`, `unit_price DECIMAL(24,8)`, `total_amount DECIMAL(24,8)`, `occurred_on` | Nhật ký kiểm toán mọi lần mua thêm, bán thanh lý hoặc định giá lại thị trường. |
| **`net_worth_snapshots`** | `id PK`, `user_id FK`, `snapshot_date DATE` (`uk_snapshot_day`), `total_assets DECIMAL(24,8)`, `total_liabilities DECIMAL(24,8)`, `net_worth DECIMAL(24,8)`, `breakdown_json JSON` | Ảnh chụp bất biến cuối ngày (`SYS03`) phục vụ biểu đồ xu hướng Tài sản ròng 6 tháng. |

---

### 4.2.4. Bảng Điều Hướng Từ Điển 16 Bảng Thuộc 6 Phân Hệ Bổ Trợ (`05_appendices/`)

| Cụm Sơ đồ ERD | Danh sách 16 Bảng Vật lý Bổ trợ (`Migrations`) | Nơi Đặc tả Chi tiết |
| :---: | :--- | :--- |
| **`erd_app_a_auth`** | `users` (`001, 032`), `auth_sessions` (`002`), `registration_emails` (`002`), `password_reset_tokens` (`003`), `auth_rate_limits` (`004`), `security_audit_logs` (`005`) | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **`erd_app_b_categories_recurring`** | `categories` (`007, 031`), `recurring_schedules` (`014`), `recurring_executions` (`015`) | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **`erd_app_c_goals`** | `financial_goals` (`022`), `goal_allocations` (`023, 029`) | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| **`erd_app_de_audit_admin`** | `export_audit_logs` (`028`) | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| **`erd_app_de_audit_admin`** | `default_categories` (`008`), `notifications` (`025`), `system_config` (`026`), `admin_audit_logs` (`027`) | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 4.3. Thiết kế Hợp đồng Giao tiếp `RESTful API` Trọng tâm (`63 Endpoints`)

### 4.3.1. Quy Chuẩn Giao Thức, Bảo Mật Biên & Khung Phản Hồi (`Uniform JSON Envelope`)

#### 4.3.1.1. Headers Bắt buộc & Bảo vệ Chống Giả mạo / Trùng lặp
| Header | Phạm vi áp dụng | Cơ chế Kiểm soát Thực tế trong `public/index.php` & `LedgerService` |
| :--- | :--- | :--- |
| `Cookie: wf_access=...` *(hoặc Bearer)* | Toàn bộ API bảo vệ | Cookie `HttpOnly` xác thực phiên sống qua `AuthService::authenticate()` & `AuthContext`. |
| `Content-Type: application/json` | `POST`, `PUT` | Bắt buộc khớp `application/json`; sai định dạng bị chặn ngay với `415 INVALID_CONTENT_TYPE`. |
| `X-WealthFlow: 1` + `Origin` | `POST`, `PUT`, `DELETE` | Hàm `validateSameOriginRequest()` kiểm tra `X-WealthFlow == '1'`, `Origin` và `Sec-Fetch-Site` chống tấn công CSRF (`403 CSRF_REJECTED`). |
| `Idempotency-Key: <UUIDv4>` | Ghi sổ / Chuyển ví / Đảo sổ / Vay | Đối chiếu `(user_id, request_key)` + băm `SHA-256` payload (`BR13`): gửi lặp cùng payload trả lại kết quả cũ; khác payload trả `409 IDEMPOTENCY_CONFLICT`. |

#### 4.3.1.2. Cấu trúc JSON Envelope Đồng nhất (`JsonResponse`) & Quy chuẩn Mã Lỗi
- **Thành công (`200 OK` / `201 Created`):** `{ "success": true, "data": { ... } }`
- **Thất bại (`4xx` / `5xx`):** `{ "success": false, "error": { "code": "...", "message": "Thông báo tiếng Việt rõ nghĩa", "fields": { ... } } }`
- **Bảng ánh xạ mã HTTP cốt lõi:** `400/422` (vi phạm miền dữ liệu hoặc thiếu số dư khả dụng `BR04`), `401` (`UNAUTHENTICATED` / `INVALID_CREDENTIALS`), `403` (`ACCOUNT_LOCKED`, `ACCOUNT_CLOSED`, `CSRF_REJECTED`, hoặc `ADMIN` gọi API cá nhân `BR11`), `404` (không tồn tại hoặc khác chủ sở hữu chống IDOR `BR11`), `409` (trùng email/tên ví/ngân sách tháng hoặc lệch payload `Idempotency-Key`), `429` (vượt ngưỡng `auth_rate_limits`), `503` (`SERVICE_UNAVAILABLE`).

---

### 4.3.2. Phân Bổ Toàn Cảnh 63 Endpoints Thực Tế (`public/index.php`)

- **Hạ tầng kiểm tra sức khỏe (2 endpoints):** `GET /health`, `GET /features`.
- **4 Cụm Trụ cột Core (28 endpoints — Đặc tả chi tiết tại Mục 3 dưới đây):** `/wallets` (8), `/exchange-rates` (3), `/transactions` (5), `/budgets` (5), `/loans` (4), `/gold` (5 — gộp chung nhóm Core 4 với `/analytics` 3 = **33 endpoints Core**).
- **6 Cụm Phân hệ Bổ trợ (28 endpoints — Đặc tả tại `05_appendices/`):** `/auth` (9), `/categories` (4), `/recurring` (5), `/notifications` (3), `/goals` (8), `/reports` (3), `/privacy` (1), `/admin` (13) *(tổng cộng đúng **63 routes** trên `Router`)*.

---

### 4.3.3. Đặc Tả Hợp Đồng Chi Tiết của 4 Cụm API Trụ Cột Core

#### 4.3.3.1. Cụm Core 1A — Quản lý Ví Đa tiền tệ & Tỷ giá Ngoại tệ (`/wallets`, `/exchange-rates`)
| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC02`) | Payload Đầu vào / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /wallets` | Liệt kê danh sách ví của `userId` kèm số dư nguyên tệ, `earmarkedBalance` và tổng quy đổi `VND`. | `200`: `{ wallets: [...], totalBalanceBase }` |
| `POST /wallets` | Tạo ví mới; nếu `initialBalance > 0` tự động sinh giao dịch mở sổ đối ứng `EQUITY_OPENING` (`BR01, BR02`). | Body: `{ name, walletType, currency, initialBalance }` -> `201` |
| `GET /wallets/{id}` | Xem chi tiết thông số ví (trả `404` nếu ví thuộc người dùng khác theo `BR11`). | `200`: `{ wallet: {...} }` |
| `GET /wallets/{id}/history` | Truy vấn dòng biến động số dư lịch sử của ví (`limit, offset`). | `200`: `{ items: [...] }` |
| `PUT /wallets/{id}` | Cập nhật tên hiển thị / màu sắc / biểu tượng ví (cấm ghi đè trực tiếp cột `cached_balance`). | Body: `{ name, iconKey, colorKey }` -> `200` |
| `POST /wallets/{id}/adjustments` | Điều chỉnh kiểm kê thực tế bắt buộc kèm `reason`, sinh bút toán kép đối ứng `EQUITY_SYSTEM_RECON` (`BR02`). | Body: `{ newBalance, reason }` -> `200` |
| `POST /wallets/{id}/archive` & `DELETE /wallets/{id}` | Lưu trữ mềm `ARCHIVED` khi `cached_balance == 0` và không còn lịch định kỳ `ACTIVE` (hoặc xóa nếu ví mới tinh chưa có bút toán). | `200` · Còn số dư/lịch định kỳ: `400/422` |
| `GET /exchange-rates`, `POST /exchange-rates`, `POST /exchange-rates/sync` | Tra cứu bảng tỷ giá hiện hành, ghi nhận tỷ giá tham chiếu hoặc đồng bộ trực tiếp từ `VietcombankRateProvider` (`BR04`). | `200/201`: `{ rates: [...] }` |

---

#### 4.3.3.2. Cụm Core 1B — Giao dịch Thu/Chi, Chuyển khoản `Lock ASC` & Đảo Bút toán (`/transactions`)
| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC03, UC04`) | Payload Đầu vào / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /transactions` | Lọc phân trang lịch sử chứng từ theo `from, to, walletId, categoryId, type, page, limit`. | `200`: `{ transactions: [...], pagination }` |
| `GET /transactions/{id}` | Xem chi tiết chứng từ kèm mảng dòng bút toán kép Nợ/Có (`ledger_entries`) và `fxRateSnapshot`. | `200`: `{ transaction, entries: [...] }` |
| `POST /transactions` | Ghi nhận `INCOME` hoặc `EXPENSE` với `Idempotency-Key` (`BR13`), khóa ví `FOR UPDATE` (`BR12`), kiểm tra khả dụng (`BR04`), cân bằng Nợ/Có bằng `BCMath` (`BR01`) và kích hoạt đánh giá ngân sách `SYS02`. | Body: `{ walletId, categoryId, type, amount, occurredOn, description }` -> `201`: `{ transactionId, newWalletBalance, budgetStatus }` |
| `POST /transactions/transfer` | Chuyển tiền nội bộ giữa `fromWalletId != toWalletId`, khóa 2 ví theo thứ tự `min(id) -> max(id)` chống Deadlock (`BR05`), quy đổi `FX Snapshot` nếu khác tiền tệ. | Body: `{ fromWalletId, toWalletId, amount, occurredOn, description }` -> `201` |
| `POST /transactions/{id}/reverse` | Đảo chứng từ `POSTED` bất biến (`BR06`): sinh chứng từ đảo ngược chiều `DEBIT <-> CREDIT` gắn `original_transaction_id`, khôi phục ví và cập nhật lại `NetSpend` ngân sách. | Body: `{ reason }` -> `200`: `{ reversalTransactionId }` · Đã đảo trước đó: `422` |

---

#### 4.3.3.3. Cụm Core 2 — Thiết lập Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow` (`/budgets`)
| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC05, SYS02`) | Payload Đầu vào / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /budgets?month=YYYY-MM` | Danh sách hạn mức ngân sách tháng kèm `spentAmount`, `remainingAmount`, `usagePercent` và `alertLevel` (`GREEN / YELLOW / RED`). | `200`: `{ month, budgets: [...] }` |
| `GET /budgets/summary?month=YYYY-MM` | Tổng hợp toàn bộ trần ngân sách, tổng đã chi, số danh mục cảnh báo Vàng (`>=80%`) và vượt trần Đỏ (`>=100%`). | `200`: `{ totalBudgetLimit, totalSpent, overBudgetCount, warningCount }` |
| `POST /budgets` | Tạo hạn mức tháng (`limitAmount > 0`) cho danh mục `EXPENSE` (`BR07`); khôi phục nếu từng `ARCHIVED`, trả `409` nếu đã `ACTIVE`. | Body: `{ categoryId, month, limitAmount }` -> `201` |
| `PUT /budgets/{id}` & `DELETE /budgets/{id}` | Điều chỉnh `limitAmount` (tính lại ngay mức cảnh báo `BR08`) hoặc chuyển ngân sách sang trạng thái lưu trữ `ARCHIVED`. | `200 OK` |

---

#### 4.3.3.4. Cụm Core 3 — Hợp đồng Tín dụng Vi mô & Thanh toán Tách Gốc – Lãi (`/loans`)
| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC07, BR17`) | Payload Đầu vào / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /loans` | Liệt kê hợp đồng `BORROWED` (Đi vay) & `LENT` (Cho vay) kèm tổng dư nợ gốc phải trả / phải thu còn lại. | `200`: `{ loans: [...], summary }` |
| `POST /loans` | Khởi tạo hợp đồng kèm lịch phân kỳ `loan_repayment_schedules`; nếu giải ngân vào ví thì hạch toán `ASSET <-> LIABILITY/RECEIVABLE` (**không ghi vào `INCOME`/`EXPENSE`**). | Body: `{ title, partnerName, loanDirection, walletId, principalOriginal, interestRateYear, termMonths, startDate }` -> `201` |
| `GET /loans/{id}` | Xem chi tiết hợp đồng, bảng lịch phân kỳ (`schedules`) và lịch sử các đợt thanh toán (`payments`). | `200`: `{ loan, schedules, payments }` |
| `POST /loans/{id}/payments` | Thanh toán kỳ nợ tách bạch nguyên tử: `principalAmount` (`<= principal_remaining`, giảm gốc qua `LOAN_PAYMENT`) và `interestFeeAmount` (`EXPENSE` hoặc `INCOME`); tự đóng sang `PAID_OFF` khi dư gốc về `0`. | Body: `{ walletId, principalAmount, interestFeeAmount, paidOn, categoryId }` -> `200` |

---

#### 4.3.3.5. Cụm Core 4 — Danh mục Vàng `WAC` & Phân tích Tài sản ròng (`/gold`, `/analytics`)
| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC08, UC11`) | Payload Đầu vào / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /gold` & `GET /gold/{id}` | Danh sách và chi tiết các loại vàng nắm giữ (`RING_9999, SJC_BAR, GOLD_24K`), khối lượng chỉ, giá vốn `WAC`, thị giá và lãi/lỗ tạm tính. | `200`: `{ holdings: [...], summary }` |
| `POST /gold/transactions` | Ghi nhận mua vàng (`BUY` -> tính lại giá vốn bình quân gia quyền `WAC` theo `BR15`) hoặc bán vàng (`SELL` -> kiểm tra `<= quantity_chi`, hạch toán lãi/lỗ thực hiện). | Body: `{ walletId, goldType, actionType, quantityChi, unitPrice, occurredOn }` -> `201` |
| `POST /gold/{id}/revalue` & `POST /gold/{id}/liquidate` | Cập nhật đơn giá thị trường mới nhất (`valuation_per_chi`) hoặc tất toán bán toàn bộ lượng vàng đang nắm giữ về ví. | `200 OK` |
| `GET /analytics/net-worth` | Tổng hợp thời gian thực $\text{Net Worth} = \text{Total Assets} - \text{Total Liabilities}$ (`BR16`, không cộng trùng `Goals`), dòng tiền thuần và `Saving Rate` (`"N/A"` khi `Income <= 0` theo `BR18`). | `200`: `{ netWorth, assets, liabilities, cashFlow, savingRate }` |
| `GET /analytics/net-worth/history` & `GET /analytics/expenses` | Chuỗi điểm dữ liệu `net_worth_snapshots` theo thời gian (`SYS03`) và cơ cấu chi tiêu phân nhóm / xu hướng 6 tháng gần nhất. | `200`: `{ series: [...], categories: [...] }` |

---

### 4.3.4. Bảng Điều Hướng Hợp Đồng API của 6 Phân Hệ Bổ Trợ (`05_appendices/`)

| Nhóm Đường dẫn | Số Routes | Các Endpoints Đăng ký trong `public/index.php` | Tài liệu Đặc tả |
| :--- | :---: | :--- | :--- |
| `/auth/*` | `8` *(+1 đóng TK)* | `me, register, login, refresh, logout, change-password, password/forgot, password/reset` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| `/categories/*` & `/recurring/*` | `4 + 5` | CRUD + lưu trữ danh mục; tạo, tạm dừng (`pause`), tiếp tục (`resume`), xóa lịch định kỳ | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| `/goals/*` | `8` | `list, create, show, update, deposit, withdraw, complete, delete` | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| `/reports/*` | `3` | `reconcile, trial-balance, export/csv` (`UTF-8 BOM` + chống `OWASP Formula Injection`) | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| `/notifications/*`, `/admin/*`, `/privacy/*` | `3 + 13 + 2` | Hộp thư thông báo; quản trị danh mục mẫu, cấu hình, `Broadcast`, khóa/mở khóa user, `audit-logs`; xuất JSON & `close-account` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

# CHƯƠNG 5. HIỆN THỰC HÓA HỆ THỐNG VÀ KIỂM THỬ NGHIỆM THU TỰ ĐỘNG

## 5.1. Quy chuẩn Kỹ nghệ Hiện thực Mã nguồn `PHP 8.2+` Thuần & `BCMath`

### 5.1.1. Năm Nguyên Tắc Kỹ Thuật Bất Biến Trong Mã Nguồn

1. **Kiểu tĩnh nghiêm ngặt & Không phụ thuộc ORM nặng:** 100% tệp PHP mở đầu bằng `declare(strict_types=1);` dưới namespace `WealthFlow\Core` hoặc `WealthFlow\Modules\<Module>`, nạp tự động chuẩn PSR-4 qua `bootstrap.php`.
2. **Tách lớp `BCE+D` một chiều tuyệt đối:**
   - `*Controller.php` (`Boundary`): Đọc `Request`, kiểm tra phiên qua `AuthContext`, gọi `*Service` và trả `JsonResponse`.
   - `*Service.php` (`Control`): Chứa toàn bộ 18 quy tắc `BR01–BR18`, tính toán `BCMath` và làm chủ ranh giới `PDO::beginTransaction() / commit() / rollBack()`.
   - `*DAO.php` (`DataAccess`): Chỉ thực thi câu lệnh SQL tham số hóa (`PDO::ATTR_EMULATE_PREPARES => false`) và khóa dòng `SELECT ... FOR UPDATE`.
3. **Số học tiền tệ chính xác bằng `BCMath` (`BR03`):** Tuyệt đối không dùng toán tử dấu phẩy động nhị phân cho số dư sổ cái; mọi phép cộng/trừ/nhân/chia quy đổi dùng `bcadd`, `bcsub`, `bcmul`, `bcdiv`, `bccomp` khớp với `DECIMAL(24,8)` (tiền tệ), `DECIMAL(24,10)` (tỷ giá) và `DECIMAL(18,4)` (chỉ vàng).
4. **An toàn Tương tranh (`ACID` + `Lock ASC` + `Idempotency`):** Khóa dòng bi quan trên ví trước khi kiểm tra số dư; khi chuyển tiền giữa 2 ví luôn khóa theo thứ tự `min($fromId, $toId)` rồi mới tới `max($fromId, $toId)` để triệt tiêu Deadlock vòng tròn (`BR05, BR12`).
5. **Phòng vệ Bảo mật Theo Thiết kế (`Security & Privacy by Design`):** Mọi truy vấn dữ liệu cá nhân đều gắn `WHERE id = ? AND user_id = ?` chống IDOR (`BR11`); mật khẩu băm `bcrypt (cost=12)` kèm hash giả cố định chống dò email qua thời gian phản hồi.

---

### 5.1.2. Các Mẫu Hiện Thực Chuẩn Trích Từ Mã Nguồn Thực Tế

#### 5.1.2.1. Kết nối `PDO` An toàn & Giả lập Kiểm thử Song hành (`Core/Database.php`)
Kết nối MySQL tắt hoàn toàn chế độ giả lập Prepared Statements để chặn tận gốc SQL Injection ở tầng giao thức, đồng thời ép múi giờ phiên về `+00:00` (UTC):

```php
$pdo = new PDO($dsn, $user, $password, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
]);
$pdo->exec("SET time_zone = '+00:00'");
```

#### 5.1.2.2. Giao dịch Nguyên tử Bọc Khóa Chống Trùng `Idempotency-Key` (`LedgerService.php`)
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

#### 5.1.2.3. Băm `bcrypt (cost=12)` & Chống Dò Danh Tính Timing Attack (`AuthService.php`)
Khi đăng nhập với một email không tồn tại, hệ thống vẫn chạy `password_verify()` trên một chuỗi băm `cost=12` cố định để giữ thời gian CPU đồng nhất, đồng thời kiểm tra rành mạch trạng thái đóng tài khoản (`closed_at`) và khóa vi phạm (`LOCKED`):

```php
$user = $this->userDao->findByEmail($email, true);
// Hash cost-12 cố định giữ thời gian phản hồi đồng nhất khi email không tồn tại
$hash = $user['password_hash'] ?? '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.';
$valid = strlen($password) <= 72 && !str_contains($password, "\0") && password_verify($password, $hash);
```

#### 5.1.2.4. Bảo vệ Same-Origin Chống CSRF & Khử Độc Xuất CSV (`index.php` & `ExportService.php`)
- **Chặn CSRF trên mọi lệnh ghi (`POST, PUT, DELETE`):** Yêu cầu đồng thời header tùy biến `HTTP_X_WEALTHFLOW === '1'`, khớp `Origin` với `APP_URL` và `Sec-Fetch-Site` hợp lệ trước khi định tuyến vào Controller.
- **Chống `OWASP CSV Formula Injection` (`BR13`):** Mọi chuỗi xuất ra tệp CSV nếu bắt đầu bằng `=, +, -, @, \t, \r` đều được tiền tố hóa bằng dấu nháy đơn `'` và đính kèm 3 byte `UTF-8 BOM` (`\xEF\xBB\xBF`) đầu tệp.

---

### 5.1.3. Quy Ước Đặt Tên, Frontend SPA & Quản Lý Phiên Bản Git

| Thành phần | Quy ước Chuẩn trong Kho Mã Nguồn | Ví dụ Thực tế |
| :--- | :--- | :--- |
| **Lớp PHP (`src/`)** | `PascalCase` kèm hậu tố vai trò (`*Controller`, `*Service`, `*DAO`, `*Worker`) | `LedgerService`, `LoanDAO`, `RecurringWorker` |
| **Phương thức & Biến PHP/JS** | `camelCase`; tham số và giá trị trả về khai báo kiểu tường minh | `checkIdempotency()`, `reconcileAllWallets()` |
| **Bảng & Cột SQL (`database/`)** | `snake_case`; tệp migration đánh số thứ tự tăng dần `NNN_ten_bang.sql` | `010_financial_transactions.sql`, `fx_rate_snapshot` |
| **Hằng số & Mã lỗi API** | `UPPER_SNAKE_CASE` tiếng Anh + thông điệp người dùng tiếng Việt có dấu | `INVALID_CREDENTIALS`, `CSRF_REJECTED` |
| **Frontend (`source/frontend/`)** | Tách biệt HTML Views (`views/*.html`), CSS thích ứng (`responsive.css`) và ES6 Modules (`js/data/live-data.js`, `js/app/*.js`, `theme-preference.js`) | Định dạng tiền tệ chuẩn `Intl.NumberFormat('vi-VN')` |
| **Quy trình Nhánh Git** | Nhánh tích hợp chính `main`, các nhánh phát triển thành viên/tính năng (`dev_*`, `feature/*`), bắt buộc vượt qua toàn bộ bộ test tự động trước khi merge | `170/170` ca kiểm thử tự động `PASS` |

---

## 5.2. Báo cáo Kiểm thử Tự động Đa tầng & Nghiệm thu Kỹ thuật (`170/170 PASS`)

### 5.2.1. Kiến Trúc Lưới Kiểm Thử Tự Động 3 Tầng (`Multi-Layer Verification Pyramid`)

Để đảm bảo độ chính xác kế toán tuyệt đối mà không phụ thuộc thủ công, dự án xây dựng 3 tầng kiểm thử tự động độc lập:
1. **Tầng 1 — Kiểm thử Đơn vị & Tích hợp Miền Nghiệp vụ (`PHP Domain & Integration Suites` — `121` tests):** Sử dụng lược đồ SQLite in-memory đồng cấu trúc qua `Database::initSqliteSchema()` để kiểm chứng cô lập từng giao dịch kế toán kép, khóa chống trùng, ngân sách, khoản vay, vàng `WAC`, mục tiêu `Earmarking` và quyền riêng tư.
2. **Tầng 2 — Kiểm thử Hợp đồng Giao tiếp (`Frontend–Backend Contract Smoke` — `10` tests):** Chạy bằng Node.js (`contract-smoke-test.mjs`) xác nhận cấu trúc DTO giữa tầng `live-data.js` phía trình duyệt và phản hồi JSON của các Controller PHP không bị lệch trường dữ liệu.
3. **Tầng 3 — Kiểm thử Trực quan Đầu-cuối trên Trình duyệt Thật (`PyTest Chrome Visual E2E` — `39` tests):** Tự động điều khiển trình duyệt Chrome kiểm tra trọn luồng từ giao diện người dùng xuống MySQL cho đối soát sổ cái, xuất CSV chống Formula Injection và quản trị `Broadcast`.

---

### 5.2.2. Bảng Thống Kê Kết Quả Thực Tế 6 Bộ Kiểm Thử (`170 / 170 PASS`)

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

### 5.2.3. Nghiệm Thu Các Kịch Bản Trọng Yếu Của 4 Trụ Cột Core

| Mã Ca Tiêu biểu | Trụ cột & Quy tắc | Tình huống Kiểm chứng Khắt khe | Kết quả Thực tế Đạt được |
| :---: | :---: | :--- | :--- |
| **`TC-CORE1-01`** | Core 1 (`BR01, BR06`) | Ghi chi tiêu, chuyển khoản khác ví rồi gọi đảo giao dịch (`reverse`) 2 lần liên tiếp. | Lần 1 sinh chứng từ `REVERSED` khôi phục đúng số dư ví; lần 2 bị chặn `422` chống đảo kép; $\sum \text{Debit} == \sum \text{Credit}$. |
| **`TC-CORE1-02`** | Core 1 (`BR13`) | Gửi lặp cùng `Idempotency-Key` với cùng payload vs. đổi số tiền khác. | Cùng payload trả kết quả cache không trừ tiền lần 2; khác payload ném ngay `409 Conflict`. |
| **`TC-CORE2-01`** | Core 2 (`BR07, BR08`) | Chi vọt một lần từ `0%` lên `105%` hạn mức ngân sách rồi đảo giao dịch về `85%`. | Chỉ phát đúng `01` cảnh báo Đỏ lúc vượt `100%` (khóa cả cờ Vàng & Đỏ), không phát bù cảnh báo Vàng sau khi đảo. |
| **`TC-CORE3-01`** | Core 3 (`BR17`) | Giải ngân khoản đi vay `5.000.000đ`, sau đó trả gốc `1.000.000đ` + lãi `50.000đ`. | Lúc giải ngân `Income = 0, Net Worth` không đổi; lúc trả nợ dư gốc còn `4.000.000đ` và tổng `Expense` tháng chỉ tăng đúng `50.000đ`. |
| **`TC-CORE4-01`** | Core 4 (`BR15, BR16, BR18`) | Mua 2 lô vàng khác giá, bán 1 phần, định giá lại thị trường khi `Income = 0` và có quỹ `Goal Earmark`. | Giá vốn `WAC` và lãi thực hiện tính chính xác đến `0.0001` chỉ; `Goal` không bị cộng trùng vào `Net Worth`; `Saving Rate` trả `"N/A"` không lỗi chia `0`. |

---

### 5.2.4. Lệnh Thực Thi Kiểm Chứng Nhanh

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

---

# CHƯƠNG 6. KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

## 6.1. Tổng kết Các Kết quả Đạt được của Đề tài

Sau quá trình thực hiện xuyên suốt 4 pha của tiến trình **Unified Process** (*Inception, Elaboration, Construction, Transition*), nhóm đồ án đã hoàn thành trọn vẹn mục tiêu phân tích, thiết kế và hiện thực hóa hệ thống **WealthFlow**, giải quyết triệt để các bài toán cốt lõi của quản trị tài chính cá nhân hiện đại:

1. **Chuẩn hóa Kiến trúc Tài liệu & Thiết kế Hướng Trọng tâm (`Core-First Architecture`):** Tách bạch rành mạch **4 Trụ cột Nghiệp vụ Cốt lõi** trong 6 chương chính và đóng gói đầy đủ **6 Phân hệ Bổ trợ** tại Phụ lục A–F, đi kèm bộ **41 sơ đồ kiến trúc, UML 2.5 và ERD** đồng bộ 100% với mã nguồn thực tế.
2. **Đảm bảo Độ chính xác Kế toán Tuyệt đối (`Zero Floating-Point Drift`):** Hiện thực thành công động cơ Sổ cái Kế toán Kép bất biến trên nền **54 lớp PHP 8.2+ thuần (`BCE+D`)** và **29 bảng MySQL `InnoDB`**, kết hợp `BCMath` (`DECIMAL(24,8)`), chốt tỷ giá `fx_rate_snapshot`, khóa dòng bi quan theo thứ tự `ID ASC` chống Deadlock và cơ chế đảo bút toán `Transaction Reversal`.
3. **Giải quyết Trọn vẹn các Nghiệp vụ Tài chính Đặc thù:** Vận hành chính xác máy trạng thái cảnh báo ngân sách `Jump-Over-Yellow` (`80%/100%` chống spam), hạch toán khoản vay vi mô hai chiều tách bạch Gốc – Lãi (`BR17`), tính giá vốn vàng tích lũy theo Bình quân Gia quyền `WAC` (`BR15`) và hợp nhất bảng cân đối `Net Worth` không cộng trùng quỹ mục tiêu (`BR10, BR16`).
4. **Kiểm chứng Chất lượng Tự động Đa tầng (`170 / 170 Tests PASS`):** Xây dựng thành công lưới kiểm thử tự động gồm `121` ca kiểm thử đơn vị/tích hợp miền PHP, `10` ca kiểm thử hợp đồng giao tiếp Node.js và `39` ca kiểm thử trực quan đầu-cuối trên trình duyệt Chrome (`PyTest E2E`), đạt tỷ lệ vượt qua tuyệt đối `100%`.

## 6.2. Hạn chế Thực tế của Hệ thống Hiện tại

1. **Nhập liệu giao dịch ngân hàng còn thủ công:** Hệ thống hiện chưa kết nối trực tiếp với cổng Open Banking hay nhận Webhook biến động số dư tự động từ ngân hàng thương mại để tự sinh bút toán thời gian thực.
2. **Trải nghiệm thiết bị di động mới dừng ở Responsive Web SPA:** Dù giao diện đã tương thích tốt 3 dải màn hình Mobile/Tablet/Desktop và chế độ Sáng/Tối, hệ thống chưa có ứng dụng gốc (Native Mobile App) hỗ trợ nhập liệu ngoại tuyến (`Offline-first`) hoặc thông báo đẩy cấp hệ điều hành (`Push Notification`).
3. **Phân tích dữ liệu hiện tập trung vào Thống kê Mô tả (`Descriptive Analytics`):** Các biểu đồ dòng tiền và `Net Worth` 6 tháng phản ánh dữ liệu thực tế đã xảy ra, chưa tích hợp mô hình học máy dự báo xu hướng thâm hụt thanh khoản trong tương lai hoặc quét hóa đơn tự động (`OCR`).

## 6.3. Định hướng Mở rộng và Phát triển trong Tương lai

Từ nền tảng kiến trúc `Modular Monolith BCE+D` tách lớp sạch và hệ thống `63` RESTful API đã chuẩn hóa, `WealthFlow` sẵn sàng mở rộng theo 4 hướng chiến lược:

1. **Tích hợp Cổng Open Banking & Tự động Đối soát Mã VietQR (`EMVCo`):** Bổ sung mô-đun kết nối chuẩn Open Banking và Webhook ngân hàng, cho phép tự động hạch toán thu/chi hoặc gạch nợ kỳ vay vi mô ngay khi phát sinh chuyển khoản thực tế.
2. **Phát triển Ứng dụng Di động Đa nền tảng (`Flutter` / `React Native`) & `Passkeys`:** Tái sử dụng trực tiếp tầng Backend RESTful API hiện có để xây dựng ứng dụng di động tích hợp xác thực sinh trắc học chuẩn `WebAuthn / Passkeys` và đồng bộ ngoại tuyến.
3. **Ứng dụng Trí tuệ Nhân tạo Dự báo Dòng tiền & Quét Hóa đơn (`OCR`):** Huấn luyện mô hình chuỗi thời gian trên bảng `financial_transactions` và `net_worth_snapshots` nhằm cảnh báo sớm nguy cơ thiếu hụt số dư trước kỳ trả nợ vay, đồng thời bóc tách tự động số tiền/danh mục từ ảnh chụp biên lai.
4. **Mở rộng Quản trị Tài chính Hộ Gia đình Đa thành viên (`Shared Family Wallets`):** Nâng cấp phân hệ Ví và Ngân sách để hỗ trợ sổ quỹ chung cho gia đình hoặc nhóm đồng sáng lập kèm quy trình phê duyệt giao dịch hai lớp (`Maker-Checker`).

---

# TÀI LIỆU THAM KHẢO

1. **[1]** Bộ Tài chính (2014). *Thông tư số 200/2014/TT-BTC hướng dẫn Chế độ kế toán Doanh nghiệp và nguyên tắc ghi sổ kép Nợ – Có*. Hà Nội.
2. **[2]** Quốc hội Nước CHXHCN Việt Nam (2015). *Luật Kế toán số 88/2015/QH13 (Điều 41 về bảo quản, lưu trữ bất biến chứng từ kế toán)*. Hà Nội.
3. **[3]** Chính phủ Nước CHXHCN Việt Nam (2023). *Nghị định số 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân (Quyền truy cập, xuất dữ liệu và đóng tài khoản của chủ thể dữ liệu)*. Hà Nội.
4. **[4]** Ngân hàng Nhà nước Việt Nam (2024). *Thông tư số 50/2024/TT-NHNN quy định về an toàn, bảo mật cho việc cung cấp dịch vụ trực tuyến trong ngành Ngân hàng*. Hà Nội.
5. **[5]** Ngô Trung Việt, Nguyễn Kim Ánh (2019). *Giáo trình Kỹ thuật Phần mềm (Software Engineering)*. Nhà xuất bản Đại học Quốc gia TP. Hồ Chí Minh.
6. **[6]** Jacobson, I., Booch, G., & Rumbaugh, J. (1999). *The Unified Software Development Process (Boundary–Control–Entity Architecture & Use-Case Driven Development)*. Addison-Wesley.
7. **[7]** Fowler, M. (2002). *Patterns of Enterprise Application Architecture (Accounting Patterns, Double-Entry Ledger, Service Layer, Data Access Object)*. Addison-Wesley Professional.
8. **[8]** Kleppmann, M. (2017). *Designing Data-Intensive Applications (ACID Transactions, Pessimistic Row-Level Locking & Idempotency)*. O'Reilly Media.
9. **[9]** IEEE Computer Society (2018). *IEEE Std 29148-2018: Systems and software engineering — Life cycle processes — Requirements engineering (SRS Standard)*. IEEE.
10. **[10]** ISO/IEC (2023). *ISO/IEC 25010:2023: Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model*. Geneva.
11. **[11]** Object Management Group — OMG (2017). *Unified Modeling Language (OMG UML) Specification, Version 2.5.1*. https://www.omg.org/spec/UML/2.5.1
12. **[12]** Jones, M., Bradley, J., & Sakimura, N. (2015). *RFC 7519: JSON Web Token (JWT)*. Internet Engineering Task Force (IETF). https://datatracker.ietf.org/doc/html/rfc7519
13. **[13]** OWASP Foundation (2024). *OWASP Cheat Sheet Series: Password Storage, REST Security, IDOR Prevention, and CSV Formula Injection Defense*. https://cheatsheetseries.owasp.org/
14. **[14]** Sommerville, I. (2016). *Software Engineering (10th Edition)*. Pearson Education.

---

# PHỤ LỤC A. PHÂN HỆ ĐỊNH DANH, XÁC THỰC BCRYPT VÀ QUẢN LÝ PHIÊN HYBRID JWT (`UC01`)

## A.1. Đặc tả Yêu cầu Chức năng & Kịch bản `UC01`

### A.1.1. Bảng Yêu cầu Chức năng Định danh & Kiểm soát Truy cập (`FR01` & `FR15`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Ràng buộc bảo mật | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR01.01** | Đăng ký tài khoản & Khóa tiền cơ sở | Chuẩn hóa email (`trim, lowercase`), kiểm tra duy nhất, băm mật khẩu bằng **`bcrypt (cost=12)`**, khởi tạo tài khoản `ACTIVE`, khóa cố định `base_currency` và sao chép bộ danh mục mẫu từ `default_categories`. | `201 Created` · Trùng email: `409 Conflict` |
| **FR01.02** | Đăng nhập Hybrid JWT & Chống dò danh tính | Kiểm tra giới hạn thử sai (`login_rate_limits`), đối sánh `password_verify` (kèm `DUMMY_PASSWORD_HASH` khi không tìm thấy email để chống *Timing Enumeration*). Cấp `Access Token` (`HS256`, TTL `15 phút`) và `Refresh Token` (`7 ngày`, Cookie `HttpOnly, SameSite=Lax`, lưu băm `SHA-256` trong `auth_sessions`). | `200 OK` · Sai thông tin: `401 Unauthorized` chung · Tài khoản `LOCKED`: `403 Forbidden` |
| **FR01.03** | Làm mới phiên & Đăng xuất an toàn | Xoay vòng hoặc kiểm tra hiệu lực `Refresh Token` trong `auth_sessions`; khi đăng xuất thì đánh dấu thu hồi phiên (`revoked_at = NOW()`) và xóa Cookie `HttpOnly`. | `200 OK` · Phiên hết hạn/thu hồi: `401 Unauthorized` |
| **FR01.04** | Đổi mật khẩu & Khôi phục qua OTP | Xác minh mật khẩu hiện tại (hoặc mã OTP 6 chữ số băm `SHA-256` có hạn 10 phút trong `password_reset_otps`), cập nhật hash `bcrypt` mới và thu hồi toàn bộ phiên cũ trên thiết bị khác. | `200 OK` · Sai mật khẩu cũ / OTP quá hạn: `400`/`422` |
| **FR15.01** | Thẩm định JWT & Chống giả mạo `userId` | Trích xuất `userId` và `role` trực tiếp từ chữ ký `HS256` của `Access Token`; tuyệt đối bỏ qua mọi `userId` do client tự truyền trong query/body. | Thiếu/sai chữ ký/hết hạn: `401 Unauthorized` |
| **FR15.02** | Chống tấn công IDOR & Cô lập `Admin` (`BR11`) | Mọi truy vấn tài nguyên cá nhân đều gắn `WHERE id = ? AND user_id = ?` (trả `404 Not Found` nếu không thuộc sở hữu); tài khoản `ADMIN` bị chặn `403 Forbidden` trước 100% API tài chính cá nhân. | Khác chủ sở hữu: `404` · `ADMIN` gọi API cá nhân: `403` |

### A.1.2. Đặc tả Kịch bản Use Case `UC01` — Đăng ký, Xác thực & Quản lý Phiên
- **Tác nhân:** Khách vãng lai (`A01-G`), Người dùng cá nhân (`A01`), Quản trị viên (`A02`).
- **Tiền điều kiện:** Kết nối HTTP/HTTPS hợp lệ; với đăng nhập, tài khoản ở trạng thái `ACTIVE` và chưa vượt ngưỡng khóa tạm `login_rate_limits`.
- **Hậu điều kiện:** Cấp cặp khóa phiên Hybrid JWT hợp lệ, ghi vết phiên trong `auth_sessions` và khởi tạo sẵn danh mục mặc định cho tài khoản mới.

| Bước / Nhánh | Luồng xử lý chi tiết |
| :---: | :--- |
| **Luồng chính (`B1–B5`)** | **B1:** Khách gửi thông tin đăng ký (`email`, `password`, `fullName`, `baseCurrency`). **B2:** `AuthService` kiểm tra chính sách mật khẩu ($\ge 8$ ký tự), băm `bcrypt (cost=12)`, tạo `users` và sao chép danh mục mẫu trong 1 giao dịch ACID. **B3:** Người dùng gửi yêu cầu đăng nhập. **B4:** Hệ thống kiểm tra `login_rate_limits`, xác thực `bcrypt`, kiểm tra trạng thái `ACTIVE`. **B5:** Cấp `Access Token` JSON + `Refresh Token` `HttpOnly Cookie` và lưu hash phiên vào `auth_sessions`. |
| **Luồng thay thế** | • **`AF01.01` (Làm mới phiên tự động):** Khi `Access Token` hết hạn 15 phút, client gọi `/api/auth/refresh` bằng Cookie `HttpOnly` để nhận token mới không gián đoạn thao tác.<br>• **`AF01.02` (Quên mật khẩu OTP):** Sinh mã OTP 6 số, lưu băm vào `password_reset_otps` (TTL 10 phút, giới hạn số lần nhập sai), gửi mail/file `.eml` và thu hồi toàn bộ phiên sau khi đặt lại mật khẩu.<br>• **`AF01.03` (Đổi mật khẩu / Đăng xuất):** Thu hồi tức thì bản ghi trong `auth_sessions` và xóa Cookie phiên. |
| **Luồng ngoại lệ** | • **`EF01.01` (`409`):** Email đã tồn tại.<br>• **`EF01.02` (`401`):** Sai email/mật khẩu — chạy `password_verify` trên `DUMMY_PASSWORD_HASH` để thời gian phản hồi đồng nhất, tăng bộ đếm `login_rate_limits`.<br>• **`EF01.03` (`429`):** Vượt ngưỡng thử đăng nhập sai liên tiếp — tạm khóa theo cửa sổ thời gian.<br>• **`EF01.04` (`403`):** Tài khoản đang ở trạng thái `LOCKED` hoặc đã `CLOSED`. |

---

## A.2. Mô hình hóa UML Phân hệ (`uc_app_a`, `ad_app_a`, `sq01`, `cd_app_a`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục A](../02_elaboration/uml_modeling/usecase_diagram/uc_app_a_auth.png)
- **Sơ đồ Hoạt động & Tuần tự:**
  ![AD Phụ lục A](../02_elaboration/uml_modeling/activity_diagram/ad_app_a_auth.png)
  ![SQ01 Auth JWT](../02_elaboration/uml_modeling/sequence_diagram/sq01_auth_jwt.png)
- **Sơ đồ Lớp Thiết kế:**
  ![CD Phụ lục A](../02_elaboration/uml_modeling/class_diagram/cd_app_a_auth.png)
  Gồm `AuthController` (`<<Controller>>`) $\rightarrow$ `AuthService` & `TokenService` (`<<Service>>`) $\rightarrow$ `UserDAO` (`<<DAO>>`), kết hợp thực thể `AuthContext` trích xuất `userId`/`role` cho toàn bộ các module nghiệp vụ (`BR11`).

## A.3. Thiết kế Bảng Cơ sở Dữ liệu Vật lý (`erd_app_a_auth` — 6 Bảng)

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

## A.4. Đặc tả Hợp đồng RESTful API (`/auth/*` — 8 Endpoints Định danh)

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

---

# PHỤ LỤC B. PHÂN HỆ DANH MỤC THU/CHI VÀ LỊCH GIAO DỊCH ĐỊNH KỲ DATE CLAMPING (`UC06`, `SYS01`)

## B.1. Đặc tả Yêu cầu Chức năng, Danh mục & Kịch bản `UC06` / `SYS01`

### B.1.1. Bảng Yêu cầu Chức năng Danh mục Cá nhân & Giao dịch Định kỳ (`FR03.05` & `FR06`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Thuật toán nghiệp vụ | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR03.05** | Quản lý Danh mục Thu/Chi cá nhân | Tạo mới, cập nhật tên/biểu tượng/màu sắc, ghi chú mô tả (`note` $\le 500$ ký tự) cho danh mục `INCOME` hoặc `EXPENSE`. Danh mục đã phát sinh giao dịch cấm xóa vật lý $\rightarrow$ chuyển `ARCHIVED` (`BR02`) để bảo toàn lịch sử báo cáo. | `201`/`200 OK` · Trùng tên cùng loại: `409 Conflict` |
| **FR06.01** | Thiết lập & Điều khiển Lịch định kỳ | Tạo mới, tạm dừng (`PAUSED`), kích hoạt lại (`ACTIVE`) hoặc hủy lịch thu/chi lặp lại hàng tháng/tuần gắn với ví, danh mục và ngày neo gốc `day_of_month` (`1..31`). | `201`/`200 OK` · Sai biên ngày `1..31` hoặc số tiền $\le 0$: `422` |
| **FR06.02** | Hai chế độ Xử lý Đến hạn (`auto_post`) | Hỗ trợ chế độ **Tạo nháp nhắc duyệt** (`auto_post = 0` $\rightarrow$ sinh giao dịch `DRAFT` + thông báo) và **Tự động ghi sổ** (`auto_post = 1` $\rightarrow$ ghi sổ kép `POSTED` nếu ví đủ số dư khả dụng, kích hoạt luôn kiểm tra ngân sách `SYS02`). | Ghi nhận đúng chế độ cấu hình của người dùng |
| **FR06.03** | Kẹp ngày cuối tháng (`BR09`) & Chống chạy lặp | Khi `day_of_month` $\in \{29, 30, 31\}$ rơi vào tháng thiếu ngày, tính ngày chạy thực tế $\text{ActualDay} = \min(\text{anchorDay}, \text{DaysInMonth}(Y, M))$ nhưng **bảo lưu `day_of_month` gốc** cho tháng kế tiếp (`31/01` $\rightarrow$ `28/02` $\rightarrow$ `31/03`). Bảng `recurring_executions` khóa duy nhất `(schedule_id, scheduled_for_date)` chống sinh đúp. | Mỗi chu kỳ đến hạn chỉ thực thi tối đa `01` lần |

### B.1.2. Đặc tả Kịch bản Use Case `UC06` & Tiến trình Nền `SYS01`
- **Tác nhân:** Người dùng cá nhân (`A01`) thiết lập lịch; Tiến trình nền `RecurringWorker` (`SYS01` — quét lúc `00:05` hoặc kích hoạt theo đợt).
- **Tiền điều kiện:** Ví liên kết và danh mục thu/chi thuộc quyền sở hữu của `userId` (`BR11`) và đang ở trạng thái `ACTIVE`.
- **Hậu điều kiện:** Lưu lịch `recurring_schedules` kèm `next_run_date` chính xác; khi đến hạn sinh bản ghi thực thi `recurring_executions` và bút toán sổ cái kép tương ứng.

| Bước / Nhánh | Luồng xử lý chi tiết |
| :---: | :--- |
| **Luồng chính (`B1–B6`)** | **B1:** Người dùng tạo lịch chi định kỳ (ví dụ: Tiền thuê nhà `5.000.000 VND`, neo ngày `31` hàng tháng, `auto_post = 1`). **B2:** `RecurringService` lưu lịch `ACTIVE` và tính `next_run_date`. **B3 (`SYS01`):** Khi `next_run_date <= today`, `RecurringWorker` mở giao dịch ACID và chèn khóa chống trùng vào `recurring_executions(schedule_id, scheduled_for_date)`. **B4:** Gọi `TransactionService` khóa ví `FOR UPDATE`, sinh bút toán kép `POSTED` và trừ số dư ví. **B5:** Gọi `BudgetService` kiểm tra ngưỡng ngân sách tháng (`SYS02`). **B6:** Tính `next_run_date` kỳ kế tiếp theo thuật toán kẹp ngày `BR09` và phát thông báo hoàn tất. |
| **Luồng thay thế** | • **`AF06.01` (`auto_post = 0`):** Chỉ tạo giao dịch trạng thái `DRAFT` (không sinh `ledger_entries` theo `BR14`) và gửi thông báo nhắc người dùng xác nhận.<br>• **`AF06.02` (Tạm dừng / Kết thúc lịch):** Chuyển trạng thái sang `PAUSED` hoặc `CANCELLED`, bỏ qua trong các đợt quét tiếp theo của `SYS01`. |
| **Luồng ngoại lệ** | • **`EF06.01` (Tháng thiếu ngày 28/29/30):** Tự động kẹp về ngày cuối tháng hiện hành mà không làm trôi ngày neo `31` của các tháng 31 ngày kế tiếp.<br>• **`EF06.02` (Ví thiếu số dư khả dụng khi `auto_post = 1`):** Không trừ âm ví tài sản (`BR04`); ghi trạng thái kỳ thực thi thất bại/chờ nạp tiền và đẩy cảnh báo tới chuông thông báo người dùng. |

---

## B.2. Mô hình hóa UML Phân hệ (`uc_app_b`, `ad_app_b`, `sq04`, `cd_app_b`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục B](../02_elaboration/uml_modeling/usecase_diagram/uc_app_b_categories_recurring.png)
- **Sơ đồ Hoạt động & Tuần tự:**
  ![AD Phụ lục B](../02_elaboration/uml_modeling/activity_diagram/ad_app_b_recurring.png)
  ![SQ04 Recurring Cron](../02_elaboration/uml_modeling/sequence_diagram/sq04_subscription_cron.png)
- **Sơ đồ Lớp Thiết kế:**
  ![CD Phụ lục B](../02_elaboration/uml_modeling/class_diagram/cd_app_b_categories_recurring.png)
  Mỗi bản ghi `recurring_schedules` đến hạn được `RecurringWorker::processDueSchedules()` xử lý trong một `PDO Transaction` cô lập lỗi độc lập, tính kỳ kế tiếp theo `Date Clamping` (`BR09`) và khóa chống chạy đúp qua `uk_recurring_once` (`BR13`).

## B.3. Thiết kế Bảng Cơ sở Dữ liệu Vật lý (`erd_app_b_categories_recurring` — 3 Bảng)

![ERD Phụ lục B](../02_elaboration/database_design/erd_app_b_categories_recurring.png)

| Tên Bảng (`Migration`) | Các Cột Dữ liệu & Khóa Chính/Ngoại | Ràng buộc Nghiệp vụ (`BR02, BR09, BR13`) |
| :--- | :--- | :--- |
| **`categories`** (`007, 031`) | `id BIGINT PK`, `user_id BIGINT FK`, `name VARCHAR(100)`, `category_type ENUM('INCOME','EXPENSE')`, `note VARCHAR(500) NULL`, `archived_at TIMESTAMP NULL` | Khóa duy nhất `uk_user_category(user_id, name, category_type)`; cấm xóa cứng khi đã có giao dịch (`ON DELETE RESTRICT` -> đặt `archived_at`). |
| **`recurring_schedules`** (`014`) | `id BIGINT PK`, `user_id FK`, `wallet_id FK`, `category_id FK`, `name VARCHAR(160)`, `amount DECIMAL(24,8)`, `currency CHAR(3)`, `frequency`, `day_of_month TINYINT` (`1..31`), `next_due_date DATE`, `execution_mode ENUM('DRAFT_REMINDER','AUTO_POST')`, `status ENUM('ACTIVE','PAUSED','CANCELLED')` | Bảo lưu nguyên vẹn `day_of_month` (`anchorDay`) để kẹp ngày tháng thiếu và khôi phục ở tháng đủ ngày (`BR09`). |
| **`recurring_executions`** (`015`) | `id BIGINT PK`, `recurring_schedule_id BIGINT FK`, `due_date DATE`, `transaction_id BIGINT FK NULL`, `status ENUM('PENDING','COMPLETED','FAILED')`, `executed_at`, `error_message` | Ràng buộc duy nhất `uk_recurring_once(recurring_schedule_id, due_date)` đảm bảo mỗi kỳ đến hạn chỉ chạy đúng `01` lần (`BR13`). |

---

## B.4. Đặc tả Hợp đồng RESTful API (`/categories/*` & `/recurring/*` — 9 Endpoints)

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

---

# PHỤ LỤC C. PHÂN HỆ MỤC TIÊU TIẾT KIỆM VÀ PHONG TỎA SỐ DƯ EARMARKING (`UC09`)

## C.1. Đặc tả Yêu cầu Chức năng & Cơ chế Phong tỏa Logic (`UC09`, `BR10`)

### C.1.1. Nguyên lý Toán học & Kế toán của `Goal Earmarking` (`BR10`)
- **Không sinh tài sản ảo, không cộng trùng `Net Worth` (`BR16`):** Mục tiêu tài chính (`financial_goals`) là "hũ phong tỏa logic" ngay trên số dư thực của ví tài sản liên kết (`wallets`). Khi nạp phân bổ (`DEPOSIT`) một khoản $\Delta > 0$, hệ thống tăng `wallets.earmarked_balance += \Delta` (làm giảm số dư khả dụng chi tiêu $\text{Available} = \text{cached\_balance} - \text{earmarked\_balance}$ theo `BR04`), **không sinh giao dịch chi tiêu giả** và **không cộng `current_amount` thêm lần thứ hai vào `Total Assets`**.
- **Hệ công thức tính tiến độ và định mức tiết kiệm hàng tháng:**
  $$\text{CurrentAmount} = \sum \text{Allocations}_{\text{DEPOSIT}} - \sum \text{Allocations}_{\text{WITHDRAWAL}}$$
  $$\text{ProgressPercent} = \min\left(100.0,\; \text{round}\left(\frac{\text{CurrentAmount}}{\text{TargetAmount}} \times 100,\; 1\right)\right)$$
  $$\text{MonthlySavingTarget} = \max\left(0,\; \frac{\text{TargetAmount} - \text{CurrentAmount}}{\max(1,\; \text{RemainingMonths})}\right)$$
  *(Hàm $\max(1, \text{RemainingMonths})$ triệt tiêu hoàn toàn nguy cơ lỗi chia cho `0` khi mục tiêu chạm tháng đáo hạn).*

### C.1.2. Bảng Yêu cầu Chức năng Mục tiêu Tài chính (`FR07`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Ràng buộc dữ liệu | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR07.01** | Quản lý vòng đời mục tiêu | Tạo mới, xem danh sách kèm tiến độ `%`, chỉnh sửa hạn mức/thời hạn/độ ưu tiên (`LOW`, `MEDIUM`, `HIGH`) hoặc hủy bỏ mục tiêu (hoàn trả toàn bộ số dư đang phong tỏa về khả dụng của ví). | `201`/`200 OK` · `targetAmount <= 0`: `422` |
| **FR07.02** | Nạp & Rút phân bổ phong tỏa (`Earmark`) | Thực thi trong giao dịch ACID có khóa dòng `SELECT ... FOR UPDATE` trên ví: `DEPOSIT` kiểm tra `amount <= AvailableBalance`, tăng `current_amount` và `earmarked_balance`; `WITHDRAWAL` kiểm tra `amount <= current_amount`, giảm `current_amount` và giải phóng `earmarked_balance`. | `200 OK` · Vượt khả dụng ví hoặc vượt tiền tích lũy: `422` |
| **FR07.03** | Tự động cập nhật tiến độ & Hoàn thành | Tự động tính `progressPercent` (giới hạn thanh hiển thị ở `100%`, giữ nguyên con số tuyệt đối nếu vượt đích), gợi ý `monthlySavingTarget` và chuyển trạng thái `COMPLETED` khi đạt đích. | `200 OK` |

### C.1.3. Đặc tả Kịch bản Use Case `UC09` — Thiết lập & Phân bổ Mục tiêu Tiết kiệm
- **Tác nhân:** Người dùng cá nhân (`A01`).
- **Tiền điều kiện:** Phiên đăng nhập hợp lệ; có ít nhất 1 ví tài sản `ACTIVE` thuộc sở hữu người dùng.
- **Hậu điều kiện:** Bản ghi `financial_goals` và `goal_allocations` được lưu nhất quán với `wallets.earmarked_balance`; `Net Worth` giữ nguyên không biến động ảo.

| Bước / Nhánh | Luồng xử lý chi tiết |
| :---: | :--- |
| **Luồng chính (`B1–B5`)** | **B1:** Người dùng tạo mục tiêu (ví dụ: *"Quỹ khẩn cấp"*, đích `30.000.000 VND`, hạn hoàn thành). **B2:** Hệ thống lưu `financial_goals` trạng thái `ACTIVE`, tính `MonthlySavingTarget`. **B3:** Người dùng chọn *"Phân bổ tiền"* (`DEPOSIT` `5.000.000 VND` từ Ví Tiết kiệm). **B4:** `GoalService` khóa dòng ví `FOR UPDATE`, kiểm tra $\text{cached\_balance} - \text{earmarked\_balance} \ge 5\text{tr}$, ghi bản ghi `goal_allocations`, tăng `current_amount` và tăng `earmarked_balance` thêm `5tr`. **B5:** Commit giao dịch, trả tiến độ mới (`16.7%`) trong khi `Total Assets` và `Net Worth` không đổi. |
| **Luồng thay thế** | • **`AF09.01` (Rút tiền khỏi mục tiêu `WITHDRAWAL`):** Giảm `current_amount` và giảm `earmarked_balance`, khôi phục ngay hạn mức chi tiêu khả dụng cho ví nguồn.<br>• **`AF09.02` (Đạt 100% mục tiêu):** Đánh dấu trạng thái `COMPLETED` và phát thông báo chúc mừng. |
| **Luồng ngoại lệ** | • **`EF09.01` (`422`):** Ví nguồn không đủ số dư khả dụng chưa phong tỏa.<br>• **`EF09.02` (`422`):** Rút số tiền lớn hơn `current_amount` hiện có trong mục tiêu. |

---

## C.2. Mô hình hóa UML Phân hệ (`uc_app_c`, `ad_app_c`, `cd_app_c`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục C](../02_elaboration/uml_modeling/usecase_diagram/uc_app_c_goals.png)
- **Sơ đồ Hoạt động:**
  ![AD Phụ lục C](../02_elaboration/uml_modeling/activity_diagram/ad_app_c_goals.png)
- **Sơ đồ Lớp Thiết kế:**
  ![CD Phụ lục C](../02_elaboration/uml_modeling/class_diagram/cd_app_c_goals.png)
  `GoalController` (`<<Controller>>`) $\rightarrow$ `GoalService` (`<<Service>>` khóa đồng bộ ví qua `WalletDAO` và bản ghi mục tiêu qua `FinancialGoalDAO`, bảo toàn `Net Worth` không cộng trùng theo `BR10, BR16`).

## C.3. Thiết kế Bảng Cơ sở Dữ liệu Vật lý (`erd_app_c_goals` — 2 Bảng Mục tiêu)

![ERD Phụ lục C](../02_elaboration/database_design/erd_app_c_goals.png)

| Tên Bảng (`Migration`) | Các Cột Dữ liệu & Khóa Chính/Ngoại | Ràng buộc Nghiệp vụ (`BR04, BR10, BR16`) |
| :--- | :--- | :--- |
| **`financial_goals`** (`022`) | `id BIGINT PK`, `user_id BIGINT FK`, `wallet_id BIGINT FK NULL`, `name VARCHAR(150)`, `target_amount DECIMAL(24,8) CHECK > 0`, `current_amount DECIMAL(24,8)`, `deadline DATE`, `priority ENUM('LOW','MEDIUM','HIGH')`, `status ENUM('ACTIVE','COMPLETED','CANCELLED')` | `current_amount` phản ánh phần tiền đã phong tỏa trên ví, tuyệt đối không cộng lần thứ 2 vào `Total Assets` / `Net Worth`. |
| **`goal_allocations`** (`023, 029`) | `id BIGINT PK`, `goal_id BIGINT FK`, `wallet_id BIGINT FK`, `allocation_type ENUM('DEPOSIT','WITHDRAWAL')`, `amount DECIMAL(24,8) CHECK > 0`, `allocated_on DATE`, `note VARCHAR(250)` | Lưu nhật ký từng lần trích phong tỏa (`DEPOSIT`) hoặc hoàn trả khả dụng về ví (`WITHDRAWAL`). |

---

## C.4. Đặc tả Hợp đồng RESTful API (`/goals/*` — 8 Endpoints)

| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC09`) | Payload / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /goals` & `GET /goals/{id}` | Danh sách và chi tiết mục tiêu kèm `progressPercent` (trần hiển thị `100%`), `monthlySavingTarget` và lịch sử `allocations`. | `200`: `{ goals: [...] }` / `{ goal, allocations }` |
| `POST /goals` | Khởi tạo mục tiêu tiết kiệm mới (`targetAmount > 0`, liên kết `walletId`). | Body: `{ name, targetAmount, deadline, walletId, priority }` -> `201` |
| `PUT /goals/{id}` | Cập nhật tên, số tiền đích, hạn hoàn thành hoặc mức độ ưu tiên. | Body: `{ name, targetAmount, deadline, priority }` -> `200` |
| `POST /goals/{id}/deposit` | Phong tỏa thêm tiền từ ví vào mục tiêu: kiểm tra `amount <= cached_balance - earmarked_balance`, tăng đồng bộ `current_amount` và `wallets.earmarked_balance` (`BR04, BR10`). | Body: `{ walletId, amount, note }` -> `200` · Thiếu khả dụng ví: `422` |
| `POST /goals/{id}/withdraw` | Rút bớt tiền khỏi mục tiêu về lại khả dụng của ví (`amount <= current_amount`). | Body: `{ walletId, amount, note }` -> `200` · Vượt tiền tích lũy: `422` |
| `POST /goals/{id}/complete` & `DELETE /goals/{id}` | Đánh dấu hoàn thành mục tiêu (`COMPLETED`) hoặc hủy mục tiêu (`CANCELLED`, giải phóng toàn bộ số tiền đang phong tỏa trên ví). | `200 OK` |

---

# PHỤ LỤC D. PHÂN HỆ KIỂM TOÁN ĐỐI SOÁT SỔ CÁI VÀ XUẤT CSV CHỐNG OWASP INJECTION (`UC10`)

## D.1. Đặc tả Yêu cầu Đối soát Cân đối Thử (`Trial Balance`) & Xuất CSV (`UC10`, `BR13`)

### D.1.1. Bảng Yêu cầu Chức năng Tra cứu, Đối soát Sổ cái & Xuất Sao kê CSV (`FR12.01–FR12.04`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Cơ chế an toàn | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR12.01** | Tra cứu & Lọc phân trang đa tiêu chí | Lọc lịch sử giao dịch theo khoảng ngày (`from` $\le$ `to`), ví, danh mục, loại chứng từ, từ khóa; mở xem chi tiết cặp dòng bút toán Nợ/Có (`ledger_entries`), tỷ giá `fx_rate_snapshot` và liên kết giao dịch đảo. | `200 OK` (tối đa `100` dòng/trang) · Khoảng ngày ngược: `400`/`422` |
| **FR12.02** | Kiểm toán Đối soát Sổ cái Độc lập (`Reconciliation`) | Tính tổng lũy kế phát sinh `DEBIT` và `CREDIT` trên toàn bộ `ledger_entries` của các chứng từ `POSTED`/`REVERSED` (loại trừ `DRAFT` theo `BR14`), kiểm định đồng thời 2 bất biến: (1) *Trial Balance toàn cục* $\sum \text{Debit}_{\text{Base}} == \sum \text{Credit}_{\text{Base}}$ (`BR01`) và (2) *Khớp số dư từng ví* `cached_balance == LedgerDerivedBalance`. | `200 OK` kèm trạng thái `BALANCED` hoặc chi tiết chênh lệch từng ví |
| **FR12.03** | Xuất Sao kê CSV chuẩn `UTF-8 BOM` | Kết xuất danh sách giao dịch thỏa bộ lọc (giới hạn an toàn $\le 10.000$ dòng/lần) kèm tiền tố **`UTF-8 BOM` (`\xEF\xBB\xBF`)** giúp Microsoft Excel trên Windows hiển thị tiếng Việt có dấu chính xác 100%. | `200 OK` (`text/csv; charset=utf-8`) |
| **FR12.04** | Phòng chống `OWASP CSV Formula Injection` (`BR13`) | Quét mọi trường chuỗi tự do (mô tả, tên ví, tên danh mục, đối tác); nếu bắt đầu bằng ký tự kích hoạt công thức bảng tính (`=`, `+`, `-`, `@`, `\t`, `\r`), tự động chèn dấu nháy đơn `'` phía trước để vô hiệu hóa thực thi lệnh độc hại (như `=cmd|...`). | Chặn 100% nguy cơ thực thi macro/công thức độc hại trên Excel/LibreOffice |

### D.1.2. Đặc tả Kịch bản Use Case `UC10` — Kiểm toán Đối soát & Xuất Dữ liệu CSV
- **Tác nhân:** Người dùng cá nhân (`A01`).
- **Tiền điều kiện:** Phiên đăng nhập hợp lệ (`userId` trích từ JWT theo `BR11`).
- **Hậu điều kiện:** Báo cáo đối soát phản ánh trung thực độ khớp 100% giữa bộ đệm ví và sổ cái kép; tệp CSV tải về an toàn trước lỗi font và lỗ hổng Formula Injection.

| Bước / Nhánh | Luồng xử lý chi tiết |
| :---: | :--- |
| **Luồng chính (`B1–B5`)** | **B1:** Người dùng mở mục *"Báo cáo & Đối soát"*, chọn khoảng thời gian và bộ lọc. **B2:** Hệ thống trả danh sách giao dịch phân trang kèm chi tiết bút toán Nợ/Có. **B3:** Người dùng nhấn *"Kiểm toán Đối soát Sổ cái"* $\rightarrow$ `ReportService` đối chiếu tổng phát sinh `ledger_entries` với `wallets.cached_balance` và xác nhận khớp `100%`. **B4:** Người dùng nhấn *"Xuất CSV"*. **B5:** Hệ thống khử ký tự nguy hiểm theo chuẩn OWASP (`BR13`), chèn `UTF-8 BOM` và truyền tệp tải về trình duyệt. |
| **Luồng ngoại lệ** | • **`EF10.01` (`400`/`422`):** Ngày bắt đầu lớn hơn ngày kết thúc.<br>• **`EF10.02` (Chuỗi chứa `=cmd|' /C calc'!A0`):** Bộ lọc bảo mật tự động bọc thành `'=cmd|' /C calc'!A0`, được kiểm chứng tự động bởi bộ E2E `test_fr12_suite.py` (`24/24 PASS`). |

---

## D.2. Mô hình hóa UML Phân hệ (`uc_app_d`, `ad_app_d`, `sq07`, `cd_app_de`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục D](../02_elaboration/uml_modeling/usecase_diagram/uc_app_d_reconciliation_csv.png)
- **Sơ đồ Hoạt động & Tuần tự:**
  ![AD Phụ lục D](../02_elaboration/uml_modeling/activity_diagram/ad_app_d_reconciliation_csv.png)
  ![SQ07 Reconciliation CSV](../02_elaboration/uml_modeling/sequence_diagram/sq07_reconciliation_csv.png)
- **Sơ đồ Lớp Thiết kế:**
  ![CD Phụ lục D & E](../02_elaboration/uml_modeling/class_diagram/cd_app_de_reports_admin_privacy.png)
  `ReportController` (`<<Controller>>`) $\rightarrow$ `ReconciliationService` & `ExportService` (`<<Service>>` khử `OWASP Formula Injection` + gắn `UTF-8 BOM`) $\rightarrow$ `ReportDAO` (`<<DAO>>`).

## D.3. Thiết kế Bảng Cơ sở Dữ liệu Liên quan (`export_audit_logs` — `erd_app_de_audit_admin`)

![ERD Phụ lục D & E](../02_elaboration/database_design/erd_app_de_audit_admin.png)

| Tên Bảng (`Migration`) | Các Cột Dữ liệu & Khóa Chính/Ngoại | Ràng buộc Kiểm toán & An ninh (`BR13`) |
| :--- | :--- | :--- |
| **`export_audit_logs`** (`028`) | `id BIGINT PK`, `user_id BIGINT FK`, `export_type VARCHAR(50)`, `row_count INT UNSIGNED`, `file_hash CHAR(64)`, `ip_address VARCHAR(45)`, `created_at TIMESTAMP` | Lưu vết bất biến mọi lần xuất sao kê CSV/báo cáo kèm số dòng kết xuất và mã băm toàn vẹn `SHA-256` của tệp tải về. |
| *(Tham chiếu bảng Core)* | `wallets`, `financial_transactions`, `ledger_entries` ([database_design.md](../02_elaboration/database_design.md)) | Nguồn dữ liệu đối chiếu độc lập giữa `wallets.cached_balance` và tổng đại số `ledger_entries` của các chứng từ `POSTED`/`REVERSED` (`BR01, BR14`). |

---

## D.4. Đặc tả Hợp đồng RESTful API (`/reports/*` — 3 Endpoints)

| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Cơ chế An toàn (`UC10`) | Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /reports/reconcile` | Đối soát số dư từng ví (hoặc toàn bộ ví của `userId`) bằng cách so khớp `cached_balance` với tổng lũy kế `DEBIT - CREDIT` trong `ledger_entries`; ghi cảnh báo nếu $\Delta \ne 0$. | `200`: `{ status: "MATCHED", items: [{ walletId, cachedBalance, ledgerSum, delta }] }` |
| `GET /reports/trial-balance` | Lập Bảng cân đối số phát sinh toàn cục trên 5 nhóm tài khoản COA (`ASSET, LIABILITY, EQUITY, INCOME, EXPENSE`), xác nhận $\sum \text{Debit}_{\text{Base}} == \sum \text{Credit}_{\text{Base}}$ (`BR01`). | `200`: `{ balanced: true, totalDebit, totalCredit, accounts: [...] }` |
| `GET /reports/export/csv` | Lọc giao dịch (`from, to, walletId, categoryId`), khử ký tự đầu `=, +, -, @, \t, \r` bằng tiền tố `'` (`OWASP CSV Formula Injection`), đính kèm `UTF-8 BOM` (`\xEF\xBB\xBF`) và ghi `export_audit_logs`. | `200` (`text/csv; charset=utf-8` attachment, giới hạn an toàn theo `CSV_EXPORT_MAX_ROWS`) |

---

# PHỤ LỤC E. PHÂN HỆ QUẢN TRỊ HỆ THỐNG ADMIN, BROADCAST KHẨN CẤP VÀ QUYỀN RIÊNG TƯ (`UC12`, `UC13`)

## E.1. Đặc tả Yêu cầu Thông báo, Quản trị Vĩ mô & Quyền Riêng tư (`UC12`, `UC13`)

### E.1.1. Bảng Yêu cầu Chức năng Quản trị, Thông báo & Quyền Riêng tư (`FR13, FR14, FR01.05, FR12.05`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Ràng buộc pháp lý / bảo mật | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR13.01** | Quản lý Danh mục mẫu hệ thống (`Admin`) | Thêm, sửa tên/biểu tượng, bật/tắt các bản ghi `default_categories` (`INCOME`/`EXPENSE`) để tự động khởi tạo cho người dùng đăng ký mới. | `201`/`200 OK` · Trùng tên: `409 Conflict` |
| **FR13.02** | Cấu hình tham số vận hành động (`Admin`) | Cập nhật tham số hệ thống trong `system_settings` (ngưỡng cảnh báo mặc định `50%–95%`, giới hạn dòng xuất CSV...) kèm kiểm tra miền giá trị hợp lệ. | `200 OK` · Ngoài dải an toàn: `422` |
| **FR13.03** | Phát Thông báo `Broadcast` & Hộp thoại Khẩn cấp (`UC12`) | Admin tạo thông báo toàn cục (`INFO`, `WARNING`, `URGENT`/`MAINTENANCE`); đẩy tới hộp thư `notifications` của người dùng `ACTIVE` và tự động bật `Critical Modal` trên UI đối với mức khẩn cấp. | `201 Created` · Ghi nhận vào `audit_logs` |
| **FR14.01–02** | Thống kê Vĩ mô & Cô lập Tuyệt đối Sổ sách Cá nhân (`BR11`) | Admin chỉ xem chỉ số tổng hợp vĩ mô (tổng số tài khoản `ACTIVE`/`LOCKED`, đăng ký mới, phân bố `base_currency`); bị chặn cứng **`403 Forbidden`** trước 100% API ví, giao dịch, ngân sách, vàng, khoản vay cá nhân. | `200 OK` (vĩ mô) · Truy cập sổ cá nhân: `403` |
| **FR14.03–05** | Khóa / Mở khóa Tài khoản & Bảo vệ Admin cuối cùng | Khóa tài khoản vi phạm bắt buộc kèm lý do `lockReason >= 10` ký tự, thu hồi ngay mọi phiên `auth_sessions` và ghi `audit_logs`; chặn tự khóa chính mình hoặc khóa tài khoản `ADMIN` hoạt động cuối cùng. | `200 OK` · Thiếu lý do: `400`/`422` · Tự khóa Admin cuối: `403` |
| **FR12.05** | Xuất Gói Hồ sơ Dữ liệu Cá nhân JSON (`Data Portability`) | Kết xuất toàn bộ hồ sơ cá nhân (tài khoản không kèm password hash, ví, sổ cái kép, ngân sách, mục tiêu, vàng, khoản vay) ra tệp JSON chuẩn theo Nghị định 13/2023/NĐ-CP. | `200 OK` (`application/json` attachment) |
| **FR01.05** | Tự Đóng Tài khoản (`Soft Closure` hài hòa Luật Kế toán) | Xác thực mật khẩu + chuỗi xác nhận `DONG TAI KHOAN`, đặt `closed_at = NOW()`, thu hồi vĩnh viễn 100% phiên `auth_sessions` nhưng giữ đóng băng bất biến các bút toán lịch sử theo Điều 41 Luật Kế toán 2015. | `200 OK` · Sai xác nhận/mật khẩu: `400`/`422` |

### E.1.2. Đặc tả Kịch bản Use Case `UC12` (Trung tâm Thông báo) & `UC13` (Quản trị & Quyền Riêng tư)
- **Tác nhân:** Người dùng cá nhân (`A01` — nhận thông báo, xuất JSON, tự đóng tài khoản) và Quản trị viên (`A02` — thống kê vĩ mô, khóa/mở khóa tài khoản, cấu hình & phát `Broadcast`).
- **Luồng chính Khóa vi phạm & Phát Broadcast (`UC13` + `UC12`):**
  1. `Admin` xem Dashboard vĩ mô (chỉ thấy số đếm tài khoản, không thấy bất kỳ số tiền cá nhân nào theo `BR11`).
  2. Khi khóa tài khoản vi phạm với `lockReason >= 10` ký tự, `AdminService` chuyển trạng thái sang `LOCKED`, thu hồi tức thì toàn bộ dòng `auth_sessions` của tài khoản đó và ghi `audit_logs` bất biến.
  3. Khi `Admin` phát thông báo mức `URGENT`, bản ghi được lưu vào `system_announcements`, phân phối tới hộp thư `notifications` và kích hoạt hộp thoại cảnh báo nổi (`UC12`) ngay khi người dùng mở ứng dụng.
- **Luồng Quyền Riêng tư Người dùng (`UC13` — `PrivacyService`):**
  1. Người dùng tải gói JSON dữ liệu cá nhân qua `/api/privacy/export` (đã lọc sạch mọi trường nhạy cảm hệ thống).
  2. Khi gửi yêu cầu đóng tài khoản hợp lệ, hệ thống hủy toàn bộ phiên và chặn đăng nhập vĩnh viễn, đồng thời bảo toàn tính toàn vẹn toán học của sổ cái lịch sử (`privacy_test.php` `2/2 PASS`).

---

## E.2. Mô hình hóa UML Phân hệ (`uc_app_e`, `ad_app_e`, `sq08`, `cd_app_de`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục E](../02_elaboration/uml_modeling/usecase_diagram/uc_app_e_admin_broadcast_privacy.png)
- **Sơ đồ Hoạt động & Tuần tự:**
  ![AD Phụ lục E](../02_elaboration/uml_modeling/activity_diagram/ad_app_e_admin_broadcast.png)
  ![SQ08 Admin & Broadcast](../02_elaboration/uml_modeling/sequence_diagram/sq08_admin_user_broadcast.png)
- **Sơ đồ Lớp Thiết kế (`Modules/Admin`, `Modules/Notifications`, `Modules/Privacy` — xem [cd_app_de_reports_admin_privacy.png](../02_elaboration/uml_modeling/class_diagram/cd_app_de_reports_admin_privacy.png)):**
  `AdminController` / `PrivacyController` (`<<Controller>>`) $\rightarrow$ `AdminService` / `AccountDataExportService` (`<<Service>>` thực thi cứng `Privacy-by-Design` `BR11` và đóng tài khoản mềm `BR18`) $\rightarrow$ `AdminDAO` / `NotificationDAO` (`<<DAO>>`).

## E.3. Thiết kế Bảng Cơ sở Dữ liệu Vật lý (`erd_app_de_audit_admin` — 4 Bảng Quản trị & Thông báo)

*(Lược đồ vật lý dùng chung với Phụ lục D — xem hình [erd_app_de_audit_admin.png](../02_elaboration/database_design/erd_app_de_audit_admin.png) tại Mục D.3)*

| Tên Bảng (`Migration`) | Các Cột Dữ liệu & Khóa Chính/Ngoại | Ràng buộc Nghiệp vụ & Bảo mật (`BR08, BR11, BR18`) |
| :--- | :--- | :--- |
| **`default_categories`** (`008`) | `id BIGINT PK`, `name VARCHAR(100)`, `category_type ENUM('INCOME','EXPENSE')`, `is_active BOOLEAN` | Khóa duy nhất `uk_default_category(name, category_type)` phục vụ sao chép danh mục mẫu khi đăng ký tài khoản mới. |
| **`notifications`** (`025`) | `id BIGINT PK`, `user_id BIGINT FK`, `title VARCHAR(255)`, `body TEXT`, `notification_type ENUM('BUDGET','LOAN','RECURRING','BROADCAST','SYSTEM')`, `priority ENUM('INFO','WARNING','CRITICAL','MAINTENANCE','URGENT')`, `dedup_key VARCHAR(150)`, `read_at DATETIME NULL` | Khóa duy nhất `uk_notification_dedup(user_id, dedup_key)` chống gửi trùng cảnh báo ngân sách và hỗ trợ `Broadcast` diện rộng. |
| **`system_config`** (`026`) | `config_key VARCHAR(100) PK`, `config_value VARCHAR(500)`, `updated_at TIMESTAMP` | Lưu cấu hình vận hành động (`BUDGET_WARNING_THRESHOLD_PERCENT`, `CSV_EXPORT_MAX_ROWS`, `MAX_FAILED_LOGINS`, `OTP_EXPIRY_MINUTES`...). |
| **`admin_audit_logs`** (`027`) | `id BIGINT PK`, `admin_user_id BIGINT FK`, `action VARCHAR(80)`, `target_user_id BIGINT FK NULL`, `reason VARCHAR(500)`, `created_at TIMESTAMP` | Nhật ký kiểm toán bất biến ghi lại mọi hành động khóa/mở khóa tài khoản, đổi cấu hình và phát thông báo của `ADMIN`. |

---

## E.4. Đặc tả Hợp đồng RESTful API (`/notifications/*`, `/admin/*`, `/privacy/*` — 18 Endpoints)

| Cụm API | Phương thức & Đường dẫn Đăng ký (`public/index.php`) | Hành vi Nghiệp vụ & Kiểm soát Quyền (`BR11, BR18`) |
| :--- | :--- | :--- |
| **Thông báo Người dùng (`3`)** | `GET /notifications` · `POST /notifications/{id}/read` · `POST /notifications/read-all` | Trả danh sách thông báo + `unreadCount` của `userId`, đánh dấu đã đọc và bật `Critical Modal` khi có tin `URGENT`/`MAINTENANCE` (`UC12`). |
| **Danh mục Mẫu Admin (`4`)** | `GET /admin/default-categories` · `POST /admin/default-categories` · `PUT /admin/default-categories/{id}` · `DELETE /admin/default-categories/{id}` | Chỉ `role == 'ADMIN'`; thêm/sửa/bật-tắt bộ danh mục mẫu toàn hệ thống (`409` nếu trùng tên cùng loại). |
| **Cấu hình & Broadcast (`4`)** | `GET /admin/system-config` · `PUT /admin/system-config` · `GET /admin/announcements` · `POST /admin/announcements` | Kiểm tra biên tham số cấu hình (`422` nếu ngoài ngưỡng); phát thông báo `Broadcast` $O(1)$ query tới toàn bộ `users` đang `ACTIVE` (`UC13`). |
| **Quản trị User & Audit (`5`)** | `GET /admin/overview` · `GET /admin/users` · `PUT /admin/users/{id}/lock` · `PUT /admin/users/{id}/unlock` · `GET /admin/audit-logs` | Thống kê vĩ mô cô lập 100% số liệu tài chính cá nhân (`BR11`); khóa user bắt buộc `reason >= 10` ký tự, chặn khóa Admin cuối cùng và thu hồi ngay `auth_sessions`. |
| **Quyền Riêng tư NĐ 13 (`2`)** | `GET /privacy/export` · `POST /auth/close-account` | Xuất trọn gói JSON dữ liệu cá nhân (lọc bỏ hash mật khẩu); đóng tài khoản mềm (`closed_at = NOW()`) thu hồi toàn bộ phiên và đóng băng bất biến lịch sử sổ cái. |

---

# PHỤ LỤC F. MA TRẬN TRUY VẾT TOÀN CỤC HAI CHIỀU (`MASTER TRACEABILITY MATRIX`)

## F.1. Ma trận Truy vết 4 Trụ cột Nghiệp vụ Cốt lõi (`Core Pillars` — Chương Chính)

| Trụ cột Core | `UR` | `UC / SYS` | Quy tắc `BR` | Sơ đồ UML (`UC / AD / SQ / CD`) | Bảng CSDL `InnoDB` (`13` bảng Core) | Nhóm API (`33` routes) | Bộ Kiểm thử Tự động |
| :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **Core 1 — Đa Ví, `FX Snapshot` & Sổ cái Kế toán Kép (`Reversal`)** | `UR02`, `UR11` | `UC02`, `UC03`, `UC04` | `BR01–BR06`, `BR12–BR14` | `uc00` · `ad02`, `ad04` · `sq02`, `sq03` · `cd00`, `cd01`, `cd02` | `wallets`, `ledger_accounts`, `financial_transactions`, `ledger_entries`, `idempotency_keys`, `exchange_rates` | `/wallets/*` (`8`), `/exchange-rates/*` (`3`), `/transactions/*` (`5`) | `run_tests.php` (Nhóm 0, 1, 2, 5 — `53` tests) + `contract-smoke` |
| **Core 2 — Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow`** | `UR03` | `UC05`, `SYS02` | `BR07`, `BR08`, `BR14` | `uc00` · `ad03` · `sq02` · `cd00`, `cd02` | `budgets` *(kết hợp `notifications`)* | `/budgets/*` (`5`) | `run_tests.php` (Nhóm 3 — `14` tests) |
| **Core 3 — Tín dụng Vi mô Hai chiều & Tách bạch Gốc – Lãi** | `UR07` | `UC07` | `BR01`, `BR04`, `BR12`, `BR17` | `uc00` · `ad06` · `sq05` · `cd00`, `cd03` | `micro_loans`, `loan_repayment_schedules`, `loan_payments` | `/loans/*` (`4`) | `wealth_goals_test.php` (`9` tests Loans) |
| **Core 4 — Vàng Tích lũy `WAC` & Dashboard Tài sản ròng `Net Worth`** | `UR06`, `UR08` | `UC08`, `UC11`, `SYS03` | `BR03`, `BR15`, `BR16`, `BR18` | `uc00` · `ad07`, `ad09` · `sq06` · `cd00`, `cd03` | `gold_assets`, `gold_transactions`, `net_worth_snapshots` | `/gold/*` (`5`), `/analytics/*` (`3`) | `wealth_goals_test.php` (`16` tests Gold + Net Worth) |

---

## F.2. Ma trận Truy vết 6 Phân hệ Bổ trợ (`Supporting Modules` — Phụ lục A – E)

| Phụ lục | Phân hệ Bổ trợ | `UR` | `UC / SYS` | Quy tắc `BR` | Sơ đồ UML | Bảng CSDL `InnoDB` (`16` bảng Phụ) | Nhóm API (`28` routes) | Bộ Kiểm thử Tự động |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **[Phụ lục A](../05_appendices/appendix_a_auth_security.md)** | Định danh, `bcrypt` & Hybrid JWT | `UR01`, `UR11` | `UC01` | `BR11`, `BR18` | `uc_app_a`, `ad_app_a`, `sq01`, `cd_app_a` | `users`, `auth_sessions`, `registration_emails`, `password_reset_tokens`, `auth_rate_limits`, `security_audit_logs` | `/auth/*` (`8`) | `run_tests.php` + `contract-smoke` |
| **[Phụ lục B](../05_appendices/appendix_b_categories_recurring.md)** | Danh mục & Lịch Định kỳ `Date Clamping` | `UR02`, `UR04` | `UC06`, `SYS01` | `BR02`, `BR09`, `BR13` | `uc_app_b`, `ad_app_b`, `sq04`, `cd_app_b` | `categories`, `recurring_schedules`, `recurring_executions` | `/categories/*` (`4`), `/recurring/*` (`5`) | `run_tests.php` (`9` tests) + `wealth_goals` (`2` tests) |
| **[Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md)** | Mục tiêu Tiết kiệm `Goal Earmarking` | `UR05` | `UC09` | `BR04`, `BR10`, `BR16` | `uc_app_c`, `ad_app_c`, `cd_app_c` | `financial_goals`, `goal_allocations` | `/goals/*` (`8`) | `wealth_goals_test.php` (`5` tests Goals) |
| **[Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md)** | Đối soát Sổ cái & Xuất CSV `OWASP` | `UR09` | `UC10` | `BR01`, `BR13`, `BR14` | `uc_app_d`, `ad_app_d`, `sq07`, `cd_app_de` | `export_audit_logs` *(+ bảng sổ cái)* | `/reports/*` (`3`) | `test_fr12_suite.py` (`24/24` Chrome E2E) |
| **[Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md)** | Quản trị `Admin`, `Broadcast` & Quyền Riêng tư | `UR01`, `UR10` | `UC12`, `UC13` | `BR11`, `BR18` | `uc_app_e`, `ad_app_e`, `sq08`, `cd_app_de` | `default_categories`, `notifications`, `system_config`, `admin_audit_logs` | `/notifications/*` (`3`), `/admin/*` (`13`), `/privacy/export`, `/auth/close-account` | `run_tests.php` (`11`), `privacy_test.php` (`2`), `test_fr13_suite.py` (`15`) |

---

## F.3. Ma trận Độ phủ Kiểm thử theo 18 Quy tắc Nghiệp vụ (`BR01–BR18` $\rightarrow$ Code & Test)

| Mã BR | Tóm tắt Quy tắc Bất biến | Lớp PHP Thực thi Chính (`source/backend/src/`) | Kịch bản Kiểm chứng Thực tế (`170/170 PASS`) |
| :---: | :--- | :--- | :--- |
| **BR01** | Cân bằng Sổ cái Kép $\sum \text{Debit}_{\text{Base}} == \sum \text{Credit}_{\text{Base}}$ | `LedgerService`, `LedgerDAO`, `ReconciliationService` | `run_tests.php` (Group 1), `test_fr12_suite.py` |
| **BR02** | Mở sổ `EQUITY_OPENING`, điều chỉnh `EQUITY_SYSTEM_RECON` & chống xóa cứng | `WalletService`, `CategoryDAO` | `run_tests.php` (Group 0 — `24` tests) |
| **BR03** | Độ chính xác thập phân `BCMath` (`DECIMAL(24,8) / (24,10) / (18,4)`) | `LedgerService`, `ExchangeRateService`, `GoldAssetService` | Toàn bộ `run_tests.php` & `wealth_goals_test.php` |
| **BR04** | Chặn âm khả dụng ($\text{cached} - \text{earmarked} \ge 0$) & chốt `fx_rate_snapshot` | `WalletService`, `LedgerService`, `ExchangeRateService` | `run_tests.php` (Group 1, 2) |
| **BR05** | Chuyển khoản nội bộ khóa ví `ID ASC` chống Deadlock, không tính Thu/Chi | `LedgerService`, `WalletDAO` | `run_tests.php` (Group 1, 3, 5) |
| **BR06** | Bất biến chứng từ `POSTED` — chỉ sinh giao dịch đảo `REVERSAL` ngược chiều | `LedgerService::reverseTransaction()` | `run_tests.php` (Group 1) |
| **BR07** | Chi tiêu ròng Ngân sách tháng (`EXPENSE POSTED` trừ hoàn đảo) | `BudgetService`, `BudgetDAO` | `run_tests.php` (Group 3 — `14` tests) |
| **BR08** | Máy trạng thái cảnh báo `Jump-Over-Yellow` (`80%/100%` + `dedup_key`) | `BudgetService`, `NotificationService` | `run_tests.php` (Group 3) |
| **BR09** | Kẹp ngày cuối tháng `Date Clamping` bảo lưu `day_of_month` gốc | `RecurringService`, `RecurringWorker` | `run_tests.php` (Group 4 — `9` tests) |
| **BR10** | Phong tỏa logic `Goal Earmarking` không cộng trùng vào `Net Worth` | `GoalService`, `FinancialGoalDAO` | `wealth_goals_test.php` (`5` tests Goals) |
| **BR11** | Cô lập dữ liệu chống IDOR (`404`) & chặn `Admin` xem sổ sách cá nhân (`403`) | `AuthContext`, toàn bộ `*DAO`, `AdminService` | `run_tests.php` (Group 6), `wealth_goals_test.php` |
| **BR12** | Giao dịch nguyên tử `PDO Transaction` + `SELECT ... FOR UPDATE` | `Database`, `LedgerService`, `WalletDAO`, `LoanDAO` | `run_tests.php` (Group 1), `wealth_goals_test.php` |
| **BR13** | Khóa chống trùng `Idempotency-Key` & khử độc `OWASP CSV Formula Injection` | `LedgerService::executeIdempotently()`, `ExportService` | `run_tests.php` (Group 1), `test_fr12_suite.py` (`10` tests CSV) |
| **BR14** | Loại trừ chứng từ `DRAFT` khỏi số dư ví, ngân sách và đối soát | `LedgerDAO`, `BudgetDAO`, `ReportDAO` | `run_tests.php` (Group 3, 4), `test_fr12_suite.py` |
| **BR15** | Định giá Vàng Bình quân Gia quyền `WAC` & hạch toán lãi/lỗ khi bán | `GoldAssetService`, `GoldHoldingDAO` | `wealth_goals_test.php` (`12` tests Gold) |
| **BR16** | Công thức bất biến $\text{Net Worth} = \text{Assets} - \text{Liabilities}$ | `NetWorthAnalyticsService`, `NetWorthSnapshotDAO` | `wealth_goals_test.php` (`4` tests Net Worth) |
| **BR17** | Giải ngân vay không ghi `INCOME`; trả nợ tách bạch Gốc & Lãi | `LoanService`, `LoanDAO` | `wealth_goals_test.php` (`9` tests Loans) |
| **BR18** | Bảo vệ `Saving Rate` khi `Income <= 0`, xuất JSON, đóng tài khoản & Audit | `NetWorthAnalyticsService`, `AccountDataExportService`, `AuthService` | `privacy_test.php` (`2` tests), `test_fr13_suite.py` |
