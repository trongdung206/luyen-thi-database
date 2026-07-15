# SLIDE 12 – TRANSACTION MANAGEMENT (PART 1)
# BÀI TẬP TỰ LUẬN – 5 BÀI

> **Môn học:** Cơ sở dữ liệu (Database)
> **Chủ đề:** Transaction Management – Part 1
> **Nội dung:** Transaction, ACID Properties, Transaction States, Concurrent Control, Lock, Isolation Levels
> **Tổng số bài:** 5

---

## BÀI 1: PHÂN TÍCH THUỘC TÍNH ACID TRONG GIAO DỊCH NGÂN HÀNG

### Đề bài

Cho hệ thống ngân hàng với hai tài khoản:
- Tài khoản A: Số dư = 5,000 USD
- Tài khoản B: Số dư = 3,000 USD

**Giao dịch T:** Chuyển 1,000 USD từ tài khoản A sang tài khoản B.

Các bước thực hiện giao dịch T:
```
Step 1: Begin Trans
Step 2: Read(A) → A = 5000
Step 3: A = A - 1000 → A = 4000
Step 4: Write(A) → Ghi A = 4000
Step 5: Read(B) → B = 3000
Step 6: B = B + 1000 → B = 4000
Step 7: Write(B) → Ghi B = 4000
Step 8: Commit
```

**Yêu cầu:**

a) (2.5 điểm) Giải thích chi tiết cách mỗi thuộc tính ACID (Atomicity, Consistency, Isolation, Durability) áp dụng cho giao dịch T. Cho ví dụ cụ thể với các giá trị A, B.

b) (2.5 điểm) Phân tích 3 tình huống lỗi sau và xác định thuộc tính ACID nào đảm bảo xử lý đúng:
- Tình huống 1: Hệ thống crash sau Step 4 (đã ghi A = 4000 nhưng chưa cộng B).
- Tình huống 2: Giao dịch T' đang chạy đồng thời, đọc A giữa Step 4 và Step 7.
- Tình huống 3: Sau Step 8 (Commit thành công), hệ thống mất điện.

c) (2.5 điểm) Vẽ sơ đồ trạng thái (state diagram) của giao dịch T qua các trạng thái: Active, Partially Committed, Committed, Failed, Aborted. Chỉ rõ giao dịch T chuyển qua những trạng thái nào trong trường hợp thành công và thất bại.

d) (2.5 điểm) Giả sử ràng buộc Consistency là: A + B = 8,000 (hằng số). Chứng minh rằng giao dịch T đảm bảo Consistency. Nếu giao dịch T' chuyển 500 từ B sang A chạy đồng thời, tại sao cần Isolation?

---

### Lời giải chi tiết

#### a) Phân tích 4 thuộc tính ACID (2.5 điểm)

**1. Atomicity (Tính nguyên tử):**
- Giao dịch T gồm 2 thao tác chính: trừ A và cộng B.
- Atomicity đảm bảo: HOẶC cả hai đều thực hiện, HOẶC không thao tác nào thực hiện.
- Ví dụ: Nếu Step 4 (Write A = 4000) thành công nhưng Step 7 (Write B = 4000) thất bại → hệ thống phải rollback A về 5000. Kết quả: A = 5000, B = 3000 (trạng thái ban đầu).
- Nếu thành công: A = 4000, B = 4000.

**2. Consistency (Tính nhất quán):**
- Ràng buộc: A + B = 8,000 (hằng số).
- Trước giao dịch: A + B = 5000 + 3000 = 8000 ✓
- Sau giao dịch (thành công): A + B = 4000 + 4000 = 8000 ✓
- Consistency đảm bảo CSDL nhất quán trước và sau T. Nếu T thất bại → rollback → vẫn 8000.

**3. Isolation (Tính cô lập):**
- Giữa Step 4 và Step 7, CSDL ở trạng thái trung gian: A = 4000, B = 3000 (tổng = 7000, vi phạm ràng buộc).
- Isolation đảm bảo giao dịch T' không được đọc trạng thái trung gian này.
- T' chỉ thấy trạng thái trước T (A=5000, B=3000) hoặc sau T (A=4000, B=4000).

**4. Durability (Tính bền vững):**
- Sau Step 8 (Commit), A = 4000 và B = 4000 được lưu vĩnh viễn.
- Ngay cả khi hệ thống crash sau Commit, giá trị mới vẫn tồn tại.
- Ví dụ: Mất điện sau Commit → khởi động lại → A = 4000, B = 4000 vẫn được đảm bảo.

#### b) Phân tích 3 tình huống lỗi (2.5 điểm)

**Tình huống 1: Crash sau Step 4 (A = 4000, B chưa cộng)**
- Thuộc tính: **Atomicity**
- Xử lý: Giao dịch chưa hoàn tất → hệ thống phải rollback.
- Kết quả: A quay về 5000, B giữ 3000. Tổng = 8000 (nhất quán).
- Cơ chế: Sử dụng undo log để hoàn tác Write(A).

**Tình huống 2: T' đọc A giữa Step 4 và Step 7**
- Thuộc tính: **Isolation**
- Vấn đề: A = 4000, B = 3000 (tổng = 7000, không nhất quán). Nếu T' đọc A = 4000 → T' dùng dữ liệu không nhất quán.
- Xử lý: Isolation ngăn T' đọc giá trị trung gian. T' phải đợi T hoàn tất hoặc đọc giá trị cũ A = 5000.
- Cơ chế: Sử dụng khóa (lock) – T giữ Exclusive Lock trên A.

**Tình huống 3: Mất điện sau Commit**
- Thuộc tính: **Durability**
- Xử lý: Giao dịch đã Commit → kết quả phải tồn tại vĩnh viễn.
- Kết quả: Sau khi khởi động lại, A = 4000 và B = 4000 được đảm bảo.
- Cơ chế: Write-Ahead Logging (WAL) – log ghi trước dữ liệu, khi recovery sẽ redo các thay đổi đã commit.

#### c) Sơ đồ trạng thái giao dịch T (2.5 điểm)

```
Trường hợp THÀNH CÔNG:
┌────────┐    ┌─────────────────────┐    ┌───────────┐
│ Active │───→│ Partially Committed │───→│ Committed │
└────────┘    └─────────────────────┘    └───────────┘
  (Step 1-7)        (Step 8 bắt đầu)      (Step 8 hoàn tất)

Trường hợp THẤT BẠI (ví dụ: crash sau Step 4):
┌────────┐    ┌────────┐    ┌─────────┐
│ Active │───→│ Failed │───→│ Aborted │
└────────┘    └────────┘    └─────────┘
  (Step 1-4)   (crash xảy ra) (rollback hoàn tất)

Trường hợp THẤT BẠI ở giai đoạn commit:
┌────────┐    ┌─────────────────────┐    ┌────────┐    ┌─────────┐
│ Active │───→│ Partially Committed │───→│ Failed │───→│ Aborted │
└────────┘    └─────────────────────┘    └────────┘    └─────────┘
  (Step 1-7)      (bắt đầu commit)      (lỗi khi commit) (rollback)
```

