# Đặc Tả Hợp Đồng RESTful API Trọng Tâm — WealthFlow

> **Điểm vào thực tế:** `source/backend/public/index.php` (**63 RESTful Endpoints** đăng ký trên `WealthFlow\Core\Router`)  
> **Tham chiếu:** [SRS.md](./SRS.md) · [sequence_diagram.md](./uml_modeling/sequence_diagram.md) · [database_design.md](./database_design.md) · [coding_standard.md](../03_construction/coding_standard.md)

---

## 1. Quy Chuẩn Giao Thức, Bảo Mật Biên & Khung Phản Hồi (`Uniform JSON Envelope`)

### 1.1. Headers Bắt buộc & Bảo vệ Chống Giả mạo / Trùng lặp
| Header | Phạm vi áp dụng | Cơ chế Kiểm soát Thực tế trong `public/index.php` & `LedgerService` |
| :--- | :--- | :--- |
| `Cookie: wf_access=...` *(hoặc Bearer)* | Toàn bộ API bảo vệ | Cookie `HttpOnly` xác thực phiên sống qua `AuthService::authenticate()` & `AuthContext`. |
| `Content-Type: application/json` | `POST`, `PUT` | Bắt buộc khớp `application/json`; sai định dạng bị chặn ngay với `415 INVALID_CONTENT_TYPE`. |
| `X-WealthFlow: 1` + `Origin` | `POST`, `PUT`, `DELETE` | Hàm `validateSameOriginRequest()` kiểm tra `X-WealthFlow == '1'`, `Origin` và `Sec-Fetch-Site` chống tấn công CSRF (`403 CSRF_REJECTED`). |
| `Idempotency-Key: <UUIDv4>` | Ghi sổ / Chuyển ví / Đảo sổ / Vay | Đối chiếu `(user_id, request_key)` + băm `SHA-256` payload (`BR13`): gửi lặp cùng payload trả lại kết quả cũ; khác payload trả `409 IDEMPOTENCY_CONFLICT`. |

### 1.2. Cấu trúc JSON Envelope Đồng nhất (`JsonResponse`) & Quy chuẩn Mã Lỗi
- **Thành công (`200 OK` / `201 Created`):** `{ "success": true, "data": { ... } }`
- **Thất bại (`4xx` / `5xx`):** `{ "success": false, "error": { "code": "...", "message": "Thông báo tiếng Việt rõ nghĩa", "fields": { ... } } }`
- **Bảng ánh xạ mã HTTP cốt lõi:** `400/422` (vi phạm miền dữ liệu hoặc thiếu số dư khả dụng `BR04`), `401` (`UNAUTHENTICATED` / `INVALID_CREDENTIALS`), `403` (`ACCOUNT_LOCKED`, `ACCOUNT_CLOSED`, `CSRF_REJECTED`, hoặc `ADMIN` gọi API cá nhân `BR11`), `404` (không tồn tại hoặc khác chủ sở hữu chống IDOR `BR11`), `409` (trùng email/tên ví/ngân sách tháng hoặc lệch payload `Idempotency-Key`), `429` (vượt ngưỡng `auth_rate_limits`), `503` (`SERVICE_UNAVAILABLE`).

---

## 2. Phân Bổ Toàn Cảnh 63 Endpoints Thực Tế (`public/index.php`)

- **Hạ tầng kiểm tra sức khỏe (2 endpoints):** `GET /health`, `GET /features`.
- **4 Cụm Trụ cột Core (28 endpoints — Đặc tả chi tiết tại Mục 3 dưới đây):** `/wallets` (8), `/exchange-rates` (3), `/transactions` (5), `/budgets` (5), `/loans` (4), `/gold` (5 — gộp chung nhóm Core 4 với `/analytics` 3 = **33 endpoints Core**).
- **6 Cụm Phân hệ Bổ trợ (28 endpoints — Đặc tả tại `05_appendices/`):** `/auth` (9), `/categories` (4), `/recurring` (5), `/notifications` (3), `/goals` (8), `/reports` (3), `/privacy` (1), `/admin` (13) *(tổng cộng đúng **63 routes** trên `Router`)*.

---

