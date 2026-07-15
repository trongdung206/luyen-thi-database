# Tóm Tắt Kiến Thức & Sơ Đồ Tư Duy - Slide 06: Constraints and Triggers

## I. Tóm Tắt Lý Thuyết Cốt Lõi

### 1. Khái Niệm Về Ràng Buộc Toàn Vẹn (Constraints)
*   **Định nghĩa:** Ràng buộc là các quy tắc được áp đặt lên các cột dữ liệu của một bảng nhằm đảm bảo tính đúng đắn, nhất quán và toàn vẹn của dữ liệu trong CSDL.
*   **Phân loại cấp độ:** 
    *   *Cấp độ cột (Column level):* Áp dụng trực tiếp cho một cột cụ thể khi khai báo cột đó.
    *   *Cấp độ bảng (Table level):* Khai báo độc lập trong định nghĩa bảng, có thể liên quan đến nhiều cột.

### 2. Phân Biệt PRIMARY KEY và UNIQUE

| Đặc điểm so sánh | Khóa chính (PRIMARY KEY) | Khóa duy nhất (UNIQUE) |
| :--- | :--- | :--- |
| **Số lượng trên một bảng** | Chỉ cho phép khai báo **duy nhất 1** PRIMARY KEY trên mỗi bảng. | Có thể khai báo **nhiều** khóa UNIQUE trên cùng một bảng. |
| **Chấp nhận giá trị NULL** | **Không cho phép** NULL (bắt buộc phải là `NOT NULL`). | **Cho phép** chứa giá trị NULL (tùy thuộc vào DBMS, có thể chứa một hoặc nhiều giá trị NULL). |
| **Chỉ mục mặc định** | Tự động tạo chỉ mục vật lý dạng **Clustered Index** (Chỉ mục cụm). | Tự động tạo chỉ mục vật lý dạng **Non-Clustered Index** (Chỉ mục không cụm). |
| **Mục đích thiết kế** | Thực thi **Tính toàn vẹn thực thể** (Entity Integrity) để định danh duy nhất mỗi bản ghi. | Thực thi **Tính duy nhất của dữ liệu** (Unique Data) cho các cột phụ (như Email, Số CCCD). |
| **Số lượng cột tham gia** | Có thể định nghĩa trên một hoặc nhiều cột kết hợp (Khóa phức hợp). | Có thể định nghĩa trên một hoặc nhiều cột kết hợp. |
| **Được tham chiếu bởi Khóa ngoại** | **Có**, thường xuyên được tham chiếu bởi các khóa ngoại ở bảng khác. | **Có**, hoàn toàn có thể được tham chiếu bởi khóa ngoại. |

### 3. Ràng Buộc Tham Chiếu (FOREIGN KEY) và Các Chính Sách Hành Vi
Khóa ngoại dùng để duy trì **Tính toàn vẹn tham chiếu** (Referential Integrity) giữa bảng cha (được tham chiếu) và bảng con (tham chiếu). 
*   **Quy tắc:** Thuộc tính ở bảng cha được khóa ngoại tham chiếu đến bắt buộc phải là PRIMARY KEY hoặc UNIQUE.
*   **Các hành vi thực thi khi sửa đổi bảng cha:**
    *   *Khi INSERT hoặc UPDATE ở bảng con:* Nếu giá trị khóa ngoại mới nhập không tồn tại ở bảng cha $\rightarrow$ **Reject** (Từ chối).
    *   *Khi DELETE hoặc UPDATE ở bảng cha (xóa/sửa một giá trị đang được tham chiếu bởi bảng con):* DBMS cho phép cấu hình 4 chính sách xử lý:
        1.  **Restrict / No Action (Mặc định):** Từ chối thao tác xóa hoặc cập nhật ở bảng cha nếu có bất kỳ bản ghi nào ở bảng con đang tham chiếu tới giá trị đó.
        2.  **Cascade (Lan truyền):** Tự động thực hiện thay đổi tương ứng trên bảng con. Nếu xóa bản ghi cha $\rightarrow$ xóa tất cả bản ghi con liên quan. Nếu cập nhật khóa ở bảng cha $\rightarrow$ cập nhật khóa tương ứng ở bảng con.
        3.  **Set NULL:** Tự động gán giá trị NULL cho cột khóa ngoại ở bảng con khi bản ghi cha tương ứng bị xóa hoặc cập nhật.
        4.  **Set Default (Đặt mặc định):** Tự động gán giá trị mặc định đã thiết lập trước cho cột khóa ngoại ở bảng con.

### 4. Ràng Buộc Kiểm Tra (CHECK Constraints)

#### 4.1. Ràng Buộc Dựa Trên Thuộc Tính (Attribute-based Checks)
*   **Đặc điểm:** Khai báo trực tiếp tại cột dữ liệu bằng từ khóa `CHECK(<condition>)`. Điều kiện chỉ được chứa thuộc tính của chính cột đó (nếu muốn tham chiếu thuộc tính khác hay bảng khác thì bắt buộc phải viết subquery).
*   **Thời điểm kiểm tra (Timing):** Chỉ được kích hoạt và kiểm tra khi có hành vi **INSERT** hoặc **UPDATE** trực tiếp trên thuộc tính đó.
*   *Lưu ý quan trọng:* Nếu điều kiện check có chứa subquery sang bảng khác (ví dụ: kiểm tra mã lớp tồn tại ở bảng lớp), khi ta xóa lớp ở bảng lớp $\rightarrow$ DBMS sẽ **không** kiểm tra lại ràng buộc này ở bảng sinh viên (vì không có hành vi insert/update sinh viên), dẫn đến nguy cơ mất an toàn dữ liệu.

#### 4.2. Ràng Buộc Dựa Trên Bản Ghi (Tuple-based Checks)
*   **Đặc điểm:** Khai báo độc lập như một phần tử của lược đồ bảng. Điều kiện có thể chứa nhiều thuộc tính khác nhau trong cùng một bản ghi (tuple).
*   **Thời điểm kiểm tra (Timing):** Chỉ được kiểm tra khi có hành vi **INSERT** một bản ghi mới hoặc **UPDATE** một bản ghi hiện tại của bảng đó.
*   *Ví dụ:* `CONSTRAINT grade_chk_toScore CHECK (to_score > from_score)`.

### 5. Ràng Buộc Toàn Vẹn Cơ Sở Dữ Liệu (Assertions)
*   **Định nghĩa:** Là ràng buộc ở mức lược đồ cơ sở dữ liệu (Database-schema level), tồn tại độc lập với các bảng hay khung nhìn.
*   **Cú pháp:** 
    ```sql
    CREATE ASSERTION <assertion_name> CHECK (<condition>);
    DROP ASSERTION <assertion_name>;
    ```
*   **Đặc trưng:** Điều kiện có thể là bất kỳ biểu thức logic SQL nào và có thể tham chiếu tới bất kỳ bảng hoặc thuộc tính nào trong toàn bộ CSDL.
*   **Thời điểm kiểm tra:** Về mặt lý thuyết, DBMS phải kiểm tra tính hợp lệ của Assertion sau mỗi thao tác sửa đổi (INSERT/UPDATE/DELETE) trên bất kỳ bảng nào có liên quan trong CSDL.
*   *Hạn chế thực tế:* Do chi phí kiểm tra quá lớn và cực kỳ khó tối ưu hóa hiệu năng, hầu hết các hệ quản trị CSDL thương mại (như Oracle, SQL Server, MySQL) đều không hỗ trợ Assertion đầy đủ.

### 6. Trình Kích Hoạt (Triggers)