**Chi tiết trạng thái:**
- **Active:** Giao dịch đang thực hiện các thao tác (Step 1 → Step 7).
- **Partially Committed:** Thao tác cuối cùng (Step 7) hoàn tất, bắt đầu quá trình commit.
- **Committed:** Commit thành công, dữ liệu được lưu vĩnh viễn.
- **Failed:** Xảy ra lỗi (crash, vi phạm ràng buộc, etc.).
- **Aborted:** Rollback hoàn tất, CSDL quay về trạng thái ban đầu.

#### d) Chứng minh Consistency và nhu cầu Isolation (2.5 điểm)

**Chứng minh Consistency:**
- Ràng buộc: A + B = 8,000
- Trước T: A + B = 5000 + 3000 = 8000 ✓
- T thực hiện: A = A - 1000 = 4000; B = B + 1000 = 4000
- Sau T: A + B = 4000 + 4000 = 8000 ✓
- Giao dịch T bảo toàn ràng buộc Consistency.

**Tại sao cần Isolation khi T' chạy đồng thời:**

Giả sử T' (chuyển 500 từ B sang A) chạy đồng thời với T:
```
T: Read(A)=5000, A=4000, Write(A)
                                    T': Read(A)=4000, A=4500, Write(A)
T: Read(B)=3000, B=4000, Write(B)
                                    T': Read(B)=4000, B=3500, Write(B)
```

Kết quả: A = 4500, B = 3500 → A + B = 8000 ✓ (đúng)

Nhưng nếu không có Isolation, xen kẽ sai:
```
T: Read(A)=5000
T': Read(A)=5000    ← T' đọc giá trị cũ trước khi T ghi
T: A=4000, Write(A)
T': A=5500, Write(A)  ← Ghi đè kết quả của T! (Lost Update)
T: Read(B)=3000, B=4000, Write(B)
T': Read(B)=4000, B=3500, Write(B)
```

Kết quả: A = 5500, B = 3500 → A + B = 9000 ≠ 8000 → VI PHẠM Consistency!

→ Cần Isolation để ngăn T' đọc/ghi xen kẽ sai với T, bảo vệ Consistency.

---

### Biểu điểm chấm (Thang 10)

| Phần | Nội dung | Điểm |
|------|----------|------|
| a | Giải thích Atomicity đúng với ví dụ | 0.5 |
| a | Giải thích Consistency đúng với ví dụ A+B | 0.5 |
| a | Giải thích Isolation đúng với trạng thái trung gian | 0.75 |
| a | Giải thích Durability đúng với ví dụ sau Commit | 0.75 |
| b | Phân tích tình huống 1 (Atomicity + rollback) | 0.75 |
| b | Phân tích tình huống 2 (Isolation + khóa) | 1.0 |
| b | Phân tích tình huống 3 (Durability + WAL) | 0.75 |
| c | Vẽ sơ đồ trạng thái thành công đúng | 1.0 |
| c | Vẽ sơ đồ trạng thái thất bại đúng | 0.75 |
| c | Giải thích chi tiết từng trạng thái | 0.75 |
| d | Chứng minh Consistency (tính A+B trước/sau) | 1.0 |
| d | Minh họa tại sao cần Isolation với ví dụ lost update | 1.5 |
| **Tổng** | | **10.0** |

---

## BÀI 2: PHÂN TÍCH CƠ CHẾ KHÓA (LOCK) VÀ BẢNG TƯƠNG THÍCH

### Đề bài

Cho hệ thống CSDL có 3 giao dịch đồng thời truy cập vào 3 mục dữ liệu (X, Y, Z):

| Bước | T1 | T2 | T3 |
|------|------|------|------|
| 1 | LS(X) | | |
| 2 | Read(X) | LS(X) | |
| 3 | | Read(X) | LS(Y) |
| 4 | LS(Y) | | Read(Y) |
| 5 | Read(Y) | LX(Y) → ? | |
| 6 | UN(X) | | LX(X) → ? |
| 7 | UN(Y) | | |
| 8 | | | |

Bảng tương thích khóa:

| | LS | LX |
|---|---|---|
| **LS** | ✓ (True) | ✗ (False) |
| **LX** | ✗ (False) | ✗ (False) |

**Yêu cầu:**

a) (2.0 điểm) Tại bước 2, T2 yêu cầu LS(X). T1 đã giữ LS(X). T2 có được cấp khóa không? Giải thích dựa trên bảng tương thích.

b) (2.0 điểm) Tại bước 5, T2 yêu cầu LX(Y). T1 đã giữ LS(Y) (bước 4), T3 đã giữ LS(Y) (bước 3). T2 có được cấp khóa không? Giải thích.

c) (2.0 điểm) Tại bước 6, T3 yêu cầu LX(X). Phân tích tất cả các khóa đang giữ trên X tại thời điểm này. T3 có được cấp khóa không?

d) (2.0 điểm) Mô tả kịch bản deadlock có thể xảy ra nếu thay đổi thứ tự khóa. Đề xuất giải pháp phòng tránh.

e) (2.0 điểm) Hoàn thiện lịch (schedule) trên bằng cách xác định thứ tự giải phóng khóa (unlock) hợp lý để tất cả giao dịch hoàn tất mà không deadlock.

---

### Lời giải chi tiết

#### a) Phân tích bước 2: T2 yêu cầu LS(X) (2.0 điểm)

**Trạng thái khóa trên X:**
- T1 đang giữ LS(X) (đặt ở bước 1)

**Kiểm tra tương thích:**
- T2 yêu cầu LS(X): kiểm tra LS (T1) + LS (T2) → True ✓

**Kết luận:** T2 ĐƯỢC CẤP LS(X) ngay lập tức.

**Giải thích:** Shared Lock tương thích với Shared Lock vì cả hai giao dịch chỉ đọc dữ liệu, không thay đổi → không gây xung đột. Nhiều giao dịch có thể đồng thời giữ Shared Lock trên cùng mục dữ liệu.

#### b) Phân tích bước 5: T2 yêu cầu LX(Y) (2.0 điểm)

**Trạng thái khóa trên Y:**
- T1 đang giữ LS(Y) (đặt ở bước 4)
- T3 đang giữ LS(Y) (đặt ở bước 3)

**Kiểm tra tương thích:**
- T2 yêu cầu LX(Y):
  - LS(T1) + LX(T2) → False ✗
  - LS(T3) + LX(T2) → False ✗

**Kết luận:** T2 KHÔNG ĐƯỢC CẤP LX(Y). T2 phải ĐỢI cả T1 và T3 giải phóng LS(Y).

