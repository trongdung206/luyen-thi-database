# Tóm tắt Kiến thức & Sơ đồ Tư duy: Phụ thuộc Hàm (Functional Dependency)

## 1. Khái niệm về Phụ thuộc Hàm (Functional Dependency - FD)
- **Đặt vấn đề:** Thiết kế cơ sở dữ liệu quan hệ thường gặp phải các vấn đề về **dư thừa dữ liệu (redundancy)** và **dị thường thông tin (anomalies)** (thêm, sửa, xóa). Lý thuyết thiết kế lược đồ quan hệ dựa trên khái niệm cốt lõi là phụ thuộc hàm để giải quyết các vấn đề này.
- **Định nghĩa:** Cho lược đồ quan hệ $R(A_1, A_2, ..., A_n)$ và $X, Y$ là các tập con không rỗng của $R$ ($X, Y \subseteq R$).
  - Một phụ thuộc hàm, ký hiệu là $X \to Y$ (đọc là "$X$ xác định hàm $Y$" hoặc "$Y$ phụ thuộc hàm vào $X$"), là một ràng buộc trên mọi trạng thái quan hệ $r$ của $R$.
  - Ràng buộc này phát biểu rằng: Với mọi cặp bộ (dòng) $t_1, t_2 \in r$, nếu chúng có giá trị trên các thuộc tính $X$ bằng nhau ($t_1[X] = t_2[X]$) thì chúng bắt buộc phải có giá trị trên các thuộc tính $Y$ bằng nhau ($t_1[Y] = t_2[Y]$).
- **Thành phần:**
  - $X$: Vế trái (Left-Hand Side - LHS) của phụ thuộc hàm.
  - $Y$: Vế phải (Right-Hand Side - RHS) của phụ thuộc hàm.
- **Phụ thuộc hàm tầm thường (Trivial FD):**
  - Phụ thuộc hàm $X \to Y$ được gọi là **tầm thường** nếu $Y \subseteq X$. Ví dụ: $AB \to A$ là phụ thuộc hàm tầm thường.
  - Phụ thuộc hàm tầm thường luôn thỏa mãn trên mọi trạng thái quan hệ mà không cần kiểm tra dữ liệu thực tế.
- **Mối liên hệ với khóa:** Nếu $X$ là một khóa ứng viên (candidate key) của lược đồ quan hệ $R$, thì $X \to R$.

---

## 2. Hệ Tiên đề Armstrong (Armstrong's Axioms) và các Luật Hệ quả
Hệ tiên đề Armstrong là tập hợp các quy tắc suy diễn cho phép từ một tập phụ thuộc hàm $F$ cho trước, suy diễn ra các phụ thuộc hàm mới hợp lệ.

### 2.1. 3 Tiên đề gốc (Primary Rules)
Cho $X, Y, Z, W$ là các tập thuộc tính con của lược đồ quan hệ $R$:
1. **Luật Phản xạ (Reflexivity):**
   - Phát biểu: Nếu $Y \subseteq X$, thì $X \to Y$.
   - Ý nghĩa: Một tập thuộc tính luôn xác định bất kỳ tập con nào của chính nó (đây là nguồn gốc của các phụ thuộc hàm tầm thường).
2. **Luật Tích lũy / Tăng trưởng (Augmentation):**
   - Phát biểu: Nếu $X \to Y$, thì $XZ \to YZ$ (với $XZ$ là ký hiệu viết tắt của $X \cup Z$).
   - Ý nghĩa: Nếu thêm cùng một tập thuộc tính vào cả hai vế của một phụ thuộc hàm hợp lệ, ta được một phụ thuộc hàm mới vẫn hợp lệ.
3. **Luật Bắc cầu (Transitivity):**
   - Phát biểu: Nếu $X \to Y$ và $Y \to Z$, thì $X \to Z$.
   - Ý nghĩa: Cho phép liên kết chuỗi phụ thuộc hàm.

### 2.2. 3 Luật hệ quả (Secondary Rules)
Các luật này được chứng minh trực tiếp từ 3 tiên đề gốc nhằm đơn giản hóa quá trình biến đổi biểu thức:
1. **Luật Hội (Union):**
   - Phát biểu: Nếu $X \to Y$ và $X \to Z$, thì $X \to YZ$.
2. **Luật Giả bắc cầu (Pseudo-transitivity):**
   - Phát biểu: Nếu $X \to Y$ và $WY \to Z$, thì $XW \to Z$.
3. **Luật Phân rã (Decomposition / Splitting):**
   - Phát biểu: Nếu $X \to Y$ và $Z \subseteq Y$, thì $X \to Z$. Đặc biệt, nếu $X \to \{A_1, A_2, ..., A_m\}$ thì ta có $X \to A_1, X \to A_2, ..., X \to A_m$.

---

