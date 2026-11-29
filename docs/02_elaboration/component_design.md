# Thiết Kế Kiến Trúc Thành Phần & Cấu Trúc Triển Khai Trọng Tâm — WealthFlow

> **Kiến trúc thực thi:** `2-Tier Layered Modular Monolith` theo mẫu `BCE+D` (`54` lớp PHP 8.2+ thuần + Vanilla ES6 SPA)  
> **Tham chiếu:** [SRS.md](./SRS.md) · [class_diagram.md](./uml_modeling/class_diagram.md) · [database_design.md](./database_design.md) · [api_design.md](./api_design.md) · [coding_standard.md](../03_construction/coding_standard.md)

---

## 1. Mô Hình Kiến Trúc Phần Mềm (`Modular Monolith + BCE+D`)

Để tối ưu hiệu năng triển khai và phân rã độc lập cho nhóm 4 thành viên không xung đột mã nguồn, `WealthFlow` áp dụng kiến trúc **Đơn khối Phân mô-đun (`Modular Monolith`)** kết hợp quy tắc phân tầng một chiều **`BCE+D`**:

![Kiến trúc Phân tầng Modular Monolith BCE+D](./architecture/arch02_layered_bced.png)

- **Quy tắc phụ thuộc bất biến:** `Controller` không được viết truy vấn SQL hay công thức kế toán; `DAO` chỉ thực thi câu lệnh `PDO` tham số hóa và khóa dòng `SELECT ... FOR UPDATE`, tuyệt đối không tự ý `commit()` giao dịch đang mở của `Service`.

---

## 2. Tầng Hạ Tầng Kỹ Thuật Dùng Chung (`source/backend/src/Core/` — 10 Lớp)

| Tên Lớp (`WealthFlow\Core`) | Tệp Vật lý | Vai trò trong Chu trình Xử lý Request |
| :--- | :--- | :--- |
| `Config` | `src/Core/Config.php` | Nạp và thẩm định cấu hình môi trường (`DB_*`, `APP_KEY`, `APP_URL`, `MAIL_TRANSPORT`). |
| `Database` | `src/Core/Database.php` | Quản lý kết nối Singleton `PDO` (`ERRMODE_EXCEPTION`, `EMULATE_PREPARES = false`, `UTC`) & dựng lược đồ SQLite in-memory cho kiểm thử tự động. |
| `Router` & `Request` | `src/Core/{Router,Request}.php` | Định tuyến `63` endpoints `/api/*`, giải mã JSON body và đọc header `Idempotency-Key`. |
| `JsonResponse` & `ApiException` | `src/Core/{JsonResponse,ApiException}.php` | Đóng gói đồng nhất phản hồi JSON Envelope (`success, data, error`) và ánh xạ mã lỗi HTTP chuẩn (`400..503`). |
| `AuthContext` & `TokenService` | `src/Core/{AuthContext,TokenService}.php` | Ký/giải mã JWT `HS256`, quản lý Cookie `HttpOnly` và thực thi phân quyền `USER` vs. `ADMIN` (`BR11`). |
| `EmailService` & `WelcomeEmailQueue` | `src/Core/{EmailService,WelcomeEmailQueue}.php` | Vận chuyển email OTP / chào mừng qua SMTP hoặc ghi tệp `.eml` cục bộ khi kiểm thử. |

---

## 3. Ánh Xạ Thành Phần Vật Lý của 4 Trụ Cột Core (`src/Modules/`)

### 3.1. Trụ cột Core 1 — Ví Đa tiền tệ & Động cơ Sổ cái Kế toán Kép (`Wallets` & `Transactions`)
| Lớp / Mô-đun Vật lý | Đường dẫn trong `source/` | Tầng `BCE+D` | Trách nhiệm Kỹ thuật Cốt lõi |
| :--- | :--- | :---: | :--- |
| `WalletController` | `backend/src/Modules/Wallets/WalletController.php` | `Boundary` | Tiếp nhận 8 endpoints ví (`list, create, show, history, update, adjust, archive, delete`). |
| `WalletService` & `WalletDAO` | `backend/src/Modules/Wallets/{WalletService,WalletDAO}.php` | `Control / DAO` | Mở sổ đối ứng `EQUITY_OPENING`, điều chỉnh `EQUITY_SYSTEM_RECON` (`BR02`), khóa dòng ví `FOR UPDATE` (`BR04`). |
| `TransactionController` | `backend/src/Modules/Transactions/TransactionController.php` | `Boundary` | Tiếp nhận ghi nhận thu/chi, chuyển khoản nội bộ, đảo giao dịch và tỷ giá ngoại tệ. |
| `LedgerService` | `backend/src/Modules/Transactions/LedgerService.php` | `Control` | **Trái tim kế toán:** thực thi `executeIdempotently()` (`BR13`), khóa cặp ví `ID ASC` (`BR05`), cân bằng $\sum \text{Debit} = \sum \text{Credit}$ bằng `BCMath` (`BR01, BR03`) và đảo bút toán `Reversal` (`BR06`). |
| `ExchangeRateService` & `VietcombankRateProvider` | `backend/src/Modules/Transactions/*.php` | `Control` | Đồng bộ tỷ giá ngoại tệ và chốt cứng `fx_rate_snapshot` tại thời điểm giao dịch (`BR04`). |
| `LedgerDAO` & `CategoryDAO` | `backend/src/Modules/Transactions/{LedgerDAO,CategoryDAO}.php` | `DataAccess` | Ghi nguyên tử `financial_transactions`, `ledger_entries`, `idempotency_keys` và tài khoản sổ cái `ledger_accounts`. |

### 3.2. Trụ cột Core 2 — Kiểm soát Ngân sách Tháng & Cảnh báo (`Modules/Budgets/`)
| Lớp / Mô-đun Vật lý | Đường dẫn trong `source/` | Tầng `BCE+D` | Trách nhiệm Kỹ thuật Cốt lõi |
| :--- | :--- | :---: | :--- |
| `BudgetController` | `backend/src/Modules/Budgets/BudgetController.php` | `Boundary` | Phục vụ 5 endpoints quản lý và tổng hợp hạn mức ngân sách theo kỳ `YYYY-MM`. |
| `BudgetService` & `BudgetDAO` | `backend/src/Modules/Budgets/{BudgetService,BudgetDAO}.php` | `Control / DAO` | Tính chi tiêu ròng `NetSpend` (`BR07`) và vận hành máy trạng thái `Jump-Over-Yellow` (`80%/100%`, bật kép `notified_80, notified_100` kèm `dedup_key` theo `BR08`). |

### 3.3. Trụ cột Core 3 — Tín dụng Vi mô & Tách Gốc – Lãi (`Modules/Loans/`)
| Lớp / Mô-đun Vật lý | Đường dẫn trong `source/` | Tầng `BCE+D` | Trách nhiệm Kỹ thuật Cốt lõi |
| :--- | :--- | :---: | :--- |
| `LoanController` | `backend/src/Modules/Loans/LoanController.php` | `Boundary` | Phục vụ 4 endpoints hợp đồng vay/cho vay và ghi nhận thanh toán kỳ nợ. |
| `LoanService` & `LoanDAO` | `backend/src/Modules/Loans/{LoanService,LoanDAO}.php` | `Control / DAO` | Sinh lịch trả nợ, giải ngân đối ứng Tài sản $\leftrightarrow$ Công nợ và bóc tách thanh toán thành `LOAN_PAYMENT` (giảm gốc) + `EXPENSE`/`INCOME` (lãi/phí theo `BR17`). |

### 3.4. Trụ cột Core 4 — Vàng Tích lũy `WAC` & Phân tích Tài sản ròng (`Modules/Wealth/`)
| Lớp / Mô-đun Vật lý | Đường dẫn trong `source/` | Tầng `BCE+D` | Trách nhiệm Kỹ thuật Cốt lõi |
| :--- | :--- | :---: | :--- |
| `GoldController`, `GoldAssetService`, `GoldHoldingDAO` | `backend/src/Modules/Wealth/Gold*.php` | `B / C / D` | Quản lý khối lượng vàng `DECIMAL(18,4)`, tính giá vốn bình quân gia quyền `WAC` khi mua và hạch toán lãi/lỗ thực hiện khi bán (`BR15`). |
| `AnalyticsDashboardController`, `NetWorthAnalyticsService`, `NetWorthSnapshotDAO` | `backend/src/Modules/Wealth/{Analytics*,NetWorth*}.php` | `B / C / D` | Tổng hợp thời gian thực $\text{Net Worth} = \text{Assets} - \text{Liabilities}$ (`BR16`), bảo vệ `Saving Rate` khi `Income <= 0` (`BR18`) và lưu chuỗi lịch sử 6 tháng. |

### 3.5. Bảng Điều hướng Thành phần của 6 Phân hệ Bổ trợ
| Thư mục Module | Các Lớp PHP Thành phần | Số lớp | Đặc tả Chi tiết |
| :--- | :--- | :---: | :--- |
| `src/Modules/Auth/` | `AuthController`, `AuthService`, `UserDAO` | `3` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| `src/Modules/Recurring/` | `RecurringController`, `RecurringService`, `RecurringWorker`, `RecurringRuleDAO` | `4` | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| `src/Modules/Goals/` | `GoalController`, `GoalService`, `FinancialGoalDAO` | `3` | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| `src/Modules/Reports/` | `ReportController`, `ReconciliationService`, `ExportService`, `ReportDAO` | `4` | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| `src/Modules/{Notifications,Admin,Privacy}/` | `Notification*` (3), `Admin*` + `AuditLogDAO` (4), `PrivacyController` + `AccountDataExportService` (2) | `9` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 4. Cấu Trúc Thư Mục Triển Khai Vật Lý Rút Gọn (`source/`)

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
