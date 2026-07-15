# Tóm Tắt Lý Thuyết & Sơ Đồ Tư Duy - Slide 03: Relational Algebra (Đại số quan hệ)

## 1. Đại số quan hệ là gì? (Introduction to Relational Algebra)
* **Định nghĩa:** Là một ngôn ngữ truy vấn thủ tục (procedural query language) cung cấp nền tảng lý thuyết cho cơ sở dữ liệu quan hệ, đặc biệt là ngôn ngữ truy vấn SQL.
* **Đặc trưng thủ tục (Procedural):** Người dùng phải chỉ ra **cách thức** để lấy được dữ liệu bằng cách kết hợp tuần tự các phép toán đại số quan hệ.
* **Đầu vào và Đầu ra:** 
  * **Đầu vào (Input):** Gồm một hoặc hai quan hệ (bảng dữ liệu).
  * **Đầu ra (Output):** Luôn là một quan hệ mới (ngoại trừ một số phép gom nhóm trên toàn bộ quan hệ trả về một giá trị đơn lẻ).
* **Phân loại phép toán:**
  * **Phép toán một ngôi (Unary Operators):** Chỉ nhận một quan hệ làm đầu vào (Ví dụ: Selection, Projection, Rename).
  * **Phép toán hai ngôi (Binary Operators):** Nhận hai quan hệ làm đầu vào (Ví dụ: Union, Intersection, Difference, Cartesian Product, Join, Division).

---

## 2. Các phép toán tập hợp (Set Operators)
Các phép toán này kế thừa từ lý thuyết tập hợp toán học. Ba phép toán đầu tiên (Union, Intersection, Difference) yêu cầu các quan hệ đầu vào phải **tương thích hợp** (union-compatible):
1. Có cùng số lượng thuộc tính (cùng bậc).
2. Các thuộc tính tương ứng ở cùng vị trí phải có miền giá trị (domain) tương thích.

### 2.1. Phép hợp (Union - $\cup$)
* **Định nghĩa:** Tập hợp tất cả các bộ (tuples) thuộc quan hệ $R$, hoặc thuộc quan hệ $S$, hoặc thuộc cả hai. Các bộ trùng lặp sẽ bị loại bỏ.
* **Ký hiệu:** $R \cup S$
* **Cú pháp:** $R \cup S = \{ t \mid t \in R \lor t \in S \}$

### 2.2. Phép giao (Intersection - $\cap$)
* **Định nghĩa:** Tập hợp tất cả các bộ xuất hiện đồng thời trong cả hai quan hệ $R$ và $S$.
* **Ký hiệu:** $R \cap S$
* **Cú pháp:** $R \cap S = \{ t \mid t \in R \land t \in S \}$
* **Tính toán qua phép trừ:** $R \cap S = R - (R - S)$ hoặc $R \cap S = S - (S - R)$

### 2.3. Phép hiệu/trừ (Difference - $-$ hoặc $\setminus$)
* **Định nghĩa:** Tập hợp tất cả các bộ thuộc quan hệ $R$ nhưng không thuộc quan hệ $S$.
* **Ký hiệu:** $R - S$ hoặc $R \setminus S$
* **Cú pháp:** $R - S = \{ t \mid t \in R \land t \notin S \}$
* *Lưu ý:* Phép hiệu không có tính chất giao hoán ($R - S \neq S - R$).

### 2.4. Tích Descartes (Cartesian Product - $\times$)
* **Định nghĩa:** Kết hợp mọi bộ của quan hệ $R$ với mọi bộ của quan hệ $S$. Không yêu cầu tương thích hợp.
* **Ký hiệu:** $R \times S$
* **Thuộc tính và kích thước:** 
  * Nếu $R$ có bậc $k_1$ (số cột) và $n_1$ bộ (số dòng), $S$ có bậc $k_2$ và $n_2$ bộ.
  * Kết quả $R \times S$ sẽ có bậc là $k_1 + k_2$ và số lượng bộ là $n_1 \times n_2$.

---

## 3. Các phép toán quan hệ cốt lõi (Relational Operators)

### 3.1. Phép chọn (Selection - $\sigma$)
* **Định nghĩa:** Chọn ra các bộ của quan hệ $R$ thỏa mãn một điều kiện logic xác định. Đây là phép lọc theo dòng.
* **Ký hiệu:** $\sigma_{condition}(R)$
* **Điều kiện logic:** Sử dụng các toán tử so sánh ($=, \neq, <, \leq, >, \geq$) và các phép nối logic ($\land$ - AND, $\lor$ - OR, $\neg$ - NOT).

