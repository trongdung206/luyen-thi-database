# ✍️ BÀI TẬP TỰ LUẬN – SLIDE 13: TRANSACTION MANAGEMENT – PART 2

---

## 📝 BÀI TẬP 1: Phân tích Transaction Log và Undo Logging Recovery

### Đề bài

Cho một hệ thống CSDL với các giao dịch T1 và T2 thực hiện trên các phần tử dữ liệu A, B, C. Hệ thống sử dụng **Undo Logging**. Nhật ký giao dịch (log) được ghi như sau:

```
1.  <start T1>
2.  <T1, A, 10>
3.  <T1, B, 20>
4.  <start T2>
5.  <T2, C, 30>
6.  <T2, B, 25>
7.  <commit T1>
8.  <T2, A, 15>
--- HỆ THỐNG SỰ CỐ TẠI ĐÂY ---
```

**Yêu cầu:**

a) (2 điểm) Giải thích ý nghĩa của từng bản ghi log từ dòng 1 đến dòng 8. Cho biết giá trị lưu trong mỗi bản ghi `<Ti, X, v>` đại diện cho giá trị gì (cũ hay mới)?

b) (3 điểm) Thực hiện quy trình phục hồi (Recovery) theo Undo Logging. Trình bày chi tiết từng bước: xác định tập S (giao dịch chưa hoàn tất), các thao tác Write và Output, và các bản ghi log được thêm vào.

c) (2 điểm) Sau khi phục hồi xong, cho biết giá trị cuối cùng của A, B, C trên đĩa là bao nhiêu? Giải thích tại sao.

d) (1.5 điểm) Giải thích tại sao quy tắc WAL (Write Ahead Logging) là bắt buộc trong Undo Logging. Điều gì xảy ra nếu vi phạm quy tắc này?

e) (1.5 điểm) Giải thích tại sao trong Undo Logging, tất cả các thao tác ghi dữ liệu phải hoàn tất trên đĩa TRƯỚC khi commit record được flush.

---

### Lời giải chi tiết

#### a) Giải thích từng bản ghi log (2 điểm)

Trong **Undo Logging**, giá trị `v` trong bản ghi `<Ti, X, v>` là **giá trị CŨ** (old value) của X trước khi T cập nhật.

| Dòng | Bản ghi | Ý nghĩa |
|---|---|---|
| 1 | `<start T1>` | Giao dịch T1 bắt đầu thực thi |
| 2 | `<T1, A, 10>` | T1 cập nhật A, giá trị cũ của A là **10** |
| 3 | `<T1, B, 20>` | T1 cập nhật B, giá trị cũ của B là **20** |
| 4 | `<start T2>` | Giao dịch T2 bắt đầu thực thi |
| 5 | `<T2, C, 30>` | T2 cập nhật C, giá trị cũ của C là **30** |
| 6 | `<T2, B, 25>` | T2 cập nhật B, giá trị cũ của B là **25** (đã bị T1 thay đổi trước đó) |
| 7 | `<commit T1>` | Giao dịch T1 hoàn tất thành công, tất cả thay đổi đã trên đĩa |
| 8 | `<T2, A, 15>` | T2 cập nhật A, giá trị cũ của A là **15** (đã bị T1 thay đổi trước đó) |

#### b) Quy trình phục hồi Undo Logging (3 điểm)

**Bước 1: Xác định tập S (giao dịch chưa hoàn tất)**

- T1: Có `<start T1>` VÀ `<commit T1>` → **Đã hoàn tất** → Không thuộc S
- T2: Có `<start T2>` nhưng **KHÔNG** có `<commit T2>` hoặc `<abort T2>` → **Chưa hoàn tất** → Thuộc S

→ **S = {T2}**

**Bước 2: Duyệt log từ CUỐI lên ĐẦU (backward)**

| Thứ tự duyệt | Bản ghi | Ti ∈ S? | Hành động |
|---|---|---|---|
| 1 | `<T2, A, 15>` (dòng 8) | T2 ∈ S ✓ | Write(A, 15), Output(A) → A = 15 |
| 2 | `<T2, B, 25>` (dòng 6) | T2 ∈ S ✓ | Write(B, 25), Output(B) → B = 25 |
| 3 | `<T2, C, 30>` (dòng 5) | T2 ∈ S ✓ | Write(C, 30), Output(C) → C = 30 |
| 4 | `<commit T1>` (dòng 7) | - | Bỏ qua (không phải bản ghi cập nhật) |
| 5 | `<T1, B, 20>` (dòng 3) | T1 ∉ S | Bỏ qua |
| 6 | `<T1, A, 10>` (dòng 2) | T1 ∉ S | Bỏ qua |

**Bước 3: Ghi abort cho giao dịch trong S**

- Ghi `<abort T2>` vào log

**Log sau recovery:**
```
1.  <start T1>
2.  <T1, A, 10>
3.  <T1, B, 20>
4.  <start T2>
5.  <T2, C, 30>
6.  <T2, B, 25>
7.  <commit T1>
8.  <T2, A, 15>
9.  <abort T2>          ← THÊM MỚI
```

#### c) Giá trị cuối cùng trên đĩa (2 điểm)

| Phần tử | Giá trị | Giải thích |
|---|---|---|
| **A = 15** | Giá trị cũ trước khi T2 sửa A | T2 bị undo, A trở về giá trị mà T1 đã commit (T1 đã thay A từ 10 thành giá trị nào đó, rồi T2 đổi A khi giá trị cũ là 15) |
| **B = 25** | Giá trị cũ trước khi T2 sửa B | T2 bị undo, B trở về 25 (giá trị sau khi T1 đã commit thay đổi B) |
| **C = 30** | Giá trị cũ trước khi T2 sửa C | T2 bị undo, C trở về 30 |

**Lý do:** T1 đã commit → các thay đổi của T1 được giữ nguyên. T2 chưa commit → tất cả thay đổi của T2 bị hoàn tác (undo) về giá trị cũ. Giá trị 15 của A và 25 của B chính là kết quả sau khi T1 đã commit xong.

