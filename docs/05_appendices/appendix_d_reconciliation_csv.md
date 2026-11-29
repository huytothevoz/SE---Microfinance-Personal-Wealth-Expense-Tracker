# Phụ lục D — Phân hệ Kiểm toán Đối soát Sổ cái & Xuất CSV Chống `OWASP Injection` (`UC10`)

> **Phân nhóm:** Phân hệ Bổ trợ Kiểm toán & Trích xuất (*Supporting Module D*)  
> **Mã chuẩn ánh xạ:** `UC10` · Yêu cầu `UR09` · Quy tắc `BR01`, `BR11`, `BR13`, `BR14`  
> **Sơ đồ trực quan:** [uc_app_d_reconciliation_csv.png](../02_elaboration/uml_modeling/usecase_diagram/uc_app_d_reconciliation_csv.png) · [ad_app_d_reconciliation_csv.png](../02_elaboration/uml_modeling/activity_diagram/ad_app_d_reconciliation_csv.png) · [sq07_reconciliation_csv.png](../02_elaboration/uml_modeling/sequence_diagram/sq07_reconciliation_csv.png) · [cd_app_de_reports_admin_privacy.png](../02_elaboration/uml_modeling/class_diagram/cd_app_de_reports_admin_privacy.png) · [erd_app_de_audit_admin.png](../02_elaboration/database_design/erd_app_de_audit_admin.png)

---

## 1. Đặc tả Yêu cầu Đối soát Cân đối Thử (`Trial Balance`) & Xuất CSV (`UC10`, `BR13`)

### 1.1. Bảng Yêu cầu Chức năng Tra cứu, Đối soát Sổ cái & Xuất Sao kê CSV (`FR12.01–FR12.04`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Cơ chế an toàn | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR12.01** | Tra cứu & Lọc phân trang đa tiêu chí | Lọc lịch sử giao dịch theo khoảng ngày (`from` $\le$ `to`), ví, danh mục, loại chứng từ, từ khóa; mở xem chi tiết cặp dòng bút toán Nợ/Có (`ledger_entries`), tỷ giá `fx_rate_snapshot` và liên kết giao dịch đảo. | `200 OK` (tối đa `100` dòng/trang) · Khoảng ngày ngược: `400`/`422` |
| **FR12.02** | Kiểm toán Đối soát Sổ cái Độc lập (`Reconciliation`) | Tính tổng lũy kế phát sinh `DEBIT` và `CREDIT` trên toàn bộ `ledger_entries` của các chứng từ `POSTED`/`REVERSED` (loại trừ `DRAFT` theo `BR14`), kiểm định đồng thời 2 bất biến: (1) *Trial Balance toàn cục* $\sum \text{Debit}_{\text{Base}} == \sum \text{Credit}_{\text{Base}}$ (`BR01`) và (2) *Khớp số dư từng ví* `cached_balance == LedgerDerivedBalance`. | `200 OK` kèm trạng thái `BALANCED` hoặc chi tiết chênh lệch từng ví |
| **FR12.03** | Xuất Sao kê CSV chuẩn `UTF-8 BOM` | Kết xuất danh sách giao dịch thỏa bộ lọc (giới hạn an toàn $\le 10.000$ dòng/lần) kèm tiền tố **`UTF-8 BOM` (`\xEF\xBB\xBF`)** giúp Microsoft Excel trên Windows hiển thị tiếng Việt có dấu chính xác 100%. | `200 OK` (`text/csv; charset=utf-8`) |
| **FR12.04** | Phòng chống `OWASP CSV Formula Injection` (`BR13`) | Quét mọi trường chuỗi tự do (mô tả, tên ví, tên danh mục, đối tác); nếu bắt đầu bằng ký tự kích hoạt công thức bảng tính (`=`, `+`, `-`, `@`, `\t`, `\r`), tự động chèn dấu nháy đơn `'` phía trước để vô hiệu hóa thực thi lệnh độc hại (như `=cmd|...`). | Chặn 100% nguy cơ thực thi macro/công thức độc hại trên Excel/LibreOffice |

### 1.2. Đặc tả Kịch bản Use Case `UC10` — Kiểm toán Đối soát & Xuất Dữ liệu CSV
- **Tác nhân:** Người dùng cá nhân (`A01`).
- **Tiền điều kiện:** Phiên đăng nhập hợp lệ (`userId` trích từ JWT theo `BR11`).
- **Hậu điều kiện:** Báo cáo đối soát phản ánh trung thực độ khớp 100% giữa bộ đệm ví và sổ cái kép; tệp CSV tải về an toàn trước lỗi font và lỗ hổng Formula Injection.

