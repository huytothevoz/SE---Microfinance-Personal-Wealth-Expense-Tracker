# ĐẶC TẢ YÊU CẦU PHẦN MỀM TRỌNG TÂM (SRS) — WEALTHFLOW

> **Đề tài:** Hệ thống Quản lý Tài chính Cá nhân, Tài sản Tích lũy & Tài chính Vi mô Thông minh (`WealthFlow`)  
> **Đơn vị:** Khoa CNTT — Trường Đại học Tôn Đức Thắng · **Môn học:** Công nghệ Phần mềm (Lớp N3) · **GVHD:** ThS. Võ Thị Kim Anh  
> **Nhóm thực hiện (Nhóm Voz):** Võ Trịnh Quốc Huy · Võ Văn Khôi Nguyên · Nguyễn Thành Trung · Phan Nguyễn Tuấn Kiệt  
> **Kiến trúc chuẩn hóa:** `PHP 8.2+ Modular Monolith (BCE+D)` · `MySQL 8.2+/MariaDB 10.4+ InnoDB` · `BCMath Decimal` · `bcrypt (cost=12)`

---

## 1. Giới thiệu, Ranh giới Hệ thống & Yêu cầu Người dùng (`UR01–UR12`)

### 1.1. Tầm nhìn Sản phẩm
**WealthFlow** chuyển dịch quản lý tài chính cá nhân từ *"Ghi chép thu chi thụ động" (`Passive Expense Tracking`)* sang *"Quản trị tài sản ròng, kiểm soát ngân sách và công nợ vi mô chủ động" (`Active Personal Wealth & Microfinance Management`)* dựa trên nền tảng **Sổ cái Kế toán Kép (`Double-Entry Bookkeeping`)** chuẩn xác tuyệt đối.

### 1.2. Ranh giới Hệ thống (`In-Scope` vs. `Out-of-Scope`)
| Hạng mục | Phạm vi Hệ thống Thực hiện (`In-Scope`) | Ngoài Phạm vi (`Out-of-Scope / Non-Goals`) |
| :--- | :--- | :--- |
| **1. Đa ví & Sổ cái Kép** | Quản lý ví Tiền mặt, Ngân hàng, Ví điện tử, Tiết kiệm, Thẻ tín dụng (`VND/USD/EUR`), chốt tỷ giá `Snapshot` và đảo bút toán bất biến (`Reversal`). | Không kết nối Napas/VietQR hay ngân hàng để chuyển tiền thật ngoài đời; không tự động cào sao kê Open Banking. |
| **2. Ngân sách Tháng** | Đặt hạn mức tháng theo danh mục chi tiêu, giám sát chi ròng thời gian thực, cảnh báo mềm `80%` (Vàng) và `100%` (Đỏ) chống gửi trùng. | Không can thiệp khóa thẻ ngân hàng hay chặn cứng quyền chi tiêu thực tế của người dùng (*Soft-Limit Policy*). |
| **3. Tín dụng Vi mô** | Quản lý hợp đồng Đi vay (`BORROWED`) & Cho vay (`LENT`), lịch trả nợ, tách bạch bắt buộc phần Gốc và phần Lãi/Phí trong từng lần thanh toán. | Không phải sàn P2P Lending hay tổ chức tín dụng; không thẩm định tín dụng hay giải ngân tiền thật. |
| **4. Vàng & `Net Worth`** | Theo dõi vàng tích lũy (`RING_9999`, `SJC_BAR`, `GOLD_24K`) theo đơn vị **Chỉ**, tính giá vốn bình quân gia quyền (`WAC`) và hợp nhất `Net Worth`. | Không định giá bất động sản, phương tiện hay các tài sản chịu khấu hao vật lý phức tạp. |
| **5. Quản trị & Tuân thủ** | Quản trị tài khoản vi phạm, thống kê vĩ mô cô lập dữ liệu cá nhân (`BR11`), phát `Broadcast`, xuất dữ liệu JSON & tự đóng tài khoản (NĐ 13/2023). | Không cung cấp giao diện sao lưu/phục hồi CSDL vật lý cấp hệ điều hành trên Web UI. |

### 1.3. Danh mục 12 Yêu cầu Người dùng (`UR01–UR12`)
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

## 2. Bối cảnh Hệ thống, Kiến trúc Nền tảng & 18 Quy tắc Nghiệp vụ (`BR01–BR18`)

### 2.1. Định nghĩa Tác nhân (`Actors`) & Giao diện Tích hợp (`Interfaces`)
![Sơ đồ Ngữ cảnh Hệ thống WealthFlow](./architecture/arch01_system_context.png)