#### d) Tại sao WAL bắt buộc (1.5 điểm)

**WAL (Write Ahead Logging)** yêu cầu: Log record phải được ghi lên đĩa **TRƯỚC** khi dữ liệu thực tế được ghi lên đĩa.

**Lý do bắt buộc:**
- Nếu dữ liệu X được ghi lên đĩa **trước** log record, và hệ thống sự cố ngay sau đó:
  - Dữ liệu X trên đĩa đã bị thay đổi (giá trị mới).
  - Log record chưa được ghi → Không có thông tin về giá trị cũ.
  - **Không thể undo** → Mất dữ liệu, vi phạm tính Atomicity.

**Ví dụ:**
- A = 10 (trên đĩa). T1 muốn đổi A thành 50.
- Nếu ghi A = 50 lên đĩa TRƯỚC khi ghi log `<T1, A, 10>`:
  - Sự cố xảy ra → A = 50 trên đĩa, không có log.
  - Không biết giá trị cũ là 10 → Không thể phục hồi.

#### e) Tại sao ghi dữ liệu phải xong trước commit (1.5 điểm)

**Lý do:** Trong Undo Logging, commit record đánh dấu giao dịch đã hoàn tất thành công. Khi recovery, giao dịch có commit sẽ **KHÔNG** bị undo.

- Nếu commit được flush **trước** khi dữ liệu ghi xong lên đĩa:
  - Sự cố xảy ra sau commit nhưng trước khi dữ liệu ghi xong.
  - Recovery thấy `<commit T>` → Coi T đã hoàn tất → Không undo.
  - Nhưng dữ liệu thực tế **chưa được ghi lên đĩa** → Dữ liệu bị mất.
  - **Vi phạm tính Durability** (dữ liệu đã commit phải bền vững).

---

### Biểu điểm chấm

| Phần | Điểm | Tiêu chí |
|---|---|---|
| **a** | 2.0 | Giải thích đúng mỗi bản ghi (0.25đ/bản ghi). Nêu đúng giá trị lưu là giá trị CŨ (0.5đ) |
| **b** | 3.0 | Xác định đúng S = {T2} (0.5đ). Duyệt đúng thứ tự backward (0.5đ). Thực hiện đúng Write/Output cho từng bản ghi T2 (1.0đ). Ghi đúng abort (0.5đ). Trình bày rõ ràng (0.5đ) |
| **c** | 2.0 | Giá trị đúng mỗi phần tử (0.5đ/phần tử). Giải thích logic (0.5đ) |
| **d** | 1.5 | Nêu đúng quy tắc WAL (0.5đ). Giải thích lý do (0.5đ). Cho ví dụ minh họa (0.5đ) |
| **e** | 1.5 | Nêu đúng quy tắc (0.5đ). Giải thích vi phạm Durability (0.5đ). Ví dụ/lập luận (0.5đ) |
| **Tổng** | **10.0** | |

---

---

## 📝 BÀI TẬP 2: Redo Logging – Recovery và So sánh với Undo

### Đề bài

Cho hệ thống CSDL sử dụng **Redo Logging** với các giá trị ban đầu trên đĩa: A = 100, B = 200, C = 300. Ba giao dịch T1, T2, T3 thực hiện và log ghi như sau:

```
1.  <start T1>
2.  <T1, A, 150>
3.  <T1, B, 250>
4.  <commit T1>
5.  <start T2>
6.  <T2, C, 350>
7.  <start T3>
8.  <T3, A, 200>
9.  <commit T2>
10. <T3, B, 300>
11. <T1, end>
--- HỆ THỐNG SỰ CỐ TẠI ĐÂY ---
```

**Yêu cầu:**

a) (2 điểm) Giải thích ý nghĩa giá trị trong bản ghi `<Ti, X, v>` đối với Redo Logging. Tại sao dòng 11 `<T1, end>` xuất hiện sau `<commit T2>` mà không phải ngay sau `<commit T1>`?

b) (3 điểm) Thực hiện quy trình phục hồi (Recovery) theo Redo Logging. Xác định tập S, thực hiện các thao tác, và cho biết trạng thái cuối cùng.

c) (2.5 điểm) So sánh chi tiết quy trình recovery nếu hệ thống sử dụng Undo Logging thay vì Redo Logging cho cùng tình huống (giả sử log tương ứng có giá trị cũ).

d) (2.5 điểm) Phân tích ưu nhược điểm của Redo Logging so với Undo Logging trong tình huống này. Khi nào nên chọn phương pháp nào?

---

### Lời giải chi tiết

#### a) Giải thích (2 điểm)

**Trong Redo Logging**, giá trị `v` trong `<Ti, X, v>` là **giá trị MỚI** (new value) mà T ghi vào X.

| Bản ghi | Ý nghĩa |
|---|---|
| `<T1, A, 150>` | T1 cập nhật A thành **150** (giá trị mới) |
| `<T1, B, 250>` | T1 cập nhật B thành **250** (giá trị mới) |
| `<T2, C, 350>` | T2 cập nhật C thành **350** (giá trị mới) |
| `<T3, A, 200>` | T3 cập nhật A thành **200** (giá trị mới) |
| `<T3, B, 300>` | T3 cập nhật B thành **300** (giá trị mới) |

**Tại sao `<T1, end>` xuất hiện muộn:**

Trong Redo Logging, quy tắc R4 quy định: `<T, end>` chỉ được ghi **SAU KHI** tất cả dữ liệu thay đổi của T đã được **flush ra đĩa thành công**. Việc flush dữ liệu ra đĩa là thao tác I/O tốn thời gian, nên `<T1, end>` có thể xuất hiện khá lâu sau `<commit T1>`. Trong khoảng thời gian đó, các giao dịch khác (T2, T3) có thể đã bắt đầu và thậm chí commit.

#### b) Quy trình phục hồi Redo Logging (3 điểm)

**Bước 1: Xác định tập S**

Tìm giao dịch có `<commit>` nhưng **KHÔNG** có `<end>`:

