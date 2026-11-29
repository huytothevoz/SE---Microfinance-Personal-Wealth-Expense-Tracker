# Phụ lục C — Phân hệ Mục tiêu Tiết kiệm & Phong tỏa Số dư `Earmarking` (`UC09`)

> **Phân nhóm:** Phân hệ Bổ trợ Tích lũy (*Supporting Module C*)  
> **Mã chuẩn ánh xạ:** `UC09` · Yêu cầu `UR05` · Quy tắc `BR04`, `BR10`, `BR11`, `BR16`  
> **Sơ đồ trực quan:** [uc_app_c_goals.png](../02_elaboration/uml_modeling/usecase_diagram/uc_app_c_goals.png) · [ad_app_c_goals.png](../02_elaboration/uml_modeling/activity_diagram/ad_app_c_goals.png) · [cd_app_c_goals.png](../02_elaboration/uml_modeling/class_diagram/cd_app_c_goals.png) · [erd_app_c_goals.png](../02_elaboration/database_design/erd_app_c_goals.png)

---

## 1. Đặc tả Yêu cầu Chức năng & Cơ chế Phong tỏa Logic (`UC09`, `BR10`)

### 1.1. Nguyên lý Toán học & Kế toán của `Goal Earmarking` (`BR10`)
- **Không sinh tài sản ảo, không cộng trùng `Net Worth` (`BR16`):** Mục tiêu tài chính (`financial_goals`) là "hũ phong tỏa logic" ngay trên số dư thực của ví tài sản liên kết (`wallets`). Khi nạp phân bổ (`DEPOSIT`) một khoản $\Delta > 0$, hệ thống tăng `wallets.earmarked_balance += \Delta` (làm giảm số dư khả dụng chi tiêu $\text{Available} = \text{cached\_balance} - \text{earmarked\_balance}$ theo `BR04`), **không sinh giao dịch chi tiêu giả** và **không cộng `current_amount` thêm lần thứ hai vào `Total Assets`**.
- **Hệ công thức tính tiến độ và định mức tiết kiệm hàng tháng:**
  $$\text{CurrentAmount} = \sum \text{Allocations}_{\text{DEPOSIT}} - \sum \text{Allocations}_{\text{WITHDRAWAL}}$$
  $$\text{ProgressPercent} = \min\left(100.0,\; \text{round}\left(\frac{\text{CurrentAmount}}{\text{TargetAmount}} \times 100,\; 1\right)\right)$$
  $$\text{MonthlySavingTarget} = \max\left(0,\; \frac{\text{TargetAmount} - \text{CurrentAmount}}{\max(1,\; \text{RemainingMonths})}\right)$$
  *(Hàm $\max(1, \text{RemainingMonths})$ triệt tiêu hoàn toàn nguy cơ lỗi chia cho `0` khi mục tiêu chạm tháng đáo hạn).*

### 1.2. Bảng Yêu cầu Chức năng Mục tiêu Tài chính (`FR07`)
| Mã ID | Tên chức năng | Hành vi hệ thống & Ràng buộc dữ liệu | Phản hồi chuẩn |
| :---: | :--- | :--- | :--- |
| **FR07.01** | Quản lý vòng đời mục tiêu | Tạo mới, xem danh sách kèm tiến độ `%`, chỉnh sửa hạn mức/thời hạn/độ ưu tiên (`LOW`, `MEDIUM`, `HIGH`) hoặc hủy bỏ mục tiêu (hoàn trả toàn bộ số dư đang phong tỏa về khả dụng của ví). | `201`/`200 OK` · `targetAmount <= 0`: `422` |
| **FR07.02** | Nạp & Rút phân bổ phong tỏa (`Earmark`) | Thực thi trong giao dịch ACID có khóa dòng `SELECT ... FOR UPDATE` trên ví: `DEPOSIT` kiểm tra `amount <= AvailableBalance`, tăng `current_amount` và `earmarked_balance`; `WITHDRAWAL` kiểm tra `amount <= current_amount`, giảm `current_amount` và giải phóng `earmarked_balance`. | `200 OK` · Vượt khả dụng ví hoặc vượt tiền tích lũy: `422` |
| **FR07.03** | Tự động cập nhật tiến độ & Hoàn thành | Tự động tính `progressPercent` (giới hạn thanh hiển thị ở `100%`, giữ nguyên con số tuyệt đối nếu vượt đích), gợi ý `monthlySavingTarget` và chuyển trạng thái `COMPLETED` khi đạt đích. | `200 OK` |

### 1.3. Đặc tả Kịch bản Use Case `UC09` — Thiết lập & Phân bổ Mục tiêu Tiết kiệm
- **Tác nhân:** Người dùng cá nhân (`A01`).
- **Tiền điều kiện:** Phiên đăng nhập hợp lệ; có ít nhất 1 ví tài sản `ACTIVE` thuộc sở hữu người dùng.
- **Hậu điều kiện:** Bản ghi `financial_goals` và `goal_allocations` được lưu nhất quán với `wallets.earmarked_balance`; `Net Worth` giữ nguyên không biến động ảo.