| Mã | Tên Tác nhân / Giao diện | Vai trò & Ranh giới Quyền hạn |
| :---: | :--- | :--- |
| **`A01`** | **Người dùng cá nhân (`User`)** | Sở hữu và thao tác toàn bộ ví, sổ cái thu/chi, ngân sách, khoản vay, vàng và mục tiêu của riêng mình; bị cô lập tuyệt đối khỏi dữ liệu của người dùng khác (`BR11`). |
| **`A02`** | **Quản trị viên (`System Admin`)** | Quản lý trạng thái tài khoản (`ACTIVE`/`LOCKED`), danh mục mẫu, cấu hình hệ thống và phát `Broadcast`; bị chặn cứng `403 Forbidden` trước mọi API sổ sách cá nhân (`BR11`). |
| **`A03`** | **Nguồn Tỷ giá Ngoại tệ (`Rates API`)** | Cung cấp tỷ giá tham chiếu `USD/VND`, `EUR/VND` (Vietcombank XML/JSON qua giao tiếp `IF02`) để lưu bảng lịch sử `exchange_rates` mà không ghi đè các `fx_rate_snapshot` cũ. |
| **`SYS`** | **Bộ thực thi Tác vụ nền (`Workers`)** | Vận hành 3 luồng tự động: `SYS01` (quét lịch định kỳ `00:05`), `SYS02` (đánh giá ngưỡng ngân sách sau ghi sổ), `SYS03` (đồng bộ tỷ giá & chụp `Net Worth Snapshot` `23:59`). |
| **`IF01`** | **Giao diện Web / RESTful JSON API** | Chuẩn JSON Envelope `{ success, data, error }`, xác thực bằng `Access Token HS256` (`15m`) + `Refresh Cookie HttpOnly` (`7d`) và header chống trùng `Idempotency-Key`. |

### 2.2. Kiến trúc Nền tảng & Mô hình 5 Nhóm Tài khoản Kế toán Cá nhân (`5-Class COA`)
- **Kiến trúc kỹ thuật:** `Modular Monolith` kết hợp mẫu **`BCE+D`** (`Boundary` Controller/Worker $\rightarrow$ `Control` Service $\rightarrow$ `Entity`/DTO $\rightarrow$ `DataAccess` PDO DAO) viết bằng **PHP 8.2+ thuần (`declare(strict_types=1)`)** trên hệ quản trị **MySQL 8.2+ / MariaDB 10.4+ `InnoDB` (`utf8mb4`, `29` bảng vật lý)** và thư viện số học thập phân **`BCMath`**.
- **Hệ thống 5 Nhóm Tài khoản Kế toán Cốt lõi (`ledger_accounts.account_type`):**
  1. **`ASSET` (Tài sản — Dư Nợ `DEBIT`):** Ví tiền mặt, ngân hàng, ví điện tử, tiết kiệm, vàng nắm giữ, khoản cho vay phải thu (`LENT`).
  2. **`LIABILITY` (Nợ phải trả — Dư Có `CREDIT`):** Dư nợ thẻ tín dụng (`CREDIT` wallet), dư nợ gốc khoản đi vay (`BORROWED`).
  3. **`EQUITY` (Vốn chủ sở hữu — Dư Có `CREDIT`):** Vốn mở sổ ban đầu (`EQUITY_OPENING`), tài khoản đối ứng điều chỉnh kiểm kê (`EQUITY_SYSTEM_RECON`).
  4. **`REVENUE` (Thu nhập — Dư Có `CREDIT`):** Lương, thưởng, thu lãi cho vay vi mô, lãi thực hiện khi bán vàng.
  5. **`EXPENSE` (Chi phí — Dư Nợ `DEBIT`):** Sinh hoạt phí, chi phí lãi đi vay vi mô, lỗ thực hiện khi bán vàng.

### 2.3. Bảng Khóa Chuẩn 18 Quy tắc Nghiệp vụ Bất biến (`BR01–BR18`)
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

## 3. Đặc tả Yêu cầu Chức năng Trọng tâm (`4 Cụm Trụ cột Core`)

