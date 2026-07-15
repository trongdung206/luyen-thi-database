# Bài Tập Tự Luận Chuyên Sâu: Phụ thuộc Hàm (Functional Dependency)

---

## BÀI TẬP 1: Tính bao đóng của tập thuộc tính và chứng minh phụ thuộc hàm (3.0 điểm)

### Đề bài
Cho lược đồ quan hệ $R(A, B, C, D, E, G)$ và tập phụ thuộc hàm $F$ như sau:
$$F = \{ AB \to C, \quad C \to D, \quad B \to E, \quad E \to G, \quad D \to A \}$$

1. **(1.5 điểm)** Hãy tính bao đóng của các tập thuộc tính sau dưới tập phụ thuộc hàm $F$:
   - $X_1 = \{B\}$
   - $X_2 = \{AB\}$
   - $X_3 = \{D\}$
2. **(1.5 điểm)** Dựa vào kết quả bao đóng thuộc tính, hãy kiểm tra xem các phụ thuộc hàm sau đây có suy diễn logic từ tập $F$ hay không (giải thích ngắn gọn):
   - $AB \to G$
   - $C \to G$
   - $D \to E$
   - $B \to G$

---

### Lời giải chi tiết

#### 1. Tính bao đóng của các tập thuộc tính:

* **Tính bao đóng $X_1^+ = \{B\}^+$:**
  - Khởi tạo: $X_1^{(0)} = \{B\}$.
  - Vòng lặp 1: Duyệt qua các phụ thuộc hàm trong $F$:
    - $B \to E$: Do vế trái $\{B\} \subseteq X_1^{(0)}$, ta thêm vế phải $\{E\}$ vào bao đóng. Ta được $X_1^{(1)} = \{B, E\}$.
  - Vòng lặp 2: Duyệt qua các phụ thuộc hàm trong $F$:
    - $E \to G$: Do vế trái $\{E\} \subseteq X_1^{(1)}$, ta thêm vế phải $\{G\}$ vào bao đóng. Ta được $X_1^{(2)} = \{B, E, G\}$.
  - Vòng lặp 3: Duyệt qua các phụ thuộc hàm trong $F$, không có thêm thuộc tính nào thỏa mãn điều kiện vế trái là tập con của $X_1^{(2)}$ (ví dụ: $AB \to C$ đòi hỏi phải có cả $A$ và $B$, $C \to D$ đòi hỏi có $C$, $D \to A$ đòi hỏi có $D$).
  - Kết quả: $X_1^+ = \{B, E, G\}$.

* **Tính bao đóng $X_2^+ = \{AB\}^+$:**
  - Khởi tạo: $X_2^{(0)} = \{A, B\}$.
  - Vòng lặp 1: Duyệt qua các phụ thuộc hàm trong $F$:
    - $AB \to C$: Vế trái $\{A, B\} \subseteq X_2^{(0)}$, thêm $\{C\}$. Ta có $X_2^{(1)} = \{A, B, C\}$.
    - $B \to E$: Vế trái $\{B\} \subseteq X_2^{(0)}$, thêm $\{E\}$. Ta có $X_2^{(1)} = \{A, B, C, E\}$.
  - Vòng lặp 2: Duyệt qua các phụ thuộc hàm trong $F$:
    - $C \to D$: Vế trái $\{C\} \subseteq X_2^{(1)}$, thêm $\{D\}$. Ta có $X_2^{(2)} = \{A, B, C, E, D\}$.
    - $E \to G$: Vế trái $\{E\} \subseteq X_2^{(1)}$, thêm $\{G\}$. Ta có $X_2^{(2)} = \{A, B, C, E, D, G\}$.
  - Đến đây, bao đóng đã chứa toàn bộ các thuộc tính của lược đồ quan hệ $R$.
  - Kết quả: $X_2^+ = \{A, B, C, D, E, G\} = R$.

* **Tính bao đóng $X_3^+ = \{D\}^+$:**
  - Khởi tạo: $X_3^{(0)} = \{D\}$.
  - Vòng lặp 1: Duyệt qua các phụ thuộc hàm trong $F$:
    - $D \to A$: Vế trái $\{D\} \subseteq X_3^{(0)}$, thêm $\{A\}$. Ta có $X_3^{(1)} = \{A, D\}$.
  - Vòng lặp 2: Duyệt qua các phụ thuộc hàm trong $F$, không có phụ thuộc hàm nào khác có vế trái là tập con của $\{A, D\}$ (phép $AB \to C$ cần có $B$, các phép khác cần $B, C, E$). Do đó quá trình dừng lại.
  - Kết quả: $X_3^+ = \{A, D\}$.