## 3. Đặc Tả Hợp Đồng Chi Tiết của 4 Cụm API Trụ Cột Core

### 3.1. Cụm Core 1A — Quản lý Ví Đa tiền tệ & Tỷ giá Ngoại tệ (`/wallets`, `/exchange-rates`)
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

### 3.2. Cụm Core 1B — Giao dịch Thu/Chi, Chuyển khoản `Lock ASC` & Đảo Bút toán (`/transactions`)
| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC03, UC04`) | Payload Đầu vào / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /transactions` | Lọc phân trang lịch sử chứng từ theo `from, to, walletId, categoryId, type, page, limit`. | `200`: `{ transactions: [...], pagination }` |
| `GET /transactions/{id}` | Xem chi tiết chứng từ kèm mảng dòng bút toán kép Nợ/Có (`ledger_entries`) và `fxRateSnapshot`. | `200`: `{ transaction, entries: [...] }` |
| `POST /transactions` | Ghi nhận `INCOME` hoặc `EXPENSE` với `Idempotency-Key` (`BR13`), khóa ví `FOR UPDATE` (`BR12`), kiểm tra khả dụng (`BR04`), cân bằng Nợ/Có bằng `BCMath` (`BR01`) và kích hoạt đánh giá ngân sách `SYS02`. | Body: `{ walletId, categoryId, type, amount, occurredOn, description }` -> `201`: `{ transactionId, newWalletBalance, budgetStatus }` |
| `POST /transactions/transfer` | Chuyển tiền nội bộ giữa `fromWalletId != toWalletId`, khóa 2 ví theo thứ tự `min(id) -> max(id)` chống Deadlock (`BR05`), quy đổi `FX Snapshot` nếu khác tiền tệ. | Body: `{ fromWalletId, toWalletId, amount, occurredOn, description }` -> `201` |
| `POST /transactions/{id}/reverse` | Đảo chứng từ `POSTED` bất biến (`BR06`): sinh chứng từ đảo ngược chiều `DEBIT <-> CREDIT` gắn `original_transaction_id`, khôi phục ví và cập nhật lại `NetSpend` ngân sách. | Body: `{ reason }` -> `200`: `{ reversalTransactionId }` · Đã đảo trước đó: `422` |

---

### 3.3. Cụm Core 2 — Thiết lập Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow` (`/budgets`)
| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC05, SYS02`) | Payload Đầu vào / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /budgets?month=YYYY-MM` | Danh sách hạn mức ngân sách tháng kèm `spentAmount`, `remainingAmount`, `usagePercent` và `alertLevel` (`GREEN / YELLOW / RED`). | `200`: `{ month, budgets: [...] }` |
| `GET /budgets/summary?month=YYYY-MM` | Tổng hợp toàn bộ trần ngân sách, tổng đã chi, số danh mục cảnh báo Vàng (`>=80%`) và vượt trần Đỏ (`>=100%`). | `200`: `{ totalBudgetLimit, totalSpent, overBudgetCount, warningCount }` |
| `POST /budgets` | Tạo hạn mức tháng (`limitAmount > 0`) cho danh mục `EXPENSE` (`BR07`); khôi phục nếu từng `ARCHIVED`, trả `409` nếu đã `ACTIVE`. | Body: `{ categoryId, month, limitAmount }` -> `201` |
| `PUT /budgets/{id}` & `DELETE /budgets/{id}` | Điều chỉnh `limitAmount` (tính lại ngay mức cảnh báo `BR08`) hoặc chuyển ngân sách sang trạng thái lưu trữ `ARCHIVED`. | `200 OK` |

---