### 3.1. Cụm Core 1 — Ví Đa tiền tệ, Tỷ giá Snapshot & Sổ cái Kế toán Kép (`FR02, FR03, FR04`)
| Mã ID | Yêu cầu Chức năng Cốt lõi | Ràng buộc Đầu vào & Xử lý Nghiệp vụ | Kết quả & Mã HTTP |
| :---: | :--- | :--- | :--- |
| **FR02.01–02** | Tạo ví đa tiền tệ & Mở sổ đối ứng | Tạo ví (`CASH, BANK, EWALLET, SAVING, CREDIT`) với `currency` (`VND/USD/EUR`). Nếu số dư ban đầu $> 0$, mở giao dịch ACID sinh bút toán `DEBIT` Ví / `CREDIT` `EQUITY_OPENING` (`BR01, BR02`). | `201 Created` · Trùng tên ví: `409` · Số dư âm sai loại ví: `422` |
| **FR02.03–05** | Điều chỉnh kiểm kê & Lưu trữ ví | Kiểm kê chênh lệch qua `/api/wallets/{id}/adjustments` bắt buộc có `reason`, sinh bút toán kép đối ứng `EQUITY_SYSTEM_RECON`. Lưu trữ ví (`ARCHIVED`) chỉ cho phép khi `cached_balance == 0` và không còn lịch định kỳ hoạt động. | `200 OK` · Còn số dư hoặc lịch định kỳ: `400`/`422` |
| **FR03.01** | Ghi nhận Thu/Chi cân bằng Sổ kép | Khóa dòng ví `SELECT ... FOR UPDATE` (`BR12`), kiểm tra số dư khả dụng (`BR04`), sinh cặp dòng `ledger_entries` thỏa $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ bằng `BCMath` (`BR01, BR03`) và cập nhật `cached_balance`. | `201 Created` · Thiếu số dư hoặc số tiền $\le 0$: `422` |
| **FR03.02** | Chuyển khoản nội bộ đa ví (`Lock ASC`) | Kiểm tra `fromWalletId != toWalletId` cùng `userId`, khóa cả 2 ví theo thứ tự `ID ASC` chống Deadlock (`BR05`), quy đổi tỷ giá nếu khác tiền tệ và ghi `CREDIT` ví nguồn / `DEBIT` ví đích. | `201 Created` · Không làm tăng Thu/Chi hay đổi `Net Worth` |
| **FR03.03–04** | Đảo bút toán bất biến & `Idempotency` | Hủy chứng từ `POSTED` sinh giao dịch `REVERSAL` đảo chiều Nợ/Có giữ nguyên `fx_rate_snapshot` gốc (`BR06`). Kiểm tra header `Idempotency-Key` (`BR13`) để chặn ghi đúp khi mạng chập chờn. | `200`/`201` · Đã đảo trước đó: `422` · Lệch payload cùng key: `409` |
| **FR04.01–03** | Chốt tỷ giá `Snapshot` & Xuất ngoại tệ | Lưu lịch sử tỷ giá từ nguồn Vietcombank (`exchange_rates`); khóa cứng `fx_rate_snapshot` vào từng giao dịch ngoại tệ (`BR04`) để bảo toàn vĩnh viễn số liệu lịch sử. | `200 OK` |

### 3.2. Cụm Core 2 — Ngân sách Chi tiêu Tháng & Cảnh báo `Jump-Over-Yellow` (`FR05`)
| Mã ID | Yêu cầu Chức năng Cốt lõi | Ràng buộc Đầu vào & Xử lý Nghiệp vụ | Kết quả & Mã HTTP |
| :---: | :--- | :--- | :--- |
| **FR05.01** | Thiết lập & Lưu trữ hạn mức tháng | Tạo/cập nhật/lưu trữ ngân sách theo `(categoryId, month YYYY-MM)` với `limitAmount > 0`, chỉ áp dụng cho danh mục loại `EXPENSE` (`BR07`). Khôi phục bản ghi nếu tháng đó từng `ARCHIVED`. | `201`/`200 OK` · Trùng ngân sách `ACTIVE` cùng tháng: `409` |
| **FR05.02** | Tính chi tiêu ròng thời gian thực | Tổng hợp $\text{NetSpend} = \sum (\text{EXPENSE POSTED} \times \text{fx\_rate\_snapshot})$ trong tháng; loại trừ tuyệt đối `DRAFT`, giao dịch đã `REVERSED`, `TRANSFER` và trả gốc vay (`BR07`). | `200 OK` kèm `spentAmount, remainingAmount, usagePercent` |
| **FR05.03** | Cảnh báo `80% / 100%` chống gửi trùng | Ngay sau khi ghi sổ chi tiêu (`SYS02`), đánh giá máy trạng thái `BR08`: đạt `80%–99.9%` phát tối đa 1 cảnh báo Vàng; đạt $\ge 100\%$ phát tối đa 1 cảnh báo Đỏ (nhảy vọt `<80% -> >=100%` bật cả 2 cờ `notified_80, notified_100` để chống phát bù cảnh báo Vàng khi đảo giao dịch). | Chính sách *Soft-Limit*: phát cảnh báo, không chặn ghi sổ chi tiêu |