---

#### 2. Kiểm tra xem các phụ thuộc hàm có suy diễn logic từ $F$ hay không:
Quy tắc kiểm tra phụ thuộc hàm $Y \to Z$ từ $F$: Tính bao đóng vế trái $Y^+$ dưới $F$. Nếu $Z \subseteq Y^+$ thì phụ thuộc hàm đó được suy diễn logic từ $F$ ($F \models Y \to Z$), ngược lại thì không.

* **Kiểm tra $AB \to G$:**
  - Ta đã tính được $AB^+ = \{A, B, C, D, E, G\}$.
  - Nhận xét: $\{G\} \subseteq AB^+$.
  - Kết luận: Phụ thuộc hàm $AB \to G$ **suy diễn được** từ tập $F$ (tức là $AB \to G \in F^+$).

* **Kiểm tra $C \to G$:**
  - Tính bao đóng của vế trái $C^+$:
    - Khởi tạo: $C^{(0)} = \{C\}$.
    - $C \to D \implies C^{(1)} = \{C, D\}$.
    - $D \to A \implies C^{(2)} = \{A, C, D\}$.
    - Không thể thêm thuộc tính nào khác vì các vế trái còn lại cần $B$ hoặc $E$.
    - Do đó, $C^+ = \{A, C, D\}$.
  - Nhận xét: Vế phải $\{G\} \not\subseteq C^+$.
  - Kết luận: Phụ thuộc hàm $C \to G$ **không suy diễn được** từ tập $F$ (tức là $C \to G \notin F^+$).

* **Kiểm tra $D \to E$:**
  - Ta đã tính được $D^+ = \{A, D\}$.
  - Nhận xét: Vế phải $\{E\} \not\subseteq D^+$.
  - Kết luận: Phụ thuộc hàm $D \to E$ **không suy diễn được** từ tập $F$ (tức là $D \to E \notin F^+$).

* **Kiểm tra $B \to G$:**
  - Ta đã tính được $B^+ = \{B, E, G\}$.
  - Nhận xét: Vế phải $\{G\} \subseteq B^+$.
  - Kết luận: Phụ thuộc hàm $B \to G$ **suy diễn được** từ tập $F$ (tức là $B \to G \in F^+$).

---

### Biểu điểm chấm bài 1
- **Câu 1: 1.5 điểm**
  - Tính đúng bao đóng của $\{B\}^+$ (nêu rõ các bước lặp): 0.5 điểm.
  - Tính đúng bao đóng của $\{AB\}^+$ (nêu rõ các bước lặp): 0.5 điểm.
  - Tính đúng bao đóng của $\{D\}^+$ (nêu rõ các bước lặp): 0.5 điểm.
- **Câu 2: 1.5 điểm**
  - Kiểm tra và kết luận đúng cho $AB \to G$ kèm giải thích qua bao đóng: 0.375 điểm.
  - Kiểm tra và kết luận đúng cho $C \to G$ kèm giải thích (phải tính được $C^+$): 0.375 điểm.
  - Kiểm tra và kết luận đúng cho $D \to E$ kèm giải thích qua bao đóng: 0.375 điểm.
  - Kiểm tra và kết luận đúng cho $B \to G$ kèm giải thích qua bao đóng: 0.375 điểm.

---

## BÀI TẬP 2: Áp dụng thuật toán tìm khóa tối thiểu của lược đồ quan hệ (3.5 điểm)

### Đề bài
Cho lược đồ quan hệ $R(A, B, C, D, E)$ và tập phụ thuộc hàm $F$ như sau:
$$F = \{ AB \to C, \quad C \to D, \quad D \to E, \quad E \to A \}$$