| Giao dịch | commit? | end? | Thuộc S? |
|---|---|---|---|
| T1 | ✓ (dòng 4) | ✓ (dòng 11) | **Không** (đã có end) |
| T2 | ✓ (dòng 9) | ✗ | **Có** |
| T3 | ✗ | ✗ | **Không** (chưa commit) |

→ **S = {T2}**

**Bước 2: Duyệt log từ ĐẦU đến CUỐI (forward)**

| Thứ tự | Bản ghi | Ti ∈ S? | Hành động |
|---|---|---|---|
| 1 | `<T1, A, 150>` (dòng 2) | T1 ∉ S | Bỏ qua |
| 2 | `<T1, B, 250>` (dòng 3) | T1 ∉ S | Bỏ qua |
| 3 | `<T2, C, 350>` (dòng 6) | T2 ∈ S ✓ | Write(C, 350), Output(C) → C = 350 |
| 4 | `<T3, A, 200>` (dòng 8) | T3 ∉ S | Bỏ qua |
| 5 | `<T3, B, 300>` (dòng 10) | T3 ∉ S | Bỏ qua |

**Bước 3: Ghi end cho giao dịch trong S**

- Ghi `<T2, end>` vào log

**Lưu ý về T3:** T3 chưa commit nên **KHÔNG** thuộc S. Trong Redo Logging, giao dịch chưa commit không cần redo (dữ liệu chưa được ghi ra đĩa theo quy tắc R2). T3 đơn giản bị bỏ qua.

**Trạng thái cuối cùng trên đĩa:**

| Phần tử | Giá trị | Nguồn |
|---|---|---|
| A | Giá trị do T1 ghi (150) hoặc giá trị gốc | T1 đã có end → dữ liệu đã trên đĩa, A = 150 |
| B | Giá trị do T1 ghi (250) hoặc giá trị gốc | T1 đã có end → dữ liệu đã trên đĩa, B = 250 |
| C | **350** | Redo lại từ T2 |

#### c) So sánh nếu dùng Undo Logging (2.5 điểm)

Nếu dùng **Undo Logging** với log tương ứng (giá trị cũ):

```
1.  <start T1>
2.  <T1, A, 100>        ← A cũ = 100
3.  <T1, B, 200>        ← B cũ = 200
4.  <commit T1>
5.  <start T2>
6.  <T2, C, 300>        ← C cũ = 300
7.  <start T3>
8.  <T3, A, 150>        ← A cũ = 150 (đã bị T1 thay đổi)
9.  <commit T2>
10. <T3, B, 250>        ← B cũ = 250 (đã bị T1 thay đổi)
--- SỰ CỐ ---
```

**Recovery Undo:**
- S = {T3} (T3 chưa commit, chưa abort)
- Duyệt **ngược** từ dòng 10:
  - `<T3, B, 250>`: T3 ∈ S → Write(B, 250), Output(B)
  - `<T3, A, 150>`: T3 ∈ S → Write(A, 150), Output(A)
- Ghi `<abort T3>`

**So sánh:**

| Tiêu chí | Undo Recovery | Redo Recovery |
|---|---|---|
| Tập cần xử lý | S = {T3} (chưa commit) | S = {T2} (đã commit chưa end) |
| Hướng duyệt | Ngược (backward) | Xuôi (forward) |
| Hành động | Khôi phục giá trị cũ | Áp dụng giá trị mới |
| Giao dịch bị bỏ qua | T1, T2 (đã commit) | T1 (đã end), T3 (chưa commit) |
| Log record sau recovery | `<abort T3>` | `<T2, end>` |

#### d) Ưu nhược điểm (2.5 điểm)

**Redo Logging:**

| Ưu điểm | Nhược điểm |
|---|---|
| Không cần ghi dữ liệu ra đĩa ngay → **giảm I/O** trong quá trình thực thi | Dữ liệu phải giữ trong **bộ nhớ** cho đến commit |
| Có thể **gom nhiều thay đổi** rồi ghi một lần (batch write) | Nếu giao dịch lớn → tốn **nhiều bộ nhớ** |
| Phù hợp hệ thống có **bộ nhớ lớn** | Recovery phải duyệt **xuôi** từ đầu log → có thể chậm hơn nếu log dài |

**Undo Logging:**

| Ưu điểm | Nhược điểm |
|---|---|
| Dữ liệu được ghi ra đĩa sớm → **giải phóng bộ nhớ** nhanh | Nhiều thao tác **I/O đĩa** trong quá trình thực thi |
| Recovery duyệt **ngược** → thường nhanh hơn (chỉ cần đến checkpoint) | Dữ liệu phải ghi ra đĩa **trước commit** → chậm |
| Phù hợp hệ thống có **bộ nhớ hạn chế** | Mỗi thay đổi cần **flush ngay** |

**Khi nào nên chọn:**
- **Redo**: Hệ thống có bộ nhớ lớn, ưu tiên hiệu suất ghi.
- **Undo**: Hệ thống có bộ nhớ hạn chế, giao dịch nhỏ.
- **Undo/Redo**: Kết hợp cả hai ưu điểm, linh hoạt nhất.

---

### Biểu điểm chấm

| Phần | Điểm | Tiêu chí |
|---|---|---|
| **a** | 2.0 | Giải thích đúng giá trị MỚI (0.5đ). Giải thích đúng từng bản ghi (0.5đ). Giải thích end xuất hiện muộn + quy tắc R4 (1.0đ) |
| **b** | 3.0 | Xác định đúng S = {T2} (0.5đ). Duyệt forward đúng (0.5đ). Xử lý đúng từng bản ghi (1.0đ). Trạng thái cuối đúng (0.5đ). Giải thích T3 (0.5đ) |
| **c** | 2.5 | Log Undo tương ứng đúng (0.5đ). Recovery đúng (1.0đ). Bảng so sánh đầy đủ (1.0đ) |
| **d** | 2.5 | Ưu nhược điểm Redo (0.75đ). Ưu nhược điểm Undo (0.75đ). Phân tích khi nào chọn (1.0đ) |
| **Tổng** | **10.0** | |

---

---