## 3. Bao đóng của tập FD ($F^+$) và Bao đóng của tập Thuộc tính ($X^+$)

### 3.1. Bao đóng của tập phụ thuộc hàm ($F^+$)
- **Định nghĩa:** Bao đóng của tập phụ thuộc hàm $F$, ký hiệu là $F^+$, là tập hợp tất cả các phụ thuộc hàm $X \to Y$ có thể suy diễn một cách logic từ $F$ thông qua hệ tiên đề Armstrong.
- **Ký hiệu logic:** $F \models X \to Y$ nghĩa là phụ thuộc hàm $X \to Y$ có thể được suy dẫn logic từ $F$ (tức là $X \to Y \in F^+$).

### 3.2. Bao đóng của tập thuộc tính ($X^+$)
- Việc tính trực tiếp $F^+$ là cực kỳ phức tạp và bùng nổ về mặt tổ hợp. Do đó, để kiểm tra xem $F \models X \to Y$ có đúng hay không, ta sử dụng khái niệm **Bao đóng của tập thuộc tính**.
- **Định nghĩa:** Cho lược đồ quan hệ $R$, tập phụ thuộc hàm $F$, và một tập thuộc tính $X \subseteq R$. Bao đóng của tập thuộc tính $X$ dưới tập phụ thuộc hàm $F$, ký hiệu là $X^+$, là tập hợp tất cả các thuộc tính $A \in R$ sao cho phụ thuộc hàm $X \to A$ có thể suy diễn từ $F$.
- **Quy tắc kiểm tra phụ thuộc hàm:**
  $$F \models X \to Y \iff Y \subseteq X^+$$

### 3.3. Thuật toán tìm bao đóng $X^+$ dưới tập $F$
- **Đầu vào:** Lược đồ quan hệ $R$, tập phụ thuộc hàm $F$, tập thuộc tính $X \subseteq R$.
- **Đầu ra:** Bao đóng $X^+$.
- **Các bước thực hiện:**
  1. Khởi tạo: $X^{(0)} := X$.
  2. Lặp:
     - Với mỗi phụ thuộc hàm $Y \to Z$ trong $F$:
       - Nếu $X^{(i-1)} \supseteq Y$ thì đặt $X^{(i)} := X^{(i-1)} \cup Z$.
       - Ngược lại, giữ nguyên $X^{(i)} := X^{(i-1)}$.
  3. Điều kiện dừng: Lặp lại bước 2 cho đến khi tập thuộc tính không thay đổi nữa ($X^{(i)} = X^{(i-1)}$).
  4. Trả về kết quả: $X^+ := X^{(i)}$.

---

## 4. Khóa Tối thiểu (Minimal Key) và Thuật toán Tìm khóa

### 4.1. Định nghĩa Khóa tối thiểu (Candidate Key)
Cho lược đồ quan hệ $R(A_1, A_2, ..., A_n)$ và tập phụ thuộc hàm $F$. Một tập thuộc tính $K \subseteq R$ được gọi là **khóa tối thiểu** (hay khóa ứng viên - candidate key) của $R$ nếu nó thỏa mãn đồng thời hai điều kiện:
1. **Tính xác định duy nhất (Superkey):** $K$ xác định hàm toàn bộ quan hệ $R$, tức là $K \to R \in F^+$ (hoặc tương đương $K^+ = R$).
2. **Tính tối thiểu (Minimality):** Không tồn tại tập con thực sự nào của $K$ là siêu khóa. Nghĩa là với mọi thuộc tính $A \in K$, tập thuộc tính $(K \setminus \{A\})$ không thể xác định hàm $R$, tức là $(K \setminus \{A\})^+ \neq R$.

### 4.2. Thuật toán loại bỏ thuộc tính tìm Một khóa tối thiểu
- **Đầu vào:** Lược đồ quan hệ $R = \{A_1, A_2, ..., A_n\}$, tập phụ thuộc hàm $F$.
- **Đầu ra:** Một khóa tối thiểu $K$ của $R$.
- **Các bước thực hiện:**
  1. Khởi tạo: Gán $K := R$ (coi toàn bộ lược đồ quan hệ ban đầu là siêu khóa).
  2. Duyệt qua từng thuộc tính $A_i$ trong $K$:
     - Tính bao đóng của tập thuộc tính sau khi tạm thời loại bỏ $A_i$, tức là tính $(K \setminus \{A_i\})^+$ dựa trên tập $F$.
     - Nếu $(K \setminus \{A_i\})^+ = R$: Chứng tỏ $A_i$ là thuộc tính dư thừa. Ta loại bỏ hẳn $A_i$ khỏi khóa: đặt $K := K \setminus \{A_i\}$.
     - Ngược lại (nếu $(K \setminus \{A_i\})^+ \neq R$): Thuộc tính $A_i$ là thiết yếu, ta bắt buộc phải giữ lại $A_i$ trong $K$.
  3. Trả về kết quả $K$ sau khi đã duyệt qua toàn bộ thuộc tính.

