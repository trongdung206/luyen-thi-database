# Tóm Tắt Kiến Thức & Sơ Đồ Tư Duy - Slide 09: Normalization

## I. Tóm Tắt Lý Thuyết Cốt Lõi

### 1. Động Lực Của Chuẩn Hóa (Motivation of Normalization)
Thiết kế cơ sở dữ liệu là một trong những nhiệm vụ khó khăn nhất. Một cách tiếp cận đơn giản nhưng sai lầm là gom tất cả các thuộc tính vào một bảng lớn duy nhất (Bảng phổ quát - Universal Relation). Việc này dẫn đến hai vấn đề nghiêm trọng: **Dư thừa dữ liệu (Redundancy)** và các **Dị thường dữ liệu (Anomalies)**.
*   **Dị thường Thêm mới (Insertion Anomalies):**
    *   *Khái niệm:* Không thể chèn một thông tin mới nếu thiếu thông tin của thuộc tính thuộc Khóa chính (PK), do khóa chính không được phép nhận giá trị NULL.
    *   *Ví dụ (Slide 9):* Với lược đồ gồm `(student_id, subject_id)` làm Khóa chính, ta không thể thêm một môn học mới (ví dụ: môn `Introduction to ICT` với `subject_id = IT2000`) vào hệ thống nếu môn học đó chưa có bất kỳ sinh viên nào đăng ký học.
*   **Dị thường Cập nhật (Update Anomalies):**
    *   *Khái niệm:* Khi một thông tin bị dư thừa và xuất hiện ở nhiều dòng, việc thay đổi thông tin đó đòi hỏi phải cập nhật đồng thời ở nhiều nơi khác nhau. Nếu không cập nhật hết sẽ gây ra sự mất nhất quán dữ liệu.
    *   *Ví dụ (Slide 9):* Nếu muốn đổi tên môn học `Databases` thành `Database Systems`, ta phải sửa đổi tất cả các dòng của các sinh viên học môn này. Nếu bỏ sót một dòng, môn học này sẽ tồn tại song song hai tên khác nhau trên hệ thống.
*   **Dị thường Xóa (Deletion Anomalies):**
    *   *Khái niệm:* Việc xóa đi một thông tin mong muốn vô tình làm mất đi một thông tin khác có giá trị mà ta không có ý định xóa.
    *   *Ví dụ (Slide 9):* Nếu ta quyết định xóa sinh viên `Margaret Thatcher` ra khỏi CSDL, thông tin duy nhất về môn học `Introduction to ICT` (mã `IT2000`) cũng sẽ bị biến mất hoàn toàn khỏi hệ thống vì dòng đó là nơi duy nhất lưu trữ thông tin về môn này.
*   **Khái niệm Chuẩn hóa (Normalization):** Là quá trình loại bỏ các dị thường và dư thừa dữ liệu ra khỏi cơ sở dữ liệu thông qua việc phân rã bảng một cách khoa học.

### 2. Các Khái Niệm Phụ Thuộc Hàm Quan Trọng (Functional Dependencies)
*   **Phụ thuộc đầy đủ (Full Functional Dependency):**
    *   Cho phụ thuộc hàm $X \to Y$. $Y$ phụ thuộc đầy đủ vào $X$ nếu không tồn tại bất kỳ tập con thực sự $X' \subset X$ nào sao cho $X' \to Y$. Ký hiệu: $X \xrightarrow{F} Y$.
    *   *Ví dụ:* Với khóa chính `(student_id, subject_id)`, ta có: `(student_id, subject_id) -> result` là phụ thuộc đầy đủ vì chỉ biết riêng `student_id` hoặc `subject_id` thì không thể xác định được kết quả `result` của sinh viên đó.
*   **Phụ thuộc bộ phận (Partial Functional Dependency):**
    *   Cho phụ thuộc hàm $X \to Y$. $Y$ phụ thuộc bộ phận vào $X$ nếu tồn tại một tập con thực sự $X' \subset X$ sao cho $X' \to Y$.
    *   *Ví dụ:* Ta có `student_id -> full_name`. Vì `student_id` là tập con thực sự của khóa chính `(student_id, subject_id)`, nên thuộc tính `full_name` phụ thuộc bộ phận vào khóa chính.
*   **Phụ thuộc bắc cầu (Transitive Dependency):**
    *   Nếu tồn tại chuỗi phụ thuộc hàm $A \to B$ và $B \to C$ (với $B \not\to A$ và $C \not\subseteq B$), ta nói thuộc tính $C$ phụ thuộc bắc cầu vào thuộc tính $A$ thông qua $B$.
*   **Thuộc tính khóa (Prime Attribute) và Phi khóa (Non-prime Attribute):**
    *   *Thuộc tính khóa (Prime):* Là thuộc tính thành viên nằm trong bất kỳ khóa ứng viên (Candidate Key) nào của quan hệ.
    *   *Thuộc tính phi khóa (Non-prime):* Là thuộc tính không thuộc về bất kỳ khóa ứng viên nào của quan hệ.

### 3. Các Dạng Chuẩn (Normal Forms - 1NF, 2NF, 3NF)
*   **Dạng chuẩn 1 (1NF - First Normal Form):**
    *   *Định nghĩa:* Miền giá trị của mọi thuộc tính chỉ chứa các giá trị nguyên tố (atomic - đơn trị, không thể phân chia). Giá trị của thuộc tính trong mỗi bộ (tuple) phải là một giá trị đơn duy nhất từ miền giá trị của thuộc tính đó.
    *   *Loại bỏ:* Không chấp nhận các thuộc tính đa trị (multivalued), thuộc tính phức hợp (composite) hoặc các quan hệ lồng nhau (nested relations), các nhóm lặp (repeating groups).
    *   *Ví dụ:* Bản ghi chứa `subject_id: IT3090, IT4868` ở dạng chưa chuẩn (UNF) phải tách thành 2 dòng riêng biệt có giá trị đơn trị để đạt 1NF.
*   **Dạng chuẩn 2 (2NF - Second Normal Form):**
    *   *Định nghĩa:* Lược đồ quan hệ $R$ đạt dạng chuẩn 2NF nếu nó đã đạt 1NF và mọi thuộc tính phi khóa (non-prime) đều phụ thuộc hàm **đầy đủ** vào khóa chính (hoặc bất kỳ khóa ứng viên nào).
    *   *Loại bỏ:* Dị thường do phụ thuộc bộ phận (Partial Dependency).
    *   *Cách chuẩn hóa từ 1NF lên 2NF:* Tách các thuộc tính phụ thuộc bộ phận cùng tập con của khóa chính thành các quan hệ riêng biệt.
*   **Dạng chuẩn 3 (3NF - Third Normal Form):**
    *   *Định nghĩa:* Lược đồ quan hệ $R$ đạt dạng chuẩn 3NF nếu nó đã đạt 2NF và không có thuộc tính phi khóa nào phụ thuộc **bắc cầu** vào khóa chính (hoặc khóa ứng viên).
    *   *Định nghĩa thay thế:* Với mọi phụ thuộc hàm không tầm thường $X \to A$ trên $R$: hoặc $X$ là một siêu khóa (superkey) của $R$, hoặc $A$ là thuộc tính khóa (prime attribute).
    *   *Loại bỏ:* Dị thường do phụ thuộc bắc cầu (Transitive Dependency).

### 4. Các Tính Chất Phân Rã Lược Đồ Quan Hệ (Properties of Relational Decomposition)
Khi phân rã một lược đồ quan hệ phổ quát $R$ thành một tập các lược đồ quan hệ con $D = \{R_1, R_2, \dots, R_m\}$, phân rã đó phải đảm bảo 3 tính chất sau:
1.  **Bảo toàn thuộc tính (Attribute Preservation):**
    *   Mọi thuộc tính trong quan hệ gốc $R$ phải xuất hiện ít nhất trong một quan hệ con $R_i$. Nghĩa là: $\bigcup_{i=1}^{m} R_i = R$.
2.  **Bảo toàn phụ thuộc hàm (Dependency Preservation):**
    *   Tập hợp các phụ thuộc hàm trên các quan hệ con phải tương đương logic với tập phụ thuộc hàm ban đầu $F$. Nghĩa là: $(\bigcup_{i=1}^{m} \pi_{R_i}(F))^+ = F^+$. Điều này đảm bảo ta có thể kiểm tra mọi ràng buộc phụ thuộc hàm trên từng bảng con một cách độc lập mà không cần kết nối các bảng lại.
3.  **Kết nối không mất mát (Lossless Join):**
    *   Khi thực hiện phép kết nối tự nhiên (Natural Join) các quan hệ con thu được sau phân rã, ta phải khôi phục lại chính xác quan hệ gốc $r$ mà không sinh ra bất kỳ bộ ảo (spurious tuples) hay mất mát dữ liệu nào.
    *   Nghĩa là: $r = \pi_{R_1}(r) \bowtie \pi_{R_2}(r) \bowtie \dots \bowtie \pi_{R_m}(r)$.

### 5. Thuật Toán Phân Rã Lược Đồ Sang 3NF (3NF Synthesis Algorithm)
Thuật toán phân rã lược đồ quan hệ phổ quát $R$ cùng tập phụ thuộc hàm $F$ sang dạng chuẩn 3NF đảm bảo đồng thời **bảo toàn phụ thuộc hàm** và **kết nối không mất mát**:

*   **Đầu vào:** Lược đồ quan hệ $R$ và tập phụ thuộc hàm $F$ trên $R$.
*   **Các bước thực hiện:**
    1.  **Tìm phủ tối thiểu (Minimal Cover / Canonical Cover) $G$ cho $F$:**
        *   Phân rã vế phải của các phụ thuộc hàm thành các thuộc tính đơn trị.
        *   Loại bỏ các thuộc tính dư thừa ở vế trái của các phụ thuộc hàm.
        *   Loại bỏ các phụ thuộc hàm dư thừa.
    2.  **Tạo các quan hệ con từ phủ tối thiểu $G$:**
        *   Với mỗi vế trái $X$ xuất hiện trong $G$, tạo một lược đồ quan hệ con $R_i$ chứa tất cả các thuộc tính xuất hiện trong các phụ thuộc hàm của $G$ có vế trái là $X$. Cụ thể: $R_i = \{X\} \cup \{A_1\} \cup \{A_2\} \dots \cup \{A_k\}$ với $X \to A_j \in G$. (Khi đó, $X$ chính là khóa chính của $R_i$).
    3.  **Bảo toàn thuộc tính:**
        *   Nếu còn bất kỳ thuộc tính nào của $R$ chưa được đưa vào bất kỳ quan hệ con nào, gom tất cả các thuộc tính còn dư này vào một quan hệ con riêng biệt.
    4.  **Bảo đảm tính kết nối không mất mát (Lossless Join):**
        *   Nếu không có bất kỳ quan hệ con $R_i$ nào được tạo ra ở bước 2 chứa một khóa ứng viên (Candidate Key) của quan hệ gốc $R$, hãy tạo thêm một quan hệ con mới $R_{new}$ chứa các thuộc tính tạo thành một khóa của $R$.
    5.  **Loại bỏ quan hệ dư thừa:**
        *   Loại bỏ bất kỳ quan hệ con $R_i$ nào nếu tập thuộc tính của nó là tập con của một quan hệ con $R_j$ khác ($R_i \subseteq R_j$).

---

## II. Sơ Đồ Tư Duy (Mindmap)