## 📝 BÀI TẬP 3: Checkpoint và Recovery

### Đề bài

Cho hệ thống CSDL sử dụng **Undo Logging** với Checkpoint. Log ghi như sau:

```
1.  <start T1>
2.  <T1, A, 5>
3.  <start T2>
4.  <T2, B, 10>
5.  <commit T1>
6.  <start ckpt(T2)>
7.  <start T3>
8.  <T3, C, 15>
9.  <T2, A, 8>
10. <commit T2>
11. <end ckpt>
12. <T3, D, 20>
13. <start T4>
14. <T4, A, 12>
15. <commit T3>
16. <T4, B, 18>
--- HỆ THỐNG SỰ CỐ TẠI ĐÂY ---
```

**Yêu cầu:**

a) (2 điểm) Giải thích cơ chế Checkpoint trong Undo Logging. Tại sao `<start ckpt(T2)>` chỉ liệt kê T2 mà không liệt kê T1?

b) (3 điểm) Thực hiện quy trình Recovery. Xác định phạm vi log cần quét nhờ checkpoint. Trình bày chi tiết.

c) (2.5 điểm) Nếu sự cố xảy ra ở dòng 9 (trước commit T2, sau `<T2, A, 8>`) thay vì dòng 16, quy trình recovery sẽ khác như thế nào? Phạm vi quét log thay đổi ra sao?

d) (2.5 điểm) Giải thích tại sao Checkpoint giúp giảm thời gian phục hồi. Tính toán cụ thể số bản ghi cần quét trong trường hợp (b) có checkpoint vs không có checkpoint.

---

### Lời giải chi tiết

#### a) Cơ chế Checkpoint trong Undo Logging (2 điểm)

**Quy trình Checkpoint:**
1. Ghi `<start ckpt(T1, T2, ...)>`: Liệt kê **tất cả giao dịch đang hoạt động** (active) tại thời điểm checkpoint.
2. Đợi cho đến khi tất cả giao dịch được liệt kê hoàn tất (commit hoặc abort). Trong khi đợi, giao dịch mới vẫn có thể bắt đầu.
3. Ghi `<end ckpt>`.

**Tại sao chỉ liệt kê T2:**
- Tại thời điểm `<start ckpt>` (dòng 6):
  - T1 đã `<commit T1>` ở dòng 5 → **T1 đã hoàn tất** → Không phải giao dịch đang hoạt động.
  - T2 đã `<start T2>` ở dòng 3, chưa commit/abort → **T2 đang hoạt động**.
- Nên chỉ T2 được liệt kê: `<start ckpt(T2)>`.

**Ý nghĩa của `<end ckpt>` (dòng 11):**
- `<end ckpt>` được ghi **SAU KHI** T2 đã `<commit T2>` (dòng 10).
- Điều này xác nhận: tất cả giao dịch liệt kê trong checkpoint đã hoàn tất → Dữ liệu trước checkpoint đã an toàn.

#### b) Quy trình Recovery (3 điểm)

**Bước 1: Quét ngược từ cuối log, tìm checkpoint**

- Dòng 16: `<T4, B, 18>` → ghi nhận
- Dòng 15: `<commit T3>` → T3 đã commit
- Dòng 14: `<T4, A, 12>` → ghi nhận
- Dòng 13: `<start T4>` → ghi nhận
- Dòng 12: `<T3, D, 20>` → ghi nhận
- Dòng 11: **`<end ckpt>`** → Tìm thấy end checkpoint!

**Khi gặp `<end ckpt>`:** Chỉ cần quét ngược đến `<start ckpt(T2)>` (dòng 6). Các bản ghi trước `<start ckpt>` **KHÔNG CẦN** quét (vì tất cả giao dịch trước đó đã hoàn tất).

**Phạm vi quét: dòng 6 → dòng 16**

**Bước 2: Xác định tập S trong phạm vi quét**

| Giao dịch | start | commit/abort | Thuộc S? |
|---|---|---|---|
| T2 | dòng 3 (trong ckpt) | commit dòng 10 | **Không** |
| T3 | dòng 7 | commit dòng 15 | **Không** |
| T4 | dòng 13 | Không có | **Có** |

→ **S = {T4}**

**Bước 3: Duyệt ngược từ dòng 16 đến dòng 6**

| Thứ tự | Bản ghi | Ti ∈ S? | Hành động |
|---|---|---|---|
| 1 | `<T4, B, 18>` (dòng 16) | T4 ∈ S ✓ | Write(B, 18), Output(B) |
| 2 | `<T4, A, 12>` (dòng 14) | T4 ∈ S ✓ | Write(A, 12), Output(A) |
| 3 | `<T3, D, 20>` (dòng 12) | T3 ∉ S | Bỏ qua |
| 4 | `<T3, C, 15>` (dòng 8) | T3 ∉ S | Bỏ qua |
| 5 | `<T2, A, 8>` (dòng 9) | T2 ∉ S | Bỏ qua |
| 6 | `<T2, B, 10>` (dòng 4) | T2 ∉ S | Bỏ qua |

**Bước 4:** Ghi `<abort T4>` vào log.

#### c) Sự cố tại dòng 9 (2.5 điểm)

```
Log tại thời điểm sự cố:
1.  <start T1>
2.  <T1, A, 5>
3.  <start T2>
4.  <T2, B, 10>
5.  <commit T1>
6.  <start ckpt(T2)>
7.  <start T3>
8.  <T3, C, 15>
9.  <T2, A, 8>
--- SỰ CỐ ---
```

**Quan sát:** `<end ckpt>` **CHƯA** được ghi (vì T2 chưa commit tại thời điểm sự cố).

**Khi KHÔNG tìm thấy `<end ckpt>`:** Phải quét ngược đến `<start Ti>` **sớm nhất** trong danh sách checkpoint.
- Checkpoint liệt kê T2 → Cần quét đến `<start T2>` (dòng 3).
- Nhưng cũng cần xét T3 (bắt đầu sau checkpoint) → Quét đến `<start T2>` (dòng 3).