**Giải thích:** Exclusive Lock không tương thích với bất kỳ khóa nào khác. T2 muốn ghi Y nhưng T1 và T3 đang đọc Y → T2 phải đợi đến khi không còn Shared Lock nào trên Y.

#### c) Phân tích bước 6: T3 yêu cầu LX(X) (2.0 điểm)

**Trạng thái khóa trên X tại bước 6:**
- T1: đã UN(X) ở bước 6 → T1 KHÔNG CÒN giữ LS(X)
- T2: đang giữ LS(X) (đặt ở bước 2, chưa giải phóng)

**Kiểm tra tương thích:**
- T3 yêu cầu LX(X): LS(T2) + LX(T3) → False ✗

**Kết luận:** T3 KHÔNG ĐƯỢC CẤP LX(X). T3 phải đợi T2 giải phóng LS(X).

**Giải thích:** Mặc dù T1 đã giải phóng LS(X), T2 vẫn giữ LS(X). Exclusive Lock không tương thích với Shared Lock, nên T3 phải đợi T2.

**Lưu ý:** T2 đang đợi LX(Y) (bước 5). Nếu T2 vẫn giữ LS(X) trong khi đợi, T3 cũng phải đợi T2 → có nguy cơ tạo chuỗi chờ đợi dài.

#### d) Kịch bản deadlock và giải pháp (2.0 điểm)

**Kịch bản deadlock:**

Giả sử thay đổi thứ tự:
```
Bước 1: T1 giữ LX(X), T2 giữ LX(Y)
Bước 2: T1 muốn LS(Y) → đợi T2 giải phóng LX(Y)
Bước 3: T2 muốn LS(X) → đợi T1 giải phóng LX(X)
```

→ **Circular wait:** T1 đợi T2, T2 đợi T1 → **DEADLOCK**

**Giải pháp phòng tránh:**

1. **Lock Ordering (Sắp xếp thứ tự khóa):**
   - Quy định thứ tự: luôn khóa X trước Y trước Z.
   - T1: LX(X) → LS(Y) ✓
   - T2: LS(X) → LX(Y) ✓ (T2 phải khóa X trước Y)
   - Không bao giờ xảy ra circular wait.

2. **Timeout:**
   - Nếu giao dịch đợi quá lâu (vượt timeout) → rollback giao dịch đó.
   - Ưu: đơn giản. Nhược: có thể rollback không cần thiết.

3. **Wait-Die / Wound-Wait:**
   - Dùng timestamp để quyết định giao dịch nào được đợi, giao dịch nào phải rollback.
   - Wait-Die: giao dịch cũ hơn đợi, giao dịch mới hơn rollback.
   - Wound-Wait: giao dịch cũ hơn "wound" giao dịch mới (buộc rollback), giao dịch mới đợi.

#### e) Hoàn thiện lịch (2.0 điểm)

```
Bước 1:  T1: LS(X)
Bước 2:  T1: Read(X)      T2: LS(X)     [LS+LS=true → cấp]
Bước 3:                    T2: Read(X)   T3: LS(Y)
Bước 4:  T1: LS(Y)                       T3: Read(Y)
Bước 5:  T1: Read(Y)      T2: [muốn LX(Y) → ĐỢI T1,T3]
Bước 6:  T1: UN(X)                       T3: [muốn LX(X) → ĐỢI T2]
Bước 7:  T1: UN(Y)        [T3 vẫn giữ LS(Y), T2 vẫn đợi T3]
Bước 8:                                  T3: UN(Y) [T3 giải phóng LS(Y)]
Bước 9:                    T2: LX(Y) [Cấp! T1,T3 đã UN(Y)]
Bước 10:                   T2: Write(Y)
Bước 11:                   T2: UN(X) [T2 giải phóng LS(X)]
Bước 12:                                 T3: LX(X) [Cấp! T2 đã UN(X)]
Bước 13:                   T2: UN(Y)     T3: Write(X)
Bước 14:                                 T3: UN(X)
```

**Thứ tự hoàn tất:** T1 → T3 (giải phóng LS(Y)) → T2 (nhận LX(Y)) → T2 (giải phóng LS(X)) → T3 (nhận LX(X)) → Hoàn tất.

---

### Biểu điểm chấm (Thang 10)

| Phần | Nội dung | Điểm |
|------|----------|------|
| a | Xác định đúng LS+LS=true → T2 được cấp | 1.0 |
| a | Giải thích lý do tương thích | 1.0 |
| b | Liệt kê đúng các khóa trên Y (T1 LS, T3 LS) | 0.5 |
| b | Xác định đúng LX+LS=false → T2 phải đợi | 1.0 |
| b | Giải thích T2 phải đợi CẢ T1 và T3 | 0.5 |
| c | Xác định đúng T1 đã UN(X) nhưng T2 vẫn giữ LS(X) | 1.0 |
| c | Kết luận T3 phải đợi T2 giải phóng LS(X) | 1.0 |
| d | Mô tả kịch bản deadlock hợp lệ (circular wait) | 1.0 |
| d | Đề xuất ít nhất 2 giải pháp phòng tránh | 1.0 |
| e | Hoàn thiện lịch đúng, hợp lý, không deadlock | 2.0 |
| **Tổng** | | **10.0** |

---

## BÀI 3: PHÂN TÍCH CÁC MỨC CÔ LẬP (ISOLATION LEVELS) VÀ CÁC VẤN ĐỀ ĐỒNG THỜI

### Đề bài

Cho bảng `Products` với dữ liệu ban đầu:

| ProductID | Name | Price | Stock |
|-----------|------|-------|-------|
| P001 | Laptop | 1000 | 50 |
| P002 | Phone | 500 | 100 |
| P003 | Tablet | 700 | 30 |

Có 3 giao dịch chạy đồng thời:
- **T1:** Đọc giá (Price) của tất cả sản phẩm để tạo báo cáo
- **T2:** Cập nhật giá Laptop lên 1200
- **T3:** Thêm sản phẩm mới: (P004, 'Monitor', 300, 20)

**Yêu cầu:**

a) (2.0 điểm) Ở mức **Read Uncommitted**: Mô tả chi tiết timeline thực hiện 3 giao dịch. T1 có thể gặp vấn đề gì? Cho ví dụ cụ thể dirty read.

b) (2.0 điểm) Ở mức **Read Committed**: So sánh với Read Uncommitted. Dirty read có bị ngăn không? Non-repeatable read có xảy ra không? Mô tả cơ chế khóa.

c) (2.0 điểm) Ở mức **Repeatable Read**: Phân tích Strict Two-Phase Locking ngăn non-repeatable read như thế nào. Phantom read có bị ngăn không? Giải thích với ví dụ T3 INSERT.

d) (2.0 điểm) Ở mức **Serializable**: Giải thích cơ chế table locking / index locking ngăn phantom read. So sánh hiệu suất với 3 mức còn lại.