### 3.2. Phép chiếu (Projection - $\Pi$)
* **Định nghĩa:** Chọn ra một số thuộc tính cụ thể của quan hệ $R$ và loại bỏ các cột còn lại. Đây là phép lọc theo cột. Do kết quả của phép toán phải là một quan hệ (tập hợp), các bộ trùng lặp sau khi chiếu sẽ bị loại bỏ.
* **Ký hiệu:** $\Pi_{A_1, A_2, ..., A_k}(R)$ (với $A_1, ..., A_k$ là danh sách các thuộc tính muốn giữ lại).

### 3.3. Phép đổi tên (Rename - $\rho$)
* **Định nghĩa:** Đổi tên của thuộc tính hoặc tên của chính quan hệ kết quả để tránh xung đột tên hoặc phục vụ các phép toán tự kết nối.
* **Ký hiệu trong slide:** 
  * $\rho_{a \mid b}(R)$: Đổi tên thuộc tính $b$ thành thuộc tính $a$ trong quan hệ $R$.
  * $\rho_{S(B_1, B_2, ..., B_n)}(R)$: Đổi tên quan hệ $R$ thành quan hệ $S$, đồng thời đổi tên các thuộc tính tương ứng thành $B_1, B_2, ..., B_n$.

### 3.4. Phép kết (Join - $\bowtie$)
* **Định nghĩa:** Kết hợp các thuộc tính từ hai quan hệ dựa trên một điều kiện kết nối cụ thể. Bản chất là phép chọn trên tích Descartes.
* **Ký hiệu:** $R \bowtie_{condition} S = \sigma_{condition}(R \times S)$
* **Phân loại:**
  * **Theta Join ($\bowtie_\theta$):** Điều kiện kết nối sử dụng các toán tử so sánh bất kỳ ($=, <, >, \leq, \geq, \neq$).
  * **Equi-join ($\bowtie$):** Điều kiện kết nối chỉ sử dụng phép bằng ($=$).

### 3.5. Phép chia (Division - $\div$)
* **Định nghĩa:** Dùng cho các truy vấn kiểm tra điều kiện toàn thể ("tất cả", "mọi"). 
  * Cho quan hệ bị chia $R(X, Y)$ bậc $m+n$ và quan hệ chia $S(Y)$ bậc $n$.
  * Phép chia $R \div S$ tạo ra một quan hệ thương $T(X)$ bậc $m$ chứa tất cả các giá trị $x$ sao cho với mọi bộ $y \in S$, bộ $(x, y)$ đều xuất hiện trong $R$.
* **Ký hiệu:** $R \div S$ (trong slide ký hiệu bằng dấu `:`)
* **Công thức tương đương bằng các phép toán cơ bản:**
  $$R \div S = \Pi_X(R) - \Pi_X( ( \Pi_X(R) \times S ) - R )$$

---

## 4. Các phép toán mở rộng phổ biến (Common Extensions)

### 4.1. Kết tự nhiên (Natural Join - $*$ hoặc $\bowtie$)
* **Định nghĩa:** Là một trường hợp đặc biệt của phép kết bằng (Equi-join) được thực hiện trên tất cả các thuộc tính có cùng tên của hai quan hệ. 
* **Đặc điểm:** Hệ thống tự động so khớp bằng trên các thuộc tính trùng tên, và chỉ giữ lại một cột đại diện trong kết quả cuối cùng (loại bỏ các cột trùng tên thừa).

### 4.2. Phép kết ngoài (Outer Join)
Giúp giữ lại các bộ không thỏa mãn điều kiện kết nối bằng cách điền giá trị `NULL` cho các thuộc tính của quan hệ thiếu thông tin.
* **Kết ngoài bên trái (Left Outer Join - $\bowtie\hspace{-1.0em}\subset$):** Giữ lại toàn bộ các bộ từ quan hệ bên trái. Bộ nào không khớp với quan hệ bên phải thì các thuộc tính của quan hệ bên phải sẽ nhận giá trị `NULL`.
* **Kết ngoài bên phải (Right Outer Join - $\supset\hspace{-1.0em}\bowtie$):** Giữ lại toàn bộ các bộ từ quan hệ bên phải. Bộ nào không khớp với quan hệ bên trái thì các thuộc tính của quan hệ bên trái sẽ nhận giá trị `NULL`.
* **Kết ngoài đầy đủ (Full Outer Join - $\bowtie\hspace{-1.0em}\subset\hspace{-1.0em}\supset$):** Giữ lại toàn bộ các bộ từ cả hai quan hệ, điền `NULL` vào các khoảng trống không khớp.