**Phạm vi quét: dòng 3 → dòng 9**

**Xác định S:**
- T1: commit (dòng 5) → Không thuộc S
- T2: chưa commit → **Thuộc S**
- T3: chưa commit → **Thuộc S**

→ **S = {T2, T3}**

**Recovery (duyệt ngược dòng 9 → dòng 3):**

| Bản ghi | Hành động |
|---|---|
| `<T2, A, 8>` | T2 ∈ S → Write(A, 8), Output(A) |
| `<T3, C, 15>` | T3 ∈ S → Write(C, 15), Output(C) |
| `<T2, B, 10>` | T2 ∈ S → Write(B, 10), Output(B) |

Ghi `<abort T2>`, `<abort T3>`.

**Sự khác biệt:**
- Nhiều giao dịch cần undo hơn (2 vs 1).
- Phạm vi quét rộng hơn (dòng 3-9 vs dòng 6-16).
- Không có end ckpt → phải quét xa hơn.

#### d) Checkpoint giảm thời gian phục hồi (2.5 điểm)

**Lý do Checkpoint giúp giảm thời gian:**

1. **Giới hạn phạm vi quét log:** Không cần quét toàn bộ log từ đầu.
2. **Xác nhận giao dịch hoàn tất:** Giao dịch trước checkpoint đã an toàn.
3. **Cho phép xóa log cũ:** Log trước checkpoint có thể bị xóa.

**So sánh cụ thể cho trường hợp (b):**

| Tiêu chí | Có Checkpoint | Không có Checkpoint |
|---|---|---|
| **Phạm vi quét** | Dòng 6 → 16 = **11 bản ghi** | Dòng 1 → 16 = **16 bản ghi** |
| **Bản ghi cần xử lý** | Chỉ xét T4: **2 bản ghi** | Xét T4 + quét thêm T1, T2, T3: vẫn **2 bản ghi** nhưng quét nhiều hơn |
| **Tỷ lệ giảm** | Giảm **31.25%** số bản ghi cần quét | - |

Trong hệ thống thực tế với hàng triệu bản ghi log, checkpoint có thể giảm phạm vi quét từ hàng triệu xuống hàng nghìn bản ghi → giảm đáng kể thời gian recovery.

---

### Biểu điểm chấm

| Phần | Điểm | Tiêu chí |
|---|---|---|
| **a** | 2.0 | Giải thích quy trình checkpoint (0.75đ). Giải thích T2 đang active (0.75đ). Ý nghĩa end ckpt (0.5đ) |
| **b** | 3.0 | Xác định phạm vi quét đúng (0.5đ). Xác định S = {T4} (0.5đ). Thực hiện recovery đúng (1.0đ). Ghi abort (0.5đ). Trình bày logic (0.5đ) |
| **c** | 2.5 | Nhận ra không có end ckpt (0.5đ). Phạm vi quét mới (0.5đ). S = {T2, T3} (0.5đ). Recovery đúng (0.5đ). So sánh (0.5đ) |
| **d** | 2.5 | Lý do giảm thời gian (0.75đ). So sánh số liệu cụ thể (1.0đ). Liên hệ thực tế (0.75đ) |
| **Tổng** | **10.0** | |

---

---

## 📝 BÀI TẬP 4: Undo/Redo Logging kết hợp

### Đề bài

Hệ thống CSDL sử dụng **Undo/Redo Logging** với định dạng log `<T, X, old_value, new_value>`. Giá trị ban đầu: A = 50, B = 80, C = 120. Log như sau:

```
1.  <start T1>
2.  <T1, A, 50, 70>
3.  <T1, B, 80, 100>
4.  <start T2>
5.  <T2, C, 120, 150>
6.  <commit T1>
7.  <T2, A, 70, 90>
8.  <start T3>
9.  <T3, B, 100, 130>
10. <commit T2>
11. <T3, C, 150, 180>
--- HỆ THỐNG SỰ CỐ TẠI ĐÂY ---
```

**Yêu cầu:**

a) (2 điểm) Giải thích định dạng log `<T, X, old_value, new_value>` và tại sao Undo/Redo Logging cần lưu **cả hai** giá trị cũ và mới. So sánh với Undo Logging thuần và Redo Logging thuần.

b) (3 điểm) Thực hiện quy trình Recovery cho Undo/Redo Logging. Recovery cần thực hiện cả hai pha: Redo cho giao dịch đã commit, Undo cho giao dịch chưa commit.

c) (2.5 điểm) Xác định giá trị cuối cùng của A, B, C sau recovery. Truy vết chi tiết mỗi giá trị qua từng bước.

d) (2.5 điểm) Nếu thêm Checkpoint `<start ckpt(T2, T3)>` ở dòng 9.5 (giữa dòng 9 và 10), quy trình recovery thay đổi ra sao? Checkpoint cho Undo/Redo Logging khác gì so với checkpoint thuần Undo hoặc thuần Redo?

---

### Lời giải chi tiết

#### a) Giải thích Undo/Redo Logging (2 điểm)

**Định dạng:** `<T, X, old_value, new_value>`
- `T`: Giao dịch thực hiện thao tác
- `X`: Phần tử dữ liệu bị cập nhật
- `old_value`: Giá trị **CŨ** của X trước khi cập nhật
- `new_value`: Giá trị **MỚI** của X sau khi cập nhật

**Tại sao cần cả hai giá trị:**

| Tình huống | Cần giá trị | Hành động |
|---|---|---|
| Giao dịch **chưa commit** khi sự cố | **Giá trị CŨ** (old_value) | **Undo** – khôi phục về trạng thái cũ |
| Giao dịch **đã commit** khi sự cố | **Giá trị MỚI** (new_value) | **Redo** – áp dụng lại thay đổi |

**So sánh:**

| Loại Log | Giá trị lưu | Ràng buộc ghi đĩa | Linh hoạt |
|---|---|---|---|
| **Undo** | Chỉ CŨ | Ghi đĩa TRƯỚC commit | Thấp |
| **Redo** | Chỉ MỚI | Ghi đĩa SAU commit | Thấp |
| **Undo/Redo** | CẢ HAI | Ghi đĩa BẤT KỲ lúc nào | **Cao nhất** |