e) (2.0 điểm) Lập bảng tổng hợp so sánh 4 mức cô lập theo: loại khóa sử dụng, vấn đề đồng thời giải quyết được, ưu/nhược điểm, ứng dụng phù hợp.

---

### Lời giải chi tiết

#### a) Read Uncommitted (2.0 điểm)

**Cơ chế khóa:**
- Exclusive Lock cho write giữ trong suốt giao dịch
- KHÔNG dùng khóa cho read

**Timeline có vấn đề:**
```
Time 1: T2 bắt đầu - LX(P001.Price)
Time 2: T2 cập nhật Laptop Price = 1200 (chưa commit)
Time 3: T1 bắt đầu đọc (không cần khóa)
Time 4: T1 đọc Laptop Price = 1200 ← DIRTY READ! (T2 chưa commit)
Time 5: T1 đọc Phone Price = 500 (đúng)
Time 6: T2 gặp lỗi → ROLLBACK (Laptop Price quay về 1000)
Time 7: T1 đọc Tablet Price = 700 (đúng)
Time 8: T1 tạo báo cáo: Laptop=1200, Phone=500, Tablet=700
         → Báo cáo SAI! Laptop thực tế vẫn = 1000
```

**Vấn đề Dirty Read:**
- T1 đọc giá trị 1200 mà T2 đã ghi nhưng chưa commit.
- Khi T2 rollback, giá trị 1200 không hợp lệ.
- T1 sử dụng "dirty data" → báo cáo sai.

**Non-repeatable Read cũng có thể xảy ra:**
- T1 đọc Laptop Price = 1200 (dirty), T2 commit giá trị khác (1300), T1 đọc lại = 1300 → khác lần đầu.

**Phantom Read cũng có thể xảy ra:**
- T1 đếm 3 sản phẩm, T3 INSERT P004, T1 đếm lại = 4 sản phẩm.

#### b) Read Committed (2.0 điểm)

**Cơ chế khóa:**
- Exclusive Lock cho write giữ trong suốt giao dịch
- Shared Lock cho read – **giải phóng ngay khi read terminates**

**So sánh với Read Uncommitted:**

**Dirty read bị ngăn:**
```
Time 1: T2: LX(P001.Price), Write Price = 1200 (chưa commit)
Time 2: T1: muốn LS(P001.Price) → LS+LX = false → T1 ĐỢI
Time 3: T2: Commit → UN(P001.Price)
Time 4: T1: LS(P001.Price) → cấp! Read Price = 1200 (đã commit → không phải dirty)
Time 5: T1: UN(P001.Price) → giải phóng ngay
```
→ T1 chỉ đọc giá trị đã commit → KHÔNG có dirty read ✓

**Non-repeatable read VẪN xảy ra:**
```
Time 1: T1: LS(P001.Price), Read Price = 1000, UN(P001.Price) → giải phóng ngay
Time 2: T2: LX(P001.Price), Write Price = 1200, Commit, UN(P001.Price)
Time 3: T1: LS(P001.Price), Read Price = 1200 → KHÁC lần đọc đầu!
```
→ T1 đọc cùng mục dữ liệu 2 lần nhưng nhận giá trị khác → Non-repeatable read ✗

#### c) Repeatable Read – Strict 2PL (2.0 điểm)

**Cơ chế:** Strict Two-Phase Locking – giữ TẤT CẢ khóa (LS và LX) cho đến khi giao dịch commit hoặc abort.

**Ngăn Non-repeatable read:**
```
Time 1: T1: LS(P001.Price) → giữ đến khi T1 kết thúc
Time 2: T1: Read Price = 1000
Time 3: T2: muốn LX(P001.Price) → LS(T1)+LX(T2) = false → T2 ĐỢI
Time 4: T1: Read Price lần 2 = 1000 (vẫn giống lần 1 vì T2 chưa thể sửa)
Time 5: T1: Commit → UN(P001.Price)
Time 6: T2: LX(P001.Price) → cấp! Write Price = 1200
```
→ T1 đọc 2 lần đều = 1000 → KHÔNG có non-repeatable read ✓

**Phantom read VẪN có thể xảy ra:**
```
Time 1: T1: SELECT COUNT(*) FROM Products → 3 records
         (T1 giữ LS trên 3 records: P001, P002, P003)
Time 2: T3: INSERT (P004, 'Monitor', 300, 20)
         (T3 INSERT row MỚI – không xung đột với khóa trên P001-P003)
Time 3: T3: Commit
Time 4: T1: SELECT COUNT(*) FROM Products → 4 records ← PHANTOM!
```
→ Strict 2PL chỉ khóa các records đã đọc, không ngăn INSERT records mới ✗

#### d) Serializable – Table/Index Locking (2.0 điểm)

**Cơ chế ngăn phantom:**

*Table Locking:*
```
Time 1: T1: LS(Table Products) → khóa toàn bộ bảng
Time 2: T1: SELECT COUNT(*) → 3 records
Time 3: T3: muốn LX(Table Products) để INSERT → LS+LX = false → T3 ĐỢI
Time 4: T1: SELECT COUNT(*) lần 2 → 3 records (vẫn giống)
Time 5: T1: Commit → UN(Table Products)
Time 6: T3: LX(Table Products) → cấp! INSERT P004
```
→ T3 không thể INSERT khi T1 đang đọc → KHÔNG có phantom ✓

*Index Locking:*
- Thay vì khóa toàn bảng, khóa chỉ mục (index range) phù hợp với điều kiện WHERE.
- Ví dụ: Nếu T1 đọc WHERE Price > 500 → khóa index range Price > 500.
- T3 INSERT sản phẩm với Price = 300 → KHÔNG bị block (ngoài range).
- T3 INSERT sản phẩm với Price = 800 → BỊ BLOCK (trong range).

**So sánh hiệu suất:**

| Mức | Hiệu suất | Concurrency |
|-----|-----------|-------------|
| Read Uncommitted | Cao nhất | Cao nhất |
| Read Committed | Cao | Khá cao |
| Repeatable Read | Trung bình | Trung bình |
| Serializable | Thấp nhất | Thấp nhất |

Serializable có hiệu suất thấp nhất vì table/index locking chặn nhiều giao dịch khác truy cập, giảm concurrency đáng kể.

#### e) Bảng tổng hợp so sánh 4 mức cô lập (2.0 điểm)