1. **(2.0 điểm)** Áp dụng thuật toán loại bỏ thuộc tính theo thứ tự bảng chữ cái từ $A$ đến $E$ để tìm một khóa tối thiểu $K$ của lược đồ quan hệ $R$. Trình bày chi tiết các bước tính bao đóng trong thuật toán.
2. **(1.5 điểm)** Lược đồ quan hệ $R$ nói trên có bao nhiêu khóa tối thiểu tất cả? Hãy liệt kê toàn bộ các khóa đó và giải thích ngắn gọn lý do tại sao chúng là khóa tối thiểu.

---

### Lời giải chi tiết

#### 1. Các bước chạy thuật toán tìm khóa tối thiểu theo thứ tự từ A đến E:
Thuật toán bắt đầu bằng cách gán khóa tạm thời $K_0 = R = \{A, B, C, D, E\}$. Ta duyệt qua các thuộc tính lần lượt từ $A$ đến $E$ để kiểm tra xem có thể loại bỏ hay không.

* **Bước 1: Kiểm tra thuộc tính $A$**
  - Tạm thời loại bỏ $A$ khỏi khóa, ta xét tập thuộc tính $K' = K_0 \setminus \{A\} = \{B, C, D, E\}$.
  - Tính bao đóng của $K'$ dưới tập $F$, tức là tính $(BCDE)^+$:
    - Khởi tạo: $Y^{(0)} = \{B, C, D, E\}$.
    - Áp dụng $E \to A$: Vì $E \in Y^{(0)}$, ta thêm $A$ vào bao đóng $\implies Y^{(1)} = \{A, B, C, D, E\} = R$.
  - Vì $(BCDE)^+ = R$, chứng tỏ thuộc tính $A$ dư thừa và có thể loại bỏ khỏi khóa.
  - Cập nhật khóa hiện tại: $K_1 = \{B, C, D, E\}$.

* **Bước 2: Kiểm tra thuộc tính $B$**
  - Tạm thời loại bỏ $B$ khỏi khóa hiện tại $K_1$, ta xét tập thuộc tính $K' = K_1 \setminus \{B\} = \{C, D, E\}$.
  - Tính bao đóng của $K'$ dưới tập $F$, tức là tính $(CDE)^+$:
    - Khởi tạo: $Y^{(0)} = \{C, D, E\}$.
    - Áp dụng $E \to A$: Vì $E \in Y^{(0)}$, thêm $A \implies Y^{(1)} = \{A, C, D, E\}$.
    - Lọc các phụ thuộc hàm còn lại: $AB \to C$ (cần $B$), $C \to D$ (đã có), $D \to E$ (đã có).
    - Tập thuộc tính dừng lại ở $\{A, C, D, E\} \neq R$ (thiếu thuộc tính $B$).
  - Vì $(CDE)^+ \neq R$, chứng tỏ thuộc tính $B$ là thiết yếu, không thể loại bỏ.
  - Giữ nguyên khóa hiện tại: $K_2 = K_1 = \{B, C, D, E\}$.

* **Bước 3: Kiểm tra thuộc tính $C$**
  - Tạm thời loại bỏ $C$ khỏi khóa hiện tại $K_2$, ta xét tập thuộc tính $K' = K_2 \setminus \{C\} = \{B, D, E\}$.
  - Tính bao đóng của $K'$ dưới tập $F$, tức là tính $(BDE)^+$:
    - Khởi tạo: $Y^{(0)} = \{B, D, E\}$.
    - Áp dụng $E \to A$: Vì $E \in Y^{(0)}$, thêm $A \implies Y^{(1)} = \{A, B, D, E\}$.
    - Áp dụng $AB \to C$: Vì $A, B \in Y^{(1)}$, thêm $C \implies Y^{(2)} = \{A, B, C, D, E\} = R$.
  - Vì $(BDE)^+ = R$, chứng tỏ thuộc tính $C$ dư thừa và có thể loại bỏ khỏi khóa.
  - Cập nhật khóa hiện tại: $K_3 = \{B, D, E\}$.