**Ưu điểm Undo/Redo:** Không bị ràng buộc về thời điểm ghi dữ liệu ra đĩa → DBMS có thể tối ưu I/O linh hoạt.

#### b) Quy trình Recovery Undo/Redo (3 điểm)

Recovery gồm **2 pha**: Redo trước, Undo sau.

**Pha 1: Xác định giao dịch**

| Giao dịch | Commit? | Hành động |
|---|---|---|
| T1 | ✓ (dòng 6) | **Redo** |
| T2 | ✓ (dòng 10) | **Redo** |
| T3 | ✗ | **Undo** |

**Pha 2: REDO – Duyệt XUÔI (forward)**

Áp dụng lại các thay đổi của giao dịch **đã commit** (T1, T2):

| Thứ tự | Bản ghi | Committed? | Hành động |
|---|---|---|---|
| 1 | `<T1, A, 50, 70>` | T1 ✓ | Write(A, 70), Output(A) |
| 2 | `<T1, B, 80, 100>` | T1 ✓ | Write(B, 100), Output(B) |
| 3 | `<T2, C, 120, 150>` | T2 ✓ | Write(C, 150), Output(C) |
| 4 | `<T2, A, 70, 90>` | T2 ✓ | Write(A, 90), Output(A) |
| 5 | `<T3, B, 100, 130>` | T3 ✗ | Bỏ qua (chưa commit) |
| 6 | `<T3, C, 150, 180>` | T3 ✗ | Bỏ qua (chưa commit) |

**Sau Pha Redo:** A = 90, B = 100, C = 150

**Pha 3: UNDO – Duyệt NGƯỢC (backward)**

Hoàn tác các thay đổi của giao dịch **chưa commit** (T3):

| Thứ tự | Bản ghi | Uncommitted? | Hành động |
|---|---|---|---|
| 1 | `<T3, C, 150, 180>` (dòng 11) | T3 ✓ | Write(C, 150), Output(C) |
| 2 | `<T3, B, 100, 130>` (dòng 9) | T3 ✓ | Write(B, 100), Output(B) |

**Sau Pha Undo:** Ghi `<abort T3>`

#### c) Giá trị cuối cùng (2.5 điểm)

**Truy vết chi tiết:**

**Phần tử A:**
```
Ban đầu: A = 50
T1 cập nhật: A = 50 → 70 (T1 committed → Redo ✓)
T2 cập nhật: A = 70 → 90 (T2 committed → Redo ✓)
→ Giá trị cuối cùng: A = 90
```

**Phần tử B:**
```
Ban đầu: B = 80
T1 cập nhật: B = 80 → 100 (T1 committed → Redo ✓)
T3 cập nhật: B = 100 → 130 (T3 NOT committed → Undo ✓)
  Undo: B = 130 → 100
→ Giá trị cuối cùng: B = 100
```

**Phần tử C:**
```
Ban đầu: C = 120
T2 cập nhật: C = 120 → 150 (T2 committed → Redo ✓)
T3 cập nhật: C = 150 → 180 (T3 NOT committed → Undo ✓)
  Undo: C = 180 → 150
→ Giá trị cuối cùng: C = 150
```

| Phần tử | Giá trị cuối cùng | Giải thích |
|---|---|---|
| **A** | **90** | T1 (50→70) + T2 (70→90), cả hai đã commit |
| **B** | **100** | T1 (80→100) đã commit, T3 (100→130) bị undo về 100 |
| **C** | **150** | T2 (120→150) đã commit, T3 (150→180) bị undo về 150 |

#### d) Checkpoint cho Undo/Redo Logging (2.5 điểm)

Giả sử thêm `<start ckpt(T2, T3)>` giữa dòng 9 và 10 (tại thời điểm đó T2 và T3 đang active):

```
...
9.  <T3, B, 100, 130>
9.5 <start ckpt(T2, T3)>     ← CHECKPOINT
10. <commit T2>
11. <T3, C, 150, 180>
--- SỰ CỐ ---
```

**`<end ckpt>` CHƯA được ghi** (T3 chưa hoàn tất).

**Thay đổi trong Recovery:**
- Vì không có `<end ckpt>`, phải quét ngược đến `<start Ti>` sớm nhất trong danh sách checkpoint.
- Danh sách: {T2, T3} → `<start T2>` ở dòng 4.
- **Phạm vi quét: dòng 4 → dòng 11** (thay vì dòng 1 → dòng 11 nếu không có checkpoint).

**Khác biệt Checkpoint Undo/Redo so với Undo thuần và Redo thuần:**

| Tiêu chí | Undo Checkpoint | Redo Checkpoint | Undo/Redo Checkpoint |
|---|---|---|---|
| **Khi nào end ckpt** | Khi tất cả giao dịch trong list hoàn tất | Khi tất cả giao dịch trong list hoàn tất | Khi tất cả giao dịch trong list hoàn tất |
| **Log format** | `<T, X, old>` | `<T, X, new>` | `<T, X, old, new>` |
| **Recovery scope** | Undo only | Redo only | Cả Redo + Undo |
| **Ưu điểm** | Đơn giản | Đơn giản | Linh hoạt nhất |

---

### Biểu điểm chấm

| Phần | Điểm | Tiêu chí |
|---|---|---|
| **a** | 2.0 | Giải thích format (0.5đ). Lý do cần cả hai giá trị (0.5đ). So sánh với Undo/Redo thuần (1.0đ) |
| **b** | 3.0 | Xác định đúng commit/uncommit (0.5đ). Pha Redo đúng (1.0đ). Pha Undo đúng (1.0đ). Ghi abort T3 (0.5đ) |
| **c** | 2.5 | Giá trị đúng (0.5đ/phần tử = 1.5đ). Truy vết chi tiết (1.0đ) |
| **d** | 2.5 | Phạm vi quét đúng (0.5đ). Giải thích end ckpt chưa ghi (0.5đ). So sánh checkpoint 3 loại (1.0đ). Trình bày (0.5đ) |
| **Tổng** | **10.0** | |