```mermaid
graph TD
    %% Định nghĩa các node chính
    Root["Chuẩn Hóa Cơ Sở Dữ Liệu (Normalization)"] --> Motivation["1. Động Lực Chuẩn Hóa"]
    Root --> Concepts["2. Các Khái Niệm Khóa & Phụ Thuộc"]
    Root --> NormalForms["3. Các Dạng Chuẩn (Normal Forms)"]
    Root --> Decomposition["4. Phân Rã Lược Đồ Quan Hệ"]
    Root --> Algorithm["5. Thuật Toán Phân Rã 3NF"]

    %% Nhánh 1: Động lực chuẩn hóa
    Motivation --> Problems["Vấn đề của bảng Universal Relation"]
    Problems --> Redundancy["Dư thừa dữ liệu (Redundancy)"]
    Problems --> Anomalies["Dị thường dữ liệu (Anomalies)"]
    Anomalies --> InsertAnomaly["Dị thường Thêm (Insert Anomaly): Không thêm được nếu thiếu khóa chính"]
    Anomalies --> UpdateAnomaly["Dị thường Sửa (Update Anomaly): Sửa đổi một thông tin ở nhiều nơi"]
    Anomalies --> DeleteAnomaly["Dị thường Xóa (Delete Anomaly): Xóa một thông tin làm mất thông tin khác"]

    %% Nhánh 2: Khái niệm
    Concepts --> FDTypes["Các loại Phụ thuộc hàm"]
    FDTypes --> FullFD["Phụ thuộc đầy đủ: X -> Y và không có X' C X sao cho X' -> Y"]
    FDTypes --> PartialFD["Phụ thuộc bộ phận: X -> Y và có X' C X sao cho X' -> Y"]
    FDTypes --> TransitiveFD["Phụ thuộc bắc cầu: A -> B và B -> C (B không xác định A)"]
    Concepts --> Attributes["Phân loại thuộc tính"]
    Attributes --> PrimeAttr["Thuộc tính khóa (Prime): Thuộc một khóa ứng viên"]
    Attributes --> NonPrimeAttr["Thuộc tính phi khóa (Non-prime): Không thuộc khóa ứng viên nào"]

    %% Nhánh 3: Các dạng chuẩn
    NormalForms --> NF1["1NF: Các ô chứa giá trị nguyên tố (Atomic) - Không đa trị, không lặp"]
    NormalForms --> NF2["2NF: Đạt 1NF + Không có phụ thuộc bộ phận của phi khóa vào khóa ứng viên"]
    NormalForms --> NF3["3NF: Đạt 2NF + Không có phụ thuộc bắc cầu của phi khóa vào khóa ứng viên"]
    NF3 --> NF3Def["Định nghĩa 3NF: Với X -> A, X là siêu khóa hoặc A là thuộc tính khóa"]

    %% Nhánh 4: Phân rã
    Decomposition --> PropPreserve["3 Tính chất của Phân rã"]
    PropPreserve --> AttrPres["1. Bảo toàn thuộc tính: U Ri = R"]
    PropPreserve --> DepPres["2. Bảo toàn phụ thuộc hàm: (U pi(F))+ = F+"]
    PropPreserve --> Lossless["3. Kết nối không mất mát: r = pi(R1)(r) ⋈ ... ⋈ pi(Rm)(r)"]

    %% Nhánh 5: Thuật toán
    Algorithm --> Steps["Các bước thuật toán tổng hợp 3NF"]
    Steps --> Step1["B1. Tìm phủ tối thiểu (Minimal Cover) G"]
    Steps --> Step2["B2. Tạo quan hệ con Ri với khóa là vế trái X của phụ thuộc hàm trong G"]
    Steps --> Step3["B3. Thêm quan hệ chứa khóa ứng viên của R (nếu chưa có Ri nào chứa)"]
    Steps --> Step4["B4. Loại bỏ các quan hệ con bị bao trùm (dư thừa)"]
```
