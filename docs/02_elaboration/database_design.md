# Thiết Kế Cơ Sở Dữ Liệu Vật Lý Trọng Tâm (MySQL InnoDB) — WealthFlow

> **Hệ quản trị mục tiêu:** `MySQL 8.2+ / MariaDB 10.4+` · **Engine:** `InnoDB` (`ACID`, Row-Level Locking) · **Charset:** `utf8mb4_unicode_ci`  
> **Quy mô lược đồ thực tế:** **32 tệp SQL Migrations (`001`–`032`)** khởi tạo **29 bảng vật lý**  
> **Tham chiếu:** [SRS.md](./SRS.md) · [class_diagram.md](./uml_modeling/class_diagram.md) · [api_design.md](./api_design.md)

---

## 1. Quy Ước Kỹ Nghệ & Độ Chính Xác Số Học Tài Chính (`BR03`)

1. **Khóa chính & Toàn vẹn tham chiếu:** Sử dụng `BIGINT UNSIGNED AUTO_INCREMENT` (trừ bảng phiên/rọ giới hạn dùng khóa băm `CHAR(64)`); các bảng chứng từ kế toán cốt lõi áp dụng `ON DELETE RESTRICT` để ngăn chặn tuyệt đối việc xóa mồ côi lịch sử sổ cái (`BR02, BR06`).
2. **Kiểu dữ liệu thập phân chính xác tuyệt đối (Loại trừ 100% sai số `FLOAT`/`DOUBLE`):**
   - **Số tiền & Số dư (`amount`, `cached_balance`, `principal_remaining`):** `DECIMAL(24,8)` (tính toán qua `BCMath scale=8`).
   - **Tỷ giá ngoại tệ (`rate`, `fx_rate_snapshot`):** `DECIMAL(24,10)` (`BCMath scale=10`).
   - **Khối lượng vàng tích lũy (`quantity_chi`):** `DECIMAL(18,4)` (chính xác tới `0.0001` chỉ vàng).
3. **Chỉ mục chống trùng lặp nghiệp vụ (`Unique Constraints`):** Khóa cứng ngay tại tầng CSDL cho `uk_idempotency(user_id, request_key)`, `uk_budget_month(user_id, category_id, budget_month)`, `uk_recurring_once(recurring_schedule_id, due_date)` và `uk_notification_dedup(user_id, dedup_key)`.

---

## 2. Sơ Đồ Thực Thể – Mối Quan Hệ Trọng Tâm (`ERD00` & `ERD01`)

### 2.1. Lược đồ Thực thể Trọng tâm Tổng quan (`ERD00` — Sổ cái Kép, Ngân sách & Tài sản)
![ERD00 Core Overview](./database_design/erd00_core_overview.png)

### 2.2. Lược đồ Vật lý Chi tiết Đa tiền tệ, `Idempotency`, Tín dụng Vi mô & Vàng `WAC` (`ERD01`)
![ERD01 Core Wealth & Loans](./database_design/erd01_core_wealth_loans.png)

---

## 3. Từ Điển Dữ Liệu Chi Tiết của 13 Bảng Thuộc 4 Trụ Cột Core

### 3.1. Cụm Core 1 — Ví, Hệ thống Tài khoản Sổ cái, Giao dịch, Tỷ giá & `Idempotency` (6 Bảng)

#### 1. Bảng `wallets` (`006_wallets.sql`) — Nguồn tiền đa tiền tệ
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `user_id` | `BIGINT UNSIGNED` | `PK`, `FK` | Thuộc sở hữu `users(id)` (`ON DELETE RESTRICT`); tên ví duy nhất theo `uk_wallet_user_name`. |
| `wallet_type`, `currency` | `ENUM(...)`, `CHAR(3)` | — | `CASH, BANK, E_WALLET, SAVINGS, CREDIT`; mã tiền ISO 4217 (`VND, USD, EUR`). |
| `cached_balance` | `DECIMAL(24,8)` | — | Số dư sổ sách hiện hành, khóa bằng `SELECT ... FOR UPDATE` khi ghi sổ (`BR12`). |
| `earmarked_balance` | `DECIMAL(24,8)` | — | Số dư đang phong tỏa cho mục tiêu tiết kiệm; khả dụng $\text{cached} - \text{earmarked}$ (`BR04, BR10`). |
| `status` | `ENUM('ACTIVE','ARCHIVED')` | `idx_wallet_user_status` | Cấm xóa vật lý khi đã phát sinh bút toán (`BR02`). |

