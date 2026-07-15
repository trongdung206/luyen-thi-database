# Tóm tắt Kiến thức & Sơ đồ Tư duy: Structured Query Language (Part 2)

## 1. Truy vấn Dữ liệu Nâng cao (SQL Retrieval Statements - Part 2)

### 1.1. Truy vấn nhiều quan hệ (Queries Involving More Than One Relation)
- **Phép nối ngầm định:** Sử dụng danh sách các bảng trong mệnh đề `FROM` và điều kiện kết nối trong mệnh đề `WHERE`.
  ```sql
  SELECT t1.c1, t2.c2 FROM t1, t2 WHERE t1.key = t2.key;
  ```
- **Biến bộ (Tuple Variables):** Sử dụng bí danh (Alias) thông qua từ khóa `AS` (hoặc viết trực tiếp khoảng trắng) để đổi tên bảng ngắn gọn hoặc để phân biệt khi tham chiếu.
- **Tự kết nối (Self-join):** Kết nối một bảng với chính nó để so sánh dữ liệu giữa các bộ trong cùng một quan hệ. Bắt buộc phải sử dụng bí danh khác nhau cho cùng một bảng.
  - *Ví dụ:* Tìm các cặp môn học trùng tên nhưng môn thứ nhất có số tín chỉ ít hơn môn thứ hai.
    ```sql
    SELECT sj1.subject_id, sj2.subject_id 
    FROM subject sj1, subject sj2 
    WHERE sj1.name = sj2.name AND sj1.credit < sj2.credit;
    ```

### 1.2. Truy vấn con (Subqueries)
Một câu lệnh `SELECT-FROM-WHERE` lồng bên trong một mệnh đề của truy vấn khác (mệnh đề `WHERE` hoặc `FROM`).
- **Truy vấn con trả về giá trị vô hướng (Scalar Subquery):** Trả về duy nhất 1 dòng, 1 cột. Có thể sử dụng như một hằng số với các toán tử so sánh ($=, \neq, <, \le, >, \ge$).
- **Toán tử tập hợp (IN, NOT IN):** Kiểm tra xem một giá trị (hoặc bộ giá trị) có nằm trong tập kết quả của truy vấn con hay không.
- **So sánh tập hợp (ALL, ANY/SOME):** So sánh một giá trị với toàn bộ các phần tử trong tập kết quả của truy vấn con.
  - `X >= ALL (Subquery)`: Đúng nếu X lớn hơn hoặc bằng mọi phần tử trong kết quả.
  - `X > ANY (Subquery)`: Đúng nếu X lớn hơn ít nhất một phần tử (không phải phần tử nhỏ nhất).
  - `X = ANY (Subquery)`: Tương đương toán tử `IN`.
- **Kiểm tra tồn tại (EXISTS, NOT EXISTS):** Trả về `TRUE` nếu truy vấn con trả về kết quả không rỗng (chứa ít nhất 1 bộ).
  - Thường dùng dưới dạng **truy vấn con liên kết (correlated subquery)**, tham chiếu đến thuộc tính của bảng ở truy vấn ngoài.
- **Truy vấn con trong mệnh đề FROM:** Đóng vai trò như một quan hệ tạm thời. Bắt buộc phải đặt bí danh (alias) cho truy vấn con này.

### 1.3. Các phép toán JOIN tường minh trong SQL
SQL hỗ trợ các cú pháp kết nối tường minh trong mệnh đề `FROM` thông qua từ khóa `JOIN`:
- **CROSS JOIN:** Tích Descartes giữa hai bảng (`R CROSS JOIN S`).
- **INNER JOIN:** Kết nối trong theo điều kiện chỉ định (`R INNER JOIN S ON <condition>`). Từ khóa `INNER` có thể bỏ qua.
- **NATURAL JOIN:** Kết nối tự nhiên dựa trên tất cả các thuộc tính trùng tên. *Cảnh báo:* Dễ gây sai sót nếu các bảng có cột trùng tên nhưng mang ý nghĩa khác nhau.
- **OUTER JOIN:** Kết nối ngoài để giữ lại các bộ không khớp từ một hoặc hai phía, điền `NULL` cho thuộc tính thiếu.
  - `LEFT [OUTER] JOIN`: Giữ lại toàn bộ dòng bên bảng trái.
  - `RIGHT [OUTER] JOIN`: Giữ lại toàn bộ dòng bên bảng phải.
  - `FULL [OUTER] JOIN`: Giữ lại toàn bộ dòng từ cả hai bảng.

### 1.4. Phép toán tập hợp đầy đủ (Full-Relation Operations)
- **Triệt tiêu trùng lặp (DISTINCT):** Loại bỏ các bộ trùng lặp trong kết quả (`SELECT DISTINCT ...`).
- **Các toán tử tập hợp:** `UNION` (Hội), `INTERSECT` (Giao), `EXCEPT` (hoặc `MINUS` - Hiệu).
  - Các toán tử này mặc định tự động loại bỏ dòng trùng lặp.
  - Nếu muốn giữ lại các dòng trùng lặp, sử dụng thêm từ khóa `ALL` (ví dụ: `UNION ALL`, `INTERSECT ALL`, `EXCEPT ALL`).

