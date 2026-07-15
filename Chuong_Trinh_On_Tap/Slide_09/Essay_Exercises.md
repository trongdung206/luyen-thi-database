# Bài Tập Tự Luận Chuyên Sâu - Slide 09: Normalization

Tài liệu này chứa 3 bài tập tự luận chuyên sâu bám sát nội dung của Slide 09: Normalization, đi kèm lời giải chi tiết và biểu điểm chấm nhằm giúp sinh viên luyện tập kỹ năng phát hiện dị thường, phân tích dạng chuẩn và thực hành thuật toán chuẩn hóa 3NF.

---

## BÀI TẬP 1: Phân Tích Dị Thường Dữ Liệu Trên Bảng Chưa Chuẩn Hóa

### Đề bài
Cho một lược đồ cơ sở dữ liệu quản lý các lớp học phần tại một trường đại học gồm một bảng duy nhất:
`HocPhan(MaSV, TenSV, NgaySinh, MaLopHP, TenMonHoc, PhongHoc, DiemThi)`
Giả sử mỗi sinh viên (`MaSV`) chỉ có một tên (`TenSV`) và một ngày sinh (`NgaySinh`). Mỗi lớp học phần (`MaLopHP`) chỉ dạy một môn học duy nhất (`TenMonHoc`) tại một phòng học cố định (`PhongHoc`). Một sinh viên có thể đăng ký nhiều lớp học phần khác nhau và mỗi lớp học phần có nhiều sinh viên đăng ký. `DiemThi` là điểm số của sinh viên đạt được trong lớp học phần tương ứng.

1.  Hãy xác định khóa chính (Primary Key) của quan hệ `HocPhan` và chỉ ra tất cả các phụ thuộc hàm (Functional Dependencies) tồn tại trên quan hệ này.
2.  Hãy phân tích và chỉ ra các dị thường dữ liệu (**Insertion anomaly**, **Update anomaly**, **Deletion anomaly**) có thể xảy ra trên bảng `HocPhan` này. Cho ví dụ cụ thể cho mỗi loại dị thường.
3.  Đề xuất cách phân rã bảng `HocPhan` trên thành các bảng nhỏ hơn để loại bỏ các dị thường này, và giải thích ngắn gọn tại sao thiết kế mới lại khắc phục được.

---

### Lời Giải Chi Tiết

#### Ý 1: Xác định Khóa chính và Phụ thuộc hàm (3.0 điểm)
*   **Xác định Khóa chính (1.0 điểm):**
    *   Một sinh viên có thể học nhiều lớp học phần, và một lớp học phần có nhiều sinh viên học. Do đó, để xác định duy nhất một dòng (một lượt đăng ký và điểm thi tương ứng), ta cần sự kết hợp của mã sinh viên và mã lớp học phần.
    *   Khóa chính là: `(MaSV, MaLopHP)`.
*   **Xác định các Phụ thuộc hàm (FDs) (2.0 điểm):**
    *   $FD_1$: `MaSV -> TenSV, NgaySinh` (Mỗi sinh viên có một tên và ngày sinh duy nhất).
    *   $FD_2$: `MaLopHP -> TenMonHoc, PhongHoc` (Mỗi lớp học phần tương ứng một môn học và phòng học cố định).
    *   $FD_3$: `(MaSV, MaLopHP) -> DiemThi` (Mỗi lượt sinh viên đăng ký lớp học phần có một điểm thi duy nhất).

#### Ý 2: Phân tích các dị thường dữ liệu (4.0 điểm)
Do bảng chứa cả thông tin về sinh viên, lớp học phần, môn học và kết quả thi chung một nơi, hệ thống sẽ gặp các dị thường sau:
1.  **Dị thường Thêm mới (Insertion Anomaly) (1.5 điểm):**
    *   *Phân tích:* Khóa chính là `(MaSV, MaLopHP)`, do đó thuộc tính `MaSV` và `MaLopHP` không được phép nhận giá trị NULL (quy tắc toàn vẹn thực thể). Ta không thể chèn thông tin về một lớp học phần mới mở (ví dụ: lớp `HP009` học môn `CSDL` tại phòng `A101`) vào bảng này nếu lớp đó chưa có bất kỳ sinh viên nào đăng ký học.