### 3.3. Cụm Core 3 — Hợp đồng Tín dụng Vi mô & Thanh toán Tách Gốc – Lãi (`FR09`)
| Mã ID | Yêu cầu Chức năng Cốt lõi | Ràng buộc Đầu vào & Xử lý Nghiệp vụ | Kết quả & Mã HTTP |
| :---: | :--- | :--- | :--- |
| **FR09.01–02** | Khởi tạo hợp đồng & Giải ngân chuẩn kế toán | Tạo khoản Đi vay (`BORROWED`) hoặc Cho vay (`LENT`) kèm lãi suất năm, kỳ hạn và lịch phân kỳ `loan_repayment_schedules`. Nếu chọn giải ngân vào ví, sinh bút toán `ASSET` $\leftrightarrow$ `LIABILITY`/`RECEIVABLE` (**cấm ghi vào `INCOME`/`EXPENSE`** theo `BR17`). | `201 Created` (`Net Worth` không biến động ảo khi giải ngân) |
| **FR09.03–05** | Thanh toán tách Gốc – Lãi & Tất toán tự động | Mỗi lần trả/thu nợ kiểm tra `principalAmount <= principal_remaining`, thực thi nguyên tử 2 phần: `principalAmount` (`LOAN_PAYMENT` giảm `principal_remaining`, không tính vào ngân sách chi tiêu) và `interestFeeAmount` (`EXPENSE` lãi vay hoặc `INCOME` lãi cho vay). Khi `principal_remaining == 0`, tự chuyển `PAID_OFF`. | `200 OK` · Trả lố dư nợ gốc hoặc ví thiếu tiền: `422` |

### 3.4. Cụm Core 4 — Vàng Tích lũy `WAC`, Tài sản ròng `Net Worth` & Dòng tiền (`FR08, FR10, FR11`)
| Mã ID | Yêu cầu Chức năng Cốt lõi | Ràng buộc Đầu vào & Xử lý Nghiệp vụ | Kết quả & Mã HTTP |
| :---: | :--- | :--- | :--- |
| **FR08.01** | Mua/Bán Vàng & Giá vốn `WAC` | Quản lý khối lượng vàng (`quantity_chi`, `DECIMAL(18,4)`); khi `BUY` tính lại giá vốn bình quân `WAC` (`BR15`); khi `SELL` kiểm tra `sellQty <= heldQty`, giữ nguyên `WAC` và hạch toán lãi/lỗ thực hiện vào `REVENUE`/`EXPENSE`. | `201`/`200 OK` · Bán vượt số chỉ nắm giữ: `422` |
| **FR08.02–05 & FR10** | Bảng cân đối `Net Worth` & Biểu đồ 6 tháng | Hợp nhất thời gian thực `Total Assets`, `Total Liabilities` và `Net Worth = Assets - Liabilities` (`BR16`, không cộng trùng tiền trong `financial_goals`); chụp `net_worth_snapshots` định kỳ (`SYS03`) phục vụ biểu đồ xu hướng 6 tháng. | `200 OK` |
| **FR11.01–03** | Dòng tiền thuần & `Saving Rate` an toàn | Tính $\text{NetCashFlow} = \text{Income} - \text{Expense}$ và $\text{SavingRate} = \frac{\text{Income} - \text{Expense}}{\text{Income}} \times 100\%$; khi $\text{Income} \le 0$ trả về `"N/A"` (`null`) chống lỗi chia cho `0` (`BR18`). | `200 OK` |

### 3.5. Bảng Điều hướng 6 Phân hệ Bổ trợ (Đặc tả Chi tiết tại `05_appendices/`)
| Mã nhóm FR | Phân hệ Bổ trợ | Use Case | Liên kết Đặc tả Đầy đủ |
| :---: | :--- | :---: | :--- |
| **FR01, FR15** | Định danh, xác thực `bcrypt (cost=12)`, phiên Hybrid JWT, OTP & chống IDOR | `UC01` | [Phụ lục A](../05_appendices/appendix_a_auth_security.md) |
| **FR03.05, FR06** | Quản lý Danh mục Thu/Chi cá nhân & Lịch Giao dịch Định kỳ `Date Clamping` | `UC06, SYS01` | [Phụ lục B](../05_appendices/appendix_b_categories_recurring.md) |
| **FR07** | Quản lý Mục tiêu Tiết kiệm & Phong tỏa Số dư khả dụng (`Goal Earmarking`) | `UC09` | [Phụ lục C](../05_appendices/appendix_c_goals_earmarking.md) |
| **FR12.01–04** | Kiểm toán Đối soát Sổ cái (`Trial Balance`) & Xuất Sao kê CSV chống `OWASP Injection` | `UC10` | [Phụ lục D](../05_appendices/appendix_d_reconciliation_csv.md) |
| **FR13, FR14, FR01.05, FR12.05** | Quản trị `Admin` vĩ mô, Thông báo `Broadcast` khẩn cấp, Xuất JSON & Đóng tài khoản | `UC12, UC13` | [Phụ lục E](../05_appendices/appendix_e_admin_broadcast_privacy.md) |