#### 2. Bảng `ledger_accounts` (`009_ledger_accounts.sql`) — Danh mục tài khoản kế toán 5 nhóm
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `user_id`, `wallet_id` | `BIGINT UNSIGNED` | `PK`, `FK` | Liên kết người dùng và ví vật lý (nếu là tài khoản ví). |
| `code` | `VARCHAR(90)` | `uk_ledger_account` | Mã định danh duy nhất theo user (`WAL_1`, `EQUITY_OPENING`, `EQUITY_SYSTEM_RECON`...). |
| `account_type` | `ENUM(...)` | — | 5 nhóm chuẩn COA: `ASSET, LIABILITY, EQUITY, INCOME, EXPENSE` (`BR02`). |

#### 3. Bảng `financial_transactions` (`010_financial_transactions.sql`) — Chứng từ kế toán gốc
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `user_id`, `category_id` | `BIGINT UNSIGNED` | `PK`, `FK` | `idx_tx_user_date(user_id, occurred_on)` tối ưu lọc báo cáo & ngân sách tháng. |
| `transaction_type` | `ENUM(...)` | — | `INCOME, EXPENSE, TRANSFER, LOAN_DISBURSEMENT, LOAN_PAYMENT, GOLD_PURCHASE, GOLD_SALE, OTHER`. |
| `status` | `ENUM('DRAFT','POSTED','REVERSED')` | — | `DRAFT` chưa sinh dòng sổ cái (`BR14`); `POSTED` bất biến (`BR06`). |
| `amount`, `currency` | `DECIMAL(24,8)`, `CHAR(3)` | `CHECK > 0` | Giá trị nguyên tệ dương tuyệt đối (`BR01, BR03`). |
| `fx_rate_snapshot` | `DECIMAL(24,10)` | — | Lát cắt tỷ giá cố định tại thời điểm giao dịch (`BR04`). |
| `original_transaction_id` | `BIGINT UNSIGNED NULL` | `FK` | Trỏ về chứng từ gốc bị đảo bút toán (`ON DELETE RESTRICT`, `BR06`). |

#### 4. Bảng `ledger_entries` (`011_ledger_entries.sql`) — Dòng bút toán kép Nợ / Có bất biến
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `transaction_id`, `ledger_account_id` | `BIGINT UNSIGNED` | `PK`, `FK` | Gắn chặt với chứng từ và tài khoản kế toán (`ON DELETE RESTRICT`). |
| `entry_side` | `ENUM('DEBIT','CREDIT')` | `idx_ledger_tx` | Chiều hạch toán; tổng `DEBIT` cơ sở == tổng `CREDIT` cơ sở trên từng `transaction_id` (`BR01`). |
| `amount_original`, `amount_base` | `DECIMAL(24,8)` | `CHECK > 0` | Số tiền nguyên tệ và số tiền quy đổi sang `base_currency` theo `fx_rate_snapshot`. |

#### 5. Bảng `idempotency_keys` (`012_idempotency_keys.sql`) & 6. Bảng `exchange_rates` (`021_exchange_rates.sql`)
- **`idempotency_keys`:** `uk_idempotency(user_id, request_key CHAR(36))`, `request_hash CHAR(64)` (`SHA-256`), `transaction_id`, `result_code`, `response_json` — chống trừ tiền đúp trong TTL 24h (`BR13`).
- **`exchange_rates`:** `from_currency CHAR(3)`, `to_currency CHAR(3)`, `rate DECIMAL(24,10) CHECK > 0`, `effective_at DATETIME`, `provider VARCHAR(100)` (`idx_rate_pair_date`).

---

### 3.2. Cụm Core 2 — Ngân sách Chi tiêu Tháng (`013_budgets.sql` — 1 Bảng)

#### 7. Bảng `budgets`
| Cột chính | Kiểu dữ liệu | Khóa / Chỉ mục | Ràng buộc & Ý nghĩa Nghiệp vụ |
| :--- | :--- | :---: | :--- |
| `id`, `user_id`, `category_id` | `BIGINT UNSIGNED` | `PK`, `FK` | Khóa duy nhất `uk_budget_month(user_id, category_id, budget_month)` (`BR07`). |
| `budget_month` | `DATE` | `uk_budget_month` | Quy ước ngày đầu tháng (`YYYY-MM-01`). |
| `limit_amount`, `spent_amount` | `DECIMAL(24,8)` | `CHECK > 0` | Hạn mức trần ($>0$) và chi tiêu ròng lũy kế trong kỳ. |
| `alert_level` | `ENUM('NORMAL','YELLOW_80','RED_100')` | — | Trạng thái màu cảnh báo hiện tại (`BR08`). |
| `is_yellow_sent`, `is_red_sent` | `BOOLEAN` | — | Bộ cờ máy trạng thái `Jump-Over-Yellow` chống phát trùng/phát bù cảnh báo (`BR08`). |

---