2.  **Dị thường Cập nhật (Update Anomaly) (1.0 điểm):**
    *   *Phân tích:* Thông tin của sinh viên hoặc lớp học phần bị lặp lại ở nhiều dòng (ví dụ: sinh viên `MaSV = SV001` đăng ký 5 lớp học phần thì thông tin tên và ngày sinh của họ sẽ xuất hiện ở 5 dòng khác nhau).
    *   *Ví dụ:* Nếu sinh viên `SV001` muốn đính chính lại ngày sinh, ta phải cập nhật trường `NgaySinh` ở cả 5 dòng này. Nếu một dòng bị bỏ sót, dữ liệu ngày sinh của sinh viên này sẽ bị mâu thuẫn (mất nhất quán dữ liệu).
3.  **Dị thường Xóa (Deletion Anomaly) (1.5 điểm):**
    *   *Phân tích:* Khi xóa một bản ghi đăng ký, ta có nguy cơ làm mất thông tin thực thể tồn tại độc lập.
    *   *Ví dụ:* Nếu sinh viên `SV099` là sinh viên duy nhất đăng ký lớp học phần `HP088` (môn `Trí tuệ nhân tạo`), khi sinh viên này hủy học phần và ta xóa dòng đăng ký của sinh viên này, thông tin về môn học và phòng học của lớp học phần `HP088` sẽ bị mất vĩnh viễn khỏi cơ sở dữ liệu.

#### Ý 3: Đề xuất phân rã lược đồ quan hệ (3.0 điểm)
Để loại bỏ hoàn toàn các dị thường trên, ta tiến hành phân rã bảng `HocPhan` thành 3 quan hệ độc lập:
1.  `SinhVien(MaSV, TenSV, NgaySinh)` với khóa chính là `MaSV`.
2.  `LopHocPhan(MaLopHP, TenMonHoc, PhongHoc)` với khóa chính là `MaLopHP`.
3.  `DangKy(MaSV, MaLopHP, DiemThi)` với khóa chính là `(MaSV, MaLopHP)`, trong đó `MaSV` và `MaLopHP` đóng vai trò là khóa ngoại tham chiếu đến hai bảng trên.

*   *Giải thích lý do khắc phục dị thường (1.0 điểm):*
    *   Khắc phục dị thường thêm: Ta có thể thêm lớp học phần mới vào bảng `LopHocPhan` mà không cần có sinh viên nào đăng ký.
    *   Khắc phục dị thường sửa: Tên và ngày sinh sinh viên chỉ lưu duy nhất 1 lần tại bảng `SinhVien`, sửa đổi chỉ cần thực hiện trên 1 dòng duy nhất.
    *   Khắc phục dị thường xóa: Xóa sinh viên hay lượt đăng ký ở bảng `DangKy` hoàn toàn không làm mất đi thông tin môn học và phòng học lưu trữ độc lập ở bảng `LopHocPhan`.

---

### Biểu Điểm Chấm
*   **Câu 1 (3.0 điểm):** Xác định đúng khóa chính (1.0 điểm); Liệt kê đúng 3 phụ thuộc hàm (2.0 điểm, thiếu mỗi FD trừ 0.7 điểm).
*   **Câu 2 (4.0 điểm):** Phân tích đúng dị thường thêm kèm ví dụ (1.5 điểm); dị thường sửa kèm ví dụ (1.0 điểm); dị thường xóa kèm ví dụ (1.5 điểm).
*   **Câu 3 (3.0 điểm):** Phân rã đúng thành 3 bảng với khóa chính xác (2.0 điểm); Giải thích được tính ưu việt của phân rã mới (1.0 điểm).