* **Bước 4: Kiểm tra thuộc tính $D$**
  - Tạm thời loại bỏ $D$ khỏi khóa hiện tại $K_3$, ta xét tập thuộc tính $K' = K_3 \setminus \{D\} = \{B, E\}$.
  - Tính bao đóng của $K'$ dưới tập $F$, tức là tính $(BE)^+$:
    - Khởi tạo: $Y^{(0)} = \{B, E\}$.
    - Áp dụng $E \to A$: Vì $E \in Y^{(0)}$, thêm $A \implies Y^{(1)} = \{A, B, E\}$.
    - Áp dụng $AB \to C$: Vì $A, B \in Y^{(1)}$, thêm $C \implies Y^{(2)} = \{A, B, C, E\}$.
    - Áp dụng $C \to D$: Vì $C \in Y^{(2)}$, thêm $D \implies Y^{(3)} = \{A, B, C, D, E\} = R$.
  - Vì $(BE)^+ = R$, chứng tỏ thuộc tính $D$ dư thừa và có thể loại bỏ khỏi khóa.
  - Cập nhật khóa hiện tại: $K_4 = \{B, E\}$.

* **Bước 5: Kiểm tra thuộc tính $E$**
  - Tạm thời loại bỏ $E$ khỏi khóa hiện tại $K_4$, ta xét tập thuộc tính $K' = K_4 \setminus \{E\} = \{B\}$.
  - Tính bao đóng của $K'$ dưới tập $F$, tức là tính $\{B\}^+$:
    - Khởi tạo: $Y^{(0)} = \{B\}$.
    - Không có phụ thuộc hàm nào trong $F$ có vế trái là tập con của $\{B\}$. Quá trình dừng lại $\implies \{B\}^+ = \{B\} \neq R$.
  - Vì $\{B\}^+ \neq R$, chứng tỏ thuộc tính $E$ là thiết yếu, không thể loại bỏ.
  - Giữ nguyên khóa hiện tại: $K_5 = K_4 = \{B, E\}$.

* **Kết luận:** Khóa tối thiểu tìm được bằng thuật toán loại bỏ thuộc tính là $K = \{B, E\}$ (hoặc viết gọn là $BE$).

---

#### 2. Xác định tất cả các khóa tối thiểu của lược đồ quan hệ R:
Để tìm tất cả các khóa tối thiểu, ta có thể nhận định dựa trên tính chất các thuộc tính:
- **Thuộc tính nguồn (chỉ xuất hiện ở vế trái của F mà không xuất hiện ở vế phải):** Thuộc tính $B$ chỉ xuất hiện ở vế trái ($AB \to C$) và không bao giờ xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào trong $F$. Do đó, $B$ bắt buộc phải có mặt trong mọi khóa tối thiểu của $R$.
- **Thuộc tính đích (chỉ xuất hiện ở vế phải mà không xuất hiện ở vế trái):** Lược đồ không có thuộc tính nào chỉ xuất hiện ở vế phải.
- Xét các thuộc tính tham gia vào vòng lặp phụ thuộc tương hỗ: $A \to C \to D \to E \to A$ (qua các phụ thuộc hàm $AB \to C$, $C \to D$, $D \to E$, $E \to A$).
  - Nếu ta có $B$ kết hợp với bất kỳ thuộc tính nào trong chuỗi vòng lặp này, ta sẽ xác định được toàn bộ lược đồ $R$.
  - Cụ thể:
    1. **Khóa $K_1 = AB$:**
       - $(AB)^+ = \{A, B\}$
       - $AB \to C \implies \{A, B, C\}$
       - $C \to D \implies \{A, B, C, D\}$
       - $D \to E \implies \{A, B, C, D, E\} = R$.
       - Vì không có tập con thực sự nào của $AB$ là khóa (cả $\{A\}^+ = \{A\}$ và $\{B\}^+ = \{B\}$ đều không bằng $R$), nên $AB$ là một khóa tối thiểu.
    2. **Khóa $K_2 = BC$:**
       - $(BC)^+ = \{B, C\}$
       - $C \to D \implies \{B, C, D\}$
       - $D \to E \implies \{B, C, D, E\}$
       - $E \to A \implies \{A, B, C, D, E\} = R$.
       - Tương tự, vì $\{B\}^+ \neq R$ và $\{C\}^+ = \{A, C, D, E\} \neq R$, nên $BC$ là một khóa tối thiểu.
    3. **Khóa $K_3 = BD$:**
       - $(BD)^+ = \{B, D\}$
       - $D \to E \implies \{B, D, E\}$
       - $E \to A \implies \{A, B, D, E\}$
       - $AB \to C \implies \{A, B, C, D, E\} = R$.
       - Do đó $BD$ là một khóa tối thiểu.
    4. **Khóa $K_4 = BE$:**
       - Ta đã chứng minh ở câu 1 là $(BE)^+ = R$ và không thể rút gọn thêm, nên $BE$ là một khóa tối thiểu.