---

## 4. Mô hình Tương tác, Đặc tả 7 Use Cases Core & Ma trận Bút toán Kép

### 4.1. Sơ đồ Tổng thể Use Case Trọng tâm (`UC00`) & Danh mục Khóa Chuẩn `UC01–UC13`
![Sơ đồ Tổng thể Use Case Trọng tâm UC00](./uml_modeling/usecase_diagram/uc00_core_overview.png)

### 4.2. Đặc tả Chi tiết 7 Use Cases thuộc 4 Trụ cột Core

#### <a id="uc02"></a>1. `UC02` — Quản lý Ví Đa tiền tệ, Số dư Mở sổ (`Equity`) & Chốt Tỷ giá (`Core 1`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR02, BR03, BR04, BR11` · **Sơ đồ:** [uc00_core_overview.png](./uml_modeling/usecase_diagram/uc00_core_overview.png).
- **Luồng chính:** (1) Người dùng nhập tên ví, loại ví, tiền tệ (`VND/USD/EUR`) và số dư mở sổ $\ge 0$. (2) `WalletService` kiểm tra không trùng tên ví trong cùng `userId`, mở giao dịch ACID tạo bản ghi `wallets` và tài khoản sổ cái `ledger_accounts` tương ứng. (3) Nếu số dư đầu kỳ $> 0$, tự động chốt tỷ giá hiệu lực (`fx_rate_snapshot`) và sinh chứng từ mở sổ ghi `DEBIT` Ví (`ASSET`) / `CREDIT` Vốn đầu kỳ (`EQUITY_OPENING`). (4) Commit giao dịch và cập nhật tổng tài sản.
- **Nhánh thay thế & Ngoại lệ:**
  - *`AF02.01` (Điều chỉnh kiểm kê):* Nhập số dư thực tế + `reason` $\rightarrow$ sinh bút toán kép đối ứng `EQUITY_SYSTEM_RECON` thay vì ghi đè cột số dư.
  - *`AF02.02` / `EF02.03` (Lưu trữ ví `ARCHIVED`):* Chặn `400/422` nếu `cached_balance != 0` hoặc còn lịch định kỳ `ACTIVE` đang trỏ tới ví.

#### <a id="uc03"></a>2. `UC03` — Ghi nhận Thu/Chi & Chuyển khoản Nội bộ Sổ cái Kép (`Core 1`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR03, BR04, BR05, BR12, BR13` · **Tuần tự:** [sq02_expense_budget.png](./uml_modeling/sequence_diagram/sq02_expense_budget.png), [sq03_transfer_reversal.png](./uml_modeling/sequence_diagram/sq03_transfer_reversal.png).
- **Luồng chính (Ghi nhận Thu/Chi):** (1) Client gửi yêu cầu kèm `Idempotency-Key` (`UUID v4`). (2) `TransactionService` kiểm tra khóa chống trùng (`BR13`), mở `PDO Transaction` và khóa dòng ví bằng `SELECT ... FOR UPDATE` (`BR12`). (3) Kiểm tra số dư khả dụng $\text{cached} - \text{earmarked} \ge \text{amount}$ (`BR04`), chốt `fx_rate_snapshot`, tạo chứng từ `POSTED` và cặp dòng `ledger_entries` cân bằng tuyệt đối bằng `BCMath` (`BR01, BR03`). (4) Cập nhật `cached_balance`, lưu kết quả `idempotency_keys`, commit và kích hoạt `SYS02` kiểm tra ngân sách nếu là `EXPENSE`.
- **Nhánh Chuyển khoản Nội bộ (`AF03.01` — `Lock ASC`):** Kiểm tra `fromWalletId != toWalletId`, sắp xếp thứ tự khóa `min(id)` trước `max(id)` để triệt tiêu Deadlock khi chuyển chéo đồng thời (`BR05`), ghi `CREDIT` ví nguồn / `DEBIT` ví đích mà không ảnh hưởng báo cáo Thu/Chi.
- **Ngoại lệ cốt lõi:** Trùng `Idempotency-Key` cùng payload trả lại phản hồi cũ `200 OK` không trừ tiền lần 2; khác payload trả `409 Conflict`; lỗi giữa chừng `rollBack()` sạch 100%.