| Tiêu chí | Read Uncommitted | Read Committed | Repeatable Read | Serializable |
|----------|-----------------|----------------|-----------------|-------------|
| **Khóa cho Read** | Không dùng | LS, giải phóng ngay khi read xong | LS, giữ đến commit/abort (Strict 2PL) | Table/Index Locking |
| **Khóa cho Write** | LX, giữ đến commit | LX, giữ đến commit | LX, giữ đến commit | LX, giữ đến commit |
| **Dirty Read** | ✗ Có thể xảy ra | ✓ Ngăn chặn | ✓ Ngăn chặn | ✓ Ngăn chặn |
| **Non-repeatable Read** | ✗ Có thể | ✗ Có thể | ✓ Ngăn chặn | ✓ Ngăn chặn |
| **Phantom Read** | ✗ Có thể | ✗ Có thể | ✗ Có thể | ✓ Ngăn chặn |
| **Hiệu suất** | Cao nhất | Cao | Trung bình | Thấp nhất |
| **Concurrency** | Cao nhất | Cao | Trung bình | Thấp nhất |
| **Ưu điểm** | Nhanh, throughput cao | Cân bằng tốt | Đảm bảo đọc lặp lại | An toàn nhất |
| **Nhược điểm** | Dữ liệu không tin cậy | Non-repeatable + phantom | Phantom vẫn xảy ra | Bottleneck |
| **Ứng dụng** | Báo cáo gần đúng, dashboard | Web app, e-commerce | Hệ thống đặt vé, kho | Ngân hàng, tài chính |

---

### Biểu điểm chấm (Thang 10)

| Phần | Nội dung | Điểm |
|------|----------|------|
| a | Mô tả cơ chế khóa Read Uncommitted | 0.5 |
| a | Timeline đúng, ví dụ dirty read cụ thể | 1.0 |
| a | Giải thích hậu quả dirty read | 0.5 |
| b | So sánh đúng với Read Uncommitted | 0.5 |
| b | Giải thích cơ chế LS ngăn dirty read | 0.75 |
| b | Ví dụ non-repeatable read đúng | 0.75 |
| c | Giải thích Strict 2PL ngăn non-repeatable read | 1.0 |
| c | Ví dụ phantom read với INSERT | 1.0 |
| d | Giải thích table/index locking ngăn phantom | 1.0 |
| d | So sánh hiệu suất 4 mức | 1.0 |
| e | Bảng tổng hợp đầy đủ, chính xác | 2.0 |
| **Tổng** | | **10.0** |

---

## BÀI 4: QUẢN LÝ TRẠNG THÁI GIAO DỊCH VÀ SAVEPOINT

### Đề bài

Cho một giao dịch xử lý đơn hàng phức tạp trong hệ thống thương mại điện tử:

```sql
-- Giao dịch T: Xử lý đơn hàng #1234
BEGIN TRANSACTION

-- Bước 1: Kiểm tra và trừ tồn kho sản phẩm Laptop (Stock = 50)
UPDATE Products SET Stock = Stock - 2 WHERE ProductID = 'P001';

SAVEPOINT SP1;

-- Bước 2: Tạo bản ghi đơn hàng
INSERT INTO Orders VALUES ('O1234', 'C001', '2024-01-15', 'Pending');

SAVEPOINT SP2;

-- Bước 3: Tạo chi tiết đơn hàng
INSERT INTO OrderDetails VALUES ('O1234', 'P001', 2, 1000);

SAVEPOINT SP3;

-- Bước 4: Cập nhật điểm thưởng khách hàng
UPDATE Customers SET Points = Points + 200 WHERE CustomerID = 'C001';

-- Bước 5: Gửi email xác nhận (giả sử thất bại)
-- ... ERROR: Email service unavailable ...
```

**Yêu cầu:**

a) (2.0 điểm) Vẽ timeline các trạng thái giao dịch T đi qua (Active, Partially Committed, Committed, Failed, Aborted). Xác định tại mỗi bước, giao dịch ở trạng thái nào.

b) (2.0 điểm) Nếu lỗi xảy ra ở Bước 5, so sánh 3 phương án xử lý:
   - Phương án 1: Rollback(SP3) – chỉ hoàn tác Bước 4
   - Phương án 2: Rollback(SP1) – hoàn tác từ Bước 2 trở đi
   - Phương án 3: Rollback(0) = Abort – hủy toàn bộ
   Phân tích ưu/nhược điểm mỗi phương án.

c) (2.0 điểm) Sau khi Rollback(SP3), giao dịch tiếp tục xử lý: bỏ qua Bước 4 và Bước 5, thực hiện Commit. Xác định trạng thái cuối cùng của từng bảng dữ liệu (Products, Orders, OrderDetails, Customers).

d) (2.0 điểm) Nếu không có savepoint, lỗi ở Bước 5 sẽ được xử lý thế nào? So sánh hiệu quả với khi có savepoint.

e) (2.0 điểm) Thiết kế strategy savepoint tối ưu cho giao dịch này. Giải thích tại sao đặt savepoint ở những vị trí đã chọn.

---

### Lời giải chi tiết

#### a) Timeline trạng thái giao dịch T (2.0 điểm)

```
BEGIN TRANSACTION
    │
    ▼
┌──────────────────────────────────────────────────────┐
│  ACTIVE                                              │
│                                                      │
│  Bước 1: UPDATE Products (Stock = 48)                │
│  → Savepoint SP1                                     │
│  Bước 2: INSERT Orders                               │
│  → Savepoint SP2                                     │
│  Bước 3: INSERT OrderDetails                         │
│  → Savepoint SP3                                     │
│  Bước 4: UPDATE Customers (Points += 200)            │
│  Bước 5: Email → ERROR!                              │
│                                                      │
└───────────────────────┬──────────────────────────────┘
                        │
              ┌─────────┴──────────┐
              │                    │
        Nếu Rollback(SP3)    Nếu Abort()
              │                    │
              ▼                    ▼
         Vẫn ACTIVE          ┌────────┐
         (quay về SP3)       │ FAILED │
              │               └───┬────┘
              ▼                   │
        Tiếp tục xử lý           ▼
              │              ┌─────────┐
              ▼              │ ABORTED │
   ┌─────────────────────┐   └─────────┘
   │ PARTIALLY COMMITTED │
   └─────────┬───────────┘
             │
             ▼
      ┌───────────┐
      │ COMMITTED │
      └───────────┘
```

**Chi tiết trạng thái tại mỗi bước:**
| Bước | Hành động | Trạng thái |
|------|-----------|-----------|
| BEGIN | Bắt đầu giao dịch | Active |
| 1 | UPDATE Products | Active |
| SP1 | Savepoint | Active |
| 2 | INSERT Orders | Active |
| SP2 | Savepoint | Active |
| 3 | INSERT OrderDetails | Active |
| SP3 | Savepoint | Active |
| 4 | UPDATE Customers | Active |
| 5 | Email ERROR | Active (lỗi app, chưa phải DB failure) |
| Rollback(SP3) | Hoàn tác về SP3 | Active (vẫn trong giao dịch) |
| COMMIT | Xác nhận giao dịch | Partially Committed → Committed |

#### b) So sánh 3 phương án xử lý (2.0 điểm)