- **Kết luận:** Lược đồ quan hệ $R$ có tổng cộng **4 khóa tối thiểu** là: $AB$, $BC$, $BD$, và $BE$.

---

### Biểu điểm chấm bài 2
- **Câu 1: 2.0 điểm**
  - Khởi tạo đúng siêu khóa ban đầu và chỉ ra thứ tự kiểm tra: 0.25 điểm.
  - Trình bày đúng bước kiểm tra $A$: Tính đúng $(BCDE)^+ = R$ và kết luận loại bỏ $A$: 0.35 điểm.
  - Trình bày đúng bước kiểm tra $B$: Tính đúng $(CDE)^+ \neq R$ và giữ lại $B$: 0.35 điểm.
  - Trình bày đúng bước kiểm tra $C$: Tính đúng $(BDE)^+ = R$ và loại bỏ $C$: 0.35 điểm.
  - Trình bày đúng bước kiểm tra $D$: Tính đúng $(BE)^+ = R$ và loại bỏ $D$: 0.35 điểm.
  - Trình bày đúng bước kiểm tra $E$: Tính đúng $\{B\}^+ \neq R$ và giữ lại $E$: 0.35 điểm.
  - Kết luận chính xác khóa tối thiểu $BE$: 0.1 điểm.
- **Câu 2: 1.5 điểm**
  - Chỉ ra thuộc tính bắt buộc phải có mặt trong khóa là $B$ nhờ phân tích vế trái/phải: 0.5 điểm.
  - Liệt kê chính xác đầy đủ 4 khóa tối thiểu ($AB, BC, BD, BE$): 0.5 điểm.
  - Giải thích thuyết phục tính tối thiểu và tính xác định duy nhất của các khóa này (thông qua bao đóng): 0.5 điểm.

---

## BÀI TẬP 3: Tìm phủ tối thiểu (Minimal Cover) của tập phụ thuộc hàm (3.5 điểm)

### Đề bài
Cho lược đồ quan hệ $R(A, B, C, D)$ và tập phụ thuộc hàm $F$ như sau:
$$F = \{ A \to B, \quad AB \to C, \quad D \to AC, \quad C \to D \}$$

Hãy tìm phủ tối thiểu $F_c$ của tập phụ thuộc hàm $F$. Trình bày chi tiết và rõ ràng qua 3 bước của thuật toán.

---

### Lời giải chi tiết

#### Bước 1: Biến đổi vế phải của các phụ thuộc hàm thành đơn thuộc tính
Ta sử dụng luật phân rã (Decomposition Rule) để tách các thuộc tính ở vế phải (RHS) của các phụ thuộc hàm thành thuộc tính đơn lẻ.
- Phụ thuộc hàm $D \to AC$ được phân rã thành hai phụ thuộc hàm: $D \to A$ và $D \to C$.
- Các phụ thuộc hàm còn lại ($A \to B$, $AB \to C$, $C \to D$) đã có vế phải là thuộc tính đơn nên được giữ nguyên.

Sau Bước 1, ta thu được tập phụ thuộc hàm $F_1$:
$$F_1 = \{ A \to B, \quad AB \to C, \quad D \to A, \quad D \to C, \quad C \to D \}$$

---

#### Bước 2: Loại bỏ thuộc tính dư thừa bên vế trái (LHS Reduction)
Trong tập $F_1$, phụ thuộc hàm duy nhất có vế trái chứa nhiều hơn một thuộc tính là $AB \to C$ (vế trái $X = \{A, B\}$). Ta kiểm tra xem thuộc tính $A$ hay $B$ có dư thừa hay không.