| Bước / Nhánh | Luồng xử lý chi tiết |
| :---: | :--- |
| **Luồng chính (`B1–B5`)** | **B1:** Người dùng mở mục *"Báo cáo & Đối soát"*, chọn khoảng thời gian và bộ lọc. **B2:** Hệ thống trả danh sách giao dịch phân trang kèm chi tiết bút toán Nợ/Có. **B3:** Người dùng nhấn *"Kiểm toán Đối soát Sổ cái"* $\rightarrow$ `ReportService` đối chiếu tổng phát sinh `ledger_entries` với `wallets.cached_balance` và xác nhận khớp `100%`. **B4:** Người dùng nhấn *"Xuất CSV"*. **B5:** Hệ thống khử ký tự nguy hiểm theo chuẩn OWASP (`BR13`), chèn `UTF-8 BOM` và truyền tệp tải về trình duyệt. |
| **Luồng ngoại lệ** | • **`EF10.01` (`400`/`422`):** Ngày bắt đầu lớn hơn ngày kết thúc.<br>• **`EF10.02` (Chuỗi chứa `=cmd|' /C calc'!A0`):** Bộ lọc bảo mật tự động bọc thành `'=cmd|' /C calc'!A0`, được kiểm chứng tự động bởi bộ E2E `test_fr12_suite.py` (`24/24 PASS`). |

---

## 2. Mô hình hóa UML Phân hệ (`uc_app_d`, `ad_app_d`, `sq07`, `cd_app_de`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục D](../02_elaboration/uml_modeling/usecase_diagram/uc_app_d_reconciliation_csv.png)
- **Sơ đồ Hoạt động & Tuần tự:**
  ![AD Phụ lục D](../02_elaboration/uml_modeling/activity_diagram/ad_app_d_reconciliation_csv.png)
  ![SQ07 Reconciliation CSV](../02_elaboration/uml_modeling/sequence_diagram/sq07_reconciliation_csv.png)
- **Sơ đồ Lớp Thiết kế:**
  ![CD Phụ lục D & E](../02_elaboration/uml_modeling/class_diagram/cd_app_de_reports_admin_privacy.png)
  `ReportController` (`<<Controller>>`) $\rightarrow$ `ReconciliationService` & `ExportService` (`<<Service>>` khử `OWASP Formula Injection` + gắn `UTF-8 BOM`) $\rightarrow$ `ReportDAO` (`<<DAO>>`).

## 3. Thiết kế Bảng Cơ sở Dữ liệu Liên quan (`export_audit_logs` — `erd_app_de_audit_admin`)

![ERD Phụ lục D & E](../02_elaboration/database_design/erd_app_de_audit_admin.png)

| Tên Bảng (`Migration`) | Các Cột Dữ liệu & Khóa Chính/Ngoại | Ràng buộc Kiểm toán & An ninh (`BR13`) |
| :--- | :--- | :--- |
| **`export_audit_logs`** (`028`) | `id BIGINT PK`, `user_id BIGINT FK`, `export_type VARCHAR(50)`, `row_count INT UNSIGNED`, `file_hash CHAR(64)`, `ip_address VARCHAR(45)`, `created_at TIMESTAMP` | Lưu vết bất biến mọi lần xuất sao kê CSV/báo cáo kèm số dòng kết xuất và mã băm toàn vẹn `SHA-256` của tệp tải về. |
| *(Tham chiếu bảng Core)* | `wallets`, `financial_transactions`, `ledger_entries` ([database_design.md](../02_elaboration/database_design.md)) | Nguồn dữ liệu đối chiếu độc lập giữa `wallets.cached_balance` và tổng đại số `ledger_entries` của các chứng từ `POSTED`/`REVERSED` (`BR01, BR14`). |

---

## 4. Đặc tả Hợp đồng RESTful API (`/reports/*` — 3 Endpoints)

| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Cơ chế An toàn (`UC10`) | Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /reports/reconcile` | Đối soát số dư từng ví (hoặc toàn bộ ví của `userId`) bằng cách so khớp `cached_balance` với tổng lũy kế `DEBIT - CREDIT` trong `ledger_entries`; ghi cảnh báo nếu $\Delta \ne 0$. | `200`: `{ status: "MATCHED", items: [{ walletId, cachedBalance, ledgerSum, delta }] }` |
| `GET /reports/trial-balance` | Lập Bảng cân đối số phát sinh toàn cục trên 5 nhóm tài khoản COA (`ASSET, LIABILITY, EQUITY, INCOME, EXPENSE`), xác nhận $\sum \text{Debit}_{\text{Base}} == \sum \text{Credit}_{\text{Base}}$ (`BR01`). | `200`: `{ balanced: true, totalDebit, totalCredit, accounts: [...] }` |
| `GET /reports/export/csv` | Lọc giao dịch (`from, to, walletId, categoryId`), khử ký tự đầu `=, +, -, @, \t, \r` bằng tiền tố `'` (`OWASP CSV Formula Injection`), đính kèm `UTF-8 BOM` (`\xEF\xBB\xBF`) và ghi `export_audit_logs`. | `200` (`text/csv; charset=utf-8` attachment, giới hạn an toàn theo `CSV_EXPORT_MAX_ROWS`) |