#### <a id="uc04"></a>3. `UC04` — Đảo Bút toán Giao dịch Sổ cái Bất biến (`Transaction Reversal` — `Core 1`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR06, BR07, BR12, BR13` · **Tuần tự:** [sq03_transfer_reversal.png](./uml_modeling/sequence_diagram/sq03_transfer_reversal.png).
- **Luồng chính:** (1) Người dùng chọn chứng từ `POSTED` cần hủy và nhập lý do đảo. (2) Hệ thống mở giao dịch ACID, khóa dòng chứng từ gốc và các ví liên quan `FOR UPDATE`, xác minh chứng từ gốc đang `POSTED` và chưa từng bị đảo (`BR06`). (3) Tạo chứng từ đảo mới liên kết `reversal_of_id`, đảo ngược toàn bộ các dòng `DEBIT` $\leftrightarrow$ `CREDIT` giữ nguyên `fx_rate_snapshot` lịch sử, khôi phục chính xác `cached_balance` của ví và đánh dấu chứng từ gốc sang `REVERSED`. (4) Cập nhật lại chi tiêu ròng ngân sách tháng (`BR07`).
- **Ngoại lệ:** Chặn `400/422` nếu cố đảo giao dịch `DRAFT`, giao dịch đã `REVERSED`, hoặc nếu việc đảo khoản Thu làm số dư khả dụng của ví tài sản bị âm (`BR04`).

#### <a id="uc05"></a>4. `UC05` & `SYS02` — Thiết lập Ngân sách Tháng & Cảnh báo `Jump-Over-Yellow` (`Core 2`)
- **Tác nhân:** Người dùng (`A01`), Bộ đánh giá ngưỡng (`SYS02`) · **Quy tắc:** `BR07, BR08` · **Tuần tự:** [sq02_expense_budget.png](./uml_modeling/sequence_diagram/sq02_expense_budget.png).
- **Luồng chính:** (1) Người dùng thiết lập hạn mức `limit_amount > 0` cho một danh mục `EXPENSE` trong kỳ `YYYY-MM`. (2) `BudgetService` lưu bản ghi `budgets` và truy vấn chi tiêu ròng `NetSpend` từ đầu tháng để trả về `usagePercent` và mức màu ban đầu. (3) Mỗi khi phát sinh giao dịch `EXPENSE POSTED` thuộc danh mục đó, `SYS02` tính lại `usagePercent`:
  - Đạt `[80%, 100%)` và `notified_80 == 0`: bật `notified_80 = 1`, phát **01** cảnh báo Vàng với khóa `BUDGET_YELLOW_{userId}_{catId}_{YYYY-MM}`.
  - Đạt `>= 100%` và `notified_100 == 0`: bật đồng thời **`notified_80 = 1, notified_100 = 1`**, phát **01** cảnh báo Đỏ (`BUDGET_RED_...`) — đảm bảo kịch bản nhảy vọt từ `<80%` thẳng lên `>=100%` không spam 2 thông báo cùng lúc và không phát bù cảnh báo Vàng nếu giao dịch sau đó bị đảo giảm về `85%`.

#### <a id="uc07"></a>5. `UC07` — Quản lý Hợp đồng Vay/Cho vay Vi mô & Thanh toán Tách Gốc – Lãi (`Core 3`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR04, BR12, BR17` · **Tuần tự:** [sq05_microfinance_loan.png](./uml_modeling/sequence_diagram/sq05_microfinance_loan.png).
- **Luồng Khởi tạo & Giải ngân:** Người dùng tạo hợp đồng `BORROWED` (Đi vay) hoặc `LENT` (Cho vay) kèm gốc ban đầu, lãi suất năm và kỳ hạn $\rightarrow$ sinh bảng `micro_loans` và lịch `loan_repayment_schedules`. Nếu bật giải ngân vào ví, sinh bút toán kép `ASSET` $\leftrightarrow$ `LIABILITY`/`RECEIVABLE` (`Net Worth` không đổi, Thu/Chi = `0`).
- **Luồng Thanh toán Tách Gốc – Lãi (`BR17`):** (1) Người dùng nhập `principalAmount` và `interestFeeAmount` thanh toán từ ví. (2) `LoanService` khóa dòng khoản vay và ví `FOR UPDATE`, kiểm tra `principalAmount <= principal_remaining` và ví đủ tổng tiền. (3) Ghi nhận bản ghi `loan_payments`, giảm `principal_remaining` bằng `LOAN_PAYMENT` (không cộng vào `EXPENSE`) và ghi riêng phần `interestFeeAmount` vào `EXPENSE` (nếu đi vay) hoặc `INCOME` (nếu cho vay). (4) Nếu `principal_remaining == 0`, tự động chuyển hợp đồng sang `PAID_OFF`.