---

## 5. Sự tương đương và Bao phủ của các tập Phụ thuộc Hàm

### 5.1. Khái niệm Bao phủ (Cover)
- Tập phụ thuộc hàm $F$ được gọi là **bao phủ** tập phụ thuộc hàm $G$ (hoặc $F$ mạnh hơn/bằng $G$) nếu mọi phụ thuộc hàm trong $G$ đều có thể suy diễn logic được từ $F$.
- **Công thức:** $F \text{ covers } G \iff G \subseteq F^+$ (tức là với mọi $X \to Y \in G$, ta đều có $Y \subseteq X^+_F$).

### 5.2. Khái niệm Tương đương (Equivalence)
- Hai tập phụ thuộc hàm $F$ và $G$ được gọi là **tương đương** với nhau, ký hiệu là $F \equiv G$ hoặc $F^+ = G^+$, nếu $F$ bao phủ $G$ và đồng thời $G$ bao phủ $F$.
- **Công thức kiểm tra:**
  $$F \equiv G \iff (G \subseteq F^+) \land (F \subseteq G^+)$$
  (Nghĩa là tính bao đóng của vế trái mỗi FD trong $G$ dưới tập $F$ chứa vế phải tương ứng, và ngược lại).

---

## 6. Phủ tối thiểu (Minimal Cover / Canonical Cover)

### 6.1. Định nghĩa Phủ tối thiểu
Một tập phụ thuộc hàm $F$ được gọi là **phủ tối thiểu** (Minimal Cover hoặc Canonical Cover, ký hiệu là $F_c$) của một tập phụ thuộc hàm $G$ nếu nó satisfies 3 điều kiện sau:
1. **Dạng chuẩn (Standard/Canonical Form):** Vế phải (RHS) của mọi phụ thuộc hàm trong $F$ chỉ chứa đúng một thuộc tính đơn lẻ.
2. **Không dư thừa thuộc tính vế trái (Left-hand side reduction):** Không thể thay thế bất kỳ phụ thuộc hàm $X \to A \in F$ bằng $Y \to A$ (với $Y \subset X$ là tập con thực sự của $X$) mà tập mới vẫn tương đương với $F$.
3. **Không dư thừa phụ thuộc hàm (No redundant FD):** Không thể loại bỏ bất kỳ phụ thuộc hàm nào ra khỏi $F$ mà tập còn lại vẫn tương đương với $F$.

### 6.2. Thuật toán tìm Phủ tối thiểu ($F_c$)
- **Đầu vào:** Tập phụ thuộc hàm $G$.
- **Đầu ra:** Phủ tối thiểu $F_c$ tương đương với $G$.
- **Quy trình 3 bước thực hiện:**
  
  * **Bước 1: Đưa vế phải về dạng đơn thuộc tính (Decomposition)**
    - Phân rã tất cả các phụ thuộc hàm có vế phải chứa nhiều thuộc tính thành các phụ thuộc hàm đơn.
    - Ví dụ: Thay thế $X \to \{A_1, A_2\}$ bằng hai phụ thuộc hàm $X \to A_1$ và $X \to A_2$.
    - Gọi tập phụ thuộc hàm thu được là $F$.

  * **Bước 2: Loại bỏ thuộc tính dư thừa bên vế trái (LHS Reduction)**
    - Với mỗi phụ thuộc hàm $X \to A$ trong $F$ có vế trái $X$ chứa từ 2 thuộc tính trở lên:
      - Với mỗi thuộc tính $B \in X$, ta kiểm tra xem $B$ có dư thừa hay không bằng cách tính bao đóng của tập vế trái khi đã bỏ $B$, tức là tính $(X \setminus \{B\})^+$ dưới tập $F$ hiện tại.
      - Nếu $A \in (X \setminus \{B\})^+_F$: Chứng tỏ thuộc tính $B$ là dư thừa. Ta tiến hành thay thế phụ thuộc hàm $X \to A$ bằng $(X \setminus \{B\}) \to A$ trong tập $F$.
      - Tiếp tục kiểm tra cho đến khi không còn thuộc tính nào ở vế trái của các phụ thuộc hàm bị dư thừa.

  * **Bước 3: Loại bỏ phụ thuộc hàm dư thừa (FD Reduction)**
    - Với mỗi phụ thuộc hàm $X \to A$ còn lại trong tập $F$:
      - Tạm thời loại bỏ $X \to A$ khỏi tập $F$, ta có tập con $J = F \setminus \{X \to A\}$.
      - Tính bao đóng của vế trái $X^+$ dưới tập phụ thuộc hàm đã rút gọn $J$, tức là tính $X^+_J$.
      - Nếu $A \in X^+_J$: Chứng tỏ phụ thuộc hàm $X \to A$ có thể được suy diễn gián tiếp từ các phụ thuộc hàm còn lại trong tập. Do đó, $X \to A$ là dư thừa và ta loại bỏ hẳn $X \to A$ khỏi tập $F$.
      - Ngược lại (nếu $A \notin X^+_J$): Giữ nguyên $X \to A$ trong tập $F$.
    - Tập phụ thuộc hàm cuối cùng thu được chính là phủ tối thiểu $F_c$.

