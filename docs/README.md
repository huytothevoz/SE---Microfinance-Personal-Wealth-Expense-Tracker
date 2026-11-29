# Hệ thống Tài liệu Kỹ thuật Dự án WealthFlow (Unified Process)

> **Hệ thống Quản lý Tài chính Cá nhân, Tài sản Tích lũy & Tài chính Vi mô Thông minh (`WealthFlow`)**  
> **Kiến trúc thực thi:** `PHP 8.2+ Modular Monolith (BCE+D)` · `MySQL/MariaDB InnoDB (29 bảng, DECIMAL/BCMath)` · `170/170 Automated Tests PASS`

Tài liệu của dự án được tổ chức theo nguyên tắc **Tập trung Trọng tâm Cốt lõi (Core-First Architecture)**:
- **Các thư mục Pha Chính (`01_inception` $\rightarrow$ `03_construction`)** đi sâu phân tích **4 Trụ cột Nghiệp vụ Cốt lõi (Core Pillars)** làm nên giá trị học thuật & kỹ thuật đặc trưng của hệ thống.
- **Thư mục Phụ lục (`05_appendices/`)** lưu trữ khép kín toàn bộ đặc tả (Yêu cầu, Sơ đồ UML, Bảng CSDL, Hợp đồng API) của **6 Phân hệ Bổ trợ**, đảm bảo tài liệu chính luôn sắc gọn mà không bỏ sót bất kỳ chi tiết kỹ thuật nào.

---

## 1. Bốn Trụ cột Nghiệp vụ Cốt lõi (`Core Pillars` — Phân tích tại Tài liệu Chính)

1. **Core 1 — Động cơ Sổ cái Kế toán Kép Đa tiền tệ, Khóa `Lock ASC` & Đảo Bút toán Bất biến (`UC02`, `UC03`, `UC04`):** Bảo toàn phương trình $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ (`BR01–BR06`, `BR12`).
2. **Core 2 — Kiểm soát Ngân sách Tháng & Máy Trạng thái Cảnh báo `Jump-Over-Yellow` (`UC05`, `SYS02`):** Theo dõi chi tiêu ròng thời gian thực và chống bão cảnh báo ở ngưỡng `80%` / `100%` (`BR07`, `BR08`).
3. **Core 3 — Tín dụng Vi mô Hai chiều (`BORROWED`/`LENT`) & Thanh toán Tách Gốc – Lãi (`UC07`):** Hạch toán chuẩn xác biến động Công nợ tách biệt khỏi Thu nhập/Chi phí sinh hoạt (`BR17`).
4. **Core 4 — Định giá Vàng Tích lũy theo Bình quân Gia quyền (`WAC`) & Tài sản ròng (`UC08`, `UC11`, `SYS03`):** Tính giá vốn `WAC`, lãi/lỗ thực hiện và hợp nhất Bảng cân đối tài sản cá nhân (`BR15`, `BR16`).

---

## 2. Bản đồ Điều hướng Tài liệu theo Pha Unified Process

### Pha 1: Khởi đầu (`01_inception/`)
- [Business-Modelling.md](./01_inception/Business-Modelling.md) — Bối cảnh bài toán, Tác nhân, Phân công nhân sự Nhóm & Lộ trình 4 pha Unified Process.

### Pha 2: Đặc tả & Thiết kế Kiến trúc Core (`02_elaboration/`)
- [SRS.md](./02_elaboration/SRS.md) — Đặc tả Yêu cầu Phần mềm: Tác nhân, `UR01–UR12`, 18 Quy tắc `BR01–BR18`, Yêu cầu Chức năng 4 Cụm Core & Lượng hóa Phi chức năng (`ISO/IEC 25010`).
- **Mô hình hóa UML Trọng tâm (`02_elaboration/uml_modeling/`):**
  - [usecase_diagram.md](./02_elaboration/uml_modeling/usecase_diagram.md) — Sơ đồ Tổng thể `UC00` & Nhóm Sơ đồ Use Case Core.
  - [activity_diagram.md](./02_elaboration/uml_modeling/activity_diagram.md) — Sơ đồ Hoạt động Phân làn (Swimlane) cho các Quy trình Core.
  - [sequence_diagram.md](./02_elaboration/uml_modeling/sequence_diagram.md) — Sơ đồ Tuần tự Kiến trúc `BCE+D` cho các Giao dịch Core.
  - [class_diagram.md](./02_elaboration/uml_modeling/class_diagram.md) — Mô hình Miền & Sơ đồ Lớp Thiết kế `PHP 8.2 BCE+D` (54 lớp).
- **Thiết kế Kiến trúc, Dữ liệu & Giao tiếp Core:**
  - [component_design.md](./02_elaboration/component_design.md) — Kiến trúc Thành phần `Modular Monolith BCE+D` & Cây triển khai vật lý.
  - [database_design.md](./02_elaboration/database_design.md) — Thiết kế CSDL Vật lý `MySQL InnoDB` (`ERD00` & Từ điển các bảng Core).
  - [api_design.md](./02_elaboration/api_design.md) — Quy chuẩn Giao thức RESTful, `Idempotency-Key` & Hợp đồng API Core.

### Pha 3: Thực thi & Kiểm chứng Chất lượng (`03_construction/`)
- [coding_standard.md](./03_construction/coding_standard.md) — Quy chuẩn Hiện thực `PHP 8.2` thuần, `BCMath`, `PDO FOR UPDATE` & Bảo mật `bcrypt`.
- [testing_verification.md](./03_construction/testing_verification.md) — Báo cáo Nghiệm thu Lưới Kiểm thử Tự động Đa tầng (`170/170 PASS`).

### Pha 4: Chuyển giao & Báo cáo Tổng kết (`04_transition/`)
- `BaoCao_CNPM.docx` / `BaoCao_CNPM.pdf` — Báo cáo lưu trữ gốc (bảo toàn nguyên trạng).
- `BaoCao_CNPM_ChinhSua_TrongTam.docx` — Báo cáo tái cấu trúc trọng tâm (6 Chương Core + 6 Phụ lục A–F).

---

## 3. Hệ thống Phụ lục Chuyên đề cho 6 Phân hệ Bổ trợ (`05_appendices/`)

- **[Phụ lục A — Định danh, Xác thực `bcrypt` & Phiên Hybrid JWT (`UC01`)](./05_appendices/appendix_a_auth_security.md)**
- **[Phụ lục B — Danh mục Thu/Chi & Lịch Giao dịch Định kỳ `Date Clamping` (`UC06`, `SYS01`)](./05_appendices/appendix_b_categories_recurring.md)**
- **[Phụ lục C — Mục tiêu Tiết kiệm & Phong tỏa Số dư `Earmarking` (`UC09`)](./05_appendices/appendix_c_goals_earmarking.md)**
- **[Phụ lục D — Kiểm toán Đối soát Sổ cái & Xuất CSV Chống `OWASP Injection` (`UC10`)](./05_appendices/appendix_d_reconciliation_csv.md)**
- **[Phụ lục E — Quản trị `Admin`, `Broadcast` Khẩn cấp & Quyền Riêng tư (`UC12`, `UC13`)](./05_appendices/appendix_e_admin_broadcast_privacy.md)**
- **[Phụ lục F — Ma trận Truy vết Toàn cục Hai Chiều (`UR` ↔ `UC` ↔ `BR` ↔ `UML` ↔ `DB` ↔ `API` ↔ `Test`)](./05_appendices/appendix_f_master_traceability.md)**