#### <a id="uc08"></a>6. `UC08` — Mua/Bán & Định giá Danh mục Vàng Tích lũy `WAC` (`Core 4`)
- **Tác nhân:** Người dùng (`A01`) · **Quy tắc:** `BR01, BR03, BR12, BR15, BR16` · **Tuần tự:** [sq06_gold_networth.png](./uml_modeling/sequence_diagram/sq06_gold_networth.png).
- **Luồng chính:** (1) Khi mua vàng (`BUY`), hệ thống khóa ví thanh toán và bản ghi `gold_assets`, trừ tiền ví, cộng khối lượng chỉ vàng (`DECIMAL(18,4)`), cộng giá vốn gốc và tính lại đơn giá vốn bình quân gia quyền `WAC` (`BR15`). (2) Khi cập nhật thị giá (`valuation_per_chi`), hệ thống tính lại `MarketValue = quantity_chi * valuation_per_chi` phản ánh ngay vào `Total Assets`. (3) Khi bán vàng (`SELL`), kiểm tra `sellQty <= quantity_chi`, xuất giá vốn theo tỷ lệ `sellQty * WAC`, cộng tiền thu về ví và hạch toán phần chênh lệch giữa giá bán thực tế với giá vốn `WAC` vào Lãi (`REVENUE`) hoặc Lỗ (`EXPENSE`).

#### <a id="uc11"></a>7. `UC11` & `SYS03` — Dashboard Tài sản ròng (`Net Worth`), Dòng tiền & Xu hướng 6 Tháng (`Core 4`)
- **Tác nhân:** Người dùng (`A01`), Tiến trình nền (`SYS03`) · **Quy tắc:** `BR14, BR16, BR18` · **Tuần tự:** [sq06_gold_networth.png](./uml_modeling/sequence_diagram/sq06_gold_networth.png).
- **Luồng chính:** (1) Truy vấn hợp nhất các chứng từ `POSTED` và danh mục tài sản/nợ của `userId` để tính tức thời `Total Assets`, `Total Liabilities`, `Net Worth` (`BR16`), `Net Cash Flow` và `Saving Rate` (trả `"N/A"` an toàn khi `Income <= 0` theo `BR18`). (2) Kết hợp dữ liệu chụp định kỳ hàng đêm từ `net_worth_snapshots` (`SYS03`) để hiển thị biểu đồ đường xu hướng 6 tháng, cơ cấu phân bổ tài sản và cảnh báo nhanh các ngân sách tiệm cận trần / khoản vay sắp đến hạn.

### 4.3. Ma trận Bút toán Kế toán Kép Minh họa (`Ledger Posting Matrix`)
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

## 5. Yêu cầu Phi chức năng Lượng hóa (`ISO/IEC 25010`) & Nghiệm thu

### 5.1. Môi trường Kiểm chuẩn (`Standard Evaluation Baselines`)
- **`E1` (Mạng):** Độ trễ vòng lặp tiêu chuẩn `RTT = 100 ms` qua HTTP/TLS 1.3.
- **`D1` (Quy mô dữ liệu):** CSDL MySQL `InnoDB` chứa `50.000` giao dịch và `1.000` tài khoản ví.
- **`L1` (Tải đồng thời):** `50` người dùng ảo (`50 VU`) thao tác đọc Dashboard và ghi sổ kép liên tục trong `10 phút`.

