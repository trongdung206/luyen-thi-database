# TÓM TẮT LÝ THUYẾT & SƠ ĐỒ TƯ DUY: CÚ PHÁP SQL CƠ BẢN (PART 1)
*(Tài liệu ôn tập chi tiết dựa trên Slide 04)*

---

## I. Sơ đồ tư duy (Mindmap - Mermaid)

```mermaid
graph TD
    %% Định nghĩa các node chính
    Root["Structured Query Language (SQL) - Part 1"]
    
    Intro["1. Giới thiệu chung <br>(Introduction)"]
    DDL["2. Ngôn ngữ định nghĩa dữ liệu <br>(DDL - Data Definition)"]
    DML["3. Ngôn ngữ thao tác dữ liệu <br>(DML - Data Manipulation)"]
    
    %% Nhánh 1: Giới thiệu chung
    Root --> Intro
    Intro --> History["Lịch sử phát triển:<br>- 1975: SEQUEL (System-R)<br>- 1986: Chuẩn SQL1 (ISO 1987)<br>- 1992: SQL2 (SQL 92 - Tiêu chuẩn cốt lõi)<br>- 1999: SQL3 (Hỗ trợ đối tượng, Trigger, UDFs)"]
    Intro --> SubLanguages["Phân loại ngôn ngữ:<br>- DDL: Định nghĩa cấu trúc lược đồ<br>- DML: Thao tác & Truy vấn dữ liệu<br>- DCL: Phân quyền & Kiểm soát truy cập"]
    Intro --> Identifiers["Định danh (Identifiers):<br>- Ordinary (Thường): Bắt đầu bằng chữ cái, [a-z, 0-9, _], <= 32 ký tự<br>- Delimited (Giới hạn): Nháy kép cẩn thận 'Bảng 1'"]
    
    %% Nhánh 2: DDL
    Root --> DDL
    DDL --> DataType["Kiểu dữ liệu (SQL 92):<br>- char(n), varchar(n), boolean<br>- smallint, int, float(p), real<br>- decimal(p,s) / numeric(p,s) (Tiền tệ)<br>- date, time, timestamp"]
    DDL --> TableOps["Thao tác với Bảng:<br>- CREATE TABLE (Tạo bảng)<br>- ALTER TABLE (Sửa cấu trúc: ADD, DROP, CHANGE)<br>- DROP TABLE (Xóa bảng: CASCADE / RESTRICT)"]
    DDL --> Constraints["Các loại Ràng buộc:<br>- PRIMARY KEY (Khóa chính)<br>- FOREIGN KEY (Khóa ngoại: CASCADE, RESTRICT, SET NULL)<br>- CHECK (Kiểm tra điều kiện)<br>- NULL / NOT NULL & DEFAULT (Mặc định)"]
    
    %% Nhánh 3: DML
    Root --> DML
    DML --> Populate["Thay đổi dữ liệu:<br>- INSERT INTO: Thêm dòng mới<br>- UPDATE... SET... WHERE: Sửa dữ liệu<br>- DELETE FROM... WHERE: Xóa dữ liệu"]
    DML --> SelectSimple["Truy vấn cơ bản:<br>- SELECT columns AS alias FROM table WHERE condition"]
    DML --> LogicOps["Toán tử & Logic 3 trị:<br>- So sánh: =, !=, <>, >, <, >=<br>- IS NULL, IS NOT NULL (Kiểm tra NULL)<br>- Logic: AND, OR, NOT<br>- Khớp mẫu: LIKE (%, _), BETWEEN, IN"]
    DML --> NullLogic["Logic giá trị NULL:<br>- Toán học: NULL + x = NULL<br>- So sánh: x = NULL -> UNKNOWN<br>- Logic 3 trị: TRUE (1), FALSE (0), UNKNOWN (1/2)<br>- WHERE chỉ lọc các bộ có kết quả là TRUE"]

    %% Định dạng phong cách trực quan
    style Root fill:#f9f,stroke:#333,stroke-width:4px
    style Intro fill:#bbf,stroke:#333,stroke-width:2px
    style DDL fill:#bfb,stroke:#333,stroke-width:2px
    style DML fill:#ffb,stroke:#333,stroke-width:2px
```