### 4.3. Gom nhóm và Tính toán (Aggregation - $\mathcal{G}$)
* **Định nghĩa:** Gom nhóm các bộ dữ liệu dựa trên một tập thuộc tính và thực hiện tính toán trên từng nhóm bằng các hàm gom nhóm (như $\text{COUNT}, \text{SUM}, \text{AVG}, \text{MIN}, \text{MAX}$).
* **Ký hiệu:** $_{G_1, G_2, ..., G_n}\mathcal{G}_{F_1(A_1), F_2(A_2), ..., F_m(A_m)}(R)$
  * $G_1, G_2, ..., G_n$: Danh sách thuộc tính gom nhóm (Group-by attributes).
  * $F_i(A_i)$: Hàm gom nhóm thực thi trên thuộc tính $A_i$.
* **Lưu ý quan trọng từ slide:**
  * Nếu thực hiện gom nhóm trên toàn bộ quan hệ (không chỉ định danh sách thuộc tính gom nhóm $G$), kết quả thu được sẽ là một **giá trị đơn** (value) thay vì một quan hệ (relation).
  * Nếu có thuộc tính gom nhóm, kết quả thu được vẫn là một **quan hệ**.

---

## 5. Lược đồ Cơ sở dữ liệu mẫu trong Slide (Database Schema)
Lược đồ này được sử dụng xuyên suốt trong các ví dụ và bài tập:
* `student(student_id, first_name, last_name, dob, gender, address, note, clazz_id)`
* `clazz(clazz_id, name, lecturer_id, monitor_id)`
* `subject(subject_id, name, credit, percentage_final_exam)`
* `enrollment(student_id, subject_id, semester, midterm_score, final_score)`
* `lecturer(lecturer_id, first_name, last_name, dob, gender, address, email)`
* `teaching(subject_id, lecturer_id)`
* `grade(code, from_score, to_score)`

---

## 6. Sơ đồ tư duy Đại số quan hệ (Mermaid Mindmap)

```mermaid
graph TD
    RA["Đại số quan hệ (Relational Algebra)"] --> INTRO["1. Giới thiệu chung"]
    RA --> SET["2. Phép toán tập hợp (Set Operators)"]
    RA --> REL["3. Phép toán quan hệ (Relational Operators)"]
    RA --> EXT["4. Phép toán mở rộng (Extensions)"]

    %% Giới thiệu chung
    INTRO --> P1["Ngôn ngữ truy vấn thủ tục (Procedural)"]
    INTRO --> P2["Đầu vào: 1 hoặc 2 quan hệ"]
    INTRO --> P3["Đầu ra: 1 quan hệ (hoặc giá trị đơn)"]
    INTRO --> P4["Phân loại: Một ngôi (Unary) & Hai ngôi (Binary)"]

    %% Phép toán tập hợp
    SET --> S1["Hợp (Union: ∪) - Yêu cầu tương thích hợp"]
    SET --> S2["Giao (Intersection: ∩) - Yêu cầu tương thích hợp"]
    SET --> S3["Hiệu (Difference: -) - Yêu cầu tương thích hợp"]
    SET --> S4["Tích Descartes (Cartesian Product: ×) - Kết hợp mọi cặp bộ"]

    %% Phép toán quan hệ
    REL --> R1["Chọn (Selection: σ) - Lọc dòng theo điều kiện"]
    REL --> R2["Chiếu (Projection: Π) - Lọc cột và loại trùng lặp"]
    REL --> R3["Đổi tên (Rename: ρ) - Thay đổi tên quan hệ/thuộc tính"]
    REL --> R4["Kết (Join: bowtie) - Chọn trên tích Descartes"]
    REL --> R5["Chia (Division: ÷) - Truy vấn chứa điều kiện toàn thể 'tất cả'"]

    %% Phép toán mở rộng
    EXT --> E1["Kết tự nhiên (Natural Join) - Khớp bằng trên cột cùng tên"]
    EXT --> E2["Kết ngoài (Outer Join: Left / Right / Full) - Giữ bộ không khớp, điền NULL"]
    EXT --> E3["Gom nhóm (Aggregation: G) - Tính toán COUNT, SUM, AVG..."]
```