### 5.2. Bảng Lượng hóa 7 Nhóm Yêu cầu Phi chức năng (`NFR01–NFR07`)
| Mã NFR | Phân loại `ISO/IEC 25010` | Chỉ tiêu Định lượng Cam kết (`Measurable Target`) | Phương thức Kiểm chứng Thực tế |
| :---: | :--- | :--- | :--- |
| <a id="nfr01"></a>**NFR01** | **Hiệu năng (`Performance`)** | • $95\%$ API đọc (Ví, Dashboard, Ngân sách): $T_{\text{resp}} \le 200\text{ ms}$.<br>• $95\%$ API ghi sổ kép có khóa `FOR UPDATE` & `Idempotency`: $T_{\text{write}} \le 500\text{ ms}$.<br>• Tải giao diện lần đầu `FCP <= 1.5s`; tỷ lệ lỗi dưới tải `L1` $< 0.1\%$. | Đo kiểm thời gian phản hồi API, Lighthouse Audit & kiểm thử chịu tải. |
| <a id="nfr02"></a>**NFR02** | **Bảo mật (`Security`)** | • Mật khẩu băm **`bcrypt (cost=12)`** + `DUMMY_PASSWORD_HASH` chống dò tài khoản.<br>• `Access Token HS256` (`15m`) + `Refresh Cookie HttpOnly` (`7d`, lưu hash `SHA-256`).<br>• Triệt tiêu `100%` SQLi (`PDO Prepared Statements`), XSS, IDOR (`404`) và `CSV Formula Injection` (`BR13`); cô lập `100%` dữ liệu cá nhân khỏi `Admin` (`403`). | Kiểm thử tự động trong `run_tests.php`, `privacy_test.php` và bộ E2E `test_fr12_suite.py`. |
| <a id="nfr03"></a>**NFR03** | **Độ tin cậy (`Reliability`)** | • Tỷ lệ cân bằng $\sum \text{Debit}_{\text{Base}} = \sum \text{Credit}_{\text{Base}}$ đạt tuyệt đối **`100.000%`**.<br>• `100%` giao dịch lỗi giữa chừng được `rollBack()` nguyên tử, `0` bút toán mồ côi.<br>• Độ sẵn sàng vận hành $\ge 99.5\%$; mục tiêu sao lưu `RPO <= 24h`, khôi phục `RTO <= 60m`. | Bộ kiểm thử tích hợp sổ cái kép (`87/87` & `32/32` assertions) và endpoint `/api/reports/reconciliation`. |
| <a id="nfr04"></a>**NFR04** | **Khả năng bảo trì (`Maintainability`)** | • Kiến trúc tách lớp nghiêm ngặt `BCE+D` trên `54` lớp PHP độc lập theo 12 module.<br>• `100%` biến động nhạy cảm được ghi vết cấu trúc chuẩn vào bảng `audit_logs`.<br>• Bộ kiểm thử tự động đa tầng đạt `170/170 PASS` bao phủ toàn bộ 18 quy tắc `BR01–BR18`. | Kiểm tra kiến trúc module và chạy 6 bộ test tự động (`PHP + Node.js + PyTest`). |
| <a id="nfr05"></a>**NFR05** | **Tương thích (`Compatibility`)** | • Hoạt động đồng nhất trên Chrome, Edge, Firefox, Safari hiện đại.<br>• Giao diện Responsive 3 dải màn hình: Mobile (`375–430px`), Tablet (`768–1024px`), Desktop (`1280–1920px`) kèm chế độ giao diện Sáng/Tối (`Dark/Light Mode`). | Kiểm tra hiển thị đa viewport (`responsive.css`, `theme-preference.js`) và PyTest Chrome E2E. |
| <a id="nfr06"></a>**NFR06** | **Khả dụng (`Usability`)** | • Hoàn tất ghi nhận 1 khoản chi tiêu thông thường trong tối đa **$\le 4$ thao tác**.<br>• `100%` thông báo lỗi tiếng Việt rõ nghĩa, `0%` lộ Stack Trace PHP/SQL ra giao diện. | Kiểm tra luồng UI thực tế và đối soát chuẩn phản hồi lỗi `JsonResponse`. |
| <a id="nfr07"></a>**NFR07** | **Tuân thủ (`Compliance`)** | • Tiền `VND` định dạng dấu chấm phân cách nghìn không số lẻ; số học `DECIMAL(24,8)` + `BCMath` triệt tiêu sai số dấu phẩy động.<br>• Hài hòa Nghị định `13/2023/NĐ-CP` (xuất JSON, tự đóng tài khoản) và Luật Kế toán `2015` (đóng băng bất biến chứng từ sổ cái lịch sử). | Kiểm thử định dạng tiền tệ `Intl.NumberFormat('vi-VN')` và `privacy_test.php` (`2/2 PASS`). |

### 5.3. Truy vết Tổng thể & Tiêu chí Nghiệm thu Pha Elaboration
- **Tiêu chí nghiệm thu:** `100%` yêu cầu người dùng (`UR01–UR12`) được ánh xạ không đứt gãy sang 18 quy tắc `BR01–BR18`, 13 Use Cases (`UC01–UC13`), 29 bảng CSDL `InnoDB`, hệ thống API RESTful và `170` ca kiểm thử tự động.
- **Ma trận truy vết toàn cục hai chiều:** Xem bảng ánh xạ chi tiết toàn hệ thống tại **[Phụ lục F — Master Traceability Matrix](../05_appendices/appendix_f_master_traceability.md)**.