#### 6.1. Định Nghĩa & Động Cơ
*   **Trigger** là một thủ tục SQL được lưu trữ và quản lý bởi DBMS, tự động kích hoạt (fire) một hành động khi có một sự kiện sửa đổi dữ liệu (INSERT, DELETE, UPDATE) xảy ra trên một bảng cụ thể.
*   *Động cơ sử dụng:* Ràng buộc CHECK và FOREIGN KEY có tính năng kiểm tra cố định tại các thời điểm nhất định nhưng không đủ mạnh mẽ để kiểm soát các nghiệp vụ phức tạp. Assertion mạnh mẽ nhưng chi phí kiểm tra quá cao và không được hỗ trợ. Trigger là giải pháp cân bằng, giúp lập trình viên tự quyết định khi nào kiểm tra điều kiện và thực hiện hành động gì.

#### 6.2. Quy Tắc ECA (Event - Condition - Action)
Cấu trúc hoạt động của Trigger tuân theo mô hình ECA:
1.  **Event (Sự kiện):** Sự kiện kích hoạt trigger, gồm: `INSERT`, `DELETE`, `UPDATE` (hoặc `UPDATE OF <attribute>`) trên một bảng cụ thể. Sự kiện có thể xảy ra ở các thời điểm: `BEFORE` (trước khi thay đổi đĩa), `AFTER` (sau khi thay đổi đĩa) hoặc `INSTEAD OF` (thay thế cho thao tác gốc - chỉ dùng cho Views).
2.  **Condition (Điều kiện):** Biểu thức logic đặt trong mệnh đề `WHEN (<condition>)`. Chỉ khi điều kiện này trả về TRUE, hành động mới được thực hiện.
3.  **Action (Hành động):** Khối lệnh lập trình thủ tục (SQL kết hợp với PL/SQL, PL/pgSQL, T-SQL...) nằm trong khối `BEGIN...END`.

#### 6.3. Phân Loại Trigger
*   **Trigger cấp dòng (Row-level trigger):**
    *   Được định nghĩa bằng từ khóa `FOR EACH ROW`.
    *   Trigger sẽ thực thi **lặp lại cho từng dòng** dữ liệu bị tác động bởi câu lệnh SQL. Nếu câu lệnh cập nhật 100 dòng, trigger cấp dòng sẽ chạy 100 lần.
*   **Trigger cấp câu lệnh (Statement-level trigger):**
    *   Được khai báo không có `FOR EACH ROW` (hoặc dùng `FOR EACH STATEMENT`).
    *   Trigger chỉ thực thi **đúng 1 lần duy nhất** cho toàn bộ câu lệnh SQL phát ra, bất kể câu lệnh đó tác động lên bao nhiêu dòng dữ liệu (thậm chí tác động lên 0 dòng).

#### 6.4. Các Biến Đặc Biệt OLD và NEW
DBMS cung cấp các biến giả lập để tham chiếu dữ liệu trước và sau sự kiện:
*   `NEW`: Đại diện cho trạng thái dòng dữ liệu mới (được chèn vào hoặc sau khi sửa). Chỉ khả dụng trong sự kiện **INSERT** và **UPDATE**.
*   `OLD`: Đại diện cho trạng thái dòng dữ liệu cũ (bị xóa đi hoặc trước khi sửa). Chỉ khả dụng trong sự kiện **DELETE** và **UPDATE**.

*Cú pháp truy cập:*
*   *SQL Chuẩn:* `REFERENCING NEW ROW AS nnn`
*   *Oracle:* `:NEW.<tên_cột>` và `:OLD.<tên_cột>`
*   *PostgreSQL:* `NEW.<tên_cột>` và `OLD.<tên_cột>`

#### 6.5. Hướng Dẫn Thiết Kế Trigger Hiệu Quả (Guidelines)
*   **Không lạm dụng:** Không viết trigger để thực hiện các chức năng mà CSDL đã hỗ trợ sẵn bằng ràng buộc (như kiểm tra dữ liệu bằng CHECK constraint hay FOREIGN KEY). Ràng buộc tích hợp chạy nhanh hơn trigger rất nhiều.
*   **Chỉ dùng cho hoạt động toàn cục:** Sử dụng trigger cho các nghiệp vụ kiểm soát mang tính hệ thống, độc lập với ứng dụng hay người dùng cuối.
*   **Tránh đệ quy:** Tuyệt đối không tạo ra các trigger đệ quy trực tiếp hoặc gián tiếp (ví dụ: trigger UPDATE bảng A lại phát ra lệnh UPDATE chính bảng A, tạo thành vòng lặp vô hạn).
*   **Judiciously:** Sử dụng trigger mức Database (trên sự kiện LOGON, LOGOFF, SERVER ERROR) hết sức cẩn thận vì chúng chạy cho tất cả người dùng và mọi lúc, dễ gây nghẽn máy chủ.