### 1.5. Hàm gom nhóm và Thống kê (Aggregation & Grouping)
- **Hàm gom nhóm:** `SUM` (tổng), `AVG` (trung bình), `COUNT` (đếm), `MIN` (nhỏ nhất), `MAX` (lớn nhất).
  - Có thể sử dụng `DISTINCT` bên trong hàm gom nhóm (ví dụ: `COUNT(DISTINCT clazz_id)`).
  - **Xử lý giá trị NULL:** Các hàm gom nhóm mặc định bỏ qua (ignore) các giá trị `NULL`. Ngoại trừ hàm `COUNT(*)` đếm tất cả các dòng (kể cả dòng chứa NULL).
- **Mệnh đề GROUP BY:** Gom nhóm các dòng dữ liệu dựa trên một hoặc nhiều thuộc tính.
  - *Quy tắc quan trọng:* Bất kỳ thuộc tính nào xuất hiện trong mệnh đề `SELECT` mà không nằm trong hàm gom nhóm thì **bắt buộc** phải xuất hiện trong mệnh đề `GROUP BY`.
- **Mệnh đề HAVING:** Đặt điều kiện lọc trên các **nhóm** dữ liệu sau khi đã gom nhóm.
  - *Phân biệt WHERE và HAVING:* `WHERE` áp dụng lọc trên từng dòng dữ liệu riêng lẻ trước khi gom nhóm; `HAVING` áp dụng lọc trên các nhóm dữ liệu (thường chứa các hàm gom nhóm).

### 1.6. Sắp xếp kết quả (ORDER BY)
- Cú pháp: `ORDER BY {thuộc_tính | vị_trí} [ASC | DESC]`
- Mặc định sắp xếp tăng dần (`ASC`). Dùng `DESC` để sắp xếp giảm dần.

---

## 2. Khái niệm khung nhìn (VIEW)

- **VIEW (Khung nhìn):** Là một bảng ảo được định nghĩa từ kết quả của một truy vấn trên các bảng vật lý (base tables) hoặc các view khác.
- **Phân loại:**
  - **Virtual View (View ảo):** Không lưu trữ dữ liệu thực tế trong CSDL; mỗi khi view được truy vấn, CSDL sẽ chạy câu lệnh định nghĩa view để lấy dữ liệu. Đây là chế độ mặc định.
  - **Materialized View (View vật lý hóa):** Kết quả của truy vấn định nghĩa view được tính toán trước và lưu trữ vật lý trên đĩa để truy cập nhanh hơn. Tuy nhiên cần cơ chế đồng bộ dữ liệu (Refresh) khi các bảng gốc thay đổi.
- **Cú pháp định nghĩa và xóa:**
  ```sql
  CREATE [MATERIALIZED] VIEW view_name AS <select_query>;
  DROP VIEW view_name; -- Không ảnh hưởng đến dữ liệu bảng gốc
  ```
- **VIEW có thể cập nhật được (Updatable Views):**
  Quy tắc chuẩn SQL để có thể thực hiện `INSERT`, `UPDATE`, `DELETE` trực tiếp qua VIEW:
  1. Chỉ được định nghĩa từ **một bảng gốc duy nhất** trong mệnh đề `FROM`.
  2. Mệnh đề `SELECT` chỉ chứa các thuộc tính đơn thuần, không chứa `DISTINCT`.
  3. Mệnh đề `SELECT` phải chứa đủ các thuộc tính bắt buộc (NOT NULL) của bảng gốc để khi `INSERT` dòng mới hệ thống có thể điền NULL cho các thuộc tính còn lại.
  4. Không chứa mệnh đề `GROUP BY` hoặc `HAVING`.
  5. Mệnh đề `WHERE` không được chứa truy vấn con liên quan đến bảng gốc đó.
- **Trigger INSTEAD OF:** Sử dụng để tùy biến logic cập nhật cho các VIEW phức tạp (không thỏa mãn các điều kiện updatable thông thường).

---

## 3. Quản trị Quyền & Người dùng (Privileges and User Management)

### 3.1. Các loại quyền (Privileges)
- `SELECT`, `INSERT`, `UPDATE`, `DELETE`: Quyền thao tác dữ liệu trên bảng hoặc view.
- `REFERENCES`: Quyền tham chiếu đến bảng trong ràng buộc khóa ngoại.
- `USAGE`: Quyền sử dụng các phần tử tự định nghĩa.
- `TRIGGER`: Quyền định nghĩa trigger trên bảng.
- `EXECUTE`: Quyền thực thi các thủ tục, hàm.

### 3.2. Quản lý tài khoản người dùng (User Management)
- Tạo người dùng:
  - Oracle/MySQL: `CREATE USER username IDENTIFIED BY password;`
  - PostgreSQL: `CREATE USER username WITH PASSWORD 'password';`
- Xóa người dùng: `DROP USER username [CASCADE];`

### 3.3. Cấp quyền (GRANT)
- Cho phép cấp quyền thao tác trên các đối tượng CSDL cho người dùng.
- Cú pháp:
  ```sql
  GRANT <danh_sách_quyền> ON <đối_tượng> TO <danh_sách_user> [WITH GRANT OPTION];
  ```
- Từ khóa `WITH GRANT OPTION` cho phép người dùng được cấp quyền có thể tiếp tục cấp quyền đó cho những người dùng khác.

### 3.4. Thu hồi quyền (REVOKE)
- Thu hồi các quyền đã cấp từ người dùng.
- Cú pháp:
  ```sql
  REVOKE <danh_sách_quyền> ON <đối_tượng> FROM <danh_sách_user> [CASCADE | RESTRICT];
  ```
- Lựa chọn thu hồi:
  - `CASCADE`: Thu hồi dây chuyền toàn bộ các quyền được cấp gián tiếp thông qua quyền của người dùng bị thu hồi.
  - `RESTRICT`: Ngăn chặn thực thi câu lệnh thu hồi nếu quyền đó đã được người dùng này truyền tiếp (grant) cho người khác.
- Thu hồi quyền cấp quyền: `REVOKE GRANT OPTION FOR <quyền> ON <đối_tượng> FROM <user>;`

---

## 4. Sơ đồ Tư duy (Mindmap) - Mermaid

```mermaid
graph TD
    SQL2["SQL PHẦN 2 & VIEW & PHÂN QUYỀN"] --> Retrieval["1. Truy vấn nâng cao"]
    SQL2 --> View["2. Khung nhìn (VIEW)"]
    SQL2 --> Security["3. Quản trị & Phân quyền"]

    Retrieval --> Joins["Phép kết nối (JOIN)"]
    Joins --> JoinExplicit["JOIN tường minh<br/>CROSS JOIN, INNER JOIN, NATURAL JOIN"]
    Joins --> OuterJoin["Kết nối ngoài (OUTER JOIN)<br/>LEFT, RIGHT, FULL OUTER JOIN"]
    Joins --> SelfJoin["Tự kết nối (Self-join)<br/>So sánh bộ trong cùng bảng"]

    Retrieval --> Subqueries["Truy vấn con (Subquery)"]
    Subqueries --> ScalarSub["Vô hướng (Scalar)<br/>Trả về 1 giá trị dùng làm hằng số"]
    Subqueries --> SetCompare["So sánh tập hợp<br/>IN, NOT IN, ALL, ANY/SOME"]
    Subqueries --> ExistCompare["Kiểm tra tồn tại<br/>EXISTS, NOT EXISTS"]
    Subqueries --> SubFrom["Lồng trong FROM<br/>Bắt buộc phải có bí danh (alias)"]

    Retrieval --> GroupAgg["Gom nhóm & Thống kê"]
    GroupAgg --> AggOps["Hàm gom nhóm<br/>SUM, AVG, COUNT, MIN, MAX"]
    GroupAgg --> GroupBy["GROUP BY<br/>SELECT attribute phải nằm trong GROUP BY"]
    GroupAgg --> Having["HAVING<br/>Điều kiện lọc áp dụng trên nhóm"]
    GroupAgg --> OrderBy["ORDER BY<br/>Sắp xếp kết quả: ASC / DESC"]

    View --> ViewType["Phân loại View"]
    ViewType --> VirtualView["View ảo (Virtual View)<br/>Không lưu trữ dữ liệu thực tế"]
    ViewType --> MaterializedView["View vật lý hóa (Materialized)<br/>Lưu trữ thực tế, cần REFRESH"]
    View --> Updatable["View cập nhật được (Updatable)"]
    Updatable --> UpdatableCond["Điều kiện: 1 bảng gốc, không DISTINCT,<br/>không GROUP BY/HAVING, đủ NOT NULL"]
    Updatable --> InsteadOf["INSTEAD OF Trigger<br/>Xử lý cập nhật cho View phức tạp"]

    Security --> UserMgmt["Quản lý người dùng"]
    UserMgmt --> CreateDropUser["CREATE USER / DROP USER"]
    Security --> Privileges["Các loại quyền"]
    Privileges --> DMLPriv["SELECT, INSERT, UPDATE, DELETE"]
    Privileges --> OtherPriv["REFERENCES, EXECUTE, TRIGGER"]
    Security --> GrantRevoke["Cấp & Thu hồi quyền"]
    GrantRevoke --> Grant["GRANT ... ON ... TO ...<br/>WITH GRANT OPTION"]
    GrantRevoke --> Revoke["REVOKE ... ON ... FROM ...<br/>CASCADE / RESTRICT"]
```