---

## II. Tóm tắt lý thuyết chi tiết

### 1. Giới thiệu chung về SQL

#### 1.1. Lịch sử phát triển
*   **1975**: Ngôn ngữ **SEQUEL** ra đời trong dự án System-R của IBM.
*   **1976**: SEQUEL 2 được giới thiệu.
*   **1978/79**: Đổi tên thành **SQL** (Structured Query Language).
*   **1986**: Tiêu chuẩn **SQL1** đầu tiên ra đời, được ISO công nhận năm 1987.
*   **1992**: **SQL2** (còn gọi là **SQL 92**) ra đời, là chuẩn cốt lõi dùng cho hầu hết các RDBMS thương mại hiện nay.
*   **1999**: **SQL3** (SQL 1999) mở rộng tính năng hướng đối tượng, triggers, kiểu dữ liệu tự định nghĩa (UDFs).
*   Các phiên bản mới hơn (2003, 2006, 2008, 2011, 2016) bổ sung các tính năng nâng cao như XML, Instead of Triggers, tích hợp lập trình...

#### 1.2. Phân loại ngôn ngữ trong SQL
1.  **DDL (Data Definition Language - Ngôn ngữ định nghĩa dữ liệu)**: Định nghĩa lược đồ logic (quan hệ, view...) và lưu trữ vật lý trong Từ điển dữ liệu (Data Dictionary). Các lệnh: `CREATE`, `ALTER`, `DROP`.
2.  **DML (Data Manipulation Language - Ngôn ngữ thao tác dữ liệu)**: Thao tác làm thay đổi dữ liệu (`INSERT`, `UPDATE`, `DELETE`) và truy vấn rút trích thông tin (`SELECT`).
3.  **DCL (Data Control Language - Ngôn ngữ kiểm soát dữ liệu)**: Quản lý quyền truy cập, phân quyền bảo mật dữ liệu. Các lệnh: `GRANT`, `REVOKE`.

#### 1.3. Quy tắc đặt tên định danh (Identifiers)
*   **Định danh thông thường (Ordinary identifiers)**:
    *   Bắt đầu bằng một chữ cái [a-z].
    *   Chỉ chứa chữ cái, chữ số [0-9] và dấu gạch dưới `_`.
    *   Độ dài không vượt quá 32 ký tự.
*   **Định danh giới hạn (Delimited identifiers)**:
    *   Bao quanh bởi dấu nháy kép `"`.
    *   Có thể chứa bất kỳ ký tự đặc biệt hay khoảng trắng nào (ví dụ: `"Tên Lớp học"`).
*   **Quy tắc đặt tên chuẩn**:
    *   Nên đặt tên có ý nghĩa, ngắn gọn, tránh dùng từ khóa hệ thống.
    *   Sử dụng chữ thường, ngăn cách các từ bằng dấu gạch dưới (ví dụ: `first_name`, `student_id`).
    *   Tên bảng nên ở dạng số ít (ví dụ: `student`, `clazz` thay vì `students`, `classes`).

---

### 2. Ngôn ngữ định nghĩa dữ liệu (DDL)

#### 2.1. Kiểu dữ liệu trong chuẩn SQL 92
*   `boolean`: Kiểu logic (TRUE/FALSE).
*   `character(n)` hoặc `char(n)`: Chuỗi ký tự có độ dài cố định $n$.
*   `varchar(n)`: Chuỗi ký tự có độ dài biến đổi tối đa $n$.
*   `smallint`: Số nguyên ngắn (2 bytes có dấu).
*   `int` hoặc `integer`: Số nguyên chuẩn (4 bytes có dấu).
*   `float(p)`: Số thực dấu phẩy động với độ chính xác $p$.
*   `real` hoặc `double precision`: Số thực dấu phẩy động độ chính xác kép.
*   `decimal(p,s)` hoặc `numeric(p,s)`: Số thực có độ chính xác định trước. Khuyên dùng cho lưu trữ tiền tệ.
    *   $p$ (precision): Tổng số chữ số của số.
    *   $s$ (scale): Số chữ số sau dấu phẩy thập phân.