**Phương án 1: Rollback(SP3)**
- Hoàn tác: Bước 4 (UPDATE Customers)
- Giữ lại: Bước 1 (Stock -= 2), Bước 2 (INSERT Orders), Bước 3 (INSERT OrderDetails)
- **Ưu điểm:** Giữ lại hầu hết công việc đã hoàn thành. Có thể tiếp tục xử lý (bỏ qua email hoặc thử lại sau).
- **Nhược điểm:** Khách hàng không nhận điểm thưởng, đơn hàng vẫn được tạo nhưng chưa xác nhận email.

**Phương án 2: Rollback(SP1)**
- Hoàn tác: Bước 2, 3, 4 (INSERT Orders, INSERT OrderDetails, UPDATE Customers)
- Giữ lại: Bước 1 (Stock -= 2) → Stock = 48
- **Ưu điểm:** Chỉ giữ thao tác trừ kho – có thể cần cho inventory management.
- **Nhược điểm:** Mất đơn hàng và chi tiết. Tồn kho đã trừ nhưng đơn hàng không tồn tại → inconsistency! Cần xử lý thêm.

**Phương án 3: Rollback(0) = Abort**
- Hoàn tác: TẤT CẢ (Bước 1, 2, 3, 4)
- Giữ lại: Không có gì
- **Ưu điểm:** CSDL quay về trạng thái hoàn toàn sạch, đảm bảo consistency tuyệt đối.
- **Nhược điểm:** Mất toàn bộ công việc. Khách hàng phải đặt hàng lại.

**Khuyến nghị:** Phương án 1 (Rollback SP3) là tốt nhất vì:
- Giữ lại đơn hàng đã tạo
- Chỉ mất phần không critical (điểm thưởng + email)
- Có thể bổ sung điểm thưởng và gửi email sau

#### c) Trạng thái cuối cùng sau Rollback(SP3) + Commit (2.0 điểm)

Sau Rollback(SP3): hoàn tác Bước 4 (UPDATE Customers). Tiếp tục Commit.

**Bảng Products:**
| ProductID | Name | Price | Stock |
|-----------|------|-------|-------|
| P001 | Laptop | 1000 | **48** ← (đã trừ 2 ở Bước 1, được commit) |
| P002 | Phone | 500 | 100 |
| P003 | Tablet | 700 | 30 |

**Bảng Orders:**
| OrderID | CustomerID | Date | Status |
|---------|-----------|------|--------|
| **O1234** | **C001** | **2024-01-15** | **Pending** ← (đã INSERT ở Bước 2, được commit) |

**Bảng OrderDetails:**
| OrderID | ProductID | Quantity | Price |
|---------|-----------|----------|-------|
| **O1234** | **P001** | **2** | **1000** ← (đã INSERT ở Bước 3, được commit) |

**Bảng Customers:**
| CustomerID | Points |
|-----------|--------|
| C001 | **Giá trị ban đầu** ← (Bước 4 bị rollback, không thay đổi) |

#### d) So sánh khi không có savepoint (2.0 điểm)

**Không có savepoint:**
- Lỗi ở Bước 5 → chỉ có 2 lựa chọn:
  1. **Commit ngay:** Nhưng giao dịch bao gồm cả Bước 4 (cập nhật điểm) mà chưa biết có nên giữ không.
  2. **Abort toàn bộ:** Mất TẤT CẢ công việc (Bước 1-4).

**Có savepoint:**
- Lỗi ở Bước 5 → nhiều lựa chọn:
  - Rollback(SP3): hoàn tác Bước 4, giữ Bước 1-3
  - Rollback(SP2): hoàn tác Bước 3-4, giữ Bước 1-2
  - Rollback(SP1): hoàn tác Bước 2-4, giữ Bước 1
  - Rollback(0) = Abort: hủy tất cả

**So sánh hiệu quả:**

| Tiêu chí | Không có Savepoint | Có Savepoint |
|----------|-------------------|-------------|
| Linh hoạt | Thấp (chỉ commit/abort) | Cao (rollback đến nhiều điểm) |
| Hiệu suất recovery | Thấp (phải redo tất cả) | Cao (chỉ redo phần cần thiết) |
| Độ phức tạp code | Đơn giản | Phức tạp hơn |
| Phù hợp cho | Giao dịch đơn giản | Giao dịch phức tạp nhiều bước |

#### e) Thiết kế strategy savepoint tối ưu (2.0 điểm)

**Strategy đề xuất:**

```
BEGIN TRANSACTION

-- Nhóm CRITICAL: Thao tác core business
UPDATE Products SET Stock = Stock - 2;    -- Trừ kho (critical)
SAVEPOINT SP_INVENTORY;                   -- Sau thao tác kho

INSERT INTO Orders ...;                   -- Tạo đơn (critical)
INSERT INTO OrderDetails ...;             -- Chi tiết đơn (critical)
SAVEPOINT SP_ORDER;                       -- Sau thao tác đơn hàng

-- Nhóm NON-CRITICAL: Thao tác phụ trợ
UPDATE Customers SET Points = Points + 200; -- Điểm thưởng (non-critical)
SAVEPOINT SP_POINTS;                        -- Sau cập nhật điểm

-- Nhóm EXTERNAL: Thao tác bên ngoài
CALL SendEmail(...);                       -- Email (external, hay lỗi)

COMMIT;
```

**Lý do đặt savepoint tại các vị trí này:**

1. **SP_INVENTORY (sau trừ kho):** Tách thao tác kho khỏi thao tác đơn hàng. Nếu tạo đơn hàng thất bại, có thể rollback về SP_INVENTORY để giữ hoặc không giữ thay đổi kho.

2. **SP_ORDER (sau tạo đơn hàng):** Tách nhóm core business khỏi nhóm phụ trợ. Nếu cập nhật điểm thưởng hoặc gửi email thất bại, Rollback(SP_ORDER) giữ lại đơn hàng → xử lý phụ trợ sau.

3. **SP_POINTS (sau cập nhật điểm):** Tách phụ trợ khỏi external. Email thường hay lỗi (mạng, service down) → Rollback(SP_POINTS) giữ điểm thưởng, bỏ qua email.

**Nguyên tắc:**
- Đặt savepoint **giữa các nhóm thao tác** có mức độ quan trọng khác nhau.
- Thao tác core business nên ở trước, thao tác phụ trợ/external ở sau.
- Savepoint ở ranh giới "critical ↔ non-critical" cho phép recovery linh hoạt nhất.

---

### Biểu điểm chấm (Thang 10)

| Phần | Nội dung | Điểm |
|------|----------|------|
| a | Vẽ timeline trạng thái đúng | 1.0 |
| a | Xác định trạng thái tại mỗi bước | 1.0 |
| b | Phân tích 3 phương án đúng | 1.5 |
| b | So sánh ưu/nhược điểm, đưa ra khuyến nghị | 0.5 |
| c | Xác định đúng trạng thái Products (Stock=48) | 0.5 |
| c | Xác định đúng Orders và OrderDetails | 0.5 |
| c | Xác định đúng Customers (không thay đổi) | 1.0 |
| d | So sánh khi không có vs có savepoint | 1.0 |
| d | Đánh giá hiệu quả đúng | 1.0 |
| e | Thiết kế strategy savepoint hợp lý | 1.0 |
| e | Giải thích lý do đặt savepoint tại từng vị trí | 1.0 |
| **Tổng** | | **10.0** |