---

## BÀI TẬP 2: Phân Tích Và Đánh Giá Các Dạng Chuẩn (1NF, 2NF, 3NF)

### Đề bài
Cho lược đồ quan hệ $R(A, B, C, D, E, F)$ quản lý dự án của các nhân viên trong một công ty:
*   $A$: Mã nhân viên (`Emp_ID`)
*   $B$: Tên nhân viên (`Emp_Name`)
*   $C$: Mã dự án (`Proj_ID`)
*   $D$: Tên dự án (`Proj_Name`)
*   $E$: Vai trò của nhân viên trong dự án (`Role`)
*   $F$: Mã phòng ban của nhân viên (`Dept_ID`)

Tập phụ thuộc hàm $F$ được xác định như sau:
*   $FD_1: A \to B, F$
*   $FD_2: C \to D$
*   $FD_3: A, C \to E$

1.  Hãy tìm khóa ứng viên (Candidate Key) duy nhất của quan hệ $R$. Chỉ ra thuộc tính nào là thuộc tính khóa (Prime), thuộc tính nào là thuộc tính phi khóa (Non-prime).
2.  Lược đồ quan hệ $R$ trên đã đạt dạng chuẩn nào trong số các dạng chuẩn: 1NF, 2NF, 3NF? Hãy phân tích chi tiết lý do tại sao nó đạt hoặc không đạt từng dạng chuẩn đó.
3.  Nếu lược đồ chưa đạt 3NF, hãy đưa ra phương án phân rã để đưa lược đồ về 3NF mà vẫn đảm bảo tính bảo toàn phụ thuộc hàm.

---

### Lời Giải Chi Tiết

#### Ý 1: Xác định Khóa ứng viên, Thuộc tính khóa và Phi khóa (3.0 điểm)
*   **Tìm khóa ứng viên (1.5 điểm):**
    *   Ta tính bao đóng của tập thuộc tính. Thuộc tính không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào trong $F$ là $A$ và $C$. Do đó, cặp $\{A, C\}$ bắt buộc phải là một phần của mọi khóa ứng viên.
    *   Tính bao đóng của tập $\{A, C\}$:
        *   $(A, C)^+ = \{A, C\}$ (theo tính phản xạ)
        *   Áp dụng $FD_1: A \to B, F$, ta có $(A, C)^+ = \{A, C, B, F\}$
        *   Áp dụng $FD_2: C \to D$, ta có $(A, C)^+ = \{A, C, B, F, D\}$
        *   Áp dụng $FD_3: A, C \to E$, ta có $(A, C)^+ = \{A, C, B, F, D, E\} = R$
    *   Vì bao đóng của $\{A, C\}$ chứa đầy đủ tất cả các thuộc tính của $R$ và không có tập con thực sự nào của $\{A, C\}$ làm được điều này (do $A^+ = \{A, B, F\} \neq R$ và $C^+ = \{C, D\} \neq R$).
    *   Kết luận: Khóa ứng viên duy nhất của $R$ là $K = \{A, C\}$ (tương ứng `(Emp_ID, Proj_ID)`).
*   **Phân loại thuộc tính (1.5 điểm):**
    *   Thuộc tính khóa (Prime): $A, C$.
    *   Thuộc tính phi khóa (Non-prime): $B, D, E, F$.

#### Ý 2: Phân tích dạng chuẩn của quan hệ $R$ (4.0 điểm)
*   **Kiểm tra Dạng chuẩn 1 (1NF) (1.0 điểm):**
    *   Giả thiết các thuộc tính đều đơn trị và nguyên tố (không có thuộc tính đa trị hay lặp lại). Do đó, $R$ đạt **1NF**.