---

## II. Sơ Đồ Tư Duy (Mindmap)

```mermaid
graph TD
    %% Node gốc
    Root["Constraints & Triggers (Slide 06)"] --> Constraints["1. Ràng Buộc (Constraints)"]
    Root --> Triggers["2. Trình Kích Hoạt (Triggers)"]

    %% Nhánh Constraints
    Constraints --> KeyConst["Keys: Primary Key vs Unique"]
    KeyConst --> PK["PRIMARY KEY: Duy nhất 1/bảng, NOT NULL, Clustered Index"]
    KeyConst --> UQ["UNIQUE: Nhiều/bảng, Cho phép NULL, Non-Clustered Index"]

    Constraints --> FKConst["Khóa ngoại (FOREIGN KEY)"]
    FKConst --> FK_Rules["Tham chiếu đến PK/UNIQUE ở bảng cha"]
    FKConst --> FK_Policies["Hành vi ON DELETE / ON UPDATE"]
    FK_Policies --> FK_Act1["Restrict / No Action: Từ chối thao tác (Mặc định)"]
    FK_Policies --> FK_Act2["Cascade: Lan truyền thay đổi xuống bảng con"]
    FK_Policies --> FK_Act3["Set NULL: Gán giá trị khóa ngoại thành NULL"]

    Constraints --> CheckConst["Ràng buộc CHECK"]
    CheckConst --> AttCheck["Attribute-based: Đặt ở cột, timing khi insert/update cột"]
    CheckConst --> TupleCheck["Tuple-based: Đặt ở bảng, timing khi insert/update dòng"]

    Constraints --> AssertionConst["Khẳng định (Assertions)"]
    AssertionConst --> Ass_Def["CREATE ASSERTION <name> CHECK (cond)"]
    AssertionConst --> Ass_Time["Timing: Kiểm tra sau mỗi thay đổi CSDL -> Kém hiệu năng"]

    %% Nhánh Triggers
    Triggers --> Motivate["Động cơ: Kiểm soát linh hoạt hơn CHECK, hiệu năng hơn Assertion"]
    Triggers --> ECA["Quy tắc ECA (Event-Condition-Action)"]
    ECA --> T_Event["Event: BEFORE / AFTER / INSTEAD OF (View) + INSERT/UPDATE/DELETE"]
    ECA --> T_Cond["Condition: Mệnh đề WHEN (SQL Boolean)"]
    ECA --> T_Action["Action: Khối lệnh BEGIN...END (PL/SQL, PG/SQL...)"]

    Triggers --> T_Levels["Phân loại Trigger"]
    T_Levels --> RowLevel["Row-level: FOR EACH ROW, chạy N lần cho N dòng thay đổi"]
    T_Levels --> StmtLevel["Statement-level: Chạy 1 lần duy nhất cho cả câu lệnh SQL"]

    Triggers --> T_Variables["Biến OLD và NEW"]
    T_Variables --> InsertVar["INSERT: Chỉ có NEW"]
    T_Variables --> DeleteVar["DELETE: Chỉ có OLD"]
    T_Variables --> UpdateVar["UPDATE: Có cả OLD và NEW"]

    Triggers --> T_Guides["Guidelines thiết kế"]
    T_Guides --> G1["Không trùng lặp tính năng của Ràng buộc"]
    T_Guides --> G2["Tránh trigger đệ quy gây vòng lặp vô hạn"]
    T_Guides --> G3["Judiciously: Hạn chế trigger mức Database"]
```