---

## 7. Sơ đồ Tư duy (Mindmap) - Mermaid

```mermaid
graph TD
    FD_Main["PHỤ THUỘC HÀM<br/>(Functional Dependency - FD)"] --> Def["1. Định nghĩa & Khái niệm"]
    Def --> Def_FD["Định nghĩa: X ➔ Y<br/>t1[X] = t2[X] ➔ t1[Y] = t2[Y]"]
    Def --> Parts["Thành phần: LHS (Vế trái X) & RHS (Vế phải Y)"]
    Def --> Trivial["Trivial FD (Tầm thường): Y ⊆ X<br/>Ví dụ: AB ➔ A"]
    Def --> KeyRelation["Liên hệ với khóa: X là candidate key ➔ X ➔ R"]

    FD_Main --> Armstrong["2. Hệ tiên đề Armstrong"]
    Armstrong --> PrimaryRules["3 Tiên đề gốc"]
    PrimaryRules --> Reflexivity["Luật Phản xạ: Y ⊆ X ➔ X ➔ Y"]
    PrimaryRules --> Augmentation["Luật Tích lũy: X ➔ Y ➔ XZ ➔ YZ"]
    PrimaryRules --> Transitivity["Luật Bắc cầu: X ➔ Y, Y ➔ Z ➔ X ➔ Z"]
    Armstrong --> SecondaryRules["3 Luật hệ quả"]
    SecondaryRules --> Union["Luật Hội: X ➔ Y, X ➔ Z ➔ X ➔ YZ"]
    SecondaryRules --> PseudoTrans["Luật Giả bắc cầu: X ➔ Y, WY ➔ Z ➔ XW ➔ Z"]
    SecondaryRules --> Decomposition["Luật Phân rã: X ➔ Y, Z ⊆ Y ➔ X ➔ Z"]

    FD_Main --> Closures["3. Khái niệm Bao đóng"]
    Closures --> ClosureFD["Bao đóng tập FD (F+):<br/>Tất cả FD có thể suy diễn từ F"]
    Closures --> ClosureAttr["Bao đóng tập thuộc tính (X+):<br/>Tập thuộc tính được xác định bởi X dưới F"]
    Closures --> AttrAlg["Thuật toán tính X+:<br/>Lặp thêm Z nếu vế trái Y ⊆ X(i-1)"]
    Closures --> EquivCheck["Kiểm tra: F ⊨ X ➔ Y ⟺ Y ⊆ X+"]

    FD_Main --> MinKey["4. Khóa tối thiểu (Minimal Key)"]
    MinKey --> KeyDef["Định nghĩa:<br/>1. K+ = R<br/>2. Không tồn tại K' ⊂ K sao cho K'+ = R"]
    MinKey --> KeyAlg["Thuật toán tìm khóa:<br/>Bắt đầu K=R. Thử bỏ lần lượt từng thuộc tính Ai.<br/>Nếu (K - {Ai})+ = R thì bỏ hẳn Ai, ngược lại giữ lại."]

    FD_Main --> EquivSets["5. Tương đương tập FD"]
    EquivSets --> CoverDef["F bao phủ G ⟺ G ⊆ F+"]
    EquivSets --> EquivDef["F tương đương G (F ≡ G) ⟺ F covers G & G covers F"]

    FD_Main --> MinCover["6. Phủ tối thiểu (Minimal Cover - Fc)"]
    MinCover --> MinCoverDef["Định nghĩa Fc:<br/>1. RHS đơn thuộc tính<br/>2. LHS không dư thừa thuộc tính<br/>3. Không dư thừa phụ thuộc hàm"]
    MinCover --> MinCoverAlg["Thuật toán tìm phủ tối thiểu"]
    MinCoverAlg --> Step1["Bước 1: Phân rã RHS thành đơn thuộc tính (X ➔ A)"]
    MinCoverAlg --> Step2["Bước 2: Rút gọn LHS (Bỏ thuộc tính dư thừa vế trái)<br/>Nếu A ∈ (X - {B})+_F ➔ Thay X ➔ A bằng (X - {B}) ➔ A"]
    MinCoverAlg --> Step3["Bước 3: Loại bỏ FD dư thừa<br/>Nếu A ∈ X+_J (với J = F - {X ➔ A}) ➔ Loại bỏ X ➔ A"]
```
