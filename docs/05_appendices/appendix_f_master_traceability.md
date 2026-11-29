# Phụ lục F — Ma trận Truy vết Toàn cục Hai Chiều (`Master Traceability Matrix`)

> **Mục đích:** Xác nhận tính nhất quán khép kín 100% xuyên suốt toàn bộ dự án **WealthFlow** từ Yêu cầu Người dùng (`UR01–UR12`) $\leftrightarrow$ Use Cases (`UC01–UC13`, `SYS01–03`) $\leftrightarrow$ Quy tắc Nghiệp vụ (`BR01–BR18`) $\leftrightarrow$ Thiết kế UML (`UC, AD, SQ, CD`) $\leftrightarrow$ CSDL Vật lý (`29 bảng InnoDB`) $\leftrightarrow$ Hợp đồng API (`63 routes`) $\leftrightarrow$ Lưới Kiểm thử Tự động (`170/170 PASS`).

---

## 1. Ma trận Truy vết 4 Trụ cột Nghiệp vụ Cốt lõi (`Core Pillars` — Chương Chính)

| Trụ cột Core | `UR` | `UC / SYS` | Quy tắc `BR` | Sơ đồ UML (`UC / AD / SQ / CD`) | Bảng CSDL `InnoDB` (`13` bảng Core) | Nhóm API (`33` routes) | Bộ Kiểm thử Tự động |
| :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **Core 1 — Đa Ví, `FX Snapshot` & Sổ cái Kế toán Kép (`Reversal`)** | `UR02`, `UR11` | `UC02`, `UC03`, `UC04` | `BR01–BR06`, `BR12–BR14` | `uc00` · `ad02`, `ad04` · `sq02`, `sq03` · `cd00`, `cd01`, `cd02` | `wallets`, `ledger_accounts`, `financial_transactions`, `ledger_entries`, `idempotency_keys`, `exchange_rates` | `/wallets/*` (`8`), `/exchange-rates/*` (`3`), `/transactions/*` (`5`) | `run_tests.php` (Nhóm 0, 1, 2, 5 — `53` tests) + `contract-smoke` |
| **Core 2 — Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow`** | `UR03` | `UC05`, `SYS02` | `BR07`, `BR08`, `BR14` | `uc00` · `ad03` · `sq02` · `cd00`, `cd02` | `budgets` *(kết hợp `notifications`)* | `/budgets/*` (`5`) | `run_tests.php` (Nhóm 3 — `14` tests) |
| **Core 3 — Tín dụng Vi mô Hai chiều & Tách bạch Gốc – Lãi** | `UR07` | `UC07` | `BR01`, `BR04`, `BR12`, `BR17` | `uc00` · `ad06` · `sq05` · `cd00`, `cd03` | `micro_loans`, `loan_repayment_schedules`, `loan_payments` | `/loans/*` (`4`) | `wealth_goals_test.php` (`9` tests Loans) |
| **Core 4 — Vàng Tích lũy `WAC` & Dashboard Tài sản ròng `Net Worth`** | `UR06`, `UR08` | `UC08`, `UC11`, `SYS03` | `BR03`, `BR15`, `BR16`, `BR18` | `uc00` · `ad07`, `ad09` · `sq06` · `cd00`, `cd03` | `gold_assets`, `gold_transactions`, `net_worth_snapshots` | `/gold/*` (`5`), `/analytics/*` (`3`) | `wealth_goals_test.php` (`16` tests Gold + Net Worth) |

---

## 2. Ma trận Truy vết 6 Phân hệ Bổ trợ (`Supporting Modules` — Phụ lục A – E)

| Phụ lục | Phân hệ Bổ trợ | `UR` | `UC / SYS` | Quy tắc `BR` | Sơ đồ UML | Bảng CSDL `InnoDB` (`16` bảng Phụ) | Nhóm API (`28` routes) | Bộ Kiểm thử Tự động |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **[Phụ lục A](./appendix_a_auth_security.md)** | Định danh, `bcrypt` & Hybrid JWT | `UR01`, `UR11` | `UC01` | `BR11`, `BR18` | `uc_app_a`, `ad_app_a`, `sq01`, `cd_app_a` | `users`, `auth_sessions`, `registration_emails`, `password_reset_tokens`, `auth_rate_limits`, `security_audit_logs` | `/auth/*` (`8`) | `run_tests.php` + `contract-smoke` |
| **[Phụ lục B](./appendix_b_categories_recurring.md)** | Danh mục & Lịch Định kỳ `Date Clamping` | `UR02`, `UR04` | `UC06`, `SYS01` | `BR02`, `BR09`, `BR13` | `uc_app_b`, `ad_app_b`, `sq04`, `cd_app_b` | `categories`, `recurring_schedules`, `recurring_executions` | `/categories/*` (`4`), `/recurring/*` (`5`) | `run_tests.php` (`9` tests) + `wealth_goals` (`2` tests) |
| **[Phụ lục C](./appendix_c_goals_earmarking.md)** | Mục tiêu Tiết kiệm `Goal Earmarking` | `UR05` | `UC09` | `BR04`, `BR10`, `BR16` | `uc_app_c`, `ad_app_c`, `cd_app_c` | `financial_goals`, `goal_allocations` | `/goals/*` (`8`) | `wealth_goals_test.php` (`5` tests Goals) |
| **[Phụ lục D](./appendix_d_reconciliation_csv.md)** | Đối soát Sổ cái & Xuất CSV `OWASP` | `UR09` | `UC10` | `BR01`, `BR13`, `BR14` | `uc_app_d`, `ad_app_d`, `sq07`, `cd_app_de` | `export_audit_logs` *(+ bảng sổ cái)* | `/reports/*` (`3`) | `test_fr12_suite.py` (`24/24` Chrome E2E) |
| **[Phụ lục E](./appendix_e_admin_broadcast_privacy.md)** | Quản trị `Admin`, `Broadcast` & Quyền Riêng tư | `UR01`, `UR10` | `UC12`, `UC13` | `BR11`, `BR18` | `uc_app_e`, `ad_app_e`, `sq08`, `cd_app_de` | `default_categories`, `notifications`, `system_config`, `admin_audit_logs` | `/notifications/*` (`3`), `/admin/*` (`13`), `/privacy/export`, `/auth/close-account` | `run_tests.php` (`11`), `privacy_test.php` (`2`), `test_fr13_suite.py` (`15`) |

---

## 3. Ma trận Độ phủ Kiểm thử theo 18 Quy tắc Nghiệp vụ (`BR01–BR18` $\rightarrow$ Code & Test)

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