*   **Kiểm tra Dạng chuẩn 2 (2NF) (1.5 điểm):**
    *   *Điều kiện đạt 2NF:* Lược đồ phải đạt 1NF và không tồn tại thuộc tính phi khóa nào phụ thuộc bộ phận (Partial Dependency) vào khóa ứng viên.
    *   *Kiểm tra:*
        *   Khóa ứng viên là $\{A, C\}$.
        *   Xét phụ thuộc hàm $FD_1: A \to B, F$. Thuộc tính phi khóa $B$ và $F$ chỉ phụ thuộc vào $A$ (là tập con thực sự của khóa $\{A, C\}$). Đây là **phụ thuộc bộ phận**.
        *   Xét phụ thuộc hàm $FD_2: C \to D$. Thuộc tính phi khóa $D$ chỉ phụ thuộc vào $C$ (là tập con thực sự của khóa $\{A, C\}$). Đây cũng là **phụ thuộc bộ phận**.
    *   *Kết luận:* Quan hệ $R$ **KHÔNG đạt dạng chuẩn 2NF** do sự tồn tại của các phụ thuộc bộ phận của thuộc tính phi khóa vào một phần của khóa. Do không đạt 2NF nên $R$ cũng **không đạt 3NF**.

#### Ý 3: Phương án phân rã về 3NF (3.0 điểm)
Để đưa lược đồ về 3NF, ta cần loại bỏ các phụ thuộc bộ phận bằng cách tách chúng thành các quan hệ con riêng:
1.  Tách các thuộc tính phụ thuộc vào $A$ từ $FD_1$:
    *   $R_1(A, B, F)$ với khóa chính là $A$ (`Emp_ID -> Emp_Name, Dept_ID`).
2.  Tách các thuộc tính phụ thuộc vào $C$ từ $FD_2$:
    *   $R_2(C, D)$ với khóa chính là $C$ (`Proj_ID -> Proj_Name`).
3.  Giữ lại phần phụ thuộc đầy đủ vào khóa chính $\{A, C\}$ từ $FD_3$:
    *   $R_3(A, C, E)$ với khóa chính là `(A, C)` (`(Emp_ID, Proj_ID) -> Role`).

*   *Đánh giá dạng chuẩn mới (1.0 điểm):*
    *   $R_1(A, B, F)$ có khóa chính là thuộc tính đơn $A$, do đó không thể có phụ thuộc bộ phận. Thuộc tính phi khóa $B, F$ phụ thuộc trực tiếp vào $A$ (đạt 2NF và 3NF).
    *   $R_2(C, D)$ có khóa chính đơn $C$, tương tự đạt 3NF.
    *   $R_3(A, C, E)$ có khóa chính $\{A, C\}$ và thuộc tính phi khóa $E$ phụ thuộc đầy đủ trực tiếp vào khóa chính, không có bắc cầu hay bộ phận (đạt 3NF).
    *   Phân rã này bảo toàn tập thuộc tính ($R_1 \cup R_2 \cup R_3 = R$) và bảo toàn toàn bộ các phụ thuộc hàm gốc của $F$.

---

### Biểu Điểm Chấm
*   **Câu 1 (3.0 điểm):** Tính bao đóng và xác định đúng khóa $\{A, C\}$ (1.5 điểm); Liệt kê đúng thuộc tính khóa và phi khóa (1.5 điểm).
*   **Câu 2 (4.0 điểm):** Khẳng định đạt 1NF (1.0 điểm); Chỉ ra phụ thuộc bộ phận cụ thể để chứng minh không đạt 2NF (2.0 điểm); Khẳng định không đạt 3NF (1.0 điểm).
*   **Câu 3 (3.0 điểm):** Viết đúng lược đồ và khóa chính của 3 quan hệ sau phân rã (2.0 điểm); Chứng minh ngắn gọn các quan hệ mới đạt 3NF và bảo toàn phụ thuộc hàm (1.0 điểm).

---

## BÀI TẬP 3: Áp Dụng Thuật Toán Phân Rã 3NF Bảo Toàn Phụ Thuộc Hàm Và Kết Nối Không Mất Mát

### Đề bài
Cho lược đồ quan hệ phổ quát $R(A, B, C, D, E, F, G)$ và tập phụ thuộc hàm $F$ hoạt động trên $R$:
*   $F = \{ A \to B, C; B \to D; A, C \to E; A, G \to F \}$

Hãy thực hiện chuẩn hóa lược đồ quan hệ $R$ về dạng chuẩn 3NF bằng cách sử dụng **Thuật toán tổng hợp 3NF (3NF Synthesis Algorithm)** qua các bước sau:
1.  Tìm phủ tối thiểu (Minimal Cover) $G$ của tập phụ thuộc hàm $F$. Trình bày chi tiết từng bước biến đổi.
2.  Tìm khóa ứng viên (Candidate Key) của quan hệ $R$.
3.  Thực hiện phân rã lược đồ $R$ thành tập các lược đồ quan hệ con $D = \{R_1, R_2, \dots, R_m\}$ dựa trên thuật toán tổng hợp 3NF.
4.  Chứng minh phân rã trên đạt tính chất **bảo toàn phụ thuộc hàm (Dependency Preservation)** và **kết nối không mất mát (Lossless Join)**.

---

### Lời Giải Chi Tiết

#### Ý 1: Tìm phủ tối thiểu (Minimal Cover) $G$ cho $F$ (4.0 điểm)
Để tìm phủ tối thiểu $G$, ta thực hiện 3 bước chuẩn hóa:

*   **Bước 1.1: Phân rã vế phải thành các thuộc tính đơn (1.0 điểm)**
    Ta viết lại tập phụ thuộc hàm $F$ dưới dạng các thuộc tính đơn ở vế phải:
    *   $F_1 = \{$
        1. $A \to B$
        2. $A \to C$
        3. $B \to D$
        4. $A, C \to E$
        5. $A, G \to F$
        $\}$

*   **Bước 1.2: Loại bỏ thuộc tính dư thừa ở vế trái (LHS) (1.5 điểm)**
    Trong $F_1$, các phụ thuộc hàm có vế trái nhiều hơn 1 thuộc tính là: $A, C \to E$ và $A, G \to F$.
    *   *Xét $A, C \to E$:*
        *   Kiểm tra xem $C$ có dư thừa không: Tính bao đóng của thuộc tính còn lại $A$ trên tập $F_1$:
            $(A)^+ = \{A, B, C, D\}$ (tính từ các phụ thuộc hàm $A \to B, A \to C, B \to D$).
            Vì $(A)^+$ có chứa $C$, nên $C$ là thuộc tính dư thừa trong vế trái của phụ thuộc hàm $A, C \to E$.
            Ta có thể loại bỏ $C$ và thay thế phụ thuộc hàm này bằng $A \to E$.
    *   *Xét $A, G \to F$:*
        *   Kiểm tra xem $A$ có dư thừa không: Tính bao đóng của $G$: $(G)^+ = \{G\}$. Không chứa $A$. Không dư thừa.
        *   Kiểm tra xem $G$ có dư thừa không: Tính bao đóng của $A$: $(A)^+ = \{A, B, C, D, E\}$. Không chứa $G$. Không dư thừa.
        *   Do đó, vế trái $A, G$ không có thuộc tính dư thừa.
    *   Tập phụ thuộc hàm sau bước này là:
        *   $F_2 = \{$
            1. $A \to B$
            2. $A \to C$
            3. $B \to D$
            4. $A \to E$  *(đã rút gọn từ $A, C \to E$)*
            5. $A, G \to F$
            $\}$

*   **Bước 1.3: Loại bỏ các phụ thuộc hàm dư thừa (1.5 điểm)**
    Ta xét và kiểm tra tính dư thừa của từng phụ thuộc hàm trong $F_2$:
    *   *Xét $A \to B$:* Tính $(A)^+$ trên tập $F_2 \setminus \{A \to B\} = \{A \to C, B \to D, A \to E, A, G \to F\}$. Ta có $(A)^+ = \{A, C, E\}$, không chứa $B$. Do đó, $A \to B$ **không dư thừa**.
    *   *Xét $A \to C$:* Tính $(A)^+$ trên tập $F_2 \setminus \{A \to C\} = \{A \to B, B \to D, A \to E, A, G \to F\}$. Ta có $(A)^+ = \{A, B, D, E\}$, không chứa $C$. Do đó, $A \to C$ **không dư thừa**.
    *   *Xét $B \to D$:* Tính $(B)^+$ trên tập $F_2 \setminus \{B \to D\}$. Ta có $(B)^+ = \{B\}$, không chứa $D$. Do đó, $B \to D$ **không dư thừa**.
    *   *Xét $A \to E$:* Tính $(A)^+$ trên tập $F_2 \setminus \{A \to E\} = \{A \to B, A \to C, B \to D, A, G \to F\}$. Ta có $(A)^+ = \{A, B, C, D\}$, không chứa $E$. Do đó, $A \to E$ **không dư thừa**.
    *   *Xét $A, G \to F$:* Tính $(A, G)^+$ trên tập $F_2 \setminus \{A, G \to F\} = \{A \to B, A \to C, B \to D, A \to E\}$. Ta có $(A, G)^+ = \{A, G, B, C, D, E\}$, không chứa $F$. Do đó, $A, G \to F$ **không dư thừa**.
    *   **Kết luận:** Phủ tối thiểu thu được là:
        $G = \{ A \to B, A \to C, B \to D, A \to E, A, G \to F \}$
        Gộp các phụ thuộc hàm có cùng vế trái, ta được:
        $G = \{ A \to B C E, B \to D, A, G \to F \}$

#### Ý 2: Tìm Khóa ứng viên của quan hệ $R$ (1.5 điểm)
*   Xét tập phụ thuộc hàm ban đầu $F$ (hoặc phủ tối thiểu $G$):
    *   Các thuộc tính không bao giờ xuất hiện ở vế phải của các phụ thuộc hàm là: $A, G$.
    *   Do đó, tập $\{A, G\}$ bắt buộc phải là tập con của mọi khóa ứng viên của $R$.
*   Tính bao đóng của $\{A, G\}$ trên tập $F$:
    *   $(A, G)^+ = \{A, G\}$
    *   Áp dụng $A \to B, C$, ta có $(A, G)^+ = \{A, G, B, C\}$
    *   Áp dụng $B \to D$, ta có $(A, G)^+ = \{A, G, B, C, D\}$
    *   Áp dụng $A, C \to E$ (hoặc $A \to E$), ta có $(A, G)^+ = \{A, G, B, C, D, E\}$
    *   Áp dụng $A, G \to F$, ta có $(A, G)^+ = \{A, G, B, C, D, E, F\} = R$.
*   Vì bao đóng của $\{A, G\}$ chứa toàn bộ các thuộc tính của $R$ và không có tập con thực sự nào của nó có thể làm khóa (do $A^+ = \{A, B, C, D, E\} \neq R$ và $G^+ = \{G\} \neq R$).
*   **Kết luận:** Khóa ứng viên duy nhất của $R$ là $K = \{A, G\}$.

#### Ý 3: Phân rã lược đồ sang 3NF theo thuật toán tổng hợp (2.0 điểm)
Dựa trên phủ tối thiểu $G = \{ A \to B C E, B \to D, A, G \to F \}$, ta tạo ra các quan hệ con tương ứng với mỗi vế trái khác nhau:
1.  Từ vế trái $A$, ta tạo quan hệ con thứ nhất:
    *   $R_1(A, B, C, E)$ với Khóa chính là $A$.
2.  Từ vế trái $B$, ta tạo quan hệ con thứ hai:
    *   $R_2(B, D)$ với Khóa chính là $B$.
3.  Từ vế trái $\{A, G\}$, ta tạo quan hệ con thứ ba:
    *   $R_3(A, G, F)$ với Khóa chính là `(A, G)`.

*   **Kiểm tra tính bảo toàn thuộc tính:**
    $R_1 \cup R_2 \cup R_3 = \{A, B, C, E\} \cup \{B, D\} \cup \{A, G, F\} = \{A, B, C, D, E, F, G\} = R$ (Không mất thuộc tính nào).
*   **Kiểm tra tính kết nối không mất mát (Lossless Join):**
    *   Khóa ứng viên của quan hệ gốc $R$ là $K = \{A, G\}$.
    *   Ta thấy thuộc tính khóa $\{A, G\}$ nằm hoàn toàn trong quan hệ con $R_3(A, G, F)$ (tức là $K \subseteq R_3$).
    *   Theo bước 4 của thuật toán tổng hợp 3NF, do đã tồn tại một quan hệ con chứa khóa ứng viên của lược đồ gốc nên phân rã này tự động đảm bảo **kết nối không mất mát** mà không cần tạo thêm bảng phụ nào khác.
*   **Kết luận:** Phân rã 3NF cuối cùng là $D = \{R_1(A, B, C, E), R_2(B, D), R_3(A, G, F)\}$.

#### Ý 4: Chứng minh các tính chất của phân rã (2.5 điểm)
*   **Chứng minh Bảo toàn phụ thuộc hàm (1.25 điểm):**
    *   Phân rã $D$ tạo ra 3 bảng tương ứng với các tập thuộc tính: $R_1(A, B, C, E)$, $R_2(B, D)$, và $R_3(A, G, F)$.
    *   Các phụ thuộc hàm trong phủ tối thiểu $G$ được phân bổ như sau:
        *   Các phụ thuộc hàm $A \to B$, $A \to C$, $A \to E$ nằm trọn vẹn trong lược đồ $R_1$ vì $\{A, B, C, E\} \subseteq R_1$.
        *   Phụ thuộc hàm $B \to D$ nằm trọn vẹn trong lược đồ $R_2$ vì $\{B, D\} \subseteq R_2$.
        *   Phụ thuộc hàm $A, G \to F$ nằm trọn vẹn trong lược đồ $R_3$ vì $\{A, G, F\} \subseteq R_3$.
    *   Vì mọi phụ thuộc hàm trong phủ tối thiểu $G$ (tương đương logic với $F$) đều được bảo toàn trực tiếp trong các quan hệ con, phân rã này đạt **Bảo toàn phụ thuộc hàm 100%**.
*   **Chứng minh Kết nối không mất mát (Lossless Join) bằng phương pháp bảng kiểm thử (Chase method) (1.25 điểm):**
    Ta lập bảng với 7 cột tương ứng 7 thuộc tính của $R$ và 3 dòng tương ứng 3 quan hệ con:

| Quan hệ | A | B | C | D | E | F | G |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $R_1(A,B,C,E)$ | $a_1$ | $a_2$ | $a_3$ | $b_{14}$ | $a_5$ | $b_{16}$ | $b_{17}$ |
| $R_2(B,D)$ | $b_{21}$ | $a_2$ | $b_{23}$ | $a_4$ | $b_{25}$ | $b_{26}$ | $b_{27}$ |
| $R_3(A,G,F)$ | $a_1$ | $b_{32}$ | $b_{33}$ | $b_{34}$ | $b_{35}$ | $a_6$ | $a_7$ |