### 3.4. Cụm Core 3 — Hợp đồng Tín dụng Vi mô & Thanh toán Tách Gốc – Lãi (`/loans`)
| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC07, BR17`) | Payload Đầu vào / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /loans` | Liệt kê hợp đồng `BORROWED` (Đi vay) & `LENT` (Cho vay) kèm tổng dư nợ gốc phải trả / phải thu còn lại. | `200`: `{ loans: [...], summary }` |
| `POST /loans` | Khởi tạo hợp đồng kèm lịch phân kỳ `loan_repayment_schedules`; nếu giải ngân vào ví thì hạch toán `ASSET <-> LIABILITY/RECEIVABLE` (**không ghi vào `INCOME`/`EXPENSE`**). | Body: `{ title, partnerName, loanDirection, walletId, principalOriginal, interestRateYear, termMonths, startDate }` -> `201` |
| `GET /loans/{id}` | Xem chi tiết hợp đồng, bảng lịch phân kỳ (`schedules`) và lịch sử các đợt thanh toán (`payments`). | `200`: `{ loan, schedules, payments }` |
| `POST /loans/{id}/payments` | Thanh toán kỳ nợ tách bạch nguyên tử: `principalAmount` (`<= principal_remaining`, giảm gốc qua `LOAN_PAYMENT`) và `interestFeeAmount` (`EXPENSE` hoặc `INCOME`); tự đóng sang `PAID_OFF` khi dư gốc về `0`. | Body: `{ walletId, principalAmount, interestFeeAmount, paidOn, categoryId }` -> `200` |

---

### 3.5. Cụm Core 4 — Danh mục Vàng `WAC` & Phân tích Tài sản ròng (`/gold`, `/analytics`)
| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC08, UC11`) | Payload Đầu vào / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /gold` & `GET /gold/{id}` | Danh sách và chi tiết các loại vàng nắm giữ (`RING_9999, SJC_BAR, GOLD_24K`), khối lượng chỉ, giá vốn `WAC`, thị giá và lãi/lỗ tạm tính. | `200`: `{ holdings: [...], summary }` |
| `POST /gold/transactions` | Ghi nhận mua vàng (`BUY` -> tính lại giá vốn bình quân gia quyền `WAC` theo `BR15`) hoặc bán vàng (`SELL` -> kiểm tra `<= quantity_chi`, hạch toán lãi/lỗ thực hiện). | Body: `{ walletId, goldType, actionType, quantityChi, unitPrice, occurredOn }` -> `201` |
| `POST /gold/{id}/revalue` & `POST /gold/{id}/liquidate` | Cập nhật đơn giá thị trường mới nhất (`valuation_per_chi`) hoặc tất toán bán toàn bộ lượng vàng đang nắm giữ về ví. | `200 OK` |
| `GET /analytics/net-worth` | Tổng hợp thời gian thực $\text{Net Worth} = \text{Total Assets} - \text{Total Liabilities}$ (`BR16`, không cộng trùng `Goals`), dòng tiền thuần và `Saving Rate` (`"N/A"` khi `Income <= 0` theo `BR18`). | `200`: `{ netWorth, assets, liabilities, cashFlow, savingRate }` |
| `GET /analytics/net-worth/history` & `GET /analytics/expenses` | Chuỗi điểm dữ liệu `net_worth_snapshots` theo thời gian (`SYS03`) và cơ cấu chi tiêu phân nhóm / xu hướng 6 tháng gần nhất. | `200`: `{ series: [...], categories: [...] }` |

---

## 4. Bảng Điều Hướng Hợp Đồng API của 6 Phân Hệ Bổ Trợ (`05_appendices/`)

| Nhóm Đường dẫn | Số Routes | Các Endpoints Đăng ký trong `public/index.php` | Tài liệu Đặc tả |
| :--- | :---: | :--- | :--- |
| `/auth/*` | `8` *(+1 đóng TK)* | `me, register, login, refresh, logout, change-password, password/forgot, password/reset` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| `/categories/*` & `/recurring/*` | `4 + 5` | CRUD + lưu trữ danh mục; tạo, tạm dừng (`pause`), tiếp tục (`resume`), xóa lịch định kỳ | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| `/goals/*` | `8` | `list, create, show, update, deposit, withdraw, complete, delete` | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| `/reports/*` | `3` | `reconcile, trial-balance, export/csv` (`UTF-8 BOM` + chống `OWASP Formula Injection`) | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| `/notifications/*`, `/admin/*`, `/privacy/*` | `3 + 13 + 2` | Hộp thư thông báo; quản trị danh mục mẫu, cấu hình, `Broadcast`, khóa/mở khóa user, `audit-logs`; xuất JSON & `close-account` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |
