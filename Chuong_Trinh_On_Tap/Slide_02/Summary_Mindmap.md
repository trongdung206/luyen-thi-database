# Tóm tắt Lý thuyết & Sơ đồ Tư duy - Slide 02: Relational Databases

---

## 1. Giới thiệu về Mô hình Dữ liệu Quan hệ (Relational Data Model)
*   **Lịch sử ra đời:** Được đề xuất bởi **Edgar F. Codd (Ted Codd)** tại IBM Research vào năm **1970**.
*   **Đặc điểm nổi bật:**
    *   Mô hình rất đơn giản, dựa trên lý thuyết toán học (lý thuyết tập hợp và logic bậc nhất).
    *   Được sử dụng bởi hầu hết các hệ quản trị cơ sở dữ liệu (DBMS) thương mại hiện nay.
    *   Truy vấn dữ liệu bằng các ngôn ngữ bậc cao (như SQL) mà không cần quan tâm đến cách lưu trữ vật lý.
    *   Hiệu năng triển khai thực tế rất cao.
*   **Bộ thuật ngữ tương đương (Three sets of terminology):**
    
    | Thuật ngữ Mô hình Quan hệ (Relational Model) | Thuật ngữ Bảng biểu (Tabular/Logical) | Thuật ngữ File Vật lý (Physical File) |
    | :--- | :--- | :--- |
    | **Relation** (Quan hệ) | **Table** (Bảng) | **File** (Tệp) |
    | **Tuple** (Bộ dữ liệu) | **Row** (Dòng / Hàng) | **Record** (Bản ghi) |
    | **Attribute** (Thuộc tính) | **Column** (Cột) | **Field** (Trường) |

---

## 2. Các Khái niệm Cơ bản (Basic Concepts)
*   **Quan hệ (Relation):** Được hình dung như một bảng chứa các giá trị. Mỗi hàng biểu diễn một tập hợp các giá trị dữ liệu có liên quan với nhau.
*   **Lược đồ quan hệ (Relation Schema - $R$):**
    *   Ký hiệu: $R(A_1, A_2, ..., A_n)$
    *   Gồm tên quan hệ $R$ và danh sách các thuộc tính $A_1, A_2, ..., A_n$.
    *   Mô tả cấu trúc (tĩnh) của quan hệ. Tên quan hệ thường viết bằng chữ HOA (ví dụ: $Q, R, S$).
*   **Trạng thái/Thể hiện quan hệ (Relation State / Instance - $r$):**
    *   Ký hiệu: $r(R)$ hoặc $r$.
    *   Là tập hợp các bộ dữ liệu tại một thời điểm cụ thể: $r = \{t_1, t_2, ..., t_m\}$.
    *   Mỗi bộ $t$ là một danh sách có thứ tự gồm $n$ giá trị: $t = \langle v_1, v_2, ..., v_n \rangle$, trong đó mỗi $v_i \in dom(A_i)$ hoặc là giá trị đặc biệt `NULL`.
    *   Định nghĩa toán học: $r(R) \subseteq (dom(A_1) \times dom(A_2) \times ... \times dom(A_n))$ (tức là tập con của tích Descartes các miền giá trị thuộc tính).
*   **Cơ sở dữ liệu (Database):** Một tập hợp các quan hệ có tên gọi cụ thể.
*   **Bộ (Tuple - $t$):** Một dòng đơn lẻ trong bảng, chứa một bản ghi dữ liệu của quan hệ đó. Ký hiệu bằng chữ thường như $t, u, v$. Giá trị của thuộc tính $A_i$ trong bộ $t$ ký hiệu là $t[A_i]$ hoặc $t.A_i$.
*   **Bậc của quan hệ (Degree / Arity):** Số lượng thuộc tính (cột) trong lược đồ quan hệ.
*   **Lực lượng của quan hệ (Cardinality):** Số lượng bộ dữ liệu (dòng) hiện có trong một trạng thái quan hệ cụ thể.
*   **Ví dụ minh họa:**
    *   Lược đồ: `student(student_id, first_name, last_name, dob, gender, address, note, clazz_id)`
    *   **Bậc (Degree):** 8 (có 8 thuộc tính).
    *   Nếu bảng hiện tại có 6 dòng thì **Lực lượng (Cardinality):** 6.

---

## 3. Các Loại Khóa trong Quan hệ (Keys)
*   **Siêu khóa (Superkey - $SK$):**
    *   Là một thuộc tính hoặc một tập hợp thuộc tính xác định duy nhất một bộ dữ liệu trong quan hệ.
    *   Trong bất kỳ trạng thái quan hệ $r(R)$ hợp lệ nào, không bao giờ có hai bộ khác nhau có cùng giá trị trên các thuộc tính của siêu khóa.
*   **Khóa ứng viên (Candidate Key - $CK$):**
    *   Là một siêu khóa tối thiểu (không thể thu gọn hơn nữa).
    *   Thỏa mãn hai điều kiện:
        1.  **Tính duy nhất (Uniqueness):** Giá trị của $CK$ xác định duy nhất mỗi bộ.
        2.  **Tính không thể thu gọn (Irreducibility):** Không có bất kỳ tập con thực sự (proper subset) nào của $CK$ cũng có tính duy nhất này.
*   **Khóa chính (Primary Key - $PK$):**
    *   Là khóa ứng viên được người thiết kế lựa chọn để định danh duy nhất các bộ trong quan hệ.
    *   **Quy ước trình bày:** Tên các thuộc tính thuộc khóa chính phải được **gạch chân** (underline).
    *   Mỗi quan hệ chỉ có tối đa **một** khóa chính.
*   **Khóa thay thế (Alternate Key - $AK$):**
    *   Là các khóa ứng viên còn lại không được chọn làm khóa chính.
*   **Khóa tối thiểu (Minimal Key):**
    *   Đồng nghĩa với khóa ứng viên - tập thuộc tính nhỏ nhất có thể định danh duy nhất một bộ dữ liệu.
*   **Khóa ngoại (Foreign Key - $FK$):**
    *   Là thuộc tính hoặc tập thuộc tính của quan hệ này (quan hệ tham chiếu) liên kết và khớp với một khóa ứng viên (thường là khóa chính) của quan hệ khác hoặc chính nó (quan hệ được tham chiếu).
    *   Được dùng để biểu diễn mối quan hệ giữa các bảng.
    *   **Quy ước trình bày:** Tên thuộc tính khóa ngoại được viết bằng chữ **in nghiêng** (italic).

---

## 4. Các Ràng buộc Toàn vẹn (Integrity Constraints)
Để đảm bảo tính nhất quán và chính xác của dữ liệu khi người dùng cập nhật, hệ quản trị cơ sở dữ liệu áp dụng các ràng buộc toàn vẹn:

### 4.1. Ràng buộc miền giá trị (Domain Constraints)
*   Giá trị của mỗi thuộc tính $A$ trong mỗi bộ phải là một giá trị **nguyên tố (atomic)** thuộc miền giá trị của thuộc tính đó ($dom(A)$).
*   Các kiểu dữ liệu liên kết với miền giá trị bao gồm:
    *   Số nguyên (short integer, integer, long integer).
    *   Số thực (float, double precision float).
    *   Ký tự, chuỗi có độ dài cố định hoặc thay đổi (char, varchar).
    *   Boolean, ngày tháng (date), thời gian (time), nhãn thời gian (timestamp).
    *   Tiền tệ (money) hoặc các kiểu dữ liệu đặc biệt khác.
    *   Miền con (subrange) của một kiểu dữ liệu hoặc kiểu liệt kê (enum).

### 4.2. Ràng buộc khóa và Ràng buộc thực thể (Key & Entity Constraints)
*   **Ràng buộc khóa (Key Constraints):**
    *   Trong một quan hệ có khóa chính, không có hai bộ dữ liệu nào có thể trùng giá trị của thuộc tính khóa.