*   *Áp dụng phụ thuộc hàm $A \to B, C, E$:*
    *   Dòng 1 và dòng 3 đều có thuộc tính $A = a_1$. Do đó ta đồng bộ giá trị các cột $B, C, E$ của dòng 1 và dòng 3.
    *   Cột $B$: dòng 1 có $a_2$, dòng 3 có $b_{32}$ $\rightarrow$ thay $b_{32}$ bằng $a_2$.
    *   Cột $C$: dòng 1 có $a_3$, dòng 3 có $b_{33}$ $\rightarrow$ thay $b_{33}$ bằng $a_3$.
    *   Cột $E$: dòng 1 có $a_5$, dòng 3 có $b_{35}$ $\rightarrow$ thay $b_{35}$ bằng $a_5$.
    Bảng cập nhật:

| Quan hệ | A | B | C | D | E | F | G |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $R_1$ | $a_1$ | $a_2$ | $a_3$ | $b_{14}$ | $a_5$ | $b_{16}$ | $b_{17}$ |
| $R_2$ | $b_{21}$ | $a_2$ | $b_{23}$ | $a_4$ | $b_{25}$ | $b_{26}$ | $b_{27}$ |
| $R_3$ | $a_1$ | $a_2$ | $a_3$ | $b_{34}$ | $a_5$ | $a_6$ | $a_7$ |

*   *Áp dụng phụ thuộc hàm $B \to D$:*
    *   Dòng 1, dòng 2, dòng 3 đều có thuộc tính $B = a_2$. Do đó ta đồng bộ giá trị cột $D$ của cả 3 dòng thành $a_4$ (dòng 2 có giá trị gốc $a_4$).
    *   Bảng cập nhật:

| Quan hệ | A | B | C | D | E | F | G |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $R_1$ | $a_1$ | $a_2$ | $a_3$ | $a_4$ | $a_5$ | $b_{16}$ | $b_{17}$ |
| $R_2$ | $b_{21}$ | $a_2$ | $b_{23}$ | $a_4$ | $b_{25}$ | $b_{26}$ | $b_{27}$ |
| $R_3$ | $a_1$ | $a_2$ | $a_3$ | $a_4$ | $a_5$ | $a_6$ | $a_7$ |

*   *Áp dụng phụ thuộc hàm $A, G \to F$:*
    *   Ta kiểm tra xem có dòng nào trùng nhau ở hai cột $\{A, G\}$ không.
    *   Chưa có dòng nào trùng do dòng 1 có $G = b_{17}$ và dòng 3 có $G = a_7$.
    *   Tuy nhiên, hãy xem dòng 3: Dòng 3 hiện tại đã được biến đổi thành $\{a_1, a_2, a_3, a_4, a_5, a_6, a_7\}$, tức là chứa toàn bộ các giá trị ký hiệu gốc dạng $a$ (từ $a_1$ đến $a_7$).
    *   Vì xuất hiện ít nhất một dòng chứa toàn bộ các ký tự gốc $a$ ($a_1, a_2, a_3, a_4, a_5, a_6, a_7$) trong bảng kiểm thử (đó là dòng 3), điều này chứng minh phân rã đạt **kết nối không mất mát**.

---

### Biểu Điểm Chấm
*   **Câu 1 (4.0 điểm):** Phân rã vế phải đúng (1.0 điểm); Rút gọn vế trái đúng (1.5 điểm); Loại bỏ phụ thuộc hàm dư thừa chính xác (1.5 điểm).
*   **Câu 2 (1.5 điểm):** Trình bày logic tìm bao đóng để xác định khóa $\{A, G\}$ duy nhất (1.5 điểm).
*   **Câu 3 (2.0 điểm):** Tạo đúng 3 quan hệ con tương ứng với khóa chính xác (1.5 điểm); Nhận xét đúng việc đã chứa khóa của $R$ nên không cần thêm quan hệ con (0.5 điểm).
*   **Câu 4 (2.5 điểm):** Lập luận và chứng minh bảo toàn phụ thuộc hàm (1.25 điểm); Sử dụng Chase method lập bảng chứng minh kết nối không mất mát (1.25 điểm).