* **Kiểm tra xem thuộc tính $B$ có dư thừa trong $AB \to C$ hay không:**
  - Ta thử loại bỏ $B$ khỏi vế trái của phụ thuộc hàm $AB \to C$, tức là kiểm tra xem liệu $A \to C$ có thể suy dẫn được từ tập $F_1$ hay không.
  - Cách làm: Tính bao đóng của vế trái đã rút gọn $\{A\}^+$ dưới tập phụ thuộc hàm $F_1$:
    - Khởi tạo: $A^+ = \{A\}$.
    - Áp dụng $A \to B$: Vì $A \in A^+$, thêm $B \implies A^+ = \{A, B\}$.
    - Áp dụng $AB \to C$: Vì $A, B \in A^+$, thêm $C \implies A^+ = \{A, B, C\}$.
    - Áp dụng $C \to D$: Vì $C \in A^+$, thêm $D \implies A^+ = \{A, B, C, D\} = R$.
  - Ta nhận thấy: Thuộc tính vế phải $\{C\} \subseteq A^+$.
  - Do đó, thuộc tính $B$ là **dư thừa** trong phụ thuộc hàm $AB \to C$. Ta thay thế phụ thuộc hàm $AB \to C$ bằng $A \to C$ trong tập phụ thuộc hàm.

* **Kiểm tra xem thuộc tính $A$ có dư thừa trong $AB \to C$ hay không (sau khi đã rút gọn ở trên):**
  - Khi đã thay bằng $A \to C$, vế trái chỉ còn 1 thuộc tính duy nhất nên ta không cần kiểm tra loại bỏ $A$.
  - *Lưu ý học thuật:* Nếu kiểm tra từ đầu xem $A$ có dư thừa hay không, ta tính $\{B\}^+$ dưới $F_1$. Vì $\{B\}^+ = \{B\}$ (không chứa $C$), nên $A$ không dư thừa.

Sau Bước 2, ta có tập phụ thuộc hàm rút gọn vế trái $F_2$:
$$F_2 = \{ A \to B, \quad A \to C, \quad D \to A, \quad D \to C, \quad C \to D \}$$

---

#### Bước 3: Loại bỏ phụ thuộc hàm dư thừa (FD Reduction)
Ta xét lần lượt từng phụ thuộc hàm trong tập $F_2 = \{ A \to B, A \to C, D \to A, D \to C, C \to D \}$ để xem có thể loại bỏ nó hay không. Một phụ thuộc hàm $X \to Y$ được gọi là dư thừa nếu nó có thể được suy dẫn logic từ tập $J = F_2 \setminus \{X \to Y\}$.

1. **Kiểm tra phụ thuộc hàm $A \to B$:**
  - Tạm thời loại bỏ $A \to B$, xét tập $J_1 = \{ A \to C, D \to A, D \to C, C \to D \}$.
  - Tính bao đóng của vế trái $A^+$ dưới tập $J_1$:
    - Khởi tạo: $A^+_{J_1} = \{A\}$.
    - Áp dụng $A \to C \implies A^+_{J_1} = \{A, C\}$.
    - Áp dụng $C \to D \implies A^+_{J_1} = \{A, C, D\}$.
    - Không thể thêm thuộc tính nào khác.
  - Nhận xét: Vế phải $\{B\} \not\subseteq A^+_{J_1}$. Do đó, $A \to B$ không dư thừa. Ta bắt buộc phải **giữ lại** phụ thuộc hàm $A \to B$.

2. **Kiểm tra phụ thuộc hàm $A \to C$:**
  - Tạm thời loại bỏ $A \to C$, xét tập $J_2 = \{ A \to B, D \to A, D \to C, C \to D \}$.
  - Tính bao đóng của vế trái $A^+$ dưới tập $J_2$:
    - Khởi tạo: $A^+_{J_2} = \{A\}$.
    - Áp dụng $A \to B \implies A^+_{J_2} = \{A, B\}$.
    - Không có phụ thuộc hàm nào khác trong $J_2$ có vế trái là tập con của $\{A, B\}$.
  - Nhận xét: Vế phải $\{C\} \not\subseteq A^+_{J_2}$. Do đó, $A \to C$ không dư thừa. Ta bắt buộc phải **giữ lại** phụ thuộc hàm $A \to C$.

3. **Kiểm tra phụ thuộc hàm $D \to A$:**
  - Tạm thời loại bỏ $D \to A$, xét tập $J_3 = \{ A \to B, A \to C, D \to C, C \to D \}$.
  - Tính bao đóng của vế trái $D^+$ dưới tập $J_3$:
    - Khởi tạo: $D^+_{J_3} = \{D\}$.
    - Áp dụng $D \to C \implies D^+_{J_3} = \{C, D\}$.
    - Áp dụng $C \to D \implies$ giữ nguyên.
    - Không có phụ thuộc hàm nào khác thỏa mãn (vế trái $A$ không nằm trong $\{C, D\}$).
  - Nhận xét: Vế phải $\{A\} \not\subseteq D^+_{J_3}$. Do đó, $D \to A$ không dư thừa. Ta bắt buộc phải **giữ lại** phụ thuộc hàm $D \to A$.