*   **Ràng buộc thực thể (Entity Integrity):**
    *   Các thuộc tính thuộc khóa chính **không được phép nhận giá trị `NULL`**.
    *   *Giải thích:* Vì khóa chính dùng để định danh thực thể, nếu nó mang giá trị `NULL` thì chúng ta không thể xác định hoặc phân biệt thực thể đó.

### 4.3. Ràng buộc toàn vẹn tham chiếu (Referential Integrity Constraints)
*   Được thực thi thông qua cơ chế **Khóa ngoại**.
*   **Quy tắc:** Nếu quan hệ tham chiếu có một khóa ngoại trỏ tới khóa chính của quan hệ được tham chiếu, thì giá trị của khóa ngoại đó trong mỗi bộ của quan hệ tham chiếu phải:
    1.  Khớp với giá trị khóa chính của một bộ nào đó trong quan hệ được tham chiếu, **hoặc**
    2.  Mang giá trị `NULL` (nếu thuộc tính khóa ngoại đó không bắt buộc).

### 4.4. Khái niệm Giá trị NULL
*   Biểu diễn giá trị của một thuộc tính hiện tại chưa biết (unknown) hoặc không áp dụng được (not applicable).
*   Được dùng để xử lý dữ liệu bị khuyết hoặc dữ liệu ngoại lệ.
*   **Lưu ý cực kỳ quan trọng:** Giá trị `NULL` biểu thị sự vắng mặt của dữ liệu, nó **không** tương đương với số `0` hay một chuỗi ký tự rỗng (khoảng trắng).

---

## 5. Sơ đồ Tư duy (Mindmap)

```mermaid
graph TD
    %% Định nghĩa các node chính %%
    root["Mô hình Quan hệ (Relational Model)"]
    
    concepts["Các khái niệm Cơ bản"]
    keys["Các loại Khóa (Keys)"]
    constraints["Ràng buộc Toàn vẹn"]
    
    %% Nhánh các khái niệm cơ bản %%
    root --> concepts
    concepts --> C1["Relation (Quan hệ / Bảng)"]
    concepts --> C2["Tuple (Bộ / Dòng / Bản ghi)"]
    concepts --> C3["Attribute (Thuộc tính / Cột)"]
    concepts --> C4["Relation Schema R(A1..An) (Lược đồ)"]
    concepts --> C5["Relation State r(R) (Trạng thái)"]
    concepts --> C6["Degree (Bậc - Số cột)"]
    concepts --> C7["Cardinality (Lực lượng - Số dòng)"]
    concepts --> C8["Database (Tập hợp quan hệ)"]
    
    %% Nhánh các loại khóa %%
    root --> keys
    keys --> K1["Superkey (Siêu khóa: Duy nhất)"]
    keys --> K2["Candidate Key (Khóa ứng viên: Duy nhất & Tối thiểu)"]
    keys --> K3["Primary Key (Khóa chính: Được chọn, Gạch chân, không NULL)"]
    keys --> K4["Alternate Key (Khóa thay thế: CK không làm PK)"]
    keys --> K5["Foreign Key (Khóa ngoại: Tham chiếu PK bảng khác, In nghiêng)"]
    keys --> K6["Minimal Key (Khóa tối thiểu = CK)"]
    
    %% Nhánh ràng buộc toàn vẹn %%
    root --> constraints
    constraints --> R1["Domain Constraints (Ràng buộc miền giá trị - Giá trị nguyên tố/Atomic)"]
    constraints --> R2["Entity Integrity (Toàn vẹn thực thể - PK không NULL)"]
    constraints --> R3["Referential Integrity (Toàn vẹn tham chiếu - FK hợp lệ hoặc NULL)"]
    constraints --> R4["Key Constraints (Không trùng khóa)"]
    constraints --> R5["Khái niệm NULL (Chưa biết/Không áp dụng, Khác 0 và Khoảng trắng)"]

    %% Định dạng màu sắc để dễ quan sát %%
    style root fill:#f9f,stroke:#333,stroke-width:4px
    style concepts fill:#bbf,stroke:#333,stroke-width:2px
    style keys fill:#bfb,stroke:#333,stroke-width:2px
    style constraints fill:#fbf,stroke:#333,stroke-width:2px
```