---

## BÀI 5: PHÂN TÍCH LỊCH BIỂU (SCHEDULE) VÀ TÍNH SERIALIZABLE

### Đề bài

Cho 3 giao dịch truy cập vào 2 mục dữ liệu X và Y:

- **T1:** Read(X), X = X + 100, Write(X), Read(Y), Y = Y - 100, Write(Y)
- **T2:** Read(X), X = X * 2, Write(X)
- **T3:** Read(Y), Y = Y + 50, Write(Y)

Giá trị ban đầu: **X = 500, Y = 300**

Cho lịch S:

| Bước | T1 | T2 | T3 |
|------|------|------|------|
| 1 | Read(X) | | |
| 2 | | Read(X) | |
| 3 | X=X+100, Write(X) | | |
| 4 | | X=X*2, Write(X) | |
| 5 | | | Read(Y) |
| 6 | Read(Y) | | |
| 7 | | | Y=Y+50, Write(Y) |
| 8 | Y=Y-100, Write(Y) | | |

**Yêu cầu:**

a) (2.0 điểm) Tính giá trị cuối cùng của X và Y theo lịch S.

b) (2.0 điểm) Tính giá trị cuối cùng của X và Y theo tất cả các Serial Schedule có thể (T1T2T3, T1T3T2, T2T1T3, T2T3T1, T3T1T2, T3T2T1).

c) (2.0 điểm) So sánh kết quả lịch S với các Serial Schedule. Lịch S có Serializable không? Giải thích.

d) (2.0 điểm) Xây dựng đồ thị phụ thuộc (Precedence Graph) cho lịch S. Xác định có chu trình hay không.

e) (2.0 điểm) Đề xuất cơ chế khóa (Shared Lock, Exclusive Lock) cho mỗi giao dịch để đảm bảo lịch Serializable. Viết lại lịch với khóa.

---

### Lời giải chi tiết

#### a) Tính giá trị cuối cùng theo lịch S (2.0 điểm)

Theo dõi từng bước với X₀ = 500, Y₀ = 300:

| Bước | Thao tác | Giá trị đọc | Giá trị ghi | X hiện tại | Y hiện tại |
|------|----------|-------------|-------------|------------|------------|
| 0 | (ban đầu) | | | 500 | 300 |
| 1 | T1: Read(X) | T1 đọc X = 500 | | 500 | 300 |
| 2 | T2: Read(X) | T2 đọc X = 500 | | 500 | 300 |
| 3 | T1: Write(X) | | X = 500+100 = 600 | **600** | 300 |
| 4 | T2: Write(X) | | X = 500*2 = 1000 | **1000** | 300 |
| 5 | T3: Read(Y) | T3 đọc Y = 300 | | 1000 | 300 |
| 6 | T1: Read(Y) | T1 đọc Y = 300 | | 1000 | 300 |
| 7 | T3: Write(Y) | | Y = 300+50 = 350 | 1000 | **350** |
| 8 | T1: Write(Y) | | Y = 300-100 = 200 | 1000 | **200** |

**Kết quả lịch S: X = 1000, Y = 200**

**Lưu ý quan trọng:**
- Bước 4: T2 đọc X = 500 ở bước 2, nên tính X = 500 * 2 = 1000 (ghi đè kết quả T1 → **lost update**)
- Bước 8: T1 đọc Y = 300 ở bước 6 (trước khi T3 ghi), nên tính Y = 300 - 100 = 200 (ghi đè kết quả T3 → **lost update**)

#### b) Tính giá trị theo tất cả Serial Schedule (2.0 điểm)

**Serial T1→T2→T3:**
```
T1: Read(X)=500, X=600, Write(X). Read(Y)=300, Y=200, Write(Y)
T2: Read(X)=600, X=1200, Write(X)
T3: Read(Y)=200, Y=250, Write(Y)
→ X = 1200, Y = 250
```

**Serial T1→T3→T2:**
```
T1: Read(X)=500, X=600, Write(X). Read(Y)=300, Y=200, Write(Y)
T3: Read(Y)=200, Y=250, Write(Y)
T2: Read(X)=600, X=1200, Write(X)
→ X = 1200, Y = 250
```

**Serial T2→T1→T3:**
```
T2: Read(X)=500, X=1000, Write(X)
T1: Read(X)=1000, X=1100, Write(X). Read(Y)=300, Y=200, Write(Y)
T3: Read(Y)=200, Y=250, Write(Y)
→ X = 1100, Y = 250
```

**Serial T2→T3→T1:**
```
T2: Read(X)=500, X=1000, Write(X)
T3: Read(Y)=300, Y=350, Write(Y)
T1: Read(X)=1000, X=1100, Write(X). Read(Y)=350, Y=250, Write(Y)
→ X = 1100, Y = 250
```

**Serial T3→T1→T2:**
```
T3: Read(Y)=300, Y=350, Write(Y)
T1: Read(X)=500, X=600, Write(X). Read(Y)=350, Y=250, Write(Y)
T2: Read(X)=600, X=1200, Write(X)
→ X = 1200, Y = 250
```

**Serial T3→T2→T1:**
```
T3: Read(Y)=300, Y=350, Write(Y)
T2: Read(X)=500, X=1000, Write(X)
T1: Read(X)=1000, X=1100, Write(X). Read(Y)=350, Y=250, Write(Y)
→ X = 1100, Y = 250
```

**Bảng tổng hợp:**

| Serial Schedule | X | Y |
|----------------|-----|-----|
| T1→T2→T3 | 1200 | 250 |
| T1→T3→T2 | 1200 | 250 |
| T2→T1→T3 | 1100 | 250 |
| T2→T3→T1 | 1100 | 250 |
| T3→T1→T2 | 1200 | 250 |
| T3→T2→T1 | 1100 | 250 |

Chỉ có 2 kết quả phân biệt:
- **(X=1200, Y=250)** khi T1 chạy trước T2 trên X
- **(X=1100, Y=250)** khi T2 chạy trước T1 trên X

#### c) So sánh và xác định Serializable (2.0 điểm)

**Kết quả lịch S: X = 1000, Y = 200**

**So sánh:**
| | X | Y | Khớp S? |
|---|---|---|---------|
| S | 1000 | 200 | — |
| T1→T2→T3 | 1200 | 250 | ✗ |
| T1→T3→T2 | 1200 | 250 | ✗ |
| T2→T1→T3 | 1100 | 250 | ✗ |
| T2→T3→T1 | 1100 | 250 | ✗ |
| T3→T1→T2 | 1200 | 250 | ✗ |
| T3→T2→T1 | 1100 | 250 | ✗ |