*   `date`: Dữ liệu ngày tháng (không có giờ).
*   `time`: Dữ liệu giờ giấc trong ngày.
*   `timestamp`: Kết hợp ngày tháng và giờ giấc.

#### 2.2. Định nghĩa bảng dữ liệu (`CREATE TABLE`)
Cú pháp cơ bản:
```sql
CREATE TABLE table_name (
    col1 datatype [NOT NULL] [DEFAULT value],
    col2 datatype [NOT NULL],
    ...
    [CONSTRAINT constraint_name] constraint_clause
);
```

#### 2.3. Các ràng buộc toàn vẹn cơ bản (Constraints)
*   **Ràng buộc khóa chính (`PRIMARY KEY`)**:
    *   Xác định thuộc tính hoặc nhóm thuộc tính định danh duy nhất các bộ. Không cho phép trùng giá trị và không cho phép nhận giá trị `NULL`.
    *   Mỗi bảng chỉ có tối đa một khóa chính.
*   **Ràng buộc kiểm tra (`CHECK`)**:
    *   Xác định điều kiện hợp lệ cho dữ liệu đầu vào trên cột hoặc tổ hợp cột (ví dụ: `CHECK (gender = 'M' OR gender = 'F')` hoặc `CHECK (credit BETWEEN 1 AND 5)`).
*   **Ràng buộc khóa ngoại (`FOREIGN KEY`)**:
    *   Mô tả liên kết tham chiếu logic giữa bảng con và bảng cha.
    *   Cú pháp: `FOREIGN KEY (col_fk) REFERENCES parent_table(col_pk) [ON UPDATE option] [ON DELETE option]`
    *   Các tùy chọn hành vi (`options`):
        *   `CASCADE`: Xóa/Cập nhật lan truyền đồng bộ từ cha xuống con.
        *   `RESTRICT` hoặc `NO ACTION` (Mặc định): Chặn đứng và báo lỗi thao tác trên dòng cha nếu có dòng con đang liên kết.
        *   `SET NULL`: Đặt giá trị khóa ngoại ở dòng con thành `NULL` khi dòng cha tương ứng bị xóa/sửa.
*   **Giá trị mặc định (`DEFAULT`)**: Gán một giá trị xác định sẵn cho cột khi câu lệnh `INSERT` không cung cấp giá trị cho cột đó.

#### 2.4. Sửa đổi lược đồ bảng (`ALTER TABLE`)
*   **Thêm cột mới**: 
    ```sql
    ALTER TABLE table_name ADD COLUMN column_name datatype [NOT NULL] [DEFAULT value];
    ```
*   **Xóa cột hiện có**: 
    ```sql
    ALTER TABLE table_name DROP COLUMN column_name;
    ```
*   **Sửa kiểu dữ liệu cột**: 
    ```sql
    ALTER TABLE table_name CHANGE COLUMN column_name datatype;
    ```
*   **Thêm ràng buộc mới**: 
    ```sql
    ALTER TABLE table_name ADD CONSTRAINT constraint_name constraint_type_clause;
    ```
*   **Xóa ràng buộc hiện có**: 
    ```sql
    ALTER TABLE table_name DROP CONSTRAINT constraint_name;
    ```

#### 2.5. Xóa bảng khỏi cơ sở dữ liệu (`DROP TABLE`)
*   Cú pháp: `DROP TABLE table_name [CASCADE | RESTRICT];`
    *   `CASCADE`: Xóa bảng đồng thời tự động xóa mọi đối tượng phụ thuộc (ví dụ như các ràng buộc khóa ngoại trỏ tới bảng này).
    *   `RESTRICT` (Mặc định): Từ chối xóa bảng nếu có bất kỳ đối tượng nào khác phụ thuộc vào nó.