| Bước / Nhánh | Luồng xử lý chi tiết |
| :---: | :--- |
| **Luồng chính (`B1–B5`)** | **B1:** Người dùng tạo mục tiêu (ví dụ: *"Quỹ khẩn cấp"*, đích `30.000.000 VND`, hạn hoàn thành). **B2:** Hệ thống lưu `financial_goals` trạng thái `ACTIVE`, tính `MonthlySavingTarget`. **B3:** Người dùng chọn *"Phân bổ tiền"* (`DEPOSIT` `5.000.000 VND` từ Ví Tiết kiệm). **B4:** `GoalService` khóa dòng ví `FOR UPDATE`, kiểm tra $\text{cached\_balance} - \text{earmarked\_balance} \ge 5\text{tr}$, ghi bản ghi `goal_allocations`, tăng `current_amount` và tăng `earmarked_balance` thêm `5tr`. **B5:** Commit giao dịch, trả tiến độ mới (`16.7%`) trong khi `Total Assets` và `Net Worth` không đổi. |
| **Luồng thay thế** | • **`AF09.01` (Rút tiền khỏi mục tiêu `WITHDRAWAL`):** Giảm `current_amount` và giảm `earmarked_balance`, khôi phục ngay hạn mức chi tiêu khả dụng cho ví nguồn.<br>• **`AF09.02` (Đạt 100% mục tiêu):** Đánh dấu trạng thái `COMPLETED` và phát thông báo chúc mừng. |
| **Luồng ngoại lệ** | • **`EF09.01` (`422`):** Ví nguồn không đủ số dư khả dụng chưa phong tỏa.<br>• **`EF09.02` (`422`):** Rút số tiền lớn hơn `current_amount` hiện có trong mục tiêu. |

---

## 2. Mô hình hóa UML Phân hệ (`uc_app_c`, `ad_app_c`, `cd_app_c`)

- **Sơ đồ Use Case:**
  ![UC Phụ lục C](../02_elaboration/uml_modeling/usecase_diagram/uc_app_c_goals.png)
- **Sơ đồ Hoạt động:**
  ![AD Phụ lục C](../02_elaboration/uml_modeling/activity_diagram/ad_app_c_goals.png)
- **Sơ đồ Lớp Thiết kế:**
  ![CD Phụ lục C](../02_elaboration/uml_modeling/class_diagram/cd_app_c_goals.png)
  `GoalController` (`<<Controller>>`) $\rightarrow$ `GoalService` (`<<Service>>` khóa đồng bộ ví qua `WalletDAO` và bản ghi mục tiêu qua `FinancialGoalDAO`, bảo toàn `Net Worth` không cộng trùng theo `BR10, BR16`).

## 3. Thiết kế Bảng Cơ sở Dữ liệu Vật lý (`erd_app_c_goals` — 2 Bảng Mục tiêu)

![ERD Phụ lục C](../02_elaboration/database_design/erd_app_c_goals.png)

| Tên Bảng (`Migration`) | Các Cột Dữ liệu & Khóa Chính/Ngoại | Ràng buộc Nghiệp vụ (`BR04, BR10, BR16`) |
| :--- | :--- | :--- |
| **`financial_goals`** (`022`) | `id BIGINT PK`, `user_id BIGINT FK`, `wallet_id BIGINT FK NULL`, `name VARCHAR(150)`, `target_amount DECIMAL(24,8) CHECK > 0`, `current_amount DECIMAL(24,8)`, `deadline DATE`, `priority ENUM('LOW','MEDIUM','HIGH')`, `status ENUM('ACTIVE','COMPLETED','CANCELLED')` | `current_amount` phản ánh phần tiền đã phong tỏa trên ví, tuyệt đối không cộng lần thứ 2 vào `Total Assets` / `Net Worth`. |
| **`goal_allocations`** (`023, 029`) | `id BIGINT PK`, `goal_id BIGINT FK`, `wallet_id BIGINT FK`, `allocation_type ENUM('DEPOSIT','WITHDRAWAL')`, `amount DECIMAL(24,8) CHECK > 0`, `allocated_on DATE`, `note VARCHAR(250)` | Lưu nhật ký từng lần trích phong tỏa (`DEPOSIT`) hoặc hoàn trả khả dụng về ví (`WITHDRAWAL`). |

---

## 4. Đặc tả Hợp đồng RESTful API (`/goals/*` — 8 Endpoints)

| Phương thức & Đường dẫn | Hành vi Nghiệp vụ & Ràng buộc (`UC09`) | Payload / Phản hồi Chính |
| :--- | :--- | :--- |
| `GET /goals` & `GET /goals/{id}` | Danh sách và chi tiết mục tiêu kèm `progressPercent` (trần hiển thị `100%`), `monthlySavingTarget` và lịch sử `allocations`. | `200`: `{ goals: [...] }` / `{ goal, allocations }` |
| `POST /goals` | Khởi tạo mục tiêu tiết kiệm mới (`targetAmount > 0`, liên kết `walletId`). | Body: `{ name, targetAmount, deadline, walletId, priority }` -> `201` |
| `PUT /goals/{id}` | Cập nhật tên, số tiền đích, hạn hoàn thành hoặc mức độ ưu tiên. | Body: `{ name, targetAmount, deadline, priority }` -> `200` |
| `POST /goals/{id}/deposit` | Phong tỏa thêm tiền từ ví vào mục tiêu: kiểm tra `amount <= cached_balance - earmarked_balance`, tăng đồng bộ `current_amount` và `wallets.earmarked_balance` (`BR04, BR10`). | Body: `{ walletId, amount, note }` -> `200` · Thiếu khả dụng ví: `422` |
| `POST /goals/{id}/withdraw` | Rút bớt tiền khỏi mục tiêu về lại khả dụng của ví (`amount <= current_amount`). | Body: `{ walletId, amount, note }` -> `200` · Vượt tiền tích lũy: `422` |
| `POST /goals/{id}/complete` & `DELETE /goals/{id}` | Đánh dấu hoàn thành mục tiêu (`COMPLETED`) hoặc hủy mục tiêu (`CANCELLED`, giải phóng toàn bộ số tiền đang phong tỏa trên ví). | `200 OK` |