---

---

## 📝 BÀI TẬP 5: Tổng hợp – Phân tích tình huống Recovery phức tạp

### Đề bài

Một hệ thống ngân hàng sử dụng CSDL với **Undo Logging** để quản lý giao dịch chuyển tiền. Các tài khoản có giá trị ban đầu: TK_A = 1000, TK_B = 2000, TK_C = 3000, TK_D = 500.

Có 4 giao dịch xảy ra:
- **T1:** Chuyển 200 từ TK_A sang TK_B
- **T2:** Chuyển 300 từ TK_C sang TK_D
- **T3:** Chuyển 150 từ TK_B sang TK_C
- **T4:** Chuyển 100 từ TK_A sang TK_D

Log ghi như sau:

```
1.  <start T1>
2.  <T1, TK_A, 1000>
3.  <T1, TK_B, 2000>
4.  <commit T1>
5.  <start T2>
6.  <T2, TK_C, 3000>
7.  <T2, TK_D, 500>
8.  <start ckpt(T2)>
9.  <start T3>
10. <T3, TK_B, 2200>
11. <commit T2>
12. <end ckpt>
13. <T3, TK_C, 2700>
14. <start T4>
15. <T4, TK_A, 800>
16. <commit T3>
17. <T4, TK_D, 800>
--- HỆ THỐNG MẤT ĐIỆN TẠI ĐÂY ---
```

**Yêu cầu:**

a) (2 điểm) Dựa vào mô tả giao dịch, xác minh rằng các giá trị cũ (old value) trong log là chính xác. Tính toán giá trị mới sau mỗi thao tác.

b) (2.5 điểm) Thực hiện quy trình Recovery hoàn chỉnh. Xác định phạm vi quét log (nhờ checkpoint), tập S, và các thao tác phục hồi.

c) (2.5 điểm) Sau recovery, xác định giá trị cuối cùng của 4 tài khoản. Kiểm tra xem **tổng tiền toàn hệ thống** có được bảo toàn không (consistency check). Giải thích kết quả.

d) (1.5 điểm) Nếu hệ thống sử dụng **Redo Logging** thay vì Undo Logging, hãy viết lại log tương ứng (chỉ cần viết từ dòng 1 đến dòng 17 với giá trị mới) và mô tả quy trình recovery.

e) (1.5 điểm) Phân tích tính chất ACID trong tình huống này. Chỉ ra cách mà mỗi tính chất được đảm bảo (hoặc có nguy cơ vi phạm).

---

### Lời giải chi tiết

#### a) Xác minh giá trị log (2 điểm)

**Theo dõi giá trị tài khoản:**

**T1: Chuyển 200 từ TK_A sang TK_B**
- TK_A: 1000 → 1000 - 200 = 800 (old = **1000** ✓ dòng 2)
- TK_B: 2000 → 2000 + 200 = 2200 (old = **2000** ✓ dòng 3)

**T2: Chuyển 300 từ TK_C sang TK_D**
- TK_C: 3000 → 3000 - 300 = 2700 (old = **3000** ✓ dòng 6)
- TK_D: 500 → 500 + 300 = 800 (old = **500** ✓ dòng 7)

**T3: Chuyển 150 từ TK_B sang TK_C**
- TK_B: 2200 → 2200 - 150 = 2050 (old = **2200** ✓ dòng 10)
- TK_C: 2700 → 2700 + 150 = 2850 (old = **2700** ✓ dòng 13)

**T4: Chuyển 100 từ TK_A sang TK_D**
- TK_A: 800 → 800 - 100 = 700 (old = **800** ✓ dòng 15)
- TK_D: 800 → 800 + 100 = 900 (old = **800** ✓ dòng 17)

**Bảng tổng hợp giá trị:**

| Tài khoản | Ban đầu | Sau T1 | Sau T2 | Sau T3 | Sau T4 |
|---|---|---|---|---|---|
| TK_A | 1000 | **800** | 800 | 800 | **700** |
| TK_B | 2000 | **2200** | 2200 | **2050** | 2050 |
| TK_C | 3000 | 3000 | **2700** | **2850** | 2850 |
| TK_D | 500 | 500 | **800** | 800 | **900** |
| **Tổng** | **6500** | **6500** | **6500** | **6500** | **6500** |

→ Tổng luôn bằng **6500** → Các giá trị log chính xác.

#### b) Quy trình Recovery (2.5 điểm)

**Bước 1: Quét ngược tìm checkpoint**

- Dòng 12: `<end ckpt>` → Tìm thấy!
- Phạm vi quét: từ `<start ckpt(T2)>` (dòng 8) đến dòng 17.

**Thực tế chỉ cần quét dòng 8 → 17** (10 bản ghi thay vì 17).

**Bước 2: Xác định tập S trong phạm vi**

| Giao dịch | Trong phạm vi? | Commit? | Thuộc S? |
|---|---|---|---|
| T2 | Có (trong ckpt list) | ✓ (dòng 11) | **Không** |
| T3 | Có (start dòng 9) | ✓ (dòng 16) | **Không** |
| T4 | Có (start dòng 14) | ✗ | **Có** |

→ **S = {T4}**

**Bước 3: Duyệt ngược từ dòng 17 đến dòng 8**

| Thứ tự | Bản ghi | Ti ∈ S? | Hành động |
|---|---|---|---|
| 1 | `<T4, TK_D, 800>` (dòng 17) | T4 ∈ S ✓ | Write(TK_D, 800), Output(TK_D) |
| 2 | `<T4, TK_A, 800>` (dòng 15) | T4 ∈ S ✓ | Write(TK_A, 800), Output(TK_A) |
| 3 | `<T3, TK_C, 2700>` (dòng 13) | T3 ∉ S | Bỏ qua |
| 4 | `<T3, TK_B, 2200>` (dòng 10) | T3 ∉ S | Bỏ qua |
| 5 | `<T2, TK_D, 500>` (dòng 7) | T2 ∉ S | Bỏ qua |
| 6 | `<T2, TK_C, 3000>` (dòng 6) | T2 ∉ S | Bỏ qua |