**Kết luận: Lịch S KHÔNG Serializable.**

**Giải thích:**
- Kết quả S (X=1000, Y=200) KHÔNG khớp với bất kỳ Serial Schedule nào.
- Nguyên nhân: Lost update xảy ra ở cả X (T2 ghi đè T1) và Y (T1 ghi đè T3).
- Trong mọi Serial Schedule, Y luôn = 250 nhưng trong S, Y = 200 (T1 ghi đè T3 dùng giá trị cũ).

#### d) Đồ thị phụ thuộc – Precedence Graph (2.0 điểm)

**Xác định các cặp xung đột (conflict pairs):**

Hai thao tác xung đột nếu: (1) thuộc giao dịch khác nhau, (2) truy cập cùng mục dữ liệu, (3) ít nhất một là Write.

**Trên X:**
1. T1: Read(X) [bước 1] vs T2: Write(X) [bước 4] → T1 → T2 (T1 đọc trước T2 ghi)
2. T2: Read(X) [bước 2] vs T1: Write(X) [bước 3] → T2 → T1 (T2 đọc trước T1 ghi)
3. T1: Write(X) [bước 3] vs T2: Write(X) [bước 4] → T1 → T2 (T1 ghi trước T2 ghi)

**Trên Y:**
4. T3: Read(Y) [bước 5] vs T1: Write(Y) [bước 8] → T3 → T1 (T3 đọc trước T1 ghi)
5. T1: Read(Y) [bước 6] vs T3: Write(Y) [bước 7] → T1 → T3 (T1 đọc trước T3 ghi)
6. T3: Write(Y) [bước 7] vs T1: Write(Y) [bước 8] → T3 → T1 (T3 ghi trước T1 ghi)

**Đồ thị:**
```
     T1 ←→ T2    (chu trình T1→T2 và T2→T1)
     ↕
     T3           (chu trình T1→T3 và T3→T1)
```

Chi tiết:
```
T1 ──→ T2  (từ xung đột 1 và 3: T1 trước T2 trên X)
T2 ──→ T1  (từ xung đột 2: T2 trước T1 trên X)
T1 ──→ T3  (từ xung đột 5: T1 trước T3 trên Y)
T3 ──→ T1  (từ xung đột 4 và 6: T3 trước T1 trên Y)
```

**CÓ CHU TRÌNH:**
- Chu trình 1: T1 → T2 → T1 (trên X)
- Chu trình 2: T1 → T3 → T1 (trên Y)

**Kết luận:** Precedence Graph có chu trình → Lịch S **KHÔNG conflict-serializable** → Xác nhận kết quả phần c.

#### e) Đề xuất cơ chế khóa (2.0 điểm)

**Quy tắc:**
- Trước Read: đặt Shared Lock (LS)
- Trước Write: đặt hoặc nâng cấp lên Exclusive Lock (LX)
- Giải phóng khóa theo Strict 2PL: giữ đến khi commit

**Lịch với khóa (Strict 2PL):**

```
Bước 1:  T1: LX(X)              -- T1 cần Read+Write X → dùng LX luôn
Bước 2:  T1: Read(X)=500
Bước 3:  T1: X=600, Write(X)
Bước 4:  T1: LX(Y)              -- T1 cần Read+Write Y
Bước 5:  T1: Read(Y)=300
Bước 6:  T1: Y=200, Write(Y)
Bước 7:  T1: Commit, UN(X), UN(Y)  -- Giải phóng tất cả khóa

Bước 8:  T2: LX(X)              -- T2 cần Read+Write X (cấp vì T1 đã UN)
Bước 9:  T2: Read(X)=600
Bước 10: T2: X=1200, Write(X)
Bước 11: T2: Commit, UN(X)

Bước 12: T3: LX(Y)              -- T3 cần Read+Write Y (cấp vì T1 đã UN)
Bước 13: T3: Read(Y)=200
Bước 14: T3: Y=250, Write(Y)
Bước 15: T3: Commit, UN(Y)
```

**Kết quả: X = 1200, Y = 250** → Tương đương Serial T1→T2→T3 ✓

**Lịch với khóa cho phép concurrency tốt hơn (T2 và T3 song song):**

```
Bước 1:  T1: LX(X)
Bước 2:  T1: Read(X)=500, X=600, Write(X)
Bước 3:  T1: LX(Y)
Bước 4:  T1: Read(Y)=300, Y=200, Write(Y)
Bước 5:  T1: Commit, UN(X), UN(Y)

--- T2 và T3 truy cập dữ liệu khác nhau (X và Y) → song song ---

Bước 6a: T2: LX(X)              T3: LX(Y)
Bước 7a: T2: Read(X)=600        T3: Read(Y)=200
Bước 8a: T2: X=1200, Write(X)   T3: Y=250, Write(Y)
Bước 9a: T2: Commit, UN(X)      T3: Commit, UN(Y)
```

**Kết quả: X = 1200, Y = 250** → Vẫn Serializable và concurrency tốt hơn! ✓

**Nhận xét:** T2 chỉ truy cập X, T3 chỉ truy cập Y → không xung đột → có thể chạy song song sau khi T1 kết thúc, tăng hiệu suất.

---

### Biểu điểm chấm (Thang 10)

| Phần | Nội dung | Điểm |
|------|----------|------|
| a | Tính đúng giá trị X sau từng bước | 0.75 |
| a | Tính đúng giá trị Y sau từng bước | 0.75 |
| a | Nhận biết lost update | 0.5 |
| b | Tính đúng ít nhất 4/6 Serial Schedule | 1.0 |
| b | Tính đúng tất cả 6 Serial Schedule | 1.0 |
| c | So sánh kết quả S với Serial Schedule | 1.0 |
| c | Kết luận đúng (không serializable) + giải thích | 1.0 |
| d | Xác định đúng các cặp xung đột | 1.0 |
| d | Vẽ đồ thị đúng, phát hiện chu trình | 1.0 |
| e | Đề xuất cơ chế khóa hợp lý (Strict 2PL) | 1.0 |
| e | Viết lại lịch đúng, kết quả serializable | 1.0 |
| **Tổng** | | **10.0** |

---

> **KẾT THÚC 5 BÀI TẬP TỰ LUẬN**
>
> **Tóm tắt nội dung:**
> | Bài | Chủ đề chính | Kỹ năng kiểm tra |
> |-----|-------------|-----------------|
> | 1 | ACID Properties + Transaction States | Phân tích, Giải thích, Chứng minh |
> | 2 | Lock Mechanism + Compatibility | Phân tích, Tính toán, Thiết kế |
> | 3 | Isolation Levels + Concurrency Problems | So sánh, Đánh giá, Tổng hợp |
> | 4 | Transaction States + Savepoint | Vận dụng, Thiết kế, Đánh giá |
> | 5 | Schedule Analysis + Serializability | Tính toán, Phân tích, Vận dụng |