### 3.3. Cụm Core 3 — Tín dụng Vi mô & Lịch Trả nợ (`016–018` — 3 Bảng)

#### 8. Bảng `micro_loans`, 9. `loan_repayment_schedules` & 10. `loan_payments`
| Tên Bảng | Các Cột Dữ liệu & Khóa Trọng tâm | Ràng buộc Nghiệp vụ (`BR17`) |
| :--- | :--- | :--- |
| **`micro_loans`** | `id PK`, `user_id FK`, `wallet_id FK`, `loan_direction ENUM('BORROWED','LENT')`, `principal_original DECIMAL(24,8)`, `principal_remaining DECIMAL(24,8)`, `interest_rate_year DECIMAL(8,4)`, `term_months`, `next_due_date`, `status ENUM('ACTIVE','PAID_OFF','DEFAULTED')` | `principal_original > 0`, `principal_remaining >= 0`; tự chuyển `PAID_OFF` khi dư gốc bằng `0`. |
| **`loan_repayment_schedules`** | `id PK`, `loan_id FK`, `period_number`, `due_date`, `principal_due`, `interest_due`, `principal_paid`, `interest_paid`, `status ENUM('PENDING','PARTIAL','PAID','OVERDUE')` | Bảng phân kỳ gốc/lãi dự kiến và tiến độ thực trả từng kỳ. |
| **`loan_payments`** | `id PK`, `loan_id FK`, `transaction_id FK`, `principal_amount DECIMAL(24,8)`, `interest_fee_amount DECIMAL(24,8)`, `paid_on DATE` | Lưu tách bạch tuyệt đối phần trả gốc (`principal_amount`) và phần lãi/phí (`interest_fee_amount`). |

---

### 3.4. Cụm Core 4 — Danh mục Vàng `WAC` & Lịch sử `Net Worth` (`019, 020, 024, 030` — 3 Bảng)

#### 11. Bảng `gold_assets`, 12. `gold_transactions` & 13. `net_worth_snapshots`
| Tên Bảng | Các Cột Dữ liệu & Khóa Trọng tâm | Ràng buộc Nghiệp vụ (`BR15, BR16`) |
| :--- | :--- | :--- |
| **`gold_assets`** | `id PK`, `user_id FK`, `gold_type ENUM('RING_9999','SJC_BAR','GOLD_24K')`, `quantity_chi DECIMAL(18,4)`, `total_cost_basis DECIMAL(24,8)`, `weighted_avg_cost DECIMAL(24,8)`, `valuation_per_chi DECIMAL(24,8)`, `status ENUM('HELD','LIQUIDATED')` | Lưu khối lượng chính xác đến `0.0001` chỉ và đơn giá vốn bình quân gia quyền `WAC`. |
| **`gold_transactions`** | `id PK`, `gold_asset_id FK`, `user_id FK`, `wallet_id FK`, `transaction_type ENUM('BUY','SELL','REVALUATION')`, `quantity_chi DECIMAL(18,4)`, `unit_price DECIMAL(24,8)`, `total_amount DECIMAL(24,8)`, `occurred_on` | Nhật ký kiểm toán mọi lần mua thêm, bán thanh lý hoặc định giá lại thị trường. |
| **`net_worth_snapshots`** | `id PK`, `user_id FK`, `snapshot_date DATE` (`uk_snapshot_day`), `total_assets DECIMAL(24,8)`, `total_liabilities DECIMAL(24,8)`, `net_worth DECIMAL(24,8)`, `breakdown_json JSON` | Ảnh chụp bất biến cuối ngày (`SYS03`) phục vụ biểu đồ xu hướng Tài sản ròng 6 tháng. |

---

## 4. Bảng Điều Hướng Từ Điển 16 Bảng Thuộc 6 Phân Hệ Bổ Trợ (`05_appendices/`)

| Cụm Sơ đồ ERD | Danh sách 16 Bảng Vật lý Bổ trợ (`Migrations`) | Nơi Đặc tả Chi tiết |
| :---: | :--- | :--- |
| **`erd_app_a_auth`** | `users` (`001, 032`), `auth_sessions` (`002`), `registration_emails` (`002`), `password_reset_tokens` (`003`), `auth_rate_limits` (`004`), `security_audit_logs` (`005`) | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **`erd_app_b_categories_recurring`** | `categories` (`007, 031`), `recurring_schedules` (`014`), `recurring_executions` (`015`) | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **`erd_app_c_goals`** | `financial_goals` (`022`), `goal_allocations` (`023, 029`) | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| **`erd_app_de_audit_admin`** | `export_audit_logs` (`028`) | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| **`erd_app_de_audit_admin`** | `default_categories` (`008`), `notifications` (`025`), `system_config` (`026`), `admin_audit_logs` (`027`) | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |
