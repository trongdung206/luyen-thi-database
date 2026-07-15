# Ngân Hàng Câu Hỏi Trắc Nghiệm - Slide 06: Constraints and Triggers

Bộ tài liệu này chứa ngân hàng câu hỏi trắc nghiệm bám sát nội dung lý thuyết của Slide 06. Bộ câu hỏi được phân bổ theo các đợt tương ứng với các mức độ nhận thức.

---

## ĐỢT 1: CÂU HỎI MỨC ĐỘ NHẬN BIẾT (CÂU 1 ĐẾN 50)

### PHẦN 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 1 ĐẾN 30

**Câu 1.** Ràng buộc (Constraints) trong cơ sở dữ liệu được định nghĩa là gì?
A. Các quy trình phần mềm dùng để mã hóa dữ liệu.
B. Các quy tắc được áp đặt lên các cột dữ liệu của một bảng để đảm bảo tính toàn vẹn.
C. Các ngôn ngữ truy vấn dùng để hiển thị dữ liệu ra màn hình.
D. Các thiết bị lưu trữ vật lý của hệ thống CSDL.
*   **Đáp án:** B
*   **Giải thích:** Slide 06 định nghĩa: *"Constraints are the rules enforced on the data columns of a table."* Ràng buộc có thể khai báo ở cấp độ cột hoặc cấp độ bảng.

**Câu 2.** Ràng buộc khóa chính (PRIMARY KEY) thực thi mục đích nào sau đây?
A. Thực thi tính toàn vẹn thực thể (Entity Integrity).
B. Thực thi bảo mật người dùng.
C. Thực thi việc tự động sao lưu dữ liệu.
D. Tự động tính toán các giá trị trung bình trên bảng.
*   **Đáp án:** A
*   **Giải thích:** Bảng so sánh PRIMARY KEY vs UNIQUE ở Slide 06 chỉ rõ mục đích (Purpose) của PRIMARY KEY là: *"Enforce Entity Integrity"* (Thực thi tính toàn vẹn thực thể).

**Câu 3.** Ràng buộc UNIQUE thực thi mục đích nào sau đây?
A. Thực thi tính toàn vẹn tham chiếu.
B. Đảm bảo dữ liệu trong cột không trùng lặp (Enforce Unique Data).
C. Tự động tăng giá trị của cột lên 1.
D. Ngăn cấm mọi hành vi truy cập của người dùng.
*   **Đáp án:** B
*   **Giải thích:** Bảng so sánh ở Slide 06 chỉ rõ mục đích của UNIQUE key là: *"Enforce Unique Data"* (Đảm bảo dữ liệu duy nhất/không trùng lặp).

**Câu 4.** Một bảng trong hệ cơ sở dữ liệu quan hệ có thể có tối đa bao nhiêu khóa chính (PRIMARY KEY)?
A. Không giới hạn.
B. Tối đa 2 khóa.
C. Tối đa 1 khóa.
D. Tối đa 5 khóa.
*   **Đáp án:** C
*   **Giải thích:** Một bảng dữ liệu chỉ được phép định nghĩa duy nhất một khóa chính (PRIMARY KEY).

**Câu 5.** Một bảng trong hệ cơ sở dữ liệu quan hệ có thể có tối đa bao nhiêu ràng buộc UNIQUE?
A. Tối đa 1 ràng buộc.
B. Tối đa 2 ràng buộc.
C. Không giới hạn (Multiple).
D. Không cho phép định nghĩa UNIQUE nếu đã có khóa chính.
*   **Đáp án:** C
*   **Giải thích:** Bảng so sánh ở Slide 06 ghi nhận số lượng UNIQUE định nghĩa trên bảng là *"Multiple"* (Nhiều/Không giới hạn).

**Câu 6.** Chỉ mục mặc định (Default index) được DBMS tự động tạo ra cho cột khóa chính (PRIMARY KEY) là gì?
A. CLUSTERED INDEX (Chỉ mục cụm).
B. NON-CLUSTERED INDEX (Chỉ mục không cụm).
C. HASH INDEX (Chỉ mục băm).
D. B-TREE INDEX không cụm.
*   **Đáp án:** A
*   **Giải thích:** Theo bảng so sánh ở Slide 06, mặc định chỉ mục tạo ra cho PRIMARY KEY là *"CLUSTERED"* index.

**Câu 7.** Chỉ mục mặc định (Default index) được DBMS tự động tạo ra cho thuộc tính UNIQUE là gì?
A. CLUSTERED INDEX.
B. NON-CLUSTERED INDEX (Chỉ mục không cụm).
C. BITMAP INDEX.
D. Không có chỉ mục nào được tạo ra.
*   **Đáp án:** B
*   **Giải thích:** Theo bảng so sánh ở Slide 06, mặc định chỉ mục tạo ra cho cột UNIQUE là *"NON-CLUSTERED"* index.

**Câu 8.** Cột được khai báo là PRIMARY KEY có cho phép chứa giá trị NULL không?
A. Có, cho phép nhiều giá trị NULL.
B. Có, nhưng chỉ được phép chứa duy nhất một giá trị NULL.
C. Không chấp nhận giá trị NULL (No).
D. Chỉ cho phép NULL nếu cột đó là khóa phức hợp.
*   **Đáp án:** C
*   **Giải thích:** Khóa chính không bao giờ chấp nhận giá trị NULL để đảm bảo tính định danh thực thể. Bảng so sánh ghi nhận: *"Null columns allowed: No"*.

**Câu 9.** Cột được khai báo là UNIQUE (và không có ràng buộc NOT NULL kèm theo) có cho phép chứa giá trị NULL không?
A. Không cho phép chứa bất kỳ giá trị NULL nào.
B. Có cho phép chứa giá trị NULL (Yes).
C. Chỉ cho phép NULL nếu đó là cột kiểu số.
D. Chỉ cho phép NULL trong hệ quản trị Oracle.
*   **Đáp án:** B
*   **Giải thích:** Cột UNIQUE cho phép chứa giá trị NULL nếu không có ràng buộc NOT NULL đi kèm. Bảng so sánh ghi nhận: *"Null columns allowed: Yes"*.

**Câu 10.** Ràng buộc nào sau đây dùng để thực thi tính toàn vẹn tham chiếu (Referential Integrity)?
A. PRIMARY KEY.
B. CHECK.
C. FOREIGN KEY.
D. UNIQUE.
*   **Đáp án:** C
*   **Giải thích:** Khóa ngoại (FOREIGN KEY) hay ràng buộc tham chiếu (*referential-integrity*) được sử dụng để liên kết và đảm bảo tính toàn vẹn tham chiếu giữa hai bảng dữ liệu.

**Câu 11.** Khi khai báo khóa ngoại (FOREIGN KEY), thuộc tính được tham chiếu ở bảng cha bắt buộc phải được khai báo là ràng buộc nào?
A. Bắt buộc phải là FOREIGN KEY ở bảng khác.
B. Bắt buộc phải là PRIMARY KEY hoặc UNIQUE.
C. Chỉ cần là cột có kiểu dữ liệu số.
D. Bắt buộc phải có ràng buộc CHECK.
*   **Đáp án:** B
*   **Giải thích:** Slide 06 nêu rõ quy tắc: *"Referenced attributes must be declared PRIMARY KEY or UNIQUE"*.

**Câu 12.** Từ khóa nào được sử dụng trong khai báo khóa ngoại để thiết lập liên kết tham chiếu?
A. UNIQUE.
B. CHECK.
C. REFERENCES.
D. CONSTRAINT.
*   **Đáp án:** C
*   **Giải thích:** Khai báo khóa ngoại sử dụng từ khóa `REFERENCES` để chỉ ra bảng và cột được tham chiếu.

**Câu 13.** Chính sách hành vi khóa ngoại nào sẽ tự động xóa các bản ghi liên quan ở bảng con khi bản ghi cha tương ứng bị xóa?
A. RESTRICT.
B. SET NULL.
C. CASCADE.
D. NO ACTION.
*   **Đáp án:** C
*   **Giải thích:** Chính sách `CASCADE` (lan truyền) sẽ tự động thực hiện hành vi tương ứng (xóa/sửa) xuống bảng con: *"make the same changes in student"*.

**Câu 14.** Chính sách hành vi khóa ngoại nào sẽ tự động gán giá trị NULL cho cột khóa ngoại ở bảng con khi bản ghi cha tương ứng bị xóa?
A. CASCADE.
B. SET NULL.
C. RESTRICT.
D. SET DEFAULT.
*   **Đáp án:** B
*   **Giải thích:** Chính sách `SET NULL` tự động đổi giá trị cột khóa ngoại ở bảng con thành NULL khi bản ghi ở bảng cha bị xóa: *"change clazz_id in student to NULL"*.

**Câu 15.** Hành vi mặc định (Default policy) của DBMS khi người dùng cố gắng xóa một bản ghi cha đang được tham chiếu bởi bảng con là gì?
A. Tự động xóa bảng con.
B. Tự động đổi giá trị thành NULL ở bảng con.
C. Từ chối thao tác sửa đổi/xóa (Reject the modification).
D. Tự động tắt máy chủ CSDL.
*   **Đáp án:** C
*   **Giải thích:** Theo Slide 06, hành vi mặc định khi xóa/cập nhật khóa bảng cha đang được tham chiếu là: *"Default: reject the modification"*.

**Câu 16.** Ràng buộc kiểm tra giá trị của một thuộc tính đơn lẻ bằng từ khóa CHECK trực tiếp tại khai báo cột được gọi là gì?
A. Ràng buộc dựa trên bản ghi (Tuple-based check).
B. Ràng buộc dựa trên thuộc tính (Attribute-based check).
C. Khẳng định (Assertion).
D. Trình kích hoạt (Trigger).
*   **Đáp án:** B
*   **Giải thích:** Attribute-based check là ràng buộc kiểm tra trên giá trị của một thuộc tính cụ thể: *"Constraints on the value of a particular attribute"*.

**Câu 17.** Ràng buộc kiểm tra dựa trên thuộc tính (Attribute-based check) được kích hoạt và kiểm tra tại thời điểm nào?
A. Mỗi khi có thao tác DELETE trên bảng đó.
B. Chỉ khi giá trị của thuộc tính đó được INSERT hoặc UPDATE.
C. Sau mỗi phút chạy ngầm.
D. Khi người dùng mở phần mềm CSDL.
*   **Đáp án:** B
*   **Giải thích:** Slide 06 nêu rõ thời điểm kiểm tra (Timing of checks) của Attribute-based check: *"Only when a value for that attribute is inserted or updated"*.

**Câu 18.** Ràng buộc kiểm tra được khai báo độc lập như một phần tử của lược đồ bảng và có khả năng tham chiếu nhiều cột trong cùng một dòng dữ liệu được gọi là gì?
A. Attribute-based check.
B. Tuple-based check.
C. Assertion.
D. Database Trigger.
*   **Đáp án:** B
*   **Giải thích:** Tuple-based check là ràng buộc trên một dòng dữ liệu, điều kiện có thể tham chiếu đến bất kỳ thuộc tính nào của quan hệ đó: *"The condition may refer to any attribute of the relation"*.

**Câu 19.** Ràng buộc kiểm tra mức cơ sở dữ liệu, tồn tại độc lập với bảng và có thể tham chiếu đến bất kỳ quan hệ nào được gọi là gì?
A. Attribute-based check.
B. Tuple-based check.
C. Khẳng định (Assertion).
D. Foreign key.
*   **Đáp án:** C
*   **Giải thích:** Assertion là các phần tử mức lược đồ CSDL, dùng để khai báo ràng buộc chung trên toàn bộ CSDL: *"Database-schema elements, like relations or views"*.

**Câu 20.** Cú pháp để tạo một khẳng định (Assertion) mới là gì?
A. CREATE TRIGGER <name> CHECK (<condition>);
B. CREATE ASSERTION <name> CHECK (<condition>);
C. ALTER TABLE ADD CHECK (<condition>);
D. CREATE CHECK CONSTRAINT <name>;
*   **Đáp án:** B
*   **Giải thích:** Slide 06 cung cấp cú pháp khai báo Assertion: *"CREATE ASSERTION <name> CHECK (<condition>);"*.

**Câu 21.** Trình kích hoạt (Trigger) trong cơ sở dữ liệu là gì?
A. Một bảng dữ liệu ảo dùng để hiển thị thông tin.
B. Một thủ tục SQL tự động thực thi hành động khi có một sự kiện sửa đổi dữ liệu xảy ra trên bảng.
C. Một chỉ mục dùng để tăng tốc độ tìm kiếm.
D. Một công cụ phần cứng dùng để kích hoạt nguồn máy chủ.
*   **Đáp án:** B
*   **Giải thích:** Slide 06 định nghĩa: *"A trigger is a SQL procedure that initiates an action... when an event (INSERT, DELETE or UPDATE) occurs."*

**Câu 22.** Trigger được lưu trữ và quản lý bởi đối tượng nào trong hệ thống?
A. Trình duyệt web của người dùng.
B. Hệ quản trị cơ sở dữ liệu (DBMS).
C. Chương trình ứng dụng phía Client.
D. Hệ điều hành của máy tính cá nhân.
*   **Đáp án:** B
*   **Giải thích:** Triggers được lưu trữ và quản lý trực tiếp bởi DBMS: *"They are stored in and managed by the DBMS"*.

**Câu 23.** Quy tắc ECA trong định nghĩa Trigger viết tắt của cụm từ nào?
A. Entry - Control - Access.
B. Event - Condition - Action.
C. Entity - Constraint - Assertion.
D. Error - Check - Alert.
*   **Đáp án:** B
*   **Giải thích:** Triggers còn được gọi là quy tắc ECA: *"Called also ECA rules (Event-Condition-Action)"*.

**Câu 24.** Sự kiện (Event) nào sau đây KHÔNG thuộc các sự kiện kích hoạt Trigger trên bảng dữ liệu?
A. INSERT.
B. DELETE.
C. UPDATE.
D. SELECT.
*   **Đáp án:** D
*   **Giải thích:** Trigger chỉ được kích hoạt bởi các sự kiện sửa đổi dữ liệu (database modification) bao gồm: INSERT, DELETE, UPDATE. Truy vấn SELECT không kích hoạt trigger.

**Câu 25.** Điều kiện (Condition) trong Trigger được khai báo thông qua mệnh đề nào?
A. WHERE.
B. WHEN.
C. HAVING.
D. CHECK.
*   **Đáp án:** B
*   **Giải thích:** Điều kiện của trigger được khai báo trong mệnh đề `WHEN (<condition>)`: *"Condition: Any SQL Boolean-valued expression, WHEN(<condition>)"*.

**Câu 26.** Cụm từ khóa nào được sử dụng để phân biệt Trigger cấp dòng (Row-level trigger) trong cú pháp khai báo?
A. FOR EACH STATEMENT.
B. FOR EACH ROW.
C. REFERENCING NEW TUPLE.
D. ON UPDATE CASCADE.
*   **Đáp án:** B
*   **Giải thích:** Trigger cấp dòng được chỉ định bằng tùy chọn: *"FOR EACH ROW"*.

**Câu 27.** Trigger cấp câu lệnh (Statement-level trigger) thực thi bao nhiêu lần cho một câu lệnh SQL tác động lên nhiều dòng dữ liệu?
A. Thực thi N lần ứng với N dòng bị tác động.
B. Thực thi đúng 1 lần duy nhất cho toàn bộ câu lệnh SQL (once for a SQL statement).
C. Không thực thi nếu có nhiều hơn 1 dòng bị thay đổi.
D. Thực thi liên tục cho đến khi người dùng tắt ứng dụng.
*   **Đáp án:** B
*   **Giải thích:** Statement-level trigger chạy đúng 1 lần cho cả câu lệnh SQL: *"Trigger execute once for a SQL statement, regardless how many tuples are modified"*.

**Câu 28.** Biến đặc biệt nào đại diện cho giá trị của dòng dữ liệu mới được thêm vào hoặc giá trị sau khi sửa đổi?
A. OLD.
B. NEW.
C. CURRENT.
D. RECENT.
*   **Đáp án:** B
*   **Giải thích:** Sự kiện INSERT và UPDATE ngụ ý dòng dữ liệu mới, được tham chiếu bằng biến `NEW`: *"INSERT statements imply a new tuple..."*.

**Câu 29.** Biến đặc biệt nào đại diện cho giá trị của dòng dữ liệu trước khi bị xóa hoặc trước khi sửa đổi?
A. OLD.
B. NEW.
C. PREVIOUS.
D. BEFORE.
*   **Đáp án:** A
*   **Giải thích:** Sự kiện DELETE và UPDATE ngụ ý dòng dữ liệu cũ, được tham chiếu bằng biến `OLD`: *"DELETE implies an old tuple..."*.

**Câu 30.** Cú pháp để xóa một Trigger ra khỏi cơ sở dữ liệu là gì?
A. REMOVE TRIGGER <trigger_name>;
B. DELETE TRIGGER <trigger_name>;
C. DROP TRIGGER <trigger_name>;
D. ALTER TABLE DROP TRIGGER <trigger_name>;
*   **Đáp án:** C
*   **Giải thích:** Slide 06 chỉ rõ cú pháp xóa trigger: *"DROP TRIGGER <trigger_name>;"*.

---

### PHẦN 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 31 ĐẾN 40

**Câu 31.** Theo Slide 06, các loại ràng buộc (Constraints) nào dưới đây được hỗ trợ trong cơ sở dữ liệu?
A. Ràng buộc khóa (Keys).
B. Ràng buộc khóa ngoại hay tính toàn vẹn tham chiếu (Foreign-key / referential-integrity).
C. Ràng buộc dựa trên giá trị của thuộc tính (Value-based/Attribute-based checks).
D. Ràng buộc dựa trên bản ghi (Tuple-based checks) và Khẳng định (Assertions).
*   **Đáp án:** A, B, C, D
*   **Giải thích:** Slide 06 liệt kê tất cả các loại ràng buộc bao gồm: Keys, Foreign-key, Value-based (Attribute-based) constraints, Tuple-based constraints, và Assertions.

**Câu 32.** Những đặc điểm nào dưới đây đúng khi nói về khóa chính (PRIMARY KEY)?
A. Mỗi bảng chỉ được phép có duy nhất 1 khóa chính.
B. Các cột tham gia khóa chính không được phép chứa giá trị NULL.
C. DBMS tự động tạo Clustered Index cho khóa chính.
D. Khóa chính có thể được tạo bởi sự kết hợp của nhiều cột.
*   **Đáp án:** A, B, C, D
*   **Giải thích:** Tất cả các phát biểu trên đều chính xác đối với ràng buộc PRIMARY KEY.

**Câu 33.** Những đặc điểm nào dưới đây đúng khi nói về khóa duy nhất (UNIQUE)?
A. Mỗi bảng có thể có nhiều khóa duy nhất.
B. Cột khóa duy nhất cho phép chứa giá trị NULL.
C. DBMS tự động tạo Clustered Index cho khóa duy nhất.
D. Khóa duy nhất có thể được tham chiếu bởi một ràng buộc khóa ngoại ở bảng khác.
*   **Đáp án:** A, B, D
*   **Giải thích:** UNIQUE key mặc định tạo chỉ mục Non-Clustered Index (không phải Clustered Index), nên C sai. A, B, D là các đặc điểm đúng của UNIQUE.

**Câu 34.** Khi định nghĩa một khóa ngoại (FOREIGN KEY) bằng từ khóa REFERENCES, ta có thể khai báo ở những vị trí nào?
A. Ngay sau định nghĩa của một thuộc tính đơn (sau kiểu dữ liệu).
B. Như một thành phần độc lập trong danh sách khai báo các cột của bảng (schema element).
C. Trong một tệp tin văn bản cấu hình ngoài hệ thống.
D. Định nghĩa trực tiếp trong ứng dụng Client.
*   **Đáp án:** A, B
*   **Giải thích:** Slide 06 nêu rõ 2 cách khai báo khóa ngoại: *"1. After an attribute... 2. As an element of the schema..."*. Nó không được khai báo ngoài hệ thống (C, D).

**Câu 35.** Khi xóa một dòng dữ liệu ở bảng cha (clazz), những chính sách hành vi nào dưới đây có thể được áp đặt cho bảng con (student) thông qua khóa ngoại?
A. Reject (Từ chối xóa - Mặc định).
B. Cascade (Xóa lan truyền dòng dữ liệu tương ứng ở bảng con).
C. Set NULL (Đặt giá trị khóa ngoại ở bảng con thành NULL).
D. Tự động tạo một lớp mới thay thế.
*   **Đáp án:** A, B, C
*   **Giải thích:** Các chính sách hành vi khóa ngoại khi xóa bản ghi cha bao gồm: Reject (mặc định), Cascade, Set NULL. Không có chính sách tự động tạo thực thể mới (D).

**Câu 36.** Những phát biểu nào sau đây đúng về thời điểm kiểm tra (Timing of checks) của các ràng buộc?
A. Attribute-based check chỉ được kiểm tra khi giá trị của thuộc tính đó được INSERT hoặc UPDATE.
B. Tuple-based check chỉ được kiểm tra khi dòng dữ liệu được INSERT hoặc UPDATE.
C. Assertion được kiểm tra sau mỗi lần có thao tác chỉnh sửa bất kỳ quan hệ nào liên quan trong CSDL.
D. Foreign Key chỉ được kiểm tra khi người dùng tắt CSDL.
*   **Đáp án:** A, B, C
*   **Giải thích:** A, B, C là các thời điểm kiểm tra đúng đắn của check constraints và Assertion. Khóa ngoại được kiểm tra khi thực hiện thao tác thay đổi dữ liệu có liên quan, không phải lúc tắt CSDL (D).

**Câu 37.** Thành phần nào dưới đây thuộc cấu trúc của một quy tắc ECA (Event-Condition-Action) trong Trigger?
A. Sự kiện sửa đổi CSDL kích hoạt trigger (Event).
B. Điều kiện biểu thức logic kiểm tra (Condition).
C. Hành động chứa các câu lệnh SQL thực thi (Action).
D. Khai báo chỉ mục Index.
*   **Đáp án:** A, B, C
*   **Giải thích:** ECA rules gồm: Event (Sự kiện), Condition (Điều kiện), và Action (Hành động). Chỉ mục Index không nằm trong mô hình ECA.

**Câu 38.** Những thời điểm kích hoạt nào dưới đây được hỗ trợ khi định nghĩa Trigger?
A. BEFORE (Trước khi thay đổi dữ liệu được thực thi xuống đĩa).
B. AFTER (Sau khi thay đổi dữ liệu được thực thi xuống đĩa).
C. INSTEAD OF (Thay thế cho câu lệnh gốc, chỉ áp dụng cho views).
D. WHILE (Kích hoạt liên tục khi điều kiện đúng).
*   **Đáp án:** A, B, C
*   **Giải thích:** Cú pháp Trigger định nghĩa các thời điểm kích hoạt bao gồm: `BEFORE`, `AFTER`, và `INSTEAD OF`. Không có thời điểm `WHILE`.

**Câu 39.** Đối với một Row-level trigger (Trigger cấp dòng), các biến OLD và NEW khả dụng trong những sự kiện nào?
A. Sự kiện INSERT: chỉ khả dụng biến NEW.
B. Sự kiện DELETE: chỉ khả dụng biến OLD.
C. Sự kiện UPDATE: khả dụng cả hai biến OLD và NEW.
D. Sự kiện SELECT: khả dụng cả hai biến OLD và NEW.
*   **Đáp án:** A, B, C
*   **Giải thích:** INSERT tạo dữ liệu mới (NEW). DELETE xóa dữ liệu cũ (OLD). UPDATE thay thế cũ bằng mới (cả OLD và NEW). SELECT không làm thay đổi dữ liệu nên không kích hoạt trigger (D sai).

**Câu 40.** Những khuyến nghị (Guidelines) nào dưới đây là đúng khi thiết kế Trigger hiệu quả?
A. Không tạo trigger thực hiện các kiểm tra dữ liệu nếu có thể làm bằng các ràng buộc (Constraints).
B. Tránh tạo ra các trigger đệ quy (vòng lặp vô hạn).
C. Sử dụng trigger trên toàn bộ cơ sở dữ liệu một cách hết sức thận trọng và khôn ngoan.
D. Luôn luôn viết trigger thay thế cho khóa chính của bảng.
*   **Đáp án:** A, B, C
*   **Giải thích:** A, B, C là các hướng dẫn thiết kế trigger hiệu quả ở Slide 06. Không nên dùng trigger để thay thế khóa chính vì khóa chính chạy nhanh và tối ưu hơn nhiều (D sai).

---

### PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 41 ĐẾN 50

**Câu 41.** Ràng buộc khóa chính (PRIMARY KEY) mặc định tạo chỉ mục dạng _____ Index.
*   **Đáp án:** Clustered (hoặc cụm)
*   **Giải thích:** Khóa chính mặc định thiết lập Clustered Index quyết định cấu trúc sắp xếp vật lý của dữ liệu trên đĩa.

**Câu 42.** Ràng buộc khóa duy nhất (UNIQUE) mặc định tạo chỉ mục dạng _____ Index.
*   **Đáp án:** Non-Clustered (hoặc không cụm)
*   **Giải thích:** Khóa UNIQUE mặc định thiết lập Non-Clustered Index làm cây chỉ mục tìm kiếm phụ trợ.

**Câu 43.** Khóa ngoại tham chiếu đến một cột ở bảng cha thì cột đó bắt buộc phải có ràng buộc là PRIMARY KEY hoặc _____ .
*   **Đáp án:** UNIQUE
*   **Giải thích:** Cột được tham chiếu bắt buộc phải đảm bảo tính duy nhất để tránh nhập nhằng dữ liệu.

**Câu 44.** Chính sách hành vi khóa ngoại tự động áp dụng các sửa đổi/xóa ở bảng cha xuống các bản ghi tương ứng ở bảng con được gọi là _____ .
*   **Đáp án:** Cascade (hoặc lan truyền)
*   **Giải thích:** Cascade cho phép đồng bộ hóa tự động các thao tác cập nhật/xóa từ cha xuống con.

**Câu 45.** Ràng buộc kiểm tra CHECK đặt trực tiếp tại dòng định nghĩa thuộc tính được gọi là ràng buộc dựa trên _____ .
*   **Đáp án:** thuộc tính (hoặc Attribute-based check)
*   **Giải thích:** Ràng buộc kiểm tra tại cột là Attribute-based check.

**Câu 46.** Cú pháp `CREATE ASSERTION` dùng để khai báo ràng buộc ở cấp độ _____ cơ sở dữ liệu.
*   **Đáp án:** lược đồ (hoặc schema)
*   **Giải thích:** Assertion là các ràng buộc độc lập ở cấp độ lược đồ (schema level).

**Câu 47.** Trigger cấp dòng được kích hoạt và thực thi lặp lại cho từng bản ghi bị tác động nhờ khai báo từ khóa _____ trong cú pháp.
*   **Đáp án:** FOR EACH ROW
*   **Giải thích:** Cụm từ FOR EACH ROW chỉ định trigger hoạt động ở cấp dòng (Row-level trigger).

**Câu 48.** Thời điểm kích hoạt trigger chỉ được áp dụng duy nhất cho các Khung nhìn (Views) là _____ .
*   **Đáp án:** INSTEAD OF
*   **Giải thích:** INSTEAD OF trigger thay thế thao tác trên view bằng thao tác trên bảng gốc, chỉ dùng cho view.

**Câu 49.** Ngôn ngữ mở rộng thủ tục cho SQL được Oracle Corporation phát triển được gọi là _____ .
*   **Đáp án:** PL/SQL
*   **Giải thích:** PL/SQL là Procedural Language/Structured Query Language của Oracle.

**Câu 50.** Khi thực hiện sự kiện DELETE trên một dòng dữ liệu, trigger cấp dòng chỉ có thể truy cập biến đặc biệt là _____ .
*   **Đáp án:** OLD
*   **Giải thích:** DELETE chỉ xóa đi dữ liệu cũ, không tạo ra dữ liệu mới nên chỉ có biến OLD khả dụng.

---
---

## ĐỢT 2: CÂU HỎI MỨC ĐỘ THÔNG HIỂU (CÂU 51 ĐẾN 100)

### PHẦN 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 51 ĐẾN 80

**Câu 51.** Sự khác biệt cơ bản về mặt chức năng và thời điểm thực thi giữa trigger `BEFORE` và trigger `AFTER` là gì?
A. BEFORE thực thi khi người dùng nhập lệnh, AFTER thực thi khi hệ thống tắt.
B. BEFORE thực thi trước khi các thay đổi dữ liệu được áp dụng và ghi xuống đĩa, cho phép kiểm tra hợp lệ hoặc chỉnh sửa dữ liệu; AFTER thực thi sau khi dữ liệu đã được cập nhật thành công trên đĩa, thích hợp để ghi nhật ký hoặc đồng bộ bảng khác.
C. BEFORE chỉ dùng cho câu lệnh INSERT, AFTER chỉ dùng cho câu lệnh UPDATE.
D. Không có sự khác biệt nào về mặt cơ chế, hai loại này hoàn toàn tương thích.
*   **Đáp án:** B
*   **Giải thích:** Trigger BEFORE chạy trước khi giao dịch thực sự thay đổi dữ liệu trên đĩa, giúp kiểm tra ràng buộc trước để tối ưu hóa việc hủy giao dịch sớm. Trigger AFTER chạy sau khi thay đổi đã hoàn tất, dữ liệu đã hợp lệ và ổn định, thích hợp để thực hiện các thao tác phụ trợ như ghi log kiểm toán.

**Câu 52.** Tại sao trigger loại `INSTEAD OF` lại là giải pháp bắt buộc khi muốn cập nhật dữ liệu thông qua một Khung nhìn (View) ảo phức tạp kết hợp từ nhiều bảng?
A. Vì View không chứa dữ liệu vật lý nên DBMS không thể thực hiện câu lệnh UPDATE/INSERT trực tiếp trên View; trigger INSTEAD OF sẽ thay thế câu lệnh đó để tự biên dịch thành các lệnh cập nhật tương ứng xuống các bảng gốc.
B. Vì INSTEAD OF trigger chạy nhanh hơn các loại trigger khác gấp hai lần.
C. Do View chỉ chấp nhận câu lệnh DELETE, không chấp nhận UPDATE.
D. Để bảo mật thông tin tài khoản của người dùng cuối.
*   **Đáp án:** A
*   **Giải thích:** View phức tạp (Join nhiều bảng) không thể tự cập nhật trực tiếp vì DBMS không biết phải phân bổ dữ liệu mới xuống bảng nào. Trigger INSTEAD OF cho phép lập trình viên tự viết logic định hướng cách phân bổ và cập nhật dữ liệu xuống các bảng gốc khi có yêu cầu update view.

**Câu 53.** Sự khác biệt cốt lõi về cơ chế hoạt động giữa Trigger cấp dòng (Row-level) và Trigger cấp câu lệnh (Statement-level) là gì?
A. Trigger cấp dòng chạy trên máy khách, trigger cấp câu lệnh chạy trên máy chủ.
B. Trigger cấp dòng thực thi lặp lại cho từng dòng dữ liệu bị tác động (FOR EACH ROW) và cho phép truy cập các biến NEW/OLD; trigger cấp câu lệnh chỉ chạy duy nhất 1 lần cho cả câu lệnh SQL bất kể số dòng bị tác động là bao nhiêu.
C. Trigger cấp câu lệnh chỉ được kích hoạt bởi sự kiện DELETE.
D. Trigger cấp dòng không cho phép sử dụng mệnh đề WHEN.
*   **Đáp án:** B
*   **Giải thích:** Điểm khác biệt lớn nhất là số lần thực thi và khả năng truy cập các biến OLD/NEW. Row-level trigger chạy N lần cho N dòng và dùng được `:NEW`/`:OLD` (hoặc `NEW`/`OLD`). Statement-level trigger chạy 1 lần duy nhất cho cả câu lệnh và không truy cập được OLD/NEW cấp dòng.

**Câu 54.** Tại sao trong thực tế vận hành các hệ thống cơ sở dữ liệu lớn, việc sử dụng khẳng định `ASSERTION` lại gây ra sự suy giảm nghiêm trọng về hiệu năng hệ thống?
A. Vì Assertion chỉ hoạt động trên các đĩa cứng đời cũ.
B. Vì Assertion yêu cầu mã hóa toàn bộ dữ liệu.
C. Vì mỗi khi có bất kỳ thao tác thay đổi dữ liệu nào trên các bảng liên quan, DBMS phải quét toàn bộ bảng (table scan) và tính toán lại biểu thức logic của Assertion để đảm bảo quy tắc, gây tốn tài nguyên I/O cực lớn.
D. Vì Assertion không cho phép sử dụng chỉ mục Index.
*   **Đáp án:** C
*   **Giải thích:** Assertion kiểm tra tính toàn vẹn cấp lược đồ CSDL. Bất kỳ sự thay đổi nhỏ nào ở các bảng liên quan cũng buộc DBMS phải chạy lại toàn bộ truy vấn kiểm tra của Assertion (ví dụ: đếm tổng số dòng), gây nghẽn I/O đĩa cứng rất lớn.

**Câu 55.** Giả sử bảng `student` tham chiếu đến bảng `clazz` qua khóa ngoại `clazz_id` với chính sách `ON DELETE SET NULL`. Khi một lớp học bị xóa khỏi bảng `clazz`, điều gì sẽ xảy ra với các sinh viên thuộc lớp đó?
A. Các sinh viên đó sẽ tự động bị xóa khỏi bảng `student`.
B. Thao tác xóa lớp học bị từ chối và báo lỗi.
C. Giá trị cột `clazz_id` của các sinh viên thuộc lớp đó trong bảng `student` sẽ tự động chuyển thành NULL.
D. Sĩ số của các lớp học khác tự động tăng lên.
*   **Đáp án:** C
*   **Giải thích:** Chính sách `ON DELETE SET NULL` quy định khi bản ghi ở bảng cha bị xóa, khóa ngoại ở các bản ghi con tương ứng sẽ tự động được DBMS cập nhật về giá trị NULL.

**Câu 56.** So sánh chính sách `CASCADE` và `RESTRICT` khi thực hiện thao tác cập nhật khóa chính (UPDATE) ở bảng cha đang được tham chiếu bởi bảng con?
A. CASCADE tự động cập nhật giá trị mới xuống bảng con; RESTRICT từ chối ngay lập tức thao tác cập nhật ở bảng cha nếu có bản ghi con đang tham chiếu.
B. RESTRICT tự động cập nhật xuống bảng con; CASCADE từ chối.
C. Cả hai chính sách đều tự động gán giá trị NULL cho bảng con.
D. Cả hai chính sách đều xóa sạch dữ liệu ở bảng con.
*   **Đáp án:** A
*   **Giải thích:** `CASCADE` lan truyền cập nhật (cập nhật khóa ở cha thì con đổi theo để duy trì liên kết). `RESTRICT` chặn việc thay đổi ở cha để bảo vệ tính nhất quán dữ liệu của con.

**Câu 57.** Tại sao một cột được khai báo `UNIQUE` trong một bảng dữ liệu vẫn có thể gây ra hiện tượng không nhất quán nếu hệ thống cho phép chèn nhiều giá trị NULL trên cột đó?
A. Vì giá trị NULL có thể tự động biến đổi thành số 0.
B. Vì giá trị NULL đại diện cho trạng thái "chưa xác định", nếu cho phép nhiều dòng mang giá trị NULL, hệ thống sẽ không thể định danh duy nhất các bản ghi này thông qua cột đó.
C. Vì các chỉ mục của cột UNIQUE sẽ bị xóa sạch khi có giá trị NULL.
D. Vì NULL luôn bằng với một chuỗi rỗng.
*   **Đáp án:** B
*   **Giải thích:** Cột UNIQUE dùng để đảm bảo tính duy nhất của dữ liệu. Nếu cho phép nhiều giá trị NULL (unknown), cột đó sẽ mất khả năng dùng làm khóa thay thế (alternate key) để định danh duy nhất các dòng dữ liệu chưa được điền thông tin đầy đủ.

**Câu 58.** Khi sử dụng ràng buộc kiểm tra dựa trên thuộc tính (Attribute-based check) dạng: `clazz_id CHAR(8) CHECK (clazz_id IN (SELECT clazz_id FROM clazz))` trên bảng `student`. Nếu một lớp học bị xóa khỏi bảng `clazz`, điều gì sẽ xảy ra?
A. Thao tác xóa lớp học ở bảng `clazz` bị chặn lại để đảm bảo an toàn.
B. Các sinh viên thuộc lớp đó trong bảng `student` tự động bị xóa theo.
C. Lớp học vẫn bị xóa ở bảng `clazz` bình thường, và ràng buộc CHECK ở bảng `student` KHÔNG được kiểm tra lại, dẫn đến dữ liệu sinh viên bị mồ côi (lỗi toàn vẹn).
D. DBMS tự động đổi mã lớp của sinh viên thành NULL.
*   **Đáp án:** C
*   **Giải thích:** Đây là điểm yếu lớn của Attribute-based check. Timing kiểm tra của nó chỉ diễn ra khi thuộc tính `clazz_id` ở bảng `student` được INSERT hoặc UPDATE. Việc xóa dữ liệu ở bảng `clazz` không kích hoạt kiểm tra ở bảng `student`, dẫn đến mất nhất quán dữ liệu. (Do đó ta nên dùng FOREIGN KEY thay vì CHECK).

**Câu 59.** Tại sao các nhà thiết kế cơ sở dữ liệu luôn khuyến nghị "Không nên dùng Trigger để kiểm tra tính hợp lệ của dữ liệu nếu có thể làm bằng ràng buộc CHECK"?
A. Vì trigger chỉ viết được bằng tiếng Anh, còn ràng buộc CHECK hỗ trợ tiếng Việt.
B. Vì ràng buộc CHECK là tính năng tích hợp sâu trong nhân DBMS, được tối ưu hóa hiệu năng tối đa và thực thi nhanh hơn nhiều so với việc gọi một thủ tục trigger độc lập.
C. Vì viết trigger tốn nhiều dòng code hơn.
D. Vì trigger không thể kiểm tra được giá trị số âm.
*   **Đáp án:** B
*   **Giải thích:** Ràng buộc (Constraints) được biên dịch và kiểm tra cực kỳ nhanh ở mức nhân của DBMS. Trigger là một thủ tục mở rộng (PL/SQL, T-SQL) tạo ra độ trễ (overhead) khi khởi chạy bộ thông dịch ngôn ngữ thủ tục, do đó kém hiệu năng hơn so với constraint.

**Câu 60.** Bản chất của quy tắc "Tránh tạo trigger đệ quy" (Avoid recursive triggers) là để ngăn chặn rủi ro gì?
A. Ngăn chặn việc CSDL tự động chiếm dụng toàn bộ dung lượng ổ cứng.
B. Ngăn chặn hiện tượng vòng lặp vô hạn (infinite loop) khiến máy chủ CSDL bị treo, cạn kiệt bộ nhớ hoặc tràn ngăn xếp (stack overflow).
C. Tránh việc người dùng cuối tự ý chỉnh sửa mã nguồn trigger.
D. Tránh việc trigger tự động đổi tên bảng dữ liệu.
*   **Đáp án:** B
*   **Giải thích:** Trigger đệ quy xảy ra khi hành động của trigger lại phát ra sự kiện kích hoạt chính nó (ví dụ: trigger ON UPDATE lại chạy lệnh UPDATE chính cột đó). Điều này tạo ra vòng lặp vô hạn làm cạn kiệt tài nguyên máy chủ.

**Câu 61.** Điểm khác biệt lớn nhất về thời điểm kiểm tra giữa ràng buộc CHECK dựa trên bản ghi (Tuple-based check) và ràng buộc toàn vẹn Assertion là gì?
A. Tuple-based check chỉ kiểm tra khi bản ghi đó được INSERT/UPDATE; còn Assertion được kiểm tra sau bất kỳ sửa đổi nào trên mọi bảng có liên quan trong CSDL.
B. Assertion chỉ kiểm tra khi hệ thống khởi động; Tuple-based check kiểm tra liên tục.
C. Tuple-based check tốn hiệu năng hơn Assertion.
D. Không có sự khác biệt về thời điểm kiểm tra.
*   **Đáp án:** A
*   **Giải thích:** Tuple-based check có timing cố định và cục bộ (chỉ kiểm tra khi dòng của bảng đó thay đổi). Assertion có timing rộng hơn và mang tính toàn cục (quét đĩa kiểm tra sau mọi thao tác INSERT/UPDATE/DELETE ở bất kỳ bảng nào liên quan trong assertion).

**Câu 62.** Khi thực hiện một câu lệnh cập nhật hàng loạt: `UPDATE student SET status = 'Graduated' WHERE gpa > 3.6;` tác động lên 500 sinh viên. Nếu trên bảng `student` có một Trigger cấp câu lệnh (Statement-level) được cấu hình `AFTER UPDATE`, trigger này sẽ chạy bao nhiêu lần?
A. 500 lần.
B. 1 lần duy nhất.
C. Không chạy lần nào vì điều kiện update thành công.
D. 250 lần.
*   **Đáp án:** B
*   **Giải thích:** Statement-level trigger chỉ thực thi đúng 1 lần duy nhất cho toàn bộ câu lệnh SQL phát ra, bất kể câu lệnh đó tác động lên bao nhiêu dòng dữ liệu.

**Câu 63.** Cũng trong tình huống ở Câu 62, nếu Trigger được cấu hình cấp dòng (`FOR EACH ROW`), trigger này sẽ thực thi bao nhiêu lần?
A. 1 lần duy nhất.
B. 500 lần (mỗi lần cho một dòng dữ liệu sinh viên bị thay đổi).
C. Chạy vô hạn lần.
D. Không chạy vì đây là lệnh UPDATE hàng loạt.
*   **Đáp án:** B
*   **Giải thích:** Row-level trigger (`FOR EACH ROW`) thực thi lặp lại cho từng dòng dữ liệu bị tác động bởi câu lệnh (ở đây là 500 dòng nên chạy 500 lần).

**Câu 64.** Tại sao trong sự kiện `DELETE` của Trigger cấp dòng, biến đặc biệt `:NEW` (hoặc `NEW`) lại nhận giá trị rỗng (NULL) hoặc không khả dụng?
A. Vì dòng dữ liệu cũ vẫn tồn tại bình thường.
B. Vì sự kiện DELETE chỉ thực hiện xóa bỏ bản ghi cũ (OLD) ra khỏi CSDL, không tạo ra bất kỳ bản ghi mới nào để gán cho biến NEW.
C. Do lỗi cú pháp của hệ quản trị CSDL.
D. Vì biến NEW chỉ dùng cho câu lệnh SELECT.
*   **Đáp án:** B
*   **Giải thích:** DELETE loại bỏ dòng dữ liệu hiện có khỏi bảng. Do đó, chỉ có trạng thái dữ liệu trước khi xóa (OLD) là tồn tại, không có dữ liệu mới (NEW) được sinh ra.

**Câu 65.** Tại sao trong sự kiện `INSERT` của Trigger cấp dòng, biến đặc biệt `:OLD` (hoặc `OLD`) lại nhận giá trị rỗng (NULL) hoặc không khả dụng?
A. Vì dữ liệu mới chèn vào đã bị lỗi.
B. Vì sự kiện INSERT thực hiện chèn một bản ghi mới hoàn toàn vào bảng, trước đó bản ghi này chưa từng tồn tại trong CSDL nên không có giá trị cũ (OLD).
C. Do lập trình viên quên khai báo biến OLD.
D. Vì biến OLD chỉ dùng cho bảng ảo View.
*   **Đáp án:** B
*   **Giải thích:** INSERT tạo ra một dòng mới (NEW). Trước khi chèn, không có trạng thái dữ liệu cũ nào của bản ghi này tồn tại trong bảng, do đó biến OLD không khả dụng (NULL).

**Câu 66.** Giải thích vai trò của mệnh đề `REFERENCING` trong định nghĩa Trigger theo chuẩn SQL?
A. Dùng để chỉ định các khóa ngoại liên kết.
B. Dùng để đặt bí danh tùy chọn cho các biến dòng cũ (OLD) và dòng mới (NEW) nhằm tăng tính trực quan hoặc tránh trùng tên trong các câu lệnh lồng nhau.
C. Dùng để tham chiếu đến cấu trúc vật lý của đĩa cứng.
D. Dùng để cấm truy cập vào bảng dữ liệu.
*   **Đáp án:** B
*   **Giải thích:** Mệnh đề `REFERENCING NEW ROW AS nnn OLD ROW AS ooo` cho phép người dùng định nghĩa bí danh riêng cho các biến OLD/NEW để sử dụng trong thân trigger.

**Câu 67.** Một Trigger được khai báo: `BEFORE UPDATE OF final_score ON enrollment`. Trigger này sẽ được kích hoạt khi nào?
A. Trước khi có bất kỳ dòng nào được thêm mới vào bảng `enrollment`.
B. Trước khi có thao tác UPDATE tác động trực tiếp thay đổi giá trị của cột `final_score` trong bảng `enrollment`.
C. Sau khi cột `final_score` đã được sửa đổi thành công trên đĩa.
D. Khi cột `final_score` bị xóa khỏi cấu trúc bảng.
*   **Đáp án:** B
*   **Giải thích:** Khai báo `UPDATE OF <cột>` giới hạn sự kiện kích hoạt trigger: trigger chỉ chạy khi có câu lệnh cập nhật tác động vào chính cột được chỉ định, giúp tối ưu hóa hiệu năng hệ thống (tránh kích hoạt khi cập nhật các cột khác).

**Câu 68.** Tại sao ta không nên thiết lập Trigger trên View nếu View đó là View đơn giản (chỉ SELECT từ 1 bảng và không có tính toán)?
A. Vì View đơn giản không cho phép tạo trigger.
B. Vì View đơn giản là view có thể cập nhật trực tiếp (updatable view) được DBMS tự động dịch xuống bảng gốc, do đó không cần dùng trigger INSTEAD OF để dịch thủ công.
C. Vì View đơn giản chạy chậm hơn View phức tạp.
D. Vì View đơn giản tự động mã hóa dữ liệu.
*   **Đáp án:** B
*   **Giải thích:** View đơn giản (thỏa mãn các điều kiện updatable view) cho phép thực hiện trực tiếp INSERT/UPDATE/DELETE và DBMS tự động đồng bộ xuống bảng gốc mà không cần viết trigger INSTEAD OF để tiết kiệm thời gian phát triển và tối ưu hiệu năng.

**Câu 69.** Điều kiện trong mệnh đề `WHEN (<condition>)` của Trigger được đánh giá ở thời điểm nào đối với giao dịch?
A. Được đánh giá sau khi toàn bộ khối lệnh `BEGIN...END` đã chạy xong.
B. Được đánh giá trên trạng thái dữ liệu trước khi các thay đổi của sự kiện thực sự được ghi nhận vĩnh viễn vào CSDL.
C. Được đánh giá khi người dùng đăng xuất khỏi hệ thống.
D. Được đánh giá định kỳ mỗi giờ bởi DBMS.
*   **Đáp án:** B
*   **Giải thích:** Điều kiện WHEN được đánh giá ngay khi sự kiện xảy ra và trước khi các thay đổi có hiệu lực để quyết định xem có chạy khối Action hay không: *"always before the changes take effect"*.

**Câu 70.** Khái niệm "Procedural Language" (Ngôn ngữ thủ tục) tích hợp trong DBMS (như PL/SQL của Oracle) giúp ích gì cho hành động (Action) của Trigger?
A. Giúp trigger tự động thiết kế giao diện web cho người dùng.
B. Cho phép viết các cấu trúc điều khiển phức tạp (vòng lặp LOOP, câu lệnh rẽ nhánh IF-THEN-ELSE, khai báo biến, xử lý ngoại lệ...) trực tiếp trong thân trigger để thực hiện các nghiệp vụ phức tạp.
C. Giúp chuyển đổi CSDL quan hệ thành CSDL hướng đối tượng.
D. Cho phép người dùng gọi trực tiếp trigger bằng câu lệnh CALL.
*   **Đáp án:** B
*   **Giải thích:** SQL thông thường có tính khai báo và thiếu các cấu trúc lập trình điều khiển. Việc tích hợp ngôn ngữ thủ tục (PL/SQL, PL/pgSQL...) cho phép viết các khối code logic phức tạp tuần tự trong thân trigger.

**Câu 71.** Khi viết một trigger tự động cập nhật bảng tồn kho sau khi bán hàng, tại sao nên chọn thời điểm `AFTER INSERT` trên bảng chi tiết đơn hàng thay vì `BEFORE INSERT`?
A. Vì BEFORE INSERT không cho phép dùng biến NEW.
B. Để đảm bảo bản ghi chi tiết đơn hàng đã được kiểm tra ràng buộc và ghi vào bảng thành công (không bị lỗi) trước khi thực hiện trừ kho, tránh việc trừ kho ảo nếu đơn hàng bị lỗi ràng buộc và rollback sau đó.
C. Vì AFTER INSERT chạy nhanh hơn BEFORE INSERT.
D. Vì BEFORE INSERT chỉ dùng để ghi nhật ký kiểm toán.
*   **Đáp án:** B
*   **Giải thích:** Nếu dùng `BEFORE`, ta trừ kho trước khi ghi đơn hàng. Nếu sau đó đơn hàng bị lỗi (ví dụ lỗi khóa ngoại người mua), đơn hàng bị reject nhưng kho đã bị trừ (nếu không rollback đúng cách) hoặc tốn công rollback. Dùng `AFTER` đảm bảo dữ liệu đơn hàng đã hợp lệ hoàn toàn.

**Câu 72.** Khi một câu lệnh `INSERT` vi phạm ràng buộc `PRIMARY KEY` của bảng, điều gì sẽ xảy ra đối với các Trigger `AFTER INSERT` được cấu hình trên bảng đó?
A. Trigger vẫn chạy bình thường và bỏ qua lỗi.
B. Trigger không được kích hoạt (hoặc bị hủy bỏ) vì câu lệnh INSERT đã bị DBMS từ chối ngay lập tức ở bước kiểm tra ràng buộc trước khi ghi đĩa.
C. Trigger tự động sửa lỗi trùng khóa chính và thực thi tiếp.
D. DBMS sẽ khóa toàn bộ bảng dữ liệu.
*   **Đáp án:** B
*   **Giải thích:** Ràng buộc được kiểm tra trước khi hoàn tất ghi đĩa. Nếu câu lệnh vi phạm ràng buộc và bị từ chối, sự kiện INSERT coi như không xảy ra thành công, do đó trigger AFTER INSERT sẽ không được kích hoạt chạy.

**Câu 73.** So sánh mức độ ảnh hưởng đến tài nguyên máy chủ của một Trigger cấp câu lệnh (Statement-level) tác động lên 10,000 dòng dữ liệu và một Trigger cấp dòng (Row-level) tương ứng?
A. Trigger cấp câu lệnh tốn nhiều tài nguyên hơn vì nó xử lý toàn bộ bảng.
B. Trigger cấp dòng tốn tài nguyên và thời gian chạy hơn nhiều vì DBMS phải khởi chạy bộ thông dịch và thực thi khối Action 10,000 lần độc lập, trong khi trigger cấp câu lệnh chỉ chạy đúng 1 lần.
C. Cả hai loại đều tốn tài nguyên hoàn toàn như nhau.
D. Trigger cấp câu lệnh chạy chậm hơn do không sử dụng chỉ mục Index.
*   **Đáp án:** B
*   **Giải thích:** Chạy khối code thủ tục 10,000 lần (Row-level) tạo ra overhead rất lớn cho CPU và bộ nhớ máy chủ CSDL so với việc chỉ chạy khối code đó 1 lần duy nhất (Statement-level).

**Câu 74.** Trong Oracle, sự khác biệt về cú pháp khi tham chiếu đến thuộc tính của biến dòng NEW trong mệnh đề `WHEN` và trong khối lệnh `BEGIN...END` của trigger cấp dòng là gì?
A. Trong WHEN dùng `:NEW`, trong BEGIN dùng `NEW`.
B. Trong WHEN dùng `NEW` (không có dấu hai chấm), trong BEGIN dùng `:NEW` (có dấu hai chấm).
C. Cả hai nơi đều bắt buộc phải dùng `:NEW`.
D. Cả hai nơi đều bắt buộc phải dùng `NEW`.
*   **Đáp án:** B
*   **Giải thích:** Đây là quy định cú pháp đặc thù của Oracle PL/SQL. Trong mệnh đề điều kiện `WHEN`, ta sử dụng trực tiếp tên biến dạng `NEW.clazz_id`. Trong khối mã nguồn `BEGIN...END`, ta phải thêm dấu hai chấm thành `:NEW.clazz_id`.

**Câu 75.** Khi thiết lập chính sách khóa ngoại `ON UPDATE CASCADE` kết nối từ bảng `clazz` (bảng cha) sang bảng `student` (bảng con). Nếu ta cập nhật mã lớp `clazz_id` từ 'LH01' thành 'LH02' ở bảng cha, hành vi nào sẽ xảy ra ở bảng con?
A. Thao tác cập nhật bị từ chối.
B. Tất cả sinh viên đang có mã lớp 'LH01' ở bảng con sẽ tự động được DBMS cập nhật mã lớp mới thành 'LH02'.
C. Tất cả sinh viên lớp 'LH01' bị xóa khỏi hệ thống.
D. Các sinh viên lớp 'LH01' được chuyển sang trạng thái NULL.
*   **Đáp án:** B
*   **Giải thích:** Chính sách `ON UPDATE CASCADE` cho phép lan truyền hành vi cập nhật khóa chính từ cha xuống khóa ngoại của các bản ghi con tương ứng để giữ vững liên kết tham chiếu.

**Câu 76.** Điểm khác biệt lớn nhất giữa ràng buộc kiểm tra dựa trên bản ghi (Tuple-based check) và ràng buộc khóa ngoại (FOREIGN KEY) là gì?
A. Tuple-based check chỉ hoạt động trên 1 bảng; FOREIGN KEY liên kết giữa 2 bảng.
B. Tuple-based check kiểm tra mối quan hệ giữa các cột trong cùng một dòng dữ liệu của bảng đó; FOREIGN KEY kiểm tra sự tồn tại của giá trị thuộc tính ở một bảng khác để duy trì liên kết tham chiếu.
C. Tuple-based check chạy chậm hơn FOREIGN KEY.
D. Tuple-based check cho phép chứa giá trị NULL, FOREIGN KEY thì không.
*   **Đáp án:** B
*   **Giải thích:** Bản chất của Tuple-based check là kiểm soát mối tương quan giữa các trường trong cùng một bản ghi (ví dụ: `to_score > from_score`). Bản chất của FOREIGN KEY là kiểm soát sự tham chiếu liên kết thực thể giữa hai bảng khác nhau.

**Câu 77.** Tại sao nói Trigger giúp lập trình viên "tự quyết định thời điểm kiểm tra" (decide when to check) tốt hơn so với ràng buộc CHECK?
A. Vì trigger có thể lập lịch chạy định kỳ mỗi tuần một lần.
B. Vì lập trình viên có thể chỉ định trigger chạy `BEFORE` hoặc `AFTER` sự kiện cụ thể (INSERT/UPDATE/DELETE), và có thể lọc điều kiện chạy bằng mệnh đề `WHEN` tùy ý.
C. Vì trigger chỉ được kích hoạt bằng câu lệnh gọi thủ công.
D. Vì trigger có thể tự động bỏ qua các lỗi toàn vẹn dữ liệu.
*   **Đáp án:** B
*   **Giải thích:** Ràng buộc CHECK chỉ chạy tại các thời điểm insert/update mặc định của DBMS. Trigger cho phép cấu hình chi tiết chạy trước hay sau khi ghi dữ liệu, lọc sự kiện, lọc điều kiện qua WHEN giúp lập trình viên kiểm soát chính xác quy trình nghiệp vụ.

**Câu 78.** Khái niệm "ECA rules" trong Trigger mô tả điều gì về cơ chế hoạt động của nó?
A. Mô tả cấu trúc lập trình hướng đối tượng của trigger.
B. Mô tả quy trình: Khi một Sự kiện (Event) xảy ra, hệ thống kiểm tra Điều kiện (Condition), nếu thỏa mãn sẽ thực thi Hành động (Action) tương ứng.
C. Mô tả quy trình mã hóa dữ liệu đầu vào.
D. Mô tả cách thức phân phối dữ liệu lên đám mây.
*   **Đáp án:** B
*   **Giải thích:** Mô hình ECA (Event-Condition-Action) là nguyên lý hoạt động của trigger: Sự kiện kích hoạt $\rightarrow$ Điều kiện kiểm tra $\rightarrow$ Hành động thực thi.

**Câu 79.** Nếu một bảng dữ liệu có 3 trigger `BEFORE INSERT` cấp dòng được định nghĩa. Khi người dùng thực hiện chèn một bản ghi mới, thứ tự thực thi của các trigger này được quyết định bởi yếu tố nào?
A. Các trigger chạy song song cùng một micro giây.
B. Do DBMS quyết định dựa trên các quy tắc ưu tiên (như tên trigger theo bảng chữ cái hoặc thời gian tạo) tùy thuộc vào từng hệ quản trị CSDL cụ thể.
C. Trigger nào có dung lượng file lớn hơn sẽ chạy trước.
D. Người dùng tự quyết định bằng câu lệnh SQL khi insert.
*   **Đáp án:** B
*   **Giải thích:** Khi có nhiều trigger cùng thời điểm và sự kiện trên một bảng, thứ tự chạy của chúng không được đảm bảo mặc định theo chuẩn chung mà phụ thuộc vào quy định cụ thể của từng DBMS (ví dụ Oracle dùng mệnh đề `FOLLOWS`/`PRECEDES`, PostgreSQL dùng thứ tự bảng chữ cái tên trigger).

**Câu 80.** Làm thế nào để cập nhật dữ liệu của một View được tạo ra từ phép kết JOIN của nhiều bảng mà DBMS từ chối cập nhật trực tiếp?
A. Viết chương trình ứng dụng tự phân tách câu lệnh ở máy khách.
B. Tạo một Trigger loại `INSTON OF` trên View đó để DBMS tự động dịch câu lệnh cập nhật view thành các lệnh cập nhật tương ứng xuống các bảng gốc.
C. Yêu cầu người dùng tự viết các câu lệnh UPDATE riêng biệt.
D. Khai báo View đó là PRIMARY KEY.
*   **Đáp án:** B
*   **Giải thích:** Sử dụng trigger INSTEAD OF là giải pháp chuẩn mực ở mức CSDL để biến một view không thể cập nhật trực tiếp thành một view có thể cập nhật, giúp che giấu sự phức tạp của cấu trúc bảng đối với ứng dụng mức Ngoài.

---

### PHẦN 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 81 ĐẾN 90

**Câu 81.** Những điểm khác biệt nào dưới đây đúng khi so sánh giữa ràng buộc `Assertion` và ràng buộc `CHECK` dựa trên bản ghi (Tuple-based)?
A. Assertion khai báo độc lập với bảng; Tuple-based check khai báo bên trong định nghĩa bảng.
B. Assertion có thể tham chiếu đến nhiều bảng khác nhau; Tuple-based check mặc định chỉ tham chiếu các cột trong cùng một bảng.
C. Assertion được DBMS tự động kiểm tra hiệu quả hơn Tuple-based check.
D. Assertion hầu như không được hỗ trợ bởi các DBMS hiện đại; Tuple-based check được hỗ trợ rộng rãi.
*   **Đáp án:** A, B, D
*   **Giải thích:** C sai vì Assertion rất khó thực thi hiệu quả trong thực tế do chi phí table scan quá lớn. A, B, D là các điểm khác biệt chính xác.

**Câu 82.** Những điểm khác biệt nào dưới đây đúng khi so sánh giữa trigger `BEFORE` và trigger `AFTER`?
A. BEFORE kích hoạt trước khi thay đổi được ghi xuống đĩa; AFTER kích hoạt sau khi thay đổi đã ghi xuống đĩa thành công.
B. Trong thân trigger BEFORE ta có thể thay đổi giá trị của dòng `:NEW`; trong trigger AFTER ta không được phép sửa đổi `:NEW`.
C. Trigger AFTER thường được ưu tiên dùng cho các tác vụ ghi log kiểm toán; trigger BEFORE ưu tiên dùng cho các kiểm tra tính hợp lệ dữ liệu.
D. Trigger BEFORE chỉ chạy ở mức câu lệnh; trigger AFTER chỉ chạy ở mức dòng.
*   **Đáp án:** A, B, C
*   **Giải thích:** Cả hai loại trigger BEFORE/AFTER đều hỗ trợ cả hai cấp độ: cấp dòng (Row-level) và cấp câu lệnh (Statement-level), nên D sai. A, B, C là các điểm khác biệt đúng đắn.

**Câu 83.** Những trường hợp nào dưới đây minh họa cho việc ứng dụng Trigger trong thực tế hệ thống CSDL?
A. Tự động ghi lại lịch sử chỉnh sửa lương của nhân viên (ngày sửa, người sửa, lương cũ, lương mới) vào bảng nhật ký kiểm toán.
B. Tự động cập nhật giảm số lượng hàng tồn kho trong bảng sản phẩm sau khi có chi tiết đơn hàng mới được chèn vào.
C. Tự động ngăn chặn và hủy giao dịch rút tiền nếu số dư tài khoản sau khi rút nhỏ hơn số dư tối thiểu.
D. Tự động định dạng lại dữ liệu trước khi chèn vào bảng.
*   **Đáp án:** A, B, C, D
*   **Giải thích:** Tất cả các tác vụ trên (auditing, synchronization, complex validation, formatting) đều là các ứng dụng kinh điển của Trigger trong quản trị CSDL.

**Câu 84.** Một câu lệnh `DELETE FROM clazz WHERE clazz_id = 'LH01';` được thực thi. Nếu cột `clazz_id` ở bảng con `student` có khóa ngoại tham chiếu đến bảng `clazz` với tùy chọn `ON DELETE CASCADE`. Những hành động nào dưới đây sẽ xảy ra?
A. Bản ghi lớp học 'LH01' bị xóa ở bảng `clazz`.
B. Tất cả sinh viên thuộc lớp 'LH01' ở bảng `student` sẽ tự động bị xóa.
C. Thao tác xóa bị từ chối và báo lỗi vi phạm ràng buộc tham chiếu.
D. Cột `clazz_id` của các sinh viên lớp 'LH01' chuyển sang giá trị NULL.
*   **Đáp án:** A, B
*   **Giải thích:** Tùy chọn `ON DELETE CASCADE` quy định khi bản ghi cha bị xóa (A), các bản ghi con tương ứng sẽ tự động bị xóa theo (B) để tránh mồ côi dữ liệu.

**Câu 85.** Những lý do nào dưới đây giải thích tại sao Trigger cấp dòng (Row-level trigger) lại cung cấp các biến `OLD` và `NEW` còn Trigger cấp câu lệnh thông thường thì không?
A. Vì trigger cấp dòng xử lý trên từng bản ghi cụ thể, có trạng thái trước và sau thay đổi rõ ràng của bản ghi đó.
B. Vì trigger cấp câu lệnh chạy duy nhất một lần cho toàn bộ câu lệnh, câu lệnh có thể tác động lên hàng ngàn dòng nên không thể đại diện bằng một biến đơn lẻ `:OLD` hay `:NEW` chứa một dòng dữ liệu duy nhất.
C. Do quy định cú pháp của hệ quản trị CSDL.
D. Vì trigger cấp câu lệnh chỉ chạy khi bảng dữ liệu bị xóa sạch.
*   **Đáp án:** A, B
*   **Giải thích:** Row-level trigger xử lý từng tuple nên có giá trị tuple OLD/NEW cụ thể. Statement-level trigger tác động lên tập hợp dòng (bảng) nên các biến đơn `:OLD`/`:NEW` cấp dòng không khả dụng (Oracle dùng biến bảng NEW/OLD TABLE nếu cần).

**Câu 86.** Những phát biểu nào sau đây đúng về cơ chế hoạt động của `INSTEAD OF` trigger?
A. Chỉ được phép định nghĩa trên các Khung nhìn (Views), không được định nghĩa trên bảng vật lý (tables).
B. Tự động thay thế (instead of) câu lệnh sửa đổi gốc của người dùng bằng khối lệnh SQL thủ tục trong trigger.
C. Thường dùng để xây dựng các View phức tạp có thể cập nhật dữ liệu.
D. Chỉ chạy sau khi dữ liệu đã được ghi xuống đĩa thành công.
*   **Đáp án:** A, B, C
*   **Giải thích:** INSTEAD OF trigger chỉ dùng cho views (A), thay thế hành động gốc (B) để tạo updatable views (C). Khác với AFTER trigger, nó chạy thay thế câu lệnh gốc (trước khi ghi đĩa), nên D sai.

**Câu 87.** Những sự kiện nào dưới đây có thể kích hoạt hoạt động của một Trigger được định nghĩa trên bảng dữ liệu?
A. Thêm một bản ghi mới bằng câu lệnh `INSERT`.
B. Cập nhật sửa đổi dữ liệu bằng câu lệnh `UPDATE`.
C. Xóa bản ghi bằng câu lệnh `DELETE`.
D. Truy xuất đọc dữ liệu bằng câu lệnh `SELECT`.
*   **Đáp án:** A, B, C
*   **Giải thích:** Chỉ các sự kiện thay đổi dữ liệu (INSERT/UPDATE/DELETE) mới kích hoạt trigger. SELECT không thay đổi dữ liệu nên không kích hoạt trigger.

**Câu 88.** Một cột dữ liệu được khai báo là khóa chính (PRIMARY KEY). Những ràng buộc ngầm định nào dưới đây đã được DBMS áp dụng cho cột đó?
A. Ràng buộc duy nhất (UNIQUE).
B. Ràng buộc không được rỗng (NOT NULL).
C. Tạo Clustered Index mặc định.
D. Tự động tăng giá trị (Auto Increment).
*   **Đáp án:** A, B, C
*   **Giải thích:** Khóa chính bao hàm tính duy nhất (UNIQUE - A) và không được rỗng (NOT NULL - B) cùng chỉ mục cụm mặc định (Clustered Index - C). Nó không tự động áp dụng tự tăng giá trị (Auto Increment phải khai báo thêm tùy chọn riêng biệt như IDENTITY hay SERIAL tùy DBMS).

**Câu 90.** Khi thiết kế khóa ngoại (FOREIGN KEY), những hành vi nào sau đây giúp bảo vệ an toàn dữ liệu ở bảng con khi bản ghi cha bị xóa?
A. RESTRICT (Từ chối xóa ở bảng cha).
B. SET NULL (Chuyển khóa ngoại ở bảng con thành NULL).
C. NO ACTION (Từ chối xóa ở bảng cha).
D. DROP TABLE (Xóa sổ luôn bảng con).
*   **Đáp án:** A, B, C
*   **Giải thích:** RESTRICT, NO ACTION, SET NULL đều là các chính sách bảo vệ toàn vẹn tham chiếu hợp lệ của FOREIGN KEY. Không có hành vi tự động xóa cả bảng con (D).

---

### PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 91 ĐẾN 100

**Câu 91.** Sự khác biệt lớn nhất giữa trigger BEFORE và AFTER là trigger _____ cho phép lập trình viên chỉnh sửa giá trị của dòng dữ liệu `:NEW` trước khi ghi xuống đĩa.
*   **Đáp án:** BEFORE
*   **Giải thích:** Trigger BEFORE chạy trước khi ghi đĩa nên cho phép can thiệp thay đổi giá trị trong bộ đệm `:NEW`.

**Câu 92.** Khi người dùng thực hiện câu lệnh UPDATE trên một Khung nhìn (View) ảo phức tạp, DBMS sẽ kích hoạt trigger _____ để dịch câu lệnh này thành các lệnh cập nhật tương ứng xuống các bảng gốc.
*   **Đáp án:** INSTEAD OF
*   **Giải thích:** Trigger INSTEAD OF thay thế hành động cập nhật view bằng logic lập trình xuống các bảng gốc.

**Câu 93.** Ràng buộc kiểm tra CHECK dựa trên bản ghi (Tuple-based check) được khai báo ở mức bảng và chỉ được kích hoạt kiểm tra khi dòng dữ liệu của bảng đó được chèn mới (INSERT) hoặc _____ .
*   **Đáp án:** cập nhật (hoặc sửa đổi / UPDATE)
*   **Giải thích:** Tuple-based check chỉ chạy khi chèn mới hoặc cập nhật dòng dữ liệu của bảng đó.

**Câu 94.** Việc sử dụng Assertion trong cơ sở dữ liệu lớn gây suy sụp hiệu năng do DBMS phải thực hiện _____ toàn bộ các bảng liên quan sau mỗi lần dữ liệu thay đổi.
*   **Đáp án:** quét (hoặc quét bảng / table scan)
*   **Giải thích:** DBMS phải quét toàn bộ bảng để tính toán lại biểu thức logic của Assertion nhằm kiểm tra tính toàn vẹn.

**Câu 95.** Khi xóa một lớp học ở bảng cha, chính sách khóa ngoại `ON DELETE CASCADE` sẽ tự động _____ các sinh viên tương ứng thuộc lớp đó ở bảng con.
*   **Đáp án:** xóa (hoặc delete)
*   **Giải thích:** CASCADE lan truyền hành vi xóa từ cha xuống các bản ghi con liên quan.

**Câu 96.** Ràng buộc khóa chính (PRIMARY KEY) thực thi tính toàn vẹn thực thể, trong khi khóa ngoại (FOREIGN KEY) thực thi tính toàn vẹn _____ .
*   **Đáp án:** tham chiếu (hoặc referential integrity)
*   **Giải thích:** Khóa ngoại thực thi tính toàn vẹn tham chiếu giữa các thực thể liên kết.

**Câu 97.** Cột UNIQUE cho phép chứa giá trị NULL, còn cột PRIMARY KEY bắt buộc phải tự động mang ràng buộc _____ .
*   **Đáp án:** NOT NULL (hoặc không được rỗng)
*   **Giải thích:** Khóa chính bắt buộc phải NOT NULL để định danh thực thể.

**Câu 98.** Một Trigger được định nghĩa ON UPDATE trên bảng A, trong khối lệnh hành động của trigger lại có câu lệnh UPDATE bảng A. Đây là ví dụ của lỗi trigger _____ .
*   **Đáp án:** đệ quy (hoặc recursive trigger / đệ quy vô hạn)
*   **Giải thích:** Đây là đệ quy trực tiếp, dễ tạo thành vòng lặp vô hạn làm treo hệ thống.

**Câu 99.** Trigger cấp _____ chỉ thực thi đúng 1 lần duy nhất cho toàn bộ câu lệnh SQL, bất kể số lượng dòng dữ liệu bị thay đổi là bao nhiêu.
*   **Đáp án:** câu lệnh (hoặc statement / statement-level)
*   **Giải thích:** Statement-level trigger chạy duy nhất 1 lần cho cả câu lệnh.

**Câu 100.** Trong sự kiện INSERT của trigger cấp dòng, biến đặc biệt đại diện cho giá trị dòng mới chèn vào là _____ .
*   **Đáp án:** NEW (hoặc :NEW)
*   **Giải thích:** Biến NEW đại diện cho dữ liệu mới được sinh ra sau sự kiện INSERT.

---
---

## ĐỢT 3: CÂU HỎI MỨC ĐỘ VẬN DỤNG (CÂU 101 ĐẾN 150)

### PHẦN 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 101 ĐẾN 130

**Câu 101.** Thiết kế một Trigger cấp dòng trên bảng `student (student_id, gpa)` nhằm đảm bảo: Khi chèn một sinh viên mới, nếu người dùng để trống cột điểm `gpa` (gpa IS NULL), hệ thống sẽ tự động gán giá trị mặc định là `0.0` cho sinh viên đó trước khi lưu xuống. Ta nên chọn khai báo sự kiện nào cho trigger này?
A. AFTER INSERT.
B. BEFORE INSERT.
C. INSTEAD OF INSERT.
D. BEFORE UPDATE.
*   **Đáp án:** B
*   **Giải thích:** Muốn chỉnh sửa giá trị của bản ghi mới chèn trước khi ghi xuống đĩa, ta bắt buộc phải sử dụng trigger thời điểm `BEFORE`. Cụ thể ở đây là `BEFORE INSERT` cấp dòng để gán `:NEW.gpa := 0.0`.

**Câu 102.** Cho đoạn mã trigger sau viết bằng PL/SQL trên hệ quản trị Oracle:
```sql
CREATE OR REPLACE TRIGGER update_salary_tg
BEFORE UPDATE OF salary ON employee
FOR EACH ROW
BEGIN
    IF :NEW.salary < :OLD.salary THEN
        :NEW.salary := :OLD.salary;
    END IF;
END;
```
Nhân viên A đang có mức lương hiện tại là `1500`. Người dùng thực thi câu lệnh SQL sau: `UPDATE employee SET salary = 1200 WHERE employee_id = 'A';`. Sau khi câu lệnh hoàn tất thành công, mức lương của nhân viên A trong CSDL thực tế là bao nhiêu?
A. 1200.
B. 1500.
C. NULL.
D. Hệ thống báo lỗi và hủy bỏ giao dịch.
*   **Đáp án:** B
*   **Giải thích:** Trigger BEFORE UPDATE cấp dòng can thiệp vào tiến trình ghi đĩa. Khi phát hiện lương mới (1200) nhỏ hơn lương cũ (1500), trigger thực hiện gán `:NEW.salary := :OLD.salary;` (tức là gán lại thành 1500). Giá trị 1500 được ghi đĩa thành công, lương nhân viên A giữ nguyên.

**Câu 103.** Bạn cần thiết kế một khẳng định (Assertion) có tên `chk_teacher_load` để đảm bảo quy tắc nghiệp vụ: "Mỗi giảng viên không được phép phân công giảng dạy quá 5 môn học đồng thời ở bảng `teaching (lecturer_id, subject_id)`". Câu lệnh SQL nào sau đây là đúng?
A. `CREATE ASSERTION chk_teacher_load CHECK (SELECT COUNT(subject_id) FROM teaching GROUP BY lecturer_id <= 5);`
B. `CREATE ASSERTION chk_teacher_load CHECK (NOT EXISTS (SELECT lecturer_id FROM teaching GROUP BY lecturer_id HAVING COUNT(*) > 5));`
C. `ALTER TABLE teaching ADD CONSTRAINT chk_teacher_load CHECK (COUNT(subject_id) <= 5);`
D. `CREATE TRIGGER chk_teacher_load BEFORE INSERT ON teaching CHECK (COUNT(subject_id) <= 5);`
*   **Đáp án:** B
*   **Giải thích:** Khẳng định (Assertion) dùng điều kiện dạng biểu thức boolean. Điều kiện đảm bảo không tồn tại (`NOT EXISTS`) bất kỳ giảng viên nào có số lượng bản ghi dạy học lớn hơn 5 (`HAVING COUNT(*) > 5`). Phương án B đúng cú pháp và ngữ nghĩa.

**Câu 104.** Cho bảng `orders` (`order_id`, `total_amount` DEFAULT 0) và bảng `order_items` (`order_item_id`, `order_id`, `price`, `quantity`). Khi chèn một bản ghi mới vào bảng `order_items`, trigger nào sau đây tự động cập nhật tăng giá trị tổng tiền `total_amount` tương ứng ở bảng `orders`?
A. `CREATE TRIGGER trg_add_item BEFORE INSERT ON order_items FOR EACH ROW BEGIN UPDATE orders SET total_amount = total_amount + (:NEW.price * :NEW.quantity) WHERE order_id = :NEW.order_id; END;`
B. `CREATE TRIGGER trg_add_item AFTER INSERT ON order_items FOR EACH ROW BEGIN UPDATE orders SET total_amount = total_amount + (:NEW.price * :NEW.quantity) WHERE order_id = :NEW.order_id; END;`
C. `CREATE TRIGGER trg_add_item AFTER INSERT ON orders FOR EACH ROW BEGIN UPDATE order_items SET total_amount = total_amount + price WHERE order_id = :NEW.order_id; END;`
D. `CREATE TRIGGER trg_add_item INSTEAD OF INSERT ON order_items FOR EACH ROW BEGIN UPDATE orders SET total_amount = total_amount + :NEW.price; END;`
*   **Đáp án:** B
*   **Giải thích:** Việc đồng bộ dữ liệu sang bảng khác (`orders`) nên được thực thi ở thời điểm `AFTER INSERT` trên bảng con (`order_items`) cấp dòng, để đảm bảo bản ghi con đã ghi đĩa thành công. Ta sử dụng giá trị mới chèn `:NEW.price` và `:NEW.quantity` để tính toán. Do đó B đúng.

**Câu 105.** Trên bảng `student`, ta thiết lập hai trigger cấp dòng hoạt động độc lập:
*   Trigger 1 (BEFORE UPDATE): `:NEW.gpa := :NEW.gpa + 0.5;`
*   Trigger 2 (AFTER UPDATE): `UPDATE clazz SET avg_gpa = avg_gpa + 0.05 WHERE clazz_id = :NEW.clazz_id;`
Sinh viên Nguyễn Văn A có điểm `gpa = 3.0`. Người dùng thực thi câu lệnh SQL: `UPDATE student SET gpa = 3.0 WHERE student_id = 'A';`. Điểm `gpa` của sinh viên A ghi nhận trong bảng sau khi kết thúc giao dịch là bao nhiêu?
A. 3.0.
B. 3.5.
C. 3.55.
D. Hệ thống báo lỗi do xung đột.
*   **Đáp án:** B
*   **Giải thích:** Trigger 1 (BEFORE) thay đổi giá trị bộ đệm `:NEW.gpa` từ 3.0 thành 3.5 trước khi lưu xuống đĩa. Sau đó, giá trị 3.5 được ghi đĩa vật lý thành công. Trigger 2 (AFTER) chạy sau khi ghi đĩa, chỉ thực hiện update bảng `clazz` mà không thay đổi gpa của sinh viên trên đĩa nữa. Lương cuối cùng là 3.5.

**Câu 106.** Trong hệ thống quản lý bán hàng trực tuyến, bạn muốn đảm bảo: "Khi cập nhật giá trị của cột `status` thành 'Shipped' trong bảng `orders`, nếu trường `shipping_address` của đơn hàng đó đang trống (NULL), hệ thống sẽ từ chối cập nhật và báo lỗi". Bạn sẽ hiện thực hóa bằng trigger nào?
A. Trigger AFTER UPDATE cấp câu lệnh.
B. Trigger BEFORE UPDATE cấp dòng, kiểm tra điều kiện `:NEW.status = 'Shipped' AND :NEW.shipping_address IS NULL` để phát lỗi.
C. Trigger INSTEAD OF UPDATE trên bảng `orders`.
D. Ràng buộc CHECK trên cột `status`.
*   **Đáp án:** B
*   **Giải thích:** Cần ngăn chặn việc cập nhật trạng thái lỗi trước khi ghi đĩa, ta dùng trigger `BEFORE UPDATE` cấp dòng để có thể kiểm tra giá trị của từng đơn hàng đang sửa đổi `:NEW` và phát lỗi.

**Câu 107.** Viết Assertion `chk_duplicate_email` để đảm bảo: "Không được phép có bất kỳ địa chỉ email nào xuất hiện đồng thời ở bảng `student (email)` và bảng `lecturer (email)`". Lệnh nào sau đây chính xác?
A. `CREATE ASSERTION chk_duplicate_email CHECK (email NOT IN (SELECT email FROM student) AND email NOT IN (SELECT email FROM lecturer));`
B. `CREATE ASSERTION chk_duplicate_email CHECK (NOT EXISTS (SELECT email FROM student INTERSECT SELECT email FROM lecturer));`
C. `ALTER TABLE student ADD CONSTRAINT chk_duplicate_email CHECK (email <> (SELECT email FROM lecturer));`
D. `CREATE TRIGGER chk_duplicate_email BEFORE INSERT ON student CHECK (email NOT IN (SELECT email FROM lecturer));`
*   **Đáp án:** B
*   **Giải thích:** Phép toán `INTERSECT` (giao) lấy ra tập hợp các email trùng nhau giữa hai bảng. Để đảm bảo không trùng, tập giao này phải trống (`NOT EXISTS`). Đây là biểu thức logic toàn cục chính xác cho Assertion.

**Câu 108.** Cho bảng `clazz` có trường sĩ số `number_students` được cập nhật tự động bằng trigger. Khi một sinh viên được chèn vào bảng `student`, trigger `clazz_changes_tg` sau được kích hoạt:
```sql
CREATE TRIGGER clazz_changes_tg
AFTER INSERT ON student
FOR EACH ROW
BEGIN
    UPDATE clazz 
    SET number_students = number_students + 1
    WHERE clazz_id = :NEW.clazz_id;
END;
```
If người dùng chạy câu lệnh chèn đồng thời 10 sinh viên mới thuộc lớp 'LH01': `INSERT INTO student SELECT * FROM temp_student WHERE clazz_id = 'LH01';`. Sĩ số lớp 'LH01' trong bảng `clazz` sẽ thay đổi thế nào sau khi chạy?
A. Chỉ tăng lên 1 đơn vị.
B. Tăng lên đúng 10 đơn vị.
C. Không thay đổi.
D. Báo lỗi đệ quy.
*   **Đáp án:** B
*   **Giải thích:** Trigger được khai báo `FOR EACH ROW` (cấp dòng) và có 10 dòng được chèn thành công. Do đó, trigger sẽ chạy độc lập 10 lần, mỗi lần chạy lệnh UPDATE cộng 1 vào sĩ số, tổng cộng sĩ số tăng 10.

**Câu 109.** Bạn cần viết trigger kiểm tra ràng buộc nghiệp vụ: "Mỗi sinh viên chỉ được phép đăng ký tối đa 20 tín chỉ trong một học kỳ ở bảng `enrollment (student_id, subject_id, semester, credits)`". Trigger này nên được thiết lập như thế nào?
A. BEFORE INSERT cấp dòng, tính tổng tín chỉ hiện tại của sinh viên cộng với tín chỉ môn mới `:NEW.credits`, nếu vượt quá 20 thì báo lỗi.
B. AFTER INSERT cấp câu lệnh để kiểm tra toàn bảng.
C. Ràng buộc CHECK trên cột `credits`.
D. Ràng buộc UNIQUE trên tổ hợp `(student_id, semester)`.
*   **Đáp án:** A
*   **Giải thích:** Cần kiểm tra dữ liệu trước khi chèn để ngăn chặn sớm, ta dùng trigger `BEFORE INSERT` cấp dòng. Trigger sẽ thực hiện câu lệnh SELECT tính tổng tín chỉ đã đăng ký trong kỳ của sinh viên `:NEW.student_id` và cộng thêm môn mới để kiểm tra giới hạn 20.

**Câu 110.** Giả sử bảng `clazz` có chính sách khóa ngoại `ON DELETE RESTRICT` đối với bảng `student`. Bảng `clazz` đang có lớp 'LH01' chứa 5 sinh viên. Nếu người dùng chạy lệnh `DELETE FROM clazz WHERE clazz_id = 'LH01';`, CSDL sẽ có trạng thái như thế nào?
A. Lớp 'LH01' bị xóa, 5 sinh viên có mã lớp chuyển thành NULL.
B. Lớp 'LH01' bị xóa, 5 sinh viên bị xóa theo.
C. Câu lệnh bị từ chối và báo lỗi vi phạm ràng buộc tham chiếu; dữ liệu của cả hai bảng hoàn toàn không thay đổi.
D. Lớp 'LH01' bị xóa, dữ liệu sinh viên vẫn giữ nguyên lớp cũ.
*   **Đáp án:** C
*   **Giải thích:** Chính sách `RESTRICT` ngăn cản tuyệt đối việc xóa bản ghi cha nếu có bản ghi con đang tham chiếu. Giao dịch bị từ chối hoàn toàn (rollback), đưa dữ liệu về trạng thái nguyên vẹn ban đầu.

**Câu 111.** Viết một Trigger cấp dòng trên bảng `employee (emp_id, salary)` để thực thi quy tắc: "Khi cập nhật lương của nhân viên, nếu mức lương mới thấp hơn lương cũ, hệ thống tự động gán lương mới bằng lương cũ, ngược lại nếu lương mới tăng quá 20% so với lương cũ, hệ thống tự động giới hạn mức lương mới chỉ tăng đúng 20%". Khai báo khối code nào sau đây là chính xác?
A.
```sql
BEFORE UPDATE ON employee FOR EACH ROW
BEGIN
    IF :NEW.salary < :OLD.salary THEN
        :NEW.salary := :OLD.salary;
    ELSIF :NEW.salary > :OLD.salary * 1.2 THEN
        :NEW.salary := :OLD.salary * 1.2;
    END IF;
END;
```
B.
```sql
AFTER UPDATE ON employee FOR EACH ROW
BEGIN
    IF :NEW.salary < :OLD.salary THEN
        :NEW.salary := :OLD.salary;
    END IF;
END;
```
C.
```sql
BEFORE UPDATE ON employee FOR EACH STATEMENT
BEGIN
    IF :NEW.salary < :OLD.salary THEN
        UPDATE employee SET salary = :OLD.salary;
    END IF;
END;
```
D.
```sql
INSTEAD OF UPDATE ON employee FOR EACH ROW
BEGIN
    UPDATE employee SET salary = :OLD.salary * 1.2;
END;
```
*   **Đáp án:** A
*   **Giải thích:** Phân tích logic: Sử dụng trigger `BEFORE UPDATE` cấp dòng để có thể thay đổi `:NEW.salary` trước khi ghi đĩa. So sánh các điều kiện lương thấp hơn (:OLD.salary) hoặc tăng quá 20% (:OLD.salary * 1.2) để gán lại tương ứng. Phương án A thể hiện chính xác cú pháp và logic nghiệp vụ.

**Câu 112.** Bạn là một nhà thiết kế CSDL. Bệnh viện yêu cầu: "Khi một bác sĩ bị xóa khỏi bảng `lecturer`, nếu bác sĩ đó đang làm chủ nhiệm lớp học ở bảng `clazz (clazz_id, lecturer_id)`, hệ thống phải tự động gán giá trị NULL cho cột chủ nhiệm lớp học `lecturer_id` của lớp đó". Bạn sẽ hiện thực hóa yêu cầu này như thế nào bằng cách cấu hình khóa ngoại?
A. Định nghĩa khóa ngoại `lecturer_id` ở bảng `clazz` tham chiếu đến bảng `lecturer` với tùy chọn `ON DELETE CASCADE`.
B. Định nghĩa khóa ngoại `lecturer_id` ở bảng `clazz` tham chiếu đến bảng `lecturer` với tùy chọn `ON DELETE SET NULL`.
C. Định nghĩa khóa ngoại ở bảng `lecturer` với tùy chọn `ON DELETE RESTRICT`.
D. Viết trigger AFTER UPDATE trên bảng `clazz`.
*   **Đáp án:** B
*   **Giải thích:** Tùy chọn `ON DELETE SET NULL` của khóa ngoại quy định: khi bản ghi ở bảng cha (`lecturer`) bị xóa, trường khóa ngoại tương ứng ở bảng con (`clazz.lecturer_id`) sẽ tự động được đặt thành NULL.

**Câu 113.** Cho bảng `student` có trường `age`. Thiết lập một ràng buộc kiểm tra thuộc tính: `CHECK (age >= 18)`. Nếu người dùng chèn một sinh viên mới bằng câu lệnh: `INSERT INTO student (student_id, age) VALUES ('Stud099', NULL);` (không có NOT NULL trên age). Kết quả CSDL thế nào?
A. Câu lệnh bị từ chối và báo lỗi vi phạm ràng buộc CHECK.
B. Bản ghi được chèn thành công vào bảng.
C. Hệ thống tự động gán age = 18.
D. Bản ghi bị từ chối vì NULL không lớn hơn hoặc bằng 18.
*   **Đáp án:** B
*   **Giải thích:** Ràng buộc CHECK chỉ từ chối nếu điều kiện trả về giá trị FALSE. Với giá trị NULL, biểu thức logic `NULL >= 18` trả về giá trị UNKNOWN. Theo quy tắc SQL, giá trị UNKNOWN không bị coi là FALSE trong ràng buộc CHECK, do đó bản ghi vẫn được chấp nhận chèn vào bảng.

**Câu 114.** Cho bảng `account (acc_id, balance)` và trigger sau:
```sql
CREATE TRIGGER balance_check_tg
BEFORE UPDATE OF balance ON account
FOR EACH ROW
WHEN (NEW.balance < 0)
BEGIN
    RAISE_APPLICATION_ERROR(-20004, 'Taikhoan khong duoc am');
END;
```
Tài khoản A đang có balance = 100. Chạy câu lệnh: `UPDATE account SET balance = -50 WHERE acc_id = 'A';`. Kết quả giao dịch này thế nào?
A. Bản ghi được cập nhật balance thành -50.
B. Giao dịch bị hủy bỏ, balance của tài khoản A giữ nguyên là 100, và hệ thống xuất thông báo lỗi 'Taikhoan khong duoc am'.
C. Hệ thống tự động gán balance = 0.
D. Tài khoản A bị xóa khỏi bảng.
*   **Đáp án:** B
*   **Giải thích:** Trigger BEFORE UPDATE cấp dòng có điều kiện WHEN thỏa mãn (:NEW.balance = -50 < 0), khối Action được kích hoạt chạy lệnh phát lỗi `RAISE_APPLICATION_ERROR`. Lệnh này hủy bỏ hoàn toàn giao dịch (rollback), trả số dư tài khoản về 100.

**Câu 115.** Tạo một View ngoài hiển thị danh sách lớp kèm sĩ số:
```sql
CREATE VIEW v_clazz_info AS
SELECT clazz_id, name, number_students FROM clazz;
```
Người dùng muốn cập nhật sĩ số lớp học trực tiếp qua view bằng câu lệnh: `UPDATE v_clazz_info SET number_students = 45 WHERE clazz_id = 'LH01';`. Để DBMS thực hiện được câu lệnh này, lập trình viên cần viết trigger nào dưới đây?
A. Trigger BEFORE UPDATE trên bảng `clazz`.
B. Trigger INSTEAD OF UPDATE trên View `v_clazz_info` để thực hiện UPDATE bảng `clazz`.
C. Trigger AFTER UPDATE trên View `v_clazz_info`.
D. Không cần viết trigger vì view này tự động cập nhật được.
*   **Đáp án:** B
*   **Giải thích:** View phức tạp (kết hợp JOIN hoặc Select đơn giản) để tường minh hóa thao tác, trong lý thuyết thiết kế, trigger INSTEAD OF UPDATE là giải pháp chuẩn mực để dịch cập nhật view xuống bảng gốc.

**Câu 116.** Bạn là một DBA. Công ty yêu cầu: "Khi thông tin địa chỉ email của một sinh viên trong bảng `student` bị sửa đổi, hệ thống phải tự động kiểm tra xem email mới này có bị trùng lặp với bất kỳ email nào khác trong bảng hay không. Nếu trùng, phải phục hồi lại email cũ và báo lỗi". Bạn sẽ cấu hình trigger thế nào?
A. Trigger BEFORE UPDATE cấp dòng trên cột email bảng `student`, thực hiện SELECT kiểm tra đếm sự tồn tại của email mới `:NEW.email`, nếu lớn hơn 0 thì báo lỗi.
B. Trigger AFTER UPDATE cấp câu lệnh để quét bảng.
C. Ràng buộc FOREIGN KEY trên cột email.
D. Trigger BEFORE DELETE trên bảng `student`.
*   **Đáp án:** A
*   **Giải thích:** Dùng trigger `BEFORE UPDATE` cấp dòng trên cột email để có thể chặn giao dịch ghi đĩa sớm khi phát hiện email mới `:NEW.email` trùng lặp với email của các bản ghi hiện có khác.

**Câu 117.** Một trường học quy định: "Sinh viên chỉ được phép đăng ký học môn Thực hành Cơ sở dữ liệu (mã 'THCSDL') nếu sinh viên đó đã đạt điểm thi môn Cơ sở dữ liệu lý thuyết (mã 'LTSD' có điểm >= 5.0) ở bảng `enrollment`". Để thực thi quy tắc này tự động khi sinh viên đăng ký môn học mới, giải pháp nào sau đây chính xác?
A. Cấu hình ràng buộc khóa ngoại FOREIGN KEY.
B. Viết một trigger BEFORE INSERT trên bảng `enrollment` cấp dòng, kiểm tra xem đã tồn tại bản ghi đạt môn 'LTSD' của sinh viên `:NEW.student_id` chưa, nếu chưa thì báo lỗi hủy giao dịch.
C. Cấu hình ràng buộc CHECK trên cột mã môn học.
D. Viết trigger AFTER DELETE trên bảng `subject`.
*   **Đáp án:** B
*   **Giải thích:** Ràng buộc liên quan đến dữ liệu lịch sử ở bảng khác không thể làm bằng CHECK constraint thông thường hay FOREIGN KEY đơn giản. Ta dùng trigger `BEFORE INSERT` cấp dòng để thực hiện truy vấn kiểm tra điều kiện tiên quyết trước khi chèn đăng ký mới.

**Câu 118.** Cho bảng `student` và trigger sau:
```sql
CREATE TRIGGER check_gpa_limits
BEFORE INSERT OR UPDATE OF gpa ON student
FOR EACH ROW
BEGIN
    IF :NEW.gpa < 0.0 OR :NEW.gpa > 4.0 THEN
        :NEW.gpa := :OLD.gpa;
    END IF;
END;
```
Sinh viên A đang có gpa = 3.2. Chạy câu lệnh SQL: `UPDATE student SET gpa = 4.5 WHERE student_id = 'A';`. Kết quả gpa của sinh viên A sau khi kết thúc là bao nhiêu?
A. 4.5.
B. 3.2.
C. 4.0.
D. NULL.
*   **Đáp án:** B
*   **Giải thích:** Trigger BEFORE UPDATE kích hoạt khi sửa đổi cột gpa. Phát hiện gpa mới (4.5) vượt quá 4.0, trigger tự động gán lại `:NEW.gpa := :OLD.gpa;` (tức là 3.2). Kết quả gpa giữ nguyên là 3.2.

**Câu 119.** Thiết lập Assertion `chk_monitor_class` đảm bảo: "Lớp trưởng của một lớp học (`monitor_id` trong bảng `clazz`) phải là một sinh viên thuộc lớp đó (tức là có `clazz_id` trùng khớp ở bảng `student`)". Câu lệnh nào sau đây chính xác?
A. `CREATE ASSERTION chk_monitor_class CHECK (NOT EXISTS (SELECT * FROM clazz c WHERE c.monitor_id NOT IN (SELECT student_id FROM student WHERE clazz_id = c.clazz_id)));`
B. `CREATE ASSERTION chk_monitor_class CHECK (monitor_id = student_id);`
C. `ALTER TABLE clazz ADD CONSTRAINT chk_monitor_class CHECK (monitor_id IN (SELECT student_id FROM student));`
D. `CREATE TRIGGER chk_monitor_class BEFORE UPDATE ON clazz CHECK (monitor_id = student_id);`
*   **Đáp án:** A
*   **Giải thích:** Câu lệnh Assertion phải bao quát logic: Không tồn tại lớp nào (`NOT EXISTS`) mà mã lớp trưởng của lớp đó (`c.monitor_id`) không nằm trong tập hợp các mã sinh viên thuộc chính lớp đó (`clazz_id = c.clazz_id`). Do đó A chính xác.

**Câu 120.** Một hệ thống bán hàng trực tuyến có CSDL lưu bảng `PRODUCT` trên đĩa cứng. DBA nhận thấy đĩa cứng sắp đầy. DBA quyết định cấu hình nén dữ liệu vật lý (Data Compression) cho bảng sản phẩm ở mức Trong. Đánh giá ảnh hưởng của việc nén này đối với các câu lệnh SQL tìm kiếm sản phẩm của người dùng?
A. Người dùng phải viết thêm từ khóa UNCOMPRESS trong câu lệnh SELECT để giải nén dữ liệu.
B. Nhờ tính độc lập dữ liệu vật lý được đảm bảo bởi ánh xạ Conceptual/Internal, các câu lệnh SQL của người dùng hoàn toàn giữ nguyên, DBMS tự động thực hiện việc giải nén dữ liệu khi đọc đĩa.
C. Tốc độ tìm kiếm sản phẩm tự động tăng lên gấp 10 lần.
D. Tất cả các hình ảnh sản phẩm trong bảng sẽ bị giảm chất lượng hiển thị.
*   **Đáp án:** B
*   **Giải thích:** Nén dữ liệu vật lý là thay đổi mức Trong (Internal). Độc lập dữ liệu vật lý đảm bảo mức khái niệm và mức Ngoài không bị tác động. DBMS sẽ tự động giải nén dữ liệu khi đọc từ đĩa cứng và trả về dữ liệu chuẩn cho lược đồ khái niệm trước khi hiển thị cho người dùng.

**Câu 121.** Trong một trường đại học, Phòng Đào tạo sử dụng chương trình A để quản lý sinh viên, Khoa CNTT sử dụng chương trình B để quản lý điểm của sinh viên CNTT. Khi một sinh viên CNTT xin thôi học, Phòng Đào tạo xóa tên sinh viên này trong chương trình A. Nếu trường áp dụng cách tiếp cận hệ thống tập tin rời rạc, điều gì sẽ xảy ra ở khoa CNTT?
A. Tên sinh viên tự động bị xóa khỏi chương trình B.
B. Sinh viên vẫn tồn tại trong danh sách của khoa CNTT ở chương trình B, dẫn đến tình trạng không nhất quán dữ liệu.
C. Chương trình B sẽ tự động báo lỗi kết nối.
D. Khoa CNTT không thể mở được chương trình B nữa.
*   **Đáp án:** B
*   **Giải thích:** Do dữ liệu được lưu trữ rời rạc trong cách tiếp cận tệp tin, việc xóa dữ liệu ở ứng dụng này không tự động lan truyền sang ứng dụng khác, tạo ra lỗi không nhất quán dữ liệu (inconsistent data).

**Câu 122.** Một công ty kinh doanh bất động sản có CSDL chứa bảng `KHACH_HANG` lưu thông tin số chứng minh nhân dân (CMND) của khách hàng. Để đáp ứng quy định mới của pháp luật, công ty yêu cầu đổi trường `CMND` thành `CCCD` (Căn cước công dân) và tăng độ dài từ 9 ký tự lên 12 ký tự. Đây là sự thay đổi ở mức nào và DBA cần làm gì để tránh lỗi cho các ứng dụng đang chạy?
A. Thay đổi ở mức Trong; DBA cần thay đổi cấu trúc đĩa cứng.
B. Thay đổi ở mức Khái niệm; DBA cần cập nhật lược đồ khái niệm và hiệu chỉnh ánh xạ External/Conceptual để các view ngoài của ứng dụng cũ vẫn hoạt động bình thường (ví dụ: tự động cắt chuỗi hoặc ánh xạ trường cũ vào trường mới).
C. Thay đổi ở mức Ngoài; DBA phải viết lại toàn bộ giao diện ứng dụng.
D. CSDL không cho phép thực hiện thay đổi này.
*   **Đáp án:** B
*   **Giải thích:** Thay đổi tên trường và kiểu dữ liệu của bảng là thay đổi ở Lược đồ Khái niệm (Conceptual Schema). Để ứng dụng cũ không bị lỗi, ánh xạ External/Conceptual kết nối view ngoài của ứng dụng cũ với lược đồ khái niệm mới cần được cập nhật phù hợp.

**Câu 123.** Một nhà thiết kế CSDL thực hiện chuyển đổi mô hình thực thể ERD sang mô hình quan hệ (Relational Model) gồm các bảng dữ liệu cụ thể. Hoạt động này của nhà thiết kế tương ứng với việc xây dựng yếu tố nào?
A. Xây dựng thể hiện của cơ sở dữ liệu (Instance).
B. Xây dựng lược đồ khái niệm (Conceptual Schema).
C. Xây dựng lược đồ trong (Internal Schema).
D. Xây dựng giao diện người dùng mức ngoài.
*   **Đáp án:** B
*   **Giải thích:** Việc chuyển đổi mô hình khái niệm (ERD) sang lược đồ các bảng, thuộc tính, khóa chính, khóa ngoại là hoạt động thiết kế cấu trúc logic của toàn bộ CSDL, tức là xây dựng Lược đồ Khái niệm (Conceptual Schema).

**Câu 124.** Bạn được giao nhiệm vụ phân quyền cho nhóm nhân viên Marketing của công ty. Nhóm này chỉ có nhu cầu xem danh sách email và số điện thoại của khách hàng để gửi tin nhắn quảng cáo, tuyệt đối không được xem số dư tài khoản hay lịch sử giao dịch ngân hàng của khách. Bạn sẽ thực hiện việc này như thế nào?
A. Cấp quyền truy cập toàn bộ bảng `KHACH_HANG` cho nhân viên Marketing và yêu cầu họ cam kết bảo mật.
B. Tạo một Khung nhìn ngoài (External View) chỉ chứa các cột `HoTen`, `Email`, `SoDienThoai` từ bảng khách hàng và cấp quyền SELECT duy nhất trên view này cho nhóm Marketing.
C. Yêu cầu nhóm Marketing tự xuất file Excel từ CSDL gốc của thủ quỹ.
D. Thiết lập mã hóa toàn bộ bảng khách hàng ở mức Trong.
*   **Đáp án:** B
*   **Giải thích:** Việc sử dụng Khung nhìn ngoài (View) kết hợp phân quyền cụ thể trên view đó là giải pháp chuẩn mực trong CSDL để đáp ứng nhu cầu thông tin tối thiểu và bảo mật các trường dữ liệu nhạy cảm.

**Câu 125.** Một lập trình viên viết một chương trình phần mềm bằng ngôn ngữ Java để kết nối và thực hiện truy vấn dữ liệu từ cơ sở dữ liệu SQL Server. Lập trình viên này đóng vai trò là nhóm người dùng nào trong môi trường CSDL?
A. Database Administrator (DBA).
B. Database Designer.
C. Application Programmer (Lập trình viên ứng dụng).
D. Naive end-user.
*   **Đáp án:** C
*   **Giải thích:** Lập trình viên viết các chương trình ứng dụng để thao tác, truy xuất dữ liệu từ CSDL phục vụ người dùng cuối được xếp vào nhóm Lập trình viên ứng dụng (Application Programmers) trong môi trường CSDL.

**Câu 126.** Khi hệ thống cơ sở dữ liệu của công ty vận hành thực tế, số lượng bản ghi trong bảng `DON_HANG` tăng từ 0 lên 1,000,000 dòng sau một năm hoạt động. Sự thay đổi này mô tả sự thay đổi của yếu tố nào?
A. Thay đổi lược đồ khái niệm (Conceptual Schema).
B. Thay đổi lược đồ trong (Internal Schema).
C. Thay đổi thể hiện của cơ sở dữ liệu (Database Instance).
D. Thay đổi mô hình dữ liệu (Data Model).
*   **Đáp án:** C
*   **Giải thích:** Số lượng dòng dữ liệu tăng lên là sự biến động của chính dữ liệu thực tế lưu trữ tại các thời điểm khác nhau, tương ứng với sự thay đổi của thể hiện cơ sở dữ liệu (Instance). Cấu trúc bảng (Schema) vẫn giữ nguyên.

**Câu 127.** Nhóm nghiên cứu thị trường sử dụng công cụ Tableau để kết nối trực tiếp vào kho dữ liệu (Data Warehouse) của công ty và tự kéo thả các chiều phân tích dữ liệu nhằm tìm ra xu hướng mua sắm của khách hàng. Nhóm này thuộc phân loại người dùng nào?
A. Database Designers.
B. Naive end-users.
C. Sophisticated end-users (Người dùng tinh thông).
D. Database Administrators (DBA).
*   **Đáp án:** C
*   **Giải thích:** Sophisticated end-users là những người dùng có khả năng sử dụng các công cụ phân tích dữ liệu phức tạp hoặc tự viết truy vấn phân tích sâu mà không cần thông qua các ứng dụng định sẵn của lập trình viên.

**Câu 128.** Doanh nghiệp phát triển một hệ thống quản lý chuỗi cung ứng toàn cầu. Mỗi quốc gia đối tác có một quy định khác nhau về định dạng thuế suất và đơn vị tiền tệ. Để hệ thống hoạt động thống nhất mà không phải thay đổi cấu trúc bảng lưu trữ trung tâm, DBA nên ứng dụng đặc trưng nào của kiến trúc ANSI-SPARC?
A. Thiết kế mỗi quốc gia một Lược đồ Trong riêng biệt.
B. Xây dựng các Khung nhìn ngoài (External Views) riêng cho từng quốc gia để tự động quy đổi định dạng tiền tệ và thuế suất phù hợp qua ánh xạ ngoài/khái niệm.
C. Yêu cầu tất cả các quốc gia phải dùng chung một định dạng hiển thị.
D. Tạo nhiều lược đồ khái niệm khác nhau cho cùng một CSDL vật lý.
*   **Đáp án:** B
*   **Giải thích:** Hỗ trợ nhiều view ngoài cho phép hiển thị cùng một dữ liệu logic dưới các định dạng khác nhau phù hợp với từng đối tượng người dùng (ở các quốc gia khác nhau) mà không làm ảnh hưởng đến cấu trúc lưu trữ logic thống nhất ở mức khái niệm.

**Câu 129.** Khái niệm "Data independence" (Độc lập dữ liệu) trong kiến trúc ANSI-SPARC có ý nghĩa thực tiễn lớn nhất đối với doanh nghiệp là gì?
A. Giúp doanh nghiệp không cần mua bản quyền phần mềm DBMS nữa.
B. Tiết kiệm chi phí bảo trì phần mềm và tăng tốc độ phát triển ứng dụng mới bằng cách giảm thiểu sự ảnh hưởng chéo khi thay đổi cấu trúc hệ thống.
C. Giúp dữ liệu tự động lưu trữ mà không cần ổ đĩa cứng.
D. Cho phép người dùng cuối tự sửa đổi cấu trúc bảng dữ liệu.
*   **Đáp án:** B
*   **Giải thích:** Ý nghĩa thực tiễn lớn nhất của độc lập dữ liệu là cô lập các thay đổi ở các tầng kiến trúc. Khi cấu trúc đĩa thay đổi hoặc cấu trúc bảng logic thay đổi, các chương trình ứng dụng mức ngoài hầu như không cần sửa đổi, giúp giảm chi phí bảo trì phần mềm cho doanh nghiệp.

**Câu 130.** Hệ thống đặt phòng khách sạn gặp lỗi: Khi nhân viên lễ tân A đang mở màn hình cập nhật thông tin phòng 301, nhân viên lễ tân B cũng mở màn hình này và thực hiện check-in cho khách khác. Cuối cùng, thông tin của cả hai khách hàng đều bị ghi đè lỗi trên phòng 301. Lỗi này xảy ra do thành phần nào của DBMS hoạt động kém hiệu quả?
A. Dịch vụ bảo mật (Security control).
B. Bộ phận quản lý danh mục (Catalog manager).
C. Bộ kiểm soát giao dịch đồng thời (Concurrency Control Manager) ở chức năng Thao tác/Quản lý.
D. Dịch vụ sao lưu và phục hồi (Backup and recovery).
*   **Đáp án:** C
*   **Giải thích:** Lỗi ghi đè chéo khi truy cập đồng thời là do cơ chế khóa (locking) hoặc điều khiển truy cập đồng thời (Concurrency Control) của DBMS không được thiết lập hoặc hoạt động không đúng cách để cách ly các giao dịch chạy song song.

---

### PHẦN 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 131 ĐẾN 140

**Câu 131.** Bạn muốn thiết lập hệ thống trigger để quản lý bảng `employee`. Những thiết kế trigger nào dưới đây là hợp lý và tuân thủ đúng quy tắc?
A. Sử dụng trigger `BEFORE INSERT` cấp dòng để tự động chuẩn hóa định dạng chữ hoa cho tên nhân viên `:NEW.emp_name := UPPER(:NEW.emp_name);`.
B. Sử dụng trigger `AFTER UPDATE` cấp dòng để ghi lại lịch sử thay đổi phòng ban của nhân viên vào bảng `audit_log`.
C. Sử dụng trigger `BEFORE UPDATE` cấp câu lệnh để tự động cộng dồn lương của toàn bộ nhân viên.
D. Sử dụng trigger `BEFORE DELETE` cấp dòng trên bảng nhân viên để kiểm tra nếu nhân viên đang làm trưởng phòng ở bảng khác thì chặn không cho xóa.
*   **Đáp án:** A, B, D
*   **Giải thích:** Chuẩn hóa dữ liệu dùng BEFORE INSERT cấp dòng (A), ghi log dùng AFTER UPDATE cấp dòng (B), chặn xóa dựa trên liên kết bảng dùng BEFORE DELETE cấp dòng (D) là các thiết kế trigger hoàn toàn chuẩn xác. Không dùng trigger cấp câu lệnh để tính toán cộng dồn trực tiếp từng bản ghi (C sai).

**Câu 132.** Trên bảng `student (student_id, first_name, last_name, gender, clazz_id)`. Những thao tác nào dưới đây sẽ làm kích hoạt trigger được cấu hình `AFTER UPDATE OF clazz_id`?
A. Người dùng chạy câu lệnh đổi mã lớp của sinh viên từ 'LH01' thành 'LH02'.
B. Người dùng chạy câu lệnh đổi họ tên sinh viên nhưng giữ nguyên mã lớp.
C. Người dùng chạy câu lệnh chèn thêm một sinh viên mới vào lớp 'LH01'.
D. Người dùng chạy câu lệnh chuyển mã lớp của sinh viên về giá trị NULL.
*   **Đáp án:** A, D
*   **Giải thích:** Trigger chỉ kích hoạt khi có sự kiện UPDATE tác động vào chính cột được chỉ định (`clazz_id`). Đổi mã lớp (A) và chuyển mã lớp về NULL (D) là các thao tác UPDATE trên cột `clazz_id`. Đổi tên (B) hay INSERT mới (C) không kích hoạt trigger này.

**Câu 133.** Khi xây dựng hệ thống CSDL lớn, những giải pháp nào dưới đây giúp thay thế việc sử dụng Assertion kém hiệu năng mà vẫn bảo vệ được tính toàn vẹn dữ liệu?
A. Sử dụng các ràng buộc khóa ngoại (FOREIGN KEY) và ràng buộc CHECK tích hợp sẵn của bảng.
B. Sử dụng các Trigger được cấu hình cụ thể trên các sự kiện tương ứng để kiểm tra nghiệp vụ và phát lỗi hủy giao dịch.
C. Thực hiện kiểm tra toàn vẹn dữ liệu ở tầng logic ứng dụng (Client side) trước khi gửi truy vấn đến DBMS.
D. Tắt bỏ hoàn toàn các tính năng bảo mật của DBMS.
*   **Đáp án:** A, B, C
*   **Giải thích:** Ràng buộc tích hợp (A), Trigger kiểm soát động trên server (B) và kiểm tra ở tầng ứng dụng Client (C) là các giải pháp thực tế được sử dụng để thay thế cho Assertion.

**Câu 134.** Cho View kết hợp: `v_student_clazz` hiển thị thông tin học sinh và tên lớp học tương ứng. Những câu lệnh nào dưới đây người dùng KHÔNG THỂ thực thi trực tiếp trên View này nếu không có trigger `INSTEAD OF` tương ứng?
A. `INSERT INTO v_student_clazz (student_id, first_name, clazz_name) VALUES ('S100', 'Nam', 'CNTT1');`
B. `SELECT student_name, clazz_name FROM v_student_clazz;`
C. `UPDATE v_student_clazz SET clazz_name = 'CNTT2' WHERE student_id = 'S001';`
D. `DELETE FROM v_student_clazz WHERE student_id = 'S001';`
*   **Đáp án:** A, C, D
*   **Giải thích:** Phép SELECT (B) chạy bình thường trên view. Các câu lệnh sửa đổi dữ liệu (INSERT - A, UPDATE - C, DELETE - D) trên view kết hợp JOIN nhiều bảng bắt buộc phải có trigger INSTEAD OF để DBMS biết cách phân bổ dữ liệu xuống bảng gốc.

**Câu 135.** Những phát biểu nào dưới đây đúng khi nói về biến `:NEW` và `:OLD` trong trigger cấp dòng của Oracle?
A. Biến `:NEW` chỉ có giá trị trong sự kiện INSERT và UPDATE.
B. Biến `:OLD` chỉ có giá trị trong sự kiện DELETE và UPDATE.
C. Ta có thể gán lại giá trị cho biến `:NEW` trong trigger BEFORE.
D. Ta có thể gán lại giá trị cho biến `:OLD` trong trigger AFTER.
*   **Đáp án:** A, B, C
*   **Giải thích:** Biến NEW/OLD khả dụng tương ứng với sự kiện (A, B). Trong trigger BEFORE ta được phép thay đổi giá trị của `:NEW` (C). Không được phép gán lại giá trị cho `:OLD` hoặc `:NEW` ở trigger AFTER (D sai).

**Câu 136.** Một bảng `clazz` có khóa chính `clazz_id`. Bảng `student` có khóa ngoại `clazz_id` tham chiếu đến bảng `clazz`. Những câu lệnh nào dưới đây sẽ bị DBMS từ chối nếu khóa ngoại được cấu hình mặc định (Reject)?
A. Thêm một sinh viên mới có `clazz_id = 'LH99'` vào bảng `student` (biết 'LH99' không tồn tại ở bảng `clazz`).
B. Xóa một lớp học khỏi bảng `clazz` mà lớp học đó đang có sinh viên tham chiếu ở bảng `student`.
C. Cập nhật mã lớp của một lớp học ở bảng `clazz` từ 'LH01' thành 'LH02' (biết lớp 'LH01' đang có sinh viên tham chiếu).
D. Xóa một sinh viên ra khỏi bảng `student`.
*   **Đáp án:** A, B, C
*   **Giải thích:** Thêm con mồ côi (A), xóa gia đình đang có con (B), sửa khóa cha đang có con (C) đều vi phạm tính toàn vẹn tham chiếu của khóa ngoại mặc định nên bị từ chối. Xóa sinh viên ở bảng con (D) hoàn toàn được phép và không bị chặn.

**Câu 137.** Những hành vi nào dưới đây có thể dẫn đến lỗi vòng lặp trigger vô hạn (đệ quy)?
A. Trigger ON UPDATE bảng A thực hiện câu lệnh UPDATE bảng A.
B. Trigger ON UPDATE bảng A thực hiện UPDATE bảng B, và trên bảng B có trigger ON UPDATE thực hiện UPDATE bảng A.
C. Trigger ON INSERT bảng A thực hiện INSERT bảng B.
D. Trigger ON DELETE bảng A thực hiện SELECT bảng A.
*   **Đáp án:** A, B
*   **Giải thích:** Đệ quy trực tiếp (A) và đệ quy gián tiếp (B) là các nguyên nhân tạo ra vòng lặp vô hạn của trigger. INSERT bảng khác (C) hoặc SELECT chính bảng đó (D) không gây đệ quy vô hạn.

**Câu 138.** Những phát biểu nào dưới đây đúng về tầm ảnh hưởng của các trigger khi thực hiện giao dịch lớn trên CSDL?
A. Viết quá nhiều trigger phức tạp sẽ làm sụt giảm tốc độ xử lý các giao dịch sửa đổi dữ liệu (INSERT/UPDATE/DELETE).
B. Trigger giúp tập trung hóa việc kiểm soát các quy tắc kinh doanh trên server độc lập với ứng dụng client.
C. Trigger AFTER INSERT cấp dòng chạy N lần tương ứng với N dòng được chèn thành công.
D. Trigger Statement-level luôn chạy N lần cho N dòng bị tác động.
*   **Đáp án:** A, B, C
*   **Giải thích:** Statement-level trigger chỉ chạy đúng 1 lần cho cả câu lệnh, không phải N lần (D sai). A, B, C là các phát biểu đúng đắn về trigger.

**Câu 139.** Ràng buộc kiểm tra CHECK dựa trên thuộc tính (Attribute-based check) có những đặc điểm nào dưới đây?
A. Được khai báo trực tiếp ở cột.
B. Chỉ được kiểm tra khi thuộc tính đó được chèn hoặc cập nhật giá trị mới.
C. Không được tự động kiểm tra lại khi bảng khác được tham chiếu thay đổi dữ liệu.
D. Cho phép so sánh trực tiếp hai cột bất kỳ trong cùng một dòng dữ liệu mà không cần subquery.
*   **Đáp án:** A, B, C
*   **Giải thích:** Attribute-based check khai báo ở cột (A), timing khi chèn/sửa cột đó (B), không tự động kiểm tra lại khi bảng khác thay đổi (C). Nó không cho phép so sánh trực tiếp hai cột khác nhau trong dòng mà không dùng subquery (D sai - đó là tính năng của Tuple-based check).

**Câu 140.** Để đảm bảo an toàn cho hệ thống khi sử dụng Trigger, lập trình viên cần tuân thủ những nguyên tắc thiết kế nào?
A. Kiểm tra kỹ logic của trigger để tránh đệ quy vô hạn.
B. Không lạm dụng trigger cho các tác vụ đơn giản có thể làm bằng ràng buộc CHECK hoặc FOREIGN KEY.
C. Tránh viết các trigger thực thi quá nhiều phép tính toán nặng nề hoặc kết nối mạng ngoài trong giờ cao điểm.
D. Bắt buộc phải viết trigger cho mọi cột của bảng để kiểm tra bảo mật.
*   **Đáp án:** A, B, C
*   **Giải thích:** Tránh đệ quy (A), không lạm dụng thay thế ràng buộc (B), tránh tác vụ nặng gây trễ giao dịch (C) là các nguyên tắc thiết kế trigger an toàn. Không viết trigger cho mọi cột vì gây lãng phí hiệu năng nghiêm trọng (D sai).

---

### PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 141 ĐẾN 150

**Câu 141.** Để tạo khẳng định đảm bảo tổng ngân sách của tất cả phòng ban phải nhỏ hơn 10 tỷ, ta viết: `CREATE ASSERTION chk_budget CHECK ((SELECT _____ (budget) FROM department) < 10000000000);`
*   **Đáp án:** SUM
*   **Giải thích:** Hàm `SUM` dùng để tính tổng ngân sách của tất cả các phòng ban trong bảng department.

**Câu 142.** Khi viết trigger cập nhật điểm thi, để lưu lại điểm cũ trước khi sửa, ta sử dụng biến dòng cũ là _____ .
*   **Đáp án:** :OLD (hoặc OLD)
*   **Giải thích:** Biến OLD (hoặc :OLD trong Oracle) chứa giá trị thuộc tính trước khi xảy ra sự kiện cập nhật.

**Câu 143.** Trigger thời điểm _____ được kích hoạt trước khi dữ liệu thay đổi được ghi xuống đĩa cứng vật lý, giúp kiểm tra tính hợp lệ dữ liệu sớm để tiết kiệm I/O.
*   **Đáp án:** BEFORE
*   **Giải thích:** BEFORE trigger chạy trước khi ghi đĩa vật lý.

**Câu 144.** Trigger thời điểm _____ được kích hoạt sau khi dữ liệu đã được ghi đĩa thành công, thích hợp cho việc ghi nhật ký lịch sử dữ liệu (auditing).
*   **Đáp án:** AFTER
*   **Giải thích:** AFTER trigger chạy sau khi dữ liệu đã hợp lệ và được cập nhật thành công trên đĩa.

**Câu 145.** Khi chèn một sinh viên mới, để tự động kiểm tra xem mã lớp học chèn vào có tồn tại ở bảng lớp hay không, ta nên sử dụng ràng buộc _____ thay vì dùng trigger.
*   **Đáp án:** khóa ngoại (hoặc FOREIGN KEY)
*   **Giải thích:** Ràng buộc khóa ngoại tối ưu hiệu năng hơn trigger cho việc kiểm tra tồn tại liên kết bảng.

**Câu 146.** Cú pháp để loại bỏ một khẳng định khỏi CSDL là: `_____ ASSERTION numberStdInClass;`
*   **Đáp án:** DROP
*   **Giải thích:** Lệnh `DROP ASSERTION` dùng để xóa một Assertion.

**Câu 147.** Để viết một trigger thay thế câu lệnh cập nhật trên view ảo bằng câu lệnh cập nhật xuống bảng gốc, ta khai báo thời điểm là _____ .
*   **Đáp án:** INSTEAD OF
*   **Giải thích:** INSTEAD OF trigger thay thế hành động trên view, chỉ dùng cho view.

**Câu 148.** Trigger cấp dòng được phân biệt nhờ tùy chọn `FOR EACH _____` trong cú pháp khai báo.
*   **Đáp án:** ROW
*   **Giải thích:** FOR EACH ROW chỉ định trigger hoạt động ở cấp dòng.

**Câu 149.** Trong cú pháp Trigger của PostgreSQL, khối lệnh hành động được viết bên trong hàm độc lập, và trigger gọi hàm này bằng mệnh đề `EXECUTE _____ <tên_hàm>();`
*   **Đáp án:** PROCEDURE (hoặc FUNCTION)
*   **Giải thích:** PostgreSQL yêu cầu định nghĩa hàm trigger trước, sau đó trigger gọi hàm qua `EXECUTE PROCEDURE` (hoặc `EXECUTE FUNCTION` tùy phiên bản).

**Câu 150.** Biến đặc biệt _____ trong trigger cấp dòng của sự kiện UPDATE chứa các giá trị thuộc tính mới được cập nhật.
*   **Đáp án:** NEW (hoặc :NEW)
*   **Giải thích:** Biến NEW đại diện cho giá trị của dòng dữ liệu sau khi được cập nhật.

---
---

## ĐỢT 4: CÂU HỎI MỨC ĐỘ VẬN DỤNG CAO (CÂU 151 ĐẾN 200)

### PHẦN 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 151 ĐẾN 180

**Câu 151.** Phát hiện lỗi logic/vận hành nghiêm trọng trong đoạn mã Trigger viết bằng PL/SQL trên hệ quản trị Oracle sau:
```sql
CREATE OR REPLACE TRIGGER audit_sal_tg
AFTER UPDATE OF salary ON employee
FOR EACH ROW
BEGIN
    UPDATE employee 
    SET salary = :NEW.salary * 1.05
    WHERE emp_id = :NEW.emp_id;
END;
```
Điều gì sẽ xảy ra khi một nhân viên được cập nhật lương và kích hoạt trigger này?
A. Lương nhân viên được cập nhật thành công và tăng thêm 5%.
B. Hệ thống báo lỗi đệ quy vô hạn hoặc lỗi bảng đang biến đổi (Mutating Table Error) và hủy bỏ hoàn toàn giao dịch, do trigger cấp dòng trên bảng `employee` lại thực hiện cập nhật chính bảng `employee`.
C. Bản ghi nhân viên đó bị xóa khỏi CSDL.
D. Hệ thống tự động khóa tài khoản của quản trị viên DBA.
*   **Đáp án:** B
*   **Giải thích:** Đây là lỗi Mutating Table kinh điển trong Oracle. Trigger cấp dòng (`FOR EACH ROW`) đang thực thi trên bảng `employee` không được phép thực hiện câu lệnh UPDATE/INSERT/DELETE trên chính bảng `employee` đó, vì dữ liệu đang trong trạng thái biến đổi chưa ổn định. Hành động này cũng tạo ra đệ quy vô hạn.

**Câu 152.** Lỗi "Mutating Table" (Bảng đang biến đổi) trong Oracle PL/SQL thường xảy ra trong tình huống nào sau đây đối với Trigger?
A. Khi trigger cấp câu lệnh thực hiện phép SELECT trên bảng khác.
B. Khi một trigger cấp dòng (Row-level trigger) thực hiện câu lệnh SELECT hoặc UPDATE/INSERT/DELETE trên chính bảng dữ liệu đang bị thay đổi bởi câu lệnh SQL kích hoạt trigger đó.
C. Khi trigger được định nghĩa trên View loại INSTEAD OF.
D. Khi CSDL bị mất kết nối mạng giữa chừng.
*   **Đáp án:** B
*   **Giải thích:** Mutating Table là lỗi bảo vệ của DBMS. Khi một dòng đang được sửa đổi (giao dịch chưa commit), bảng đó được coi là đang biến đổi (mutating). Một row-level trigger trên bảng đó nếu cố đọc (SELECT) hoặc ghi trên chính bảng đó sẽ bị chặn để tránh đọc dữ liệu rác hoặc tạo đệ quy lỗi.

**Câu 153.** Phân tích lỗi hệ thống trong kịch bản: Trên bảng `order_items` (chi tiết đơn hàng), lập trình viên viết một trigger cấp dòng `AFTER INSERT` để tự động tính lại tổng tiền. Trong thân trigger, lập trình viên viết câu lệnh: `SELECT SUM(price * quantity) INTO v_total FROM order_items WHERE order_id = :NEW.order_id;`. Khi chèn một mặt hàng mới, CSDL sẽ xử lý thế nào?
A. Tính toán thành công và cập nhật tổng tiền.
B. Phát lỗi Mutating Table và dừng giao dịch, vì trigger cấp dòng trên `order_items` không được phép SELECT trên chính bảng `order_items`.
C. Hệ thống tự động bỏ qua bản ghi mới chèn.
D. DBMS tự động đổi kiểu dữ liệu của cột thành số nguyên.
*   **Đáp án:** B
*   **Giải thích:** Trigger cấp dòng trên `order_items` cố gắng đọc toàn bộ bảng `order_items` bằng lệnh `SUM` khi bảng này đang biến đổi (dòng mới đang được chèn dở dang), dẫn đến lỗi Mutating Table trong Oracle.

**Câu 154.** Đánh giá tác động hiệu năng khi một doanh nghiệp lớn có 10,000,000 khách hàng sử dụng một khẳng định (Assertion) chứa câu lệnh `SELECT COUNT(*)` lồng nhau để đảm bảo tổng số dư tài khoản của tất cả khách hàng luôn khớp với quỹ dự trữ ngân hàng. Khi có 1,000 giao dịch gửi tiền đồng thời diễn ra mỗi giây, điều gì sẽ xảy ra?
A. Hệ thống hoạt động mượt mà nhờ cơ chế tối ưu hóa của hệ điều hành.
B. DBMS sẽ bị nghẽn hoàn toàn và treo hệ thống (cạn kiệt I/O đĩa và CPU) do phải chạy lại 1,000 lần phép quét toàn bộ bảng (Table Scan) gồm 10 triệu dòng để kiểm tra Assertion cho mỗi giao dịch.
C. Dung lượng đĩa cứng của CSDL tự động giảm đi.
D. Tất cả tài khoản khách hàng tự động bị khóa để bảo mật.
*   **Đáp án:** B
*   **Giải thích:** Phép toán quét bảng và đếm dòng (`COUNT(*)`) trên dữ liệu lớn có chi phí cực kỳ đắt đỏ. Chạy lại phép toán này 1000 lần/giây sẽ làm quá tải hệ thống đĩa cứng, gây nghẽn nghiêm trọng. Đây là lý do vì sao Assertion không được dùng trong thực tế.

**Câu 155.** Để khắc phục triệt để hạn chế về mặt hiệu năng của Assertion ở Câu 154, nhà thiết kế CSDL nên chuyển đổi sang giải pháp tối ưu nào bằng Trigger?
A. Thay thế bằng trigger cấp câu lệnh AFTER UPDATE chạy mỗi giờ một lần.
B. Lưu trữ tổng số dư vào một bảng quản lý quỹ `fund (total_balance)` và viết trigger `AFTER UPDATE OF balance ON account` cấp dòng để cộng/trừ trực tiếp lượng chênh lệch lương (`:NEW.balance - :OLD.balance`) vào bảng `fund`.
C. Viết trigger INSTEAD OF trên bảng tài khoản.
D. Sử dụng ràng buộc CHECK trên cột balance của từng tài khoản.
*   **Đáp án:** B
*   **Giải thích:** Thay vì tính toán lại từ đầu (COUNT/SUM) trên toàn bảng bằng Assertion, ta dùng giải pháp tích lũy gia tăng (Incremental Update) bằng Trigger: chỉ lấy phần chênh lệch (`NEW - OLD`) của dòng thay đổi để cộng dồn vào tổng số dư ở bảng quỹ, giảm chi phí quét đĩa từ $O(N)$ xuống $O(1)$.

**Câu 156.** Phân tích hiện tượng tranh chấp khóa (Lock Contention) và nghẽn giao dịch trong tình huống sau:
*   Giao dịch A thực hiện cập nhật thông tin lớp học 'LH01' ở bảng `clazz` và đang giữ khóa độc quyền (Exclusive Lock) trên dòng dữ liệu này.
*   Cùng lúc đó, Giao dịch B thực hiện chèn một sinh viên mới vào lớp 'LH01' ở bảng `student`. 
*   Trên bảng `student` có một trigger `AFTER INSERT` thực hiện lệnh: `UPDATE clazz SET number_students = number_students + 1 WHERE clazz_id = :NEW.clazz_id;`.
Điều gì xảy ra với Giao dịch B?
A. Giao dịch B được thực hiện thành công ngay lập tức.
B. Giao dịch B bị treo ở trạng thái chờ khóa (Lock Wait) và chỉ có thể hoàn thành sau khi Giao dịch A thực hiện Commit hoặc Rollback để giải phóng khóa trên dòng 'LH01' của bảng `clazz`.
C. Giao dịch B tự động hủy bỏ và báo lỗi vi phạm khóa.
D. Hệ thống tự động rollback cả hai giao dịch.
*   **Đáp án:** B
*   **Giải thích:** Trigger của Giao dịch B cố gắng cập nhật dòng 'LH01' ở bảng `clazz`. Do dòng này đang bị khóa độc quyền bởi Giao dịch A, trigger của B phải xếp hàng chờ giải phóng khóa. Giao dịch B bị treo tạm thời (Lock Wait), thể hiện sự tranh chấp dữ liệu do trigger gây ra.

**Câu 157.** Phân tích nguy cơ xảy ra Deadlock (Khóa chết) liên quan đến Trigger trong tình huống sau:
*   Giao dịch A cập nhật lương nhân viên X ở bảng `employee`, kích hoạt trigger cập nhật ngân sách phòng ban Y ở bảng `department`.
*   Cùng lúc đó, Giao dịch B cập nhật thông tin phòng ban Y ở bảng `department` và giữ khóa dòng phòng ban này. Giao dịch B sau đó lại chạy câu lệnh cập nhật thông tin nhân viên X ở bảng `employee`.
Điều gì sẽ xảy ra?
A. Cả hai giao dịch đều hoàn thành thành công nhờ cơ chế song song.
B. Xảy ra hiện tượng Deadlock (A chờ khóa của B giữ trên bảng department, B chờ khóa của A giữ trên bảng employee). DBMS sẽ tự động phát hiện, rollback một giao dịch để giải phóng hệ thống.
C. Giao dịch A tự động được ưu tiên chạy trước.
D. Hệ điều hành tự động ngắt kết nối của Giao dịch B.
*   **Đáp án:** B
*   **Giải thích:** Đây là kịch bản Deadlock điển hình do cập nhật chéo các nguồn tài nguyên theo thứ tự ngược nhau giữa các giao dịch trực tiếp và gián tiếp thông qua trigger. DBMS sẽ rollback một trong hai giao dịch để bẻ gãy vòng lặp khóa chết.

**Câu 158.** Phát hiện lỗi logic trong đoạn mã Trigger viết bằng PL/SQL trên Oracle sau:
```sql
CREATE OR REPLACE TRIGGER prevent_empty_class_tg
BEFORE DELETE ON student
FOR EACH ROW
DECLARE
    v_count INT;
BEGIN
    SELECT COUNT(*) INTO v_count 
    FROM student 
    WHERE clazz_id = :OLD.clazz_id;
    
    IF v_count = 1 THEN
        RAISE_APPLICATION_ERROR(-20007, 'Khong duoc xoa sinh vien cuoi cung cua lop');
    END IF;
END;
```
Lỗi nào sẽ xảy ra khi chạy trigger này?
A. Trigger chạy bình thường và cấm xóa sinh viên cuối cùng thành công.
B. Lỗi Mutating Table (Bảng đang biến đổi) vì trigger BEFORE DELETE cấp dòng trên bảng `student` lại thực hiện câu lệnh SELECT COUNT trên chính bảng `student`.
C. Lỗi cú pháp ở khai báo biến `v_count`.
D. Lỗi do không có biến NEW.
*   **Đáp án:** B
*   **Giải thích:** Trigger đang chạy ở cấp dòng trên bảng `student` nên bảng `student` bị khóa ở trạng thái mutating. Việc chạy câu lệnh SELECT đọc chính bảng `student` trong thân trigger sẽ ném ra lỗi Mutating Table lập tức khi xóa dữ liệu.

**Câu 159.** Để khắc phục lỗi Mutating Table của Trigger ở Câu 158 mà vẫn đảm bảo quy tắc "Không được xóa sinh viên cuối cùng của lớp", giải pháp thiết kế nào sau đây là đúng đắn?
A. Chuyển trigger sang thời điểm AFTER DELETE cấp câu lệnh (Statement-level) để kiểm tra toàn bộ bảng sau khi dòng dữ liệu đã biến đổi xong và thực hiện rollback nếu vi phạm.
B. Đổi trigger thành BEFORE UPDATE.
C. Khai báo cột `clazz_id` là UNIQUE.
D. Sử dụng một View ngoài để cấm xóa.
*   **Đáp án:** A
*   **Giải thích:** Trigger cấp câu lệnh (Statement-level) chạy sau khi câu lệnh hoàn tất, tại thời điểm này bảng dữ liệu đã ở trạng thái ổn định (không còn mutating) nên hoàn toàn được phép chạy lệnh SELECT quét bảng để kiểm tra tính toàn vẹn và ném lỗi rollback nếu vi phạm.

**Câu 160.** Đánh giá rủi ro về mặt hiệu năng hệ thống khi lập trình viên thiết kế một Trigger `AFTER UPDATE` trên bảng `logs` ghi nhật ký truy cập, và trong thân trigger lại thực hiện chèn một bản ghi mới vào chính bảng `logs`?
A. Hệ thống chạy nhanh hơn nhờ có bộ đệm.
B. Tạo ra lỗi đệ quy vô hạn (Infinite Recursion) làm tràn bộ nhớ ngăn xếp của máy chủ CSDL và treo toàn bộ hệ thống do hành vi INSERT kích hoạt lại chính trigger này liên tục.
C. Bản ghi mới chèn vào tự động được nén lại.
D. Không có rủi ro nào vì CSDL tự động phát hiện và ngăn chặn ghi đĩa.
*   **Đáp án:** B
*   **Giải thích:** Nếu trigger INSERT trên bảng A lại chạy lệnh INSERT vào bảng A, nó sẽ kích hoạt chính nó chạy tiếp vô hạn lần (đệ quy), gây treo hệ thống.

**Câu 161.** Trong hệ thống quản lý giao dịch tài chính, để đảm bảo tuyệt đối không có sự sai lệch số dư do lỗi logic của trigger, DBA nên áp dụng nguyên tắc nào?
A. Không sử dụng trigger cho các giao dịch tài chính lớn, thay vào đó thực hiện kiểm soát bằng Stored Procedure độc lập được gọi tường minh trong giao dịch (Transaction) có kiểm soát khóa (Locking) rõ ràng.
B. Chỉ sử dụng trigger BEFORE để tự động thay đổi số dư.
C. Thiết lập tất cả trigger ở cấp câu lệnh.
D. Sử dụng Assertion lồng nhau để kiểm tra số dư.
*   **Đáp án:** A
*   **Giải thích:** Trigger chạy ẩn (transparent) và tự động kích hoạt bởi engine của DBMS, rất khó kiểm soát luồng khóa và dễ gây Deadlock hoặc Mutating Table trong giao dịch phức tạp. Việc sử dụng Stored Procedure gọi tường minh trong khối TRANSACTION giúp lập trình viên kiểm soát chính xác thứ tự khóa dòng và rollback an toàn.

**Câu 162.** Phân tích lỗi "Mutating Table" xảy ra khi viết một trigger `AFTER UPDATE OF gpa ON student` cấp dòng để tự động xếp hạng học lực. Trong thân trigger, lập trình viên chạy lệnh: `SELECT COUNT(*) INTO v_rank FROM student WHERE gpa > :NEW.gpa;`. Làm thế nào để giải quyết lỗi này mà vẫn giữ nguyên thiết kế?
A. Sử dụng bảng tạm toàn cục (Global Temporary Table) để ghi nhận mã sinh viên thay đổi ở trigger cấp dòng, sau đó dùng trigger cấp câu lệnh (Statement-level) đọc bảng tạm này để SELECT tính toán xếp hạng trên bảng chính, tránh đọc bảng mutating ở cấp dòng.
B. Đổi kiểu dữ liệu của gpa thành VARCHAR.
C. Chuyển sang dùng trigger BEFORE INSERT.
D. Cấm người dùng cập nhật điểm gpa.
*   **Đáp án:** A
*   **Giải thích:** Đây là giải pháp kinh điển để xử lý Mutating Table trong Oracle: kết hợp trigger cấp dòng (Row-level) để ghi nhận ID thay đổi vào một bảng tạm, và trigger cấp câu lệnh (Statement-level) chạy sau cùng để đọc bảng tạm này truy vấn tính toán xếp hạng trên bảng chính (lúc này đã hết mutating).

**Câu 163.** Đánh giá tầm ảnh hưởng của việc lạm dụng trigger mức DATABASE (ví dụ: trigger chạy `AFTER LOGON` cho mọi kết nối của người dùng) đến hiệu năng của hệ thống CSDL doanh nghiệp?
A. Giúp tăng tốc độ đăng nhập của người dùng.
B. Gây ra hiện tượng nghẽn cổ chai nghiêm trọng tại máy chủ CSDL khi có hàng ngàn kết nối đồng thời, vì DBMS phải thực thi khối lệnh trigger này cho mọi người dùng trước khi cấp quyền truy cập.
C. Giúp tự động dọn dẹp các tệp tin rác trên đĩa cứng.
D. Không ảnh hưởng vì trigger chạy song song trên máy khách.
*   **Đáp án:** B
*   **Giải thích:** Trigger mức Database (như LOGON) chạy cho tất cả mọi người và mọi kết nối. Nếu thân trigger chứa các câu lệnh truy vấn nặng hoặc chậm, nó sẽ làm chậm toàn bộ tiến trình đăng nhập của mọi ứng dụng, gây tê liệt hệ thống.

**Câu 164.** Phân tích sự đánh đổi (trade-off) khi nhà thiết kế CSDL quyết định cấu hình khóa ngoại với tùy chọn `ON DELETE SET NULL` thay vì `ON DELETE RESTRICT` cho mối quan hệ giữa `clazz` và `student`?
A. SET NULL giúp việc xóa lớp học diễn ra dễ dàng không bị chặn, nhưng đổi lại sẽ làm phát sinh nhiều sinh viên "mồ côi" không thuộc lớp nào (clazz_id IS NULL) trong hệ thống, ảnh hưởng đến các báo cáo thống kê lớp học.
B. RESTRICT giúp hệ thống chạy nhanh hơn.
C. SET NULL gây mất mát dữ liệu sinh viên vật lý.
D. RESTRICT tự động xóa sạch dữ liệu sinh viên.
*   **Đáp án:** A
*   **Giải thích:** SET NULL không chặn thao tác xóa ở bảng cha nhưng tạo ra dữ liệu mồ côi (NULL) ở bảng con. Đây là sự đánh đổi về mặt ngữ nghĩa nghiệp vụ: chấp nhận cho xóa cha nhưng con bị mất liên kết.

**Câu 165.** Lập trình viên viết một trigger `BEFORE UPDATE` cấp dòng trên bảng `clazz` và muốn cập nhật sĩ số lớp học trực tiếp bằng cách gán `:NEW.number_students := :NEW.number_students + 1;`. Đánh giá tính hợp lệ và hiệu năng của hành động này?
A. Hành động này hoàn toàn hợp lệ, giúp cập nhật sĩ số nhanh chóng mà không cần chạy câu lệnh UPDATE đĩa cứng phụ trợ, tối ưu hóa I/O tối đa.
B. Hành động này bị lỗi Mutating Table.
C. Hành động này gây đệ quy vô hạn.
D. Hành động này làm hỏng cấu trúc bảng clazz.
*   **Đáp án:** A
*   **Giải thích:** Trigger `BEFORE UPDATE` cấp dòng cho phép sửa đổi trực tiếp giá trị của cột trong bản ghi `:NEW` bằng phép gán đơn giản trước khi ghi đĩa. Việc này hoàn toàn hợp lệ và cực kỳ tối ưu vì không phát sinh câu lệnh UPDATE phụ trợ nào lên đĩa cứng.

**Câu 166.** Khi phân tích một trigger `AFTER DELETE` trên bảng `student` cấp dòng, lập trình viên muốn ghi log thông tin sinh viên bị xóa. Lập trình viên viết: `INSERT INTO audit_log (name) VALUES (:NEW.first_name);`. Lỗi logic nào xuất hiện trong câu lệnh này?
A. Sử dụng sai biến `:NEW` vì trong sự kiện DELETE, dòng dữ liệu mới không tồn tại, ta phải sử dụng biến `:OLD.first_name` để lấy thông tin của sinh viên đã bị xóa.
B. Câu lệnh INSERT bị lỗi Mutating Table.
C. Thiếu dấu hai chấm trước biến OLD.
D. Trigger DELETE không cho phép dùng lệnh INSERT.
*   **Đáp án:** A
*   **Giải thích:** Trong sự kiện DELETE, dòng dữ liệu bị loại bỏ nên biến `:NEW` mang giá trị NULL hoặc không khả dụng. Muốn lấy thông tin cũ của dòng bị xóa để ghi log, bắt buộc phải dùng biến `:OLD`.

**Câu 167.** Đánh giá tác động đến tính toàn vẹn dữ liệu khi một DBMS hỗ trợ cơ chế khóa không chặt (Lock granularity thấp) và cho phép trigger đọc dữ liệu của một bảng đang bị sửa đổi bởi một giao dịch chưa commit của người dùng khác (Dirty Read)?
A. Giúp các trigger chạy nhanh hơn.
B. Gây ra hiện tượng mất nhất quán dữ liệu nghiêm trọng do trigger có thể tính toán sĩ số hoặc tổng tiền dựa trên dữ liệu ảo (rác), dẫn đến cập nhật sai lệch giá trị thực tế sau khi giao dịch kia bị rollback.
C. Làm giảm dung lượng lưu trữ của CSDL.
D. Hệ thống tự động nâng cấp mức cô lập giao dịch.
*   **Đáp án:** B
*   **Giải thích:** Dirty Read cho phép đọc dữ liệu chưa ổn định. Nếu trigger dựa trên dữ liệu chưa commit này để tính toán ghi xuống đĩa, dữ liệu CSDL sẽ bị sai lệch hoàn toàn nếu giao dịch kia sau đó bị hủy bỏ (rollback).

**Câu 170.** Một trigger `BEFORE UPDATE OF status ON orders` được thiết lập để tự động kiểm tra: "Nếu trạng thái đơn hàng chuyển thành 'Completed', hệ thống phải kiểm tra xem hóa đơn tương ứng ở bảng `invoices` đã được thanh toán chưa (status = 'Paid')". Nếu hóa đơn chưa thanh toán, trigger sẽ báo lỗi chặn cập nhật. Đánh giá tính đúng đắn của thiết kế này?
A. Đây là thiết kế hoàn hảo, thực thi đúng quy tắc nghiệp vụ liên bảng trước khi ghi đĩa.
B. Thiết kế này bị lỗi đệ quy vô hạn.
C. Thiết kế này bị lỗi Mutating Table trên bảng `orders`.
D. Nên dùng ràng buộc CHECK trên cột status để tối ưu hơn.
*   **Đáp án:** A
*   **Giải thích:** Trigger BEFORE UPDATE cấp dòng thực hiện đọc dữ liệu ở bảng khác (`invoices`) hoàn toàn hợp lệ và không bị lỗi Mutating Table (vì bảng `invoices` không phải là bảng đang bị thay đổi bởi câu lệnh cập nhật bảng `orders`). Ràng buộc CHECK không thể kiểm tra dữ liệu ở bảng khác nên dùng Trigger là giải pháp duy nhất đúng.

**Câu 171.** Phân tích lỗi logic trong trigger viết bằng PL/SQL sau:
```sql
CREATE OR REPLACE TRIGGER trg_sync_data
AFTER INSERT ON student
FOR EACH ROW
BEGIN
    UPDATE student SET first_name = UPPER(:NEW.first_name) WHERE student_id = :NEW.student_id;
END;
```
Lỗi nào xảy ra khi chèn sinh viên mới?
A. Lương của sinh viên bị gán bằng 0.
B. Báo lỗi Mutating Table hoặc đệ quy vô hạn và hủy giao dịch do trigger AFTER INSERT cấp dòng lại thực hiện UPDATE chính bảng kích hoạt nó (`student`).
C. Chèn thành công và tên sinh viên tự động chuyển thành chữ hoa.
D. Báo lỗi thiếu biến OLD.
*   **Đáp án:** B
*   **Giải thích:** Trigger AFTER INSERT cấp dòng trên bảng `student` cố gắng chạy lệnh UPDATE trên bảng `student`. Điều này ném ra lỗi Mutating Table ngay lập tức trong Oracle. Để đổi chữ hoa, lập trình viên nên dùng trigger `BEFORE INSERT` và gán `:NEW.first_name := UPPER(:NEW.first_name);`.

**Câu 172.** Khi một câu lệnh `UPDATE` hàng loạt sửa đổi 1000 dòng dữ liệu trong bảng. Nếu trên bảng có 1 trigger BEFORE UPDATE cấp dòng và 1 trigger AFTER UPDATE cấp câu lệnh. Thứ tự thực thi của các khối lệnh là gì?
A. Trigger cấp câu lệnh chạy 1 lần trước, sau đó trigger cấp dòng chạy 1000 lần.
B. Trigger cấp dòng chạy 1000 lần trước (mỗi lần cho một dòng), sau đó trigger cấp câu lệnh chạy đúng 1 lần duy nhất sau khi tất cả các dòng đã cập nhật xong.
C. Cả hai chạy song song.
D. Trigger cấp câu lệnh chạy 1000 lần, trigger cấp dòng chạy 1 lần.
*   **Đáp án:** B
*   **Giải thích:** Thứ tự chạy chuẩn của DBMS: (1) Thực thi các trigger BEFORE cấp dòng cho từng dòng $\rightarrow$ (2) Ghi dữ liệu xuống đĩa $\rightarrow$ (3) Thực thi các trigger AFTER cấp dòng $\rightarrow$ (4) Cuối cùng thực thi trigger cấp câu lệnh (Statement-level) sau khi toàn bộ câu lệnh hoàn tất.

**Câu 173.** Đánh giá rủi ro khi lập trình viên viết logic cập nhật dữ liệu bảng cha trực tiếp trong trigger `AFTER DELETE` cấp dòng của bảng con khi hai bảng được liên kết bởi khóa ngoại có tùy chọn `ON DELETE CASCADE`?
A. Gây ra lỗi đệ quy vô hạn hoặc khóa chết (Deadlock) vì hành vi xóa ở cha kích hoạt xóa ở con, và xóa ở con lại kích hoạt trigger cập nhật ngược lại cha thông qua liên kết khóa ngoại.
B. Giúp tăng tốc độ xóa dữ liệu.
C. Hệ thống tự động chuyển tất cả khóa ngoại về NULL.
D. Cấu trúc vật lý của đĩa cứng bị hỏng.
*   **Đáp án:** A
*   **Giải thích:** Sự kết hợp giữa hành vi CASCADE tự động của khóa ngoại và logic cập nhật ngược của trigger tạo ra chu trình khép kín gây đệ quy vô hạn hoặc xung đột khóa chết (Deadlock) rất khó kiểm soát.

**Câu 174.** Một công ty chứng khoán yêu cầu: "Giá cổ phiếu trong bảng `stock` chỉ được phép biến động tăng/giảm tối đa 7% so với giá đóng cửa phiên hôm trước". Bạn sẽ thiết kế ràng buộc này như thế nào để đảm bảo tính an toàn tối đa?
A. Sử dụng ràng buộc CHECK trên cột giá.
B. Viết trigger `BEFORE UPDATE OF price ON stock` cấp dòng, so sánh `:NEW.price` với `:OLD.close_price`, nếu biến động vượt quá 7% thì phát lỗi ngăn chặn cập nhật.
C. Phân quyền tài khoản cho nhân viên nhập giá.
D. Viết trigger AFTER UPDATE cấp câu lệnh.
*   **Đáp án:** B
*   **Giải thích:** Ràng buộc biến động so với giá trị cũ đòi hỏi phải so sánh giữa giá trị mới `:NEW` và giá trị cũ `:OLD` của dòng dữ liệu đang sửa đổi. Việc này chỉ có thể thực hiện bằng trigger `BEFORE UPDATE` cấp dòng. Ràng buộc CHECK không thể tham chiếu đến giá trị cũ `:OLD` của dòng trước khi cập nhật.

**Câu 175.** DBA phát hiện hệ thống CSDL bị treo (hang) do một giao dịch cập nhật bảng `student` bị chờ khóa vô hạn. DBA kiểm tra mã nguồn và thấy có một trigger `AFTER UPDATE` trên bảng `student` thực hiện gọi một dịch vụ gửi email ngoài (external API) thông qua mạng internet. Đánh giá sai lầm trong thiết kế này?
A. Sai lầm do dùng trigger AFTER thay vì BEFORE.
B. Sai lầm nghiêm trọng do đưa một tác vụ kết nối mạng ngoài có độ trễ lớn và không đảm bảo (external network I/O) vào trong thân trigger, khiến giao dịch CSDL bị kéo dài và giữ khóa các bản ghi quá lâu, gây nghẽn toàn bộ hệ thống.
C. Sai lầm vì trigger không được phép gọi hàm ngoài.
D. Hệ thống tự động ngắt kết nối mạng khi trigger chạy.
*   **Đáp án:** B
*   **Giải thích:** Giao dịch CSDL yêu cầu thực thi cực nhanh để giải phóng khóa (locks) trên đĩa. Việc đưa các tác vụ I/O mạng có độ trễ lớn (như gửi email, gọi API) vào thân trigger giữ khóa dòng dữ liệu quá lâu, gây nghẽn cổ chai và treo các giao dịch khác đang chờ khóa. Giải pháp đúng là ghi nhận yêu cầu gửi mail vào một bảng queue và dùng tiến trình chạy ngầm bên ngoài (background worker) để đọc queue và gửi mail bất đồng bộ.

**Câu 176.** Thiết lập trigger để ngăn chặn việc chèn sinh viên mới vào lớp học đã đầy sĩ số (`number_students >= 50` ở bảng `clazz`). Đoạn code nào sau đây đúng logic và không bị lỗi Mutating Table?
A.
```sql
CREATE TRIGGER trg_check_class_capacity
BEFORE INSERT ON student
FOR EACH ROW
DECLARE
    v_count INT;
BEGIN
    SELECT number_students INTO v_count FROM clazz WHERE clazz_id = :NEW.clazz_id;
    IF v_count >= 50 THEN
        RAISE_APPLICATION_ERROR(-20008, 'Lop da day si so');
    END IF;
END;
```
B.
```sql
CREATE TRIGGER trg_check_class_capacity
BEFORE INSERT ON student
FOR EACH ROW
DECLARE
    v_count INT;
BEGIN
    SELECT COUNT(*) INTO v_count FROM student WHERE clazz_id = :NEW.clazz_id;
    IF v_count >= 50 THEN
        RAISE_APPLICATION_ERROR(-20008, 'Loi');
    END IF;
END;
```
C.
```sql
CREATE TRIGGER trg_check_class_capacity
AFTER INSERT ON student
FOR EACH STATEMENT
BEGIN
    UPDATE clazz SET number_students = 50;
END;
```
D.
```sql
CREATE TRIGGER trg_check_class_capacity
INSTEAD OF INSERT ON student
FOR EACH ROW
BEGIN
    NULL;
END;
```
*   **Đáp án:** A
*   **Giải thích:** Phương án A đúng vì trigger đang chạy trên bảng `student` và thực hiện SELECT trên bảng `clazz` (bảng `clazz` hoàn toàn bình thường, không bị mutating). Phương án B bị lỗi Mutating Table vì trigger trên bảng `student` lại SELECT trên bảng `student`. Do đó A là giải pháp đúng đắn duy nhất.

**Câu 177.** Khi phân tích hiệu năng hệ thống CSDL lớn, DBA khuyến nghị: "Hạn chế tối đa việc viết trigger mức DATABASE cho sự kiện SERVER ERROR". Tại sao?
A. Vì trigger SERVER ERROR chỉ hoạt động trên hệ điều hành Windows.
B. Vì trigger này sẽ được kích hoạt cho tất cả người dùng mỗi khi có bất kỳ lỗi nào xảy ra trên server (kể cả lỗi cú pháp SQL nhỏ), gây thêm tải xử lý cực lớn cho CPU máy chủ để biên dịch và chạy trigger ghi log lỗi.
C. Vì lỗi server tự động được khắc phục bằng phần cứng.
D. Vì trigger SERVER ERROR không cho phép ghi log vào bảng.
*   **Đáp án:** B
*   **Giải thích:** Trigger mức Database chạy toàn cục. Mỗi lỗi phát sinh từ bất kỳ ứng dụng nào của bất kỳ ai cũng kích hoạt trigger này, tạo ra overhead tính toán lớn trên server, ảnh hưởng hiệu năng chung.

**Câu 178.** Một ngân hàng yêu cầu hệ thống CSDL tự động khóa tài khoản khách hàng nếu phát hiện có 3 giao dịch rút tiền liên tiếp có dấu hiệu gian lận trong vòng 5 phút. Quy tắc này nên được thiết kế như thế nào?
A. Ràng buộc CHECK trên bảng giao dịch.
B. Sử dụng một ứng dụng quét ngầm (Daemon process) định kỳ đọc bảng giao dịch để phân tích và khóa tài khoản, tránh viết trigger trực tiếp trên bảng giao dịch trực tuyến vì chi phí truy vấn lịch sử 5 phút quá nặng làm chậm tốc độ rút tiền của khách.
C. Viết trigger BEFORE INSERT cấp dòng trên bảng giao dịch để quét dữ liệu lịch sử 5 phút.
D. Sử dụng khẳng định Assertion toàn cục.
*   **Đáp án:** B
*   **Giải thích:** Việc quét dữ liệu lịch sử và đếm giao dịch trong trigger trực tuyến (OLTP) mỗi khi khách hàng rút tiền sẽ làm chậm tốc độ giao dịch của khách hàng. Giải pháp tối ưu hiệu năng là xử lý bất đồng bộ (Asynchronous processing) bằng một chương trình chạy ngầm bên ngoài để quét và khóa tài khoản.

**Câu 179.** Một CSDL quản lý bán hàng có bảng `orders` và bảng `order_details`. DBA muốn thiết lập một trigger để khi xóa một đơn hàng ở bảng `orders`, hệ thống tự động xóa toàn bộ chi tiết đơn hàng tương ứng ở bảng `order_details`. Đánh giá giải pháp này so với việc dùng khóa ngoại với tùy chọn `ON DELETE CASCADE`?
A. Dùng trigger chạy nhanh hơn nhiều so với khóa ngoại CASCADE.
B. Dùng khóa ngoại `ON DELETE CASCADE` là giải pháp tối ưu và chuẩn mực hơn vì được thực thi trực tiếp bằng nhân DBMS, không mất công viết code trigger thủ công và đảm bảo hiệu năng cao hơn.
C. Cả hai giải pháp đều có hiệu năng và độ phức tạp hoàn toàn giống nhau.
D. Trigger AFTER DELETE không thể thực hiện xóa bảng con.
*   **Đáp án:** B
*   **Giải thích:** Sử dụng khóa ngoại tích hợp (`ON DELETE CASCADE`) luôn là lựa chọn hàng đầu vì hiệu năng cao hơn trigger và không phát sinh mã nguồn thủ tục cần bảo trì.

**Câu 180.** Đánh giá tầm quan trọng của việc hiểu rõ "Timing of checks" (Thời điểm kiểm tra) của các ràng buộc đối với nhà thiết kế cơ sở dữ liệu?
A. Giúp nhà thiết kế chọn đúng loại ràng buộc để ngăn chặn dữ liệu lỗi sớm nhất, tránh việc dữ liệu mâu thuẫn lọt vào CSDL gây lỗi cho các ứng dụng khác.
B. Giúp tăng dung lượng ổ đĩa vật lý của máy chủ CSDL.
C. Giúp lập trình viên viết các câu lệnh SQL ngắn hơn.
D. Không có ý nghĩa thực tiễn đối với việc vận hành hệ thống.
*   **Đáp án:** A
*   **Giải thích:** Hiểu rõ Timing of checks giúp chọn giải pháp tối ưu: chặn lỗi từ mức nhân bằng Check/Foreign Key khi insert/update, hoặc dùng trigger để xử lý động, đảm bảo CSDL luôn ở trạng thái nhất quán và an toàn dữ liệu cao nhất.

---

### PHẦN 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 181 ĐẾN 190

**Câu 181.** Những nguyên nhân nào dưới đây có thể dẫn đến lỗi "Mutating Table" (Bảng đang biến đổi) trong Oracle PL/SQL?
A. Một trigger cấp dòng (`BEFORE` hoặc `AFTER`) trên bảng A thực hiện câu lệnh `SELECT` trên chính bảng A.
B. Một trigger cấp dòng trên bảng A thực hiện câu lệnh `UPDATE` hoặc `DELETE` trên chính bảng A.
C. Một trigger cấp dòng trên bảng A thực hiện câu lệnh `INSERT` vào bảng B.
D. Một trigger cấp câu lệnh (Statement-level) trên bảng A thực hiện câu lệnh `SELECT` trên chính bảng A.
*   **Đáp án:** A, B
*   **Giải thích:** Lỗi Mutating Table chỉ xảy ra đối với **trigger cấp dòng** khi cố đọc (SELECT - A) hoặc sửa đổi (UPDATE/DELETE - B) chính bảng đang chứa dòng bị thay đổi bởi câu lệnh kích hoạt trigger. Trigger cấp câu lệnh (D) hoặc thao tác trên bảng khác (C) không gây lỗi Mutating Table.

**Câu 182.** Những giải pháp nào dưới đây giúp xử lý hoặc tránh lỗi "Mutating Table" trong Oracle mà vẫn đạt được mục đích kiểm tra dữ liệu?
A. Chuyển đổi logic kiểm tra từ trigger cấp dòng sang trigger cấp câu lệnh (Statement-level trigger) nếu không cần truy cập biến `:NEW`/`:OLD` cấp dòng.
B. Sử dụng bảng tạm (Global Temporary Table) hoặc gói biến (Package variables) để lưu trữ các ID dòng thay đổi ở trigger cấp dòng, sau đó dùng trigger cấp câu lệnh đọc bảng tạm để thực hiện truy vấn kiểm tra trên bảng chính.
C. Chuyển đổi trigger thời điểm `AFTER` thành trigger `BEFORE` (trong một số trường hợp đơn giản chỉ cần gán lại giá trị `:NEW` trực tiếp mà không cần chạy lệnh UPDATE đĩa cứng).
D. Thay đổi toàn bộ các câu lệnh SQL trong ứng dụng Client.
*   **Đáp án:** A, B, C
*   **Giải thích:** Chuyển sang trigger cấp câu lệnh (A), sử dụng bảng tạm trung gian (B), hoặc dùng phép gán trực tiếp trên `:NEW` của trigger BEFORE (C) là các giải pháp kỹ thuật chuẩn để xử lý lỗi Mutating Table.

**Câu 183.** Phân tích sự đánh đổi (trade-offs) về mặt hiệu năng và tài nguyên khi DBA quyết định viết một Trigger cấp dòng để tự động mã hóa toàn bộ dữ liệu văn bản của 15 cột trong bảng `customer` mỗi khi có thao tác chèn mới (INSERT)?
A. Tốc độ chèn dữ liệu (INSERT) vào bảng sẽ bị chậm lại đáng kể do CPU phải tốn thời gian thực thi thuật toán mã hóa 15 lần cho mỗi dòng dữ liệu được chèn.
B. Dung lượng lưu trữ đĩa vật lý của CSDL sẽ tăng lên do dữ liệu sau mã hóa thường dài hơn dữ liệu thô.
C. Nâng cao tính bảo mật dữ liệu trên đĩa cứng vật lý.
D. Hệ thống tự động ngăn chặn việc chèn bản ghi trùng lặp.
*   **Đáp án:** A, B, C
*   **Giải thích:** Mã hóa bằng trigger gây tải CPU cao làm chậm giao dịch (A), dữ liệu mã hóa dài hơn tốn đĩa (B), nhưng đạt mục đích bảo mật dữ liệu tĩnh (C). Nó không liên quan đến kiểm tra trùng lặp (D).

**Câu 184.** Những hành vi nào dưới đây của Trigger có thể gây ra hiện tượng Khóa chết (Deadlock) hoặc nghẽn giao dịch lớn trong CSDL trực tuyến?
A. Trigger tự động thực hiện cập nhật bảng khác đang bị khóa độc quyền bởi một giao dịch đang chạy song song của người dùng khác.
B. Các trigger cập nhật chéo lẫn nhau (Trigger trên bảng A update bảng B, trigger trên bảng B update bảng A).
C. Trigger gọi một thủ tục thực thi gửi tin nhắn SMS ngoài thông qua mạng internet trong giao dịch đồng thời cao.
D. Trigger tự động nén dữ liệu vật lý ở mức Trong.
*   **Đáp án:** A, B, C
*   **Giải thích:** Chờ khóa bảng khác (A), cập nhật chéo gây deadlock (B), và gọi API ngoài giữ khóa lâu (C) đều là các nguyên nhân gây nghẽn hoặc deadlock. Nén dữ liệu vật lý ở mức trong (D) do DBMS tự động quản lý tối ưu, không gây deadlock giao dịch thông thường.

**Câu 185.** Tại sao việc sử dụng Assertion lồng các câu lệnh `SELECT COUNT` phức tạp lại bị cấm hoặc không được khuyến khích trong các thiết kế CSDL hiệu năng cao?
A. Vì Assertion bắt buộc hệ thống phải chạy lại toàn bộ câu lệnh SELECT quét đĩa sau mỗi thao tác ghi dữ liệu của người dùng, gây thảm họa hiệu năng.
B. Vì các hệ quản trị CSDL thương mại hiện nay hầu như không hỗ trợ hoặc hỗ trợ rất kém tính năng Assertion.
C. Vì Assertion không cho phép sử dụng chỉ mục Index để tối ưu truy vấn con.
D. Vì viết Assertion tốn nhiều dung lượng bộ nhớ RAM hơn Trigger.
*   **Đáp án:** A, B
*   **Giải thích:** Nguyên nhân chính là chi phí kiểm tra quá đắt đỏ do quét đĩa (A) và sự thiếu hỗ trợ từ các DBMS hiện đại (B).

**Câu 186.** Cho bảng `student` và trigger sau:
```sql
CREATE TRIGGER trg_test
AFTER UPDATE ON student
FOR EACH ROW
BEGIN
    UPDATE student SET status = 'Active' WHERE student_id = :NEW.student_id;
END;
```
Những lỗi nào dưới đây sẽ xuất hiện khi người dùng chạy lệnh cập nhật gpa sinh viên?
A. Lỗi Mutating Table (Bảng đang biến đổi) vì trigger cấp dòng của bảng `student` lại UPDATE bảng `student`.
B. Lỗi đệ quy vô hạn (Infinite Recursion) do hành động UPDATE trong trigger lại kích hoạt chính trigger đó chạy tiếp tục không có điểm dừng.
C. Giao dịch bị hủy hoàn toàn và rollback về trạng thái trước khi update.
D. Lỗi do không kết nối được mạng internet.
*   **Đáp án:** A, B, C
*   **Giải thích:** Đoạn code trên vi phạm cả hai lỗi: Mutating Table (A) và Đệ quy vô hạn (B), dẫn đến giao dịch bị từ chối hoàn toàn và rollback (C).

**Câu 187.** Khi viết trigger đồng bộ dữ liệu sĩ số giữa bảng `clazz` và `student`, những thiết kế nào dưới đây đảm bảo không bị lỗi Mutating Table và có hiệu năng tối ưu nhất?
A. Viết trigger `AFTER INSERT OR DELETE` trên bảng `student` cấp dòng để thực hiện câu lệnh UPDATE cộng/trừ sĩ số trực tiếp trên bảng `clazz` dựa trên `:NEW.clazz_id` hoặc `:OLD.clazz_id`.
B. Viết trigger `AFTER UPDATE OF clazz_id` trên bảng `student` cấp dòng để thực hiện UPDATE bảng `clazz` cộng 1 vào lớp mới `:NEW.clazz_id` và trừ 1 ở lớp cũ `:OLD.clazz_id`.
C. Viết trigger trên bảng `student` cấp dòng thực hiện câu lệnh `SELECT COUNT(*)` trên bảng `student` để đếm tổng số sinh viên rồi cập nhật sĩ số.
D. Viết trigger `INSTEAD OF` trên bảng `student`.
*   **Đáp án:** A, B
*   **Giải thích:** A và B là các thiết kế chuẩn xác, chỉ cập nhật trực tiếp dòng của bảng khác (`clazz`) nên không bị mutating table. Phương án C bị lỗi Mutating Table vì trigger trên bảng `student` lại SELECT trên chính bảng `student`. INSTEAD OF (D) chỉ dùng cho View.

**Câu 188.** Những phát biểu nào sau đây đúng khi đánh giá về vai trò "Auditing" (Nhật ký kiểm toán) của Trigger?
A. Giúp lưu lại vết lịch sử thay đổi của các cột dữ liệu quan trọng để phục vụ hậu kiểm bảo mật.
B. Nên được thiết lập ở thời điểm `AFTER` cấp dòng để đảm bảo dữ liệu mới đã được kiểm tra và ghi đĩa thành công trước khi ghi log.
C. Có thể lấy được chính xác thời gian sửa đổi (SYSDATE/CURRENT_TIMESTAMP) và tài khoản thực hiện (USER).
D. Luôn luôn tự động rollback giao dịch nếu email của nhân viên bị thay đổi.
*   **Đáp án:** A, B, C
*   **Giải thích:** A, B, C phản ánh đúng vai trò, thời điểm và cách thức lấy thông tin kiểm toán của trigger. Trigger ghi log không tự động rollback giao dịch nếu không có logic lỗi hoặc chủ động phát lỗi (D sai).

**Câu 189.** Một trigger `BEFORE INSERT OR UPDATE` cấp dòng được thiết lập trên bảng `student`. Những hành động nào dưới đây lập trình viên ĐƯỢC PHÉP thực hiện trực tiếp trong thân trigger?
A. Thay đổi giá trị của cột chèn vào bằng phép gán: `:NEW.email := LOWER(:NEW.email);`.
B. Phát lỗi hủy giao dịch bằng lệnh: `RAISE_APPLICATION_ERROR(-20009, 'Loi');`.
C. Thực hiện truy vấn dữ liệu từ bảng khác: `SELECT name INTO v_class_name FROM clazz WHERE clazz_id = :NEW.clazz_id;`.
D. Chạy lệnh: `DROP TABLE clazz;` để xóa bảng lớp học.
*   **Đáp án:** A, B, C
*   **Giải thích:** Gán lại `:NEW` (A), phát lỗi hủy giao dịch (B), và SELECT bảng khác (C) là các hành động hoàn toàn được phép trong trigger BEFORE cấp dòng. Không được chạy các lệnh DDL (như DROP TABLE - D) trong trigger giao dịch thông thường.

**Câu 190.** Những hạn chế nào dưới đây thuộc về ràng buộc kiểm tra dựa trên thuộc tính (Attribute-based check) mà Trigger có thể khắc phục được?
A. Không thể tham chiếu đến thuộc tính của dòng dữ liệu cũ trước khi cập nhật (`:OLD`).
B. Không tự động kiểm tra lại khi bảng khác được tham chiếu trong điều kiện subquery bị thay đổi dữ liệu.
C. Không thể viết các logic rẽ nhánh rắc rối hoặc thông báo lỗi tùy biến gửi về cho người dùng.
D. Không cho phép kiểm tra giá trị của thuộc tính kiểu ký tự.
*   **Đáp án:** A, B, C
*   **Giải thích:** Attribute-based check không có khái niệm OLD (A), timing cục bộ nên lọt lưới khi bảng khác thay đổi (B), và không có logic rẽ nhánh/thông báo lỗi tùy biến (C). Nó hoàn toàn cho phép check giá trị kiểu ký tự (nên D sai). Trigger khắc phục được cả A, B, C.

---

### PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 191 ĐẾN 200

**Câu 191.** Lỗi "Mutating Table" xảy ra khi một trigger cấp _____ cố gắng thực hiện câu lệnh SELECT hoặc UPDATE trên chính bảng đang bị thay đổi bởi câu lệnh kích hoạt trigger đó.
*   **Đáp án:** dòng (hoặc row / row-level)
*   **Giải thích:** Mutating Table là lỗi bảo vệ dữ liệu trung gian đặc thù của trigger cấp dòng.

**Câu 192.** Để tránh lỗi đệ quy vô hạn, lập trình viên tuyệt đối không được viết câu lệnh UPDATE chính bảng A trong thân của một trigger kích hoạt bởi sự kiện _____ trên bảng A.
*   **Đáp án:** UPDATE (hoặc cập nhật)
*   **Giải thích:** UPDATE kích hoạt trigger, trigger lại UPDATE kích hoạt tiếp trigger, tạo thành vòng lặp vô hạn.

**Câu 193.** Việc đưa các tác vụ kết nối mạng ngoài (gọi API, gửi mail) vào thân trigger gây ra hiện tượng giữ khóa dòng quá lâu, làm tăng sự tranh chấp _____ dữ liệu giữa các giao dịch.
*   **Đáp án:** khóa (hoặc lock / locks)
*   **Giải thích:** Việc giữ khóa (locks) lâu do trễ mạng làm cho các giao dịch khác phải xếp hàng chờ khóa, gây nghẽn hệ thống.

**Câu 194.** Khi xảy ra tình trạng Giao dịch A chờ khóa của Giao dịch B, và Giao dịch B lại chờ khóa của Giao dịch A do trigger cập nhật chéo, hệ thống rơi vào trạng thái _____ .
*   **Đáp án:** Deadlock (hoặc khóa chết)
*   **Giải thích:** Khóa chết (Deadlock) là hiện tượng chờ đợi vòng tròn không thể tự giải quyết nếu DBMS không rollback một giao dịch.

**Câu 195.** Giải pháp thay thế Assertion tối ưu là lưu trữ giá trị tổng hợp sẵn và viết trigger để thực hiện cập nhật _____ (chỉ cộng/trừ phần chênh lệch lương mới và cũ), giúp giảm độ phức tạp từ $O(N)$ xuống $O(1)$.
*   **Đáp án:** gia tăng (hoặc lũy tiến / incremental / tích lũy)
*   **Giải thích:** Cập nhật gia tăng (Incremental Update) chỉ lấy hiệu số `:NEW - :OLD` để cập nhật cộng dồn, tránh quét đĩa toàn bảng.

**Câu 196.** Trong cú pháp Trigger của Oracle, hàm phát lỗi hệ thống để hủy bỏ hoàn toàn giao dịch và rollback dữ liệu là _____ .
*   **Đáp án:** RAISE_APPLICATION_ERROR
*   **Giải thích:** Hàm `RAISE_APPLICATION_ERROR` dùng để ném ngoại lệ hệ thống và tự động rollback giao dịch hiện tại trong Oracle.

**Câu 197.** Trong sự kiện DELETE của trigger cấp dòng, giá trị của thuộc tính trước khi bị xóa được tham chiếu thông qua biến giả lập _____ .
*   **Đáp án:** :OLD (hoặc OLD)
*   **Giải thích:** Biến OLD chứa dữ liệu cũ của bản ghi bị loại bỏ.

**Câu 198.** Trigger Statement-level thực thi đúng _____ lần duy nhất cho toàn bộ câu lệnh SQL, tránh được overhead lặp lại của Row-level trigger.
*   **Đáp án:** 1 (hoặc một)
*   **Giải thích:** Statement-level trigger chạy đúng 1 lần cho cả câu lệnh SQL.

**Câu 199.** Khi thiết kế khóa ngoại, chính sách hành vi giúp bảo vệ dữ liệu bảng con bằng cách ngăn chặn tuyệt đối việc xóa bản ghi cha đang được tham chiếu là chính sách _____ .
*   **Đáp án:** RESTRICT (hoặc NO ACTION)
*   **Giải thích:** RESTRICT từ chối xóa ở bảng cha để bảo vệ liên kết dữ liệu.

**Câu 200.** Trigger thời điểm _____ thường được sử dụng để kiểm tra tính hợp lệ của dữ liệu hoặc chuẩn hóa định dạng chữ hoa/chữ thường trước khi ghi nhận xuống đĩa.
*   **Đáp án:** BEFORE
*   **Giải thích:** BEFORE trigger chạy trước khi ghi đĩa nên thích hợp cho việc kiểm tra đầu vào và chuẩn hóa định dạng.