---

### 3. Ngôn ngữ thao tác dữ liệu (DML)

#### 3.1. Thêm mới dữ liệu (`INSERT`)
*   Cú pháp chèn thủ công: 
    ```sql
    INSERT INTO table_name [(col1, col2, ...)] VALUES (val1, val2, ...);
    ```
*   Cú pháp chèn từ kết quả truy vấn: 
    ```sql
    INSERT INTO table_name [(col1, col2, ...)] SELECT ...;
    ```

#### 3.2. Sửa đổi dữ liệu (`UPDATE`)
*   Cú pháp: 
    ```sql
    UPDATE table_name SET col1 = val1, col2 = val2, ... [WHERE condition];
    ```

#### 3.3. Xóa dữ liệu (`DELETE`)
*   Cú pháp: 
    ```sql
    DELETE FROM table_name [WHERE condition];
    ```

#### 3.4. Truy vấn dữ liệu cơ bản (`SELECT`)
*   Cú pháp đơn giản: 
    ```sql
    SELECT col1 AS alias1, col2 AS alias2, ... FROM table_name WHERE condition;
    ```
*   **Logic vận hành (Operational Semantics)**: 
    Biến bộ dữ liệu chạy qua từng bộ của quan hệ trong mệnh đề `FROM`. Nếu bộ thỏa mãn điều kiện trong mệnh đề `WHERE` (giá trị logic trả về là `TRUE`), hệ thống sẽ tính toán và lấy ra các cột tương ứng định nghĩa ở mệnh đề `SELECT`.

#### 3.5. Biểu thức điều kiện trong `WHERE`
*   **Phép so sánh**: `=`, `!=`, `<>`, `<`, `>`, `<=`, `>=`, `IS NULL`, `IS NOT NULL`.
*   **Phép toán logic**: `AND`, `OR`, `NOT`.
*   **Toán tử khác**:
    *   `col BETWEEN val1 AND val2`: Kiểm tra giá trị nằm trong đoạn $[val1, val2]$.
    *   `col IN (val1, val2, ...)`: Kiểm tra thuộc danh sách các giá trị.
    *   `col LIKE pattern`: Khớp mẫu chuỗi. Ký hiệu `%` thay cho chuỗi ký tự bất kỳ; ký hiệu `_` thay cho đúng một ký tự bất kỳ.
        *   Để tìm ký tự đặc biệt `'`, `%`, `_` trong chuỗi, sử dụng nháy kép hai lần (`''`) hoặc ký tự thoát `ESCAPE` (ví dụ: `name LIKE 'x%%' ESCAPE 'x'`).

#### 3.6. Logic 3 giá trị (Three-valued Logic) với NULL
*   Các phép toán số học với `NULL` (`+`, `-`, `*`, `/`) luôn trả về kết quả là `NULL`.
*   Các phép toán so sánh với `NULL` luôn trả về giá trị logic là **`UNKNOWN`** (Chưa biết). Do đó, để so sánh với NULL phải dùng toán tử chuyên dụng `IS NULL` hoặc `IS NOT NULL`.
*   Bảng chân trị logic 3 giá trị: TRUE (1), FALSE (0), UNKNOWN (1/2).
    *   `AND` hoạt động tương đương phép $\text{MIN}$.
    *   `OR` hoạt động tương đương phép $\text{MAX}$.
    *   `NOT(x)` hoạt động tương đương phép toán $1 - x$.
*   **Quy tắc lọc dữ liệu của WHERE**: Chỉ những dòng dữ liệu có biểu thức điều kiện trả về giá trị logic **`TRUE`** mới được trả về trong kết quả truy vấn. Các dòng có kết quả `FALSE` hoặc `UNKNOWN` sẽ bị loại bỏ hoàn toàn.