**Bước 4:** Ghi `<abort T4>` vào log.

#### c) Giá trị cuối cùng và Consistency Check (2.5 điểm)

**Giá trị cuối cùng:**

| Tài khoản | Giá trị | Giải thích |
|---|---|---|
| **TK_A** | **800** | T4 bị undo → A trở về giá trị cũ 800 (sau T1) |
| **TK_B** | **2050** | T3 đã commit → B = 2050 được giữ |
| **TK_C** | **2850** | T3 đã commit → C = 2850 được giữ |
| **TK_D** | **800** | T4 bị undo → D trở về giá trị cũ 800 (sau T2) |

**Consistency Check:**
- Tổng = 800 + 2050 + 2850 + 800 = **6500** ✓
- Tổng bằng giá trị ban đầu (1000 + 2000 + 3000 + 500 = 6500) → **Tính nhất quán được bảo toàn!**

**Giải thích:** 
- T1 (chuyển 200 A→B): đã commit → giữ nguyên.
- T2 (chuyển 300 C→D): đã commit → giữ nguyên.
- T3 (chuyển 150 B→C): đã commit → giữ nguyên.
- T4 (chuyển 100 A→D): **chưa commit** → bị undo → 100 đơn vị "trở lại" TK_A.

Hệ thống phản ánh đúng trạng thái: chỉ 3 giao dịch T1, T2, T3 đã thực hiện thành công. T4 như chưa từng xảy ra.

#### d) Log dạng Redo Logging (1.5 điểm)

**Log Redo (lưu giá trị MỚI):**

```
1.  <start T1>
2.  <T1, TK_A, 800>         ← Giá trị MỚI
3.  <T1, TK_B, 2200>        ← Giá trị MỚI
4.  <commit T1>
5.  <start T2>
6.  <T2, TK_C, 2700>
7.  <T2, TK_D, 800>
8.  <start ckpt(T2)>
9.  <start T3>
10. <T3, TK_B, 2050>
11. <commit T2>
12. <end ckpt>
13. <T3, TK_C, 2850>
14. <start T4>
15. <T4, TK_A, 700>
16. <commit T3>
17. <T4, TK_D, 900>
--- SỰ CỐ ---
```

**Recovery Redo:**
- S = giao dịch đã commit nhưng chưa end = {T1, T2, T3} (giả sử chưa có end nào)
- Duyệt **xuôi**, áp dụng lại giá trị mới cho T1, T2, T3.
- T4 chưa commit → bỏ qua (dữ liệu T4 chưa ghi lên đĩa theo quy tắc Redo).
- Kết quả: TK_A = 800, TK_B = 2050, TK_C = 2850, TK_D = 800 (giống kết quả Undo).

#### e) Phân tích tính chất ACID (1.5 điểm)

| Tính chất | Cách đảm bảo | Chi tiết |
|---|---|---|
| **Atomicity (Nguyên tử)** | **Log + Undo Recovery** | T4 chưa commit → tất cả thay đổi của T4 bị hoàn tác (cả TK_A và TK_D đều về giá trị cũ). T4 "all or nothing". |
| **Consistency (Nhất quán)** | **Tổng tiền bảo toàn** | Tổng tiền luôn = 6500 trước và sau recovery. Mỗi giao dịch chuyển tiền giữ nguyên tổng (trừ X, cộng Y cùng số tiền). |
| **Isolation (Cô lập)** | **Nguy cơ vi phạm** | Các giao dịch xen kẽ (T3 đọc TK_B = 2200 là giá trị do T1 ghi). Cần thêm cơ chế Concurrency Control (khóa, timestamp) để đảm bảo isolation đầy đủ. Slide này chỉ tập trung Recovery. |
| **Durability (Bền vững)** | **Log trên đĩa + WAL** | T1, T2, T3 đã commit → dữ liệu bền vững, không bị mất dù mất điện. Log đảm bảo có thể phục hồi lại. |

**Lưu ý:** Transaction Log chủ yếu phục vụ cho **Atomicity** và **Durability**. Tính **Isolation** cần Concurrency Control (sẽ học ở các chương khác). Tính **Consistency** là kết quả tổng hợp của các tính chất còn lại.

---

### Biểu điểm chấm

| Phần | Điểm | Tiêu chí |
|---|---|---|
| **a** | 2.0 | Tính đúng giá trị mới mỗi giao dịch (0.25đ × 4 = 1.0đ). Bảng theo dõi giá trị (0.5đ). Xác minh tổng bảo toàn (0.5đ) |
| **b** | 2.5 | Tìm checkpoint + phạm vi (0.5đ). Xác định S = {T4} (0.5đ). Duyệt ngược đúng (0.75đ). Ghi abort (0.25đ). Trình bày rõ (0.5đ) |
| **c** | 2.5 | Giá trị đúng mỗi TK (0.25đ × 4 = 1.0đ). Consistency check (0.5đ). Giải thích logic T4 bị undo (1.0đ) |
| **d** | 1.5 | Log Redo đúng giá trị (0.5đ). Recovery đúng (0.5đ). Kết quả giống (0.5đ) |
| **e** | 1.5 | Phân tích đúng mỗi tính chất (0.3đ × 4 = 1.2đ). Nhận xét Log phục vụ A + D (0.3đ) |
| **Tổng** | **10.0** | |

---

> [!TIP]
> **Lời khuyên khi làm bài tự luận:**
> 1. Luôn **vẽ bảng theo dõi giá trị** để tránh nhầm lẫn.
> 2. Xác định **hướng duyệt log** (ngược/xuôi) đúng theo loại logging.
> 3. **Consistency check** (kiểm tra tổng bảo toàn) là cách hay để xác minh kết quả.
> 4. Phân biệt rõ **Recovery ≠ Concurrency Control**: Log phục vụ recovery, lock/timestamp phục vụ concurrency.
> 5. Luôn kiểm tra **phạm vi checkpoint** trước khi thực hiện recovery.