4. **Kiểm tra phụ thuộc hàm $D \to C$:**
  - Tạm thời loại bỏ $D \to C$, xét tập $J_4 = \{ A \to B, A \to C, D \to A, C \to D \}$.
  - Tính bao đóng của vế trái $D^+$ dưới tập $J_4$:
    - Khởi tạo: $D^+_{J_4} = \{D\}$.
    - Áp dụng $D \to A \implies D^+_{J_4} = \{A, D\}$.
    - Áp dụng $A \to C \implies D^+_{J_4} = \{A, C, D\}$.
    - Áp dụng $A \to B \implies D^+_{J_4} = \{A, B, C, D\} = R$.
  - Nhận xét: Vế phải $\{C\} \subseteq D^+_{J_4}$. 
  - Kết luận: Phụ thuộc hàm $D \to C$ là **dư thừa** vì có thể được suy ra gián tiếp qua đường truyền bắc cầu $D \to A \to C$. Ta **loại bỏ** phụ thuộc hàm $D \to C$ ra khỏi tập phụ thuộc hàm.
  - Cập nhật tập phụ thuộc hàm: $F_{2\_new} = \{ A \to B, A \to C, D \to A, C \to D \}$.

5. **Kiểm tra phụ thuộc hàm $C \to D$:**
  - Tạm thời loại bỏ $C \to D$, xét tập $J_5 = \{ A \to B, A \to C, D \to A \}$ (dùng tập đã rút gọn sau khi bỏ $D \to C$).
  - Tính bao đóng của vế trái $C^+$ dưới tập $J_5$:
    - Khởi tạo: $C^+_{J_5} = \{C\}$.
    - Không có phụ thuộc hàm nào trong $J_5$ có vế trái là tập con của $\{C\}$. Quá trình dừng lại.
  - Nhận xét: Vế phải $\{D\} \not\subseteq C^+_{J_5}$. Do đó, $C \to D$ không dư thừa. Ta bắt buộc phải **giữ lại** phụ thuộc hàm $C \to D$.

* **Kết quả cuối cùng:**
Sau khi hoàn thành 3 bước của thuật toán, phủ tối thiểu $F_c$ thu được là:
$$F_c = \{ A \to B, \quad A \to C, \quad D \to A, \quad C \to D \}$$
*(Hoặc có thể viết gọn bằng cách gộp vế phải có cùng vế trái: $F_c = \{ A \to BC, D \to A, C \to D \}$)*.

---

### Biểu điểm chấm bài 3
- **Bước 1: 0.75 điểm**
  - Phân rã đúng phụ thuộc hàm $D \to AC$ thành $D \to A$ và $D \to C$: 0.5 điểm.
  - Viết lại chính xác tập phụ thuộc hàm sau bước 1: 0.25 điểm.
- **Bước 2: 1.0 điểm**
  - Xác định phụ thuộc hàm cần rút gọn vế trái là $AB \to C$: 0.25 điểm.
  - Tính đúng bao đóng $\{A\}^+$ dưới tập $F_1$, chỉ ra $\{C\} \subseteq \{A\}^+$: 0.5 điểm.
  - Kết luận chính xác thuộc tính $B$ dư thừa và viết lại tập $F_2$ sau rút gọn: 0.25 điểm.
- **Bước 3: 1.75 điểm**
  - Kiểm tra và chứng minh chính xác $A \to B$ và $A \to C$ không dư thừa: 0.5 điểm.
  - Kiểm tra và chứng minh chính xác $D \to A$ không dư thừa: 0.25 điểm.
  - Kiểm tra và chứng minh chính xác $D \to C$ dư thừa (thông qua tính bao đóng vế trái dưới tập đã bỏ nó): 0.5 điểm.
  - Kiểm tra và chứng minh chính xác $C \to D$ không dư thừa: 0.25 điểm.
  - Kết luận chính xác và rõ ràng tập phủ tối thiểu $F_c$ cuối cùng: 0.25 điểm.
