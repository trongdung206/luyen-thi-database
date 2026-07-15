# NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM CHI TIẾT (SLIDE 04: STRUCTURED QUERY LANGUAGE - PART 1)
## ĐỢT 1: MỨC ĐỘ NHẬN BIẾT (CÂU 1 ĐẾN 50)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 1 ĐẾN 30

Câu 1. Từ viết tắt "SQL" trong cơ sở dữ liệu đại diện cho cụm từ nào sau đây?
A. Simple Query Language
B. Structured Query Language
C. Sequential Query Language
D. Standard Query Language
Đáp án: B
Giải thích: SQL là viết tắt của Structured Query Language (Ngôn ngữ truy vấn có cấu trúc).

Câu 2. Ngôn ngữ SEQUEL (tiền thân của SQL) được đề xuất lần đầu tiên vào năm nào?
A. 1970
B. 1975
C. 1980
D. 1986
Đáp án: B
Giải thích: Ngôn ngữ SEQUEL ra đời năm 1975 trong khuôn khổ dự án System-R của IBM.

Câu 3. Tên gọi ban đầu của ngôn ngữ SQL khi được phát triển bởi IBM là gì?
A. System-R
B. SEQUEL
C. SQL1
D. SQL 92
Đáp án: B
Giải thích: Ban đầu ngôn ngữ được đặt tên là SEQUEL, sau đó được đổi tên thành SQL vào khoảng năm 1978/1979.

Câu 4. Tiêu chuẩn SQL đầu tiên (SQL1) được tổ chức tiêu chuẩn hóa quốc tế ISO chính thức thông qua vào năm nào?
A. 1986
B. 1987
C. 1992
D. 1999
Đáp án: B
Giải thích: Chuẩn SQL1 được định nghĩa năm 1986 và được ISO thông qua làm tiêu chuẩn quốc tế vào năm 1987.

Câu 5. Tiêu chuẩn SQL2 (còn được gọi là SQL 92) được công bố và áp dụng vào năm nào?
A. 1986
B. 1992
C. 1999
D. 2003
Đáp án: B
Giải thích: SQL2 hay còn gọi là SQL 92 được công bố vào năm 1992, là tiêu chuẩn nền tảng cho các RDBMS hiện nay.

Câu 6. Tiêu chuẩn SQL3 (SQL 1999) mở rộng thêm những tính năng quan trọng nào sau đây?
A. Kiểu dữ liệu do người dùng định nghĩa, trigger, và tính năng hướng đối tượng.
B. Chỉ hỗ trợ các truy vấn SELECT đơn giản.
C. Khả năng tích hợp XML trực tiếp vào CSDL.
D. Ràng buộc thực thể và tham chiếu chéo.
Đáp án: A
Giải thích: Chuẩn SQL3 (năm 1999) bổ sung các tính năng hướng đối tượng, trigger, hàm tự định nghĩa (UDF) và kiểu dữ liệu người dùng.

Câu 7. Phân nhóm ngôn ngữ nào trong SQL chịu trách nhiệm định nghĩa cấu trúc lược đồ của cơ sở dữ liệu?
A. DML (Data Manipulation Language)
B. DCL (Data Control Language)
C. DDL (Data Definition Language)
D. XML (Extensible Markup Language)
Đáp án: C
Giải thích: DDL (Ngôn ngữ định nghĩa dữ liệu) bao gồm các câu lệnh như CREATE, ALTER, DROP dùng để xây dựng và điều chỉnh cấu trúc bảng, view...

Câu 8. Câu lệnh `CREATE TABLE` thuộc phân nhóm ngôn ngữ nào trong SQL?
A. DML
B. DDL
C. DCL
D. SQL3
Đáp án: B
Giải thích: Lệnh tạo bảng `CREATE TABLE` định nghĩa cấu trúc của bảng nên thuộc về DDL.

Câu 9. Phân nhóm ngôn ngữ DML (Data Manipulation Language) trong SQL bao gồm các chức năng nào?
A. Định nghĩa cấu trúc bảng và view.
B. Phân quyền và kiểm soát bảo mật truy cập dữ liệu.
C. Thao tác thay đổi dữ liệu (chèn, sửa, xóa) và truy vấn rút trích dữ liệu.
D. Tạo chỉ mục và sao lưu cơ sở dữ liệu.
Đáp án: C
Giải thích: DML bao gồm hai phần: thao tác làm thay đổi dữ liệu (populate/update) và truy vấn dữ liệu (retrieval - SELECT).

Câu 10. Câu lệnh `INSERT` thuộc phân nhóm ngôn ngữ nào trong SQL?
A. DDL
B. DML
C. DCL
D. XML
Đáp án: B
Giải thích: Lệnh thêm dữ liệu `INSERT` thao tác trực tiếp trên dữ liệu nên thuộc phân nhóm DML.

Câu 11. Phân nhóm ngôn ngữ DCL (Data Control Language) trong SQL được sử dụng cho mục đích nào?
A. Viết các câu lệnh truy vấn dữ liệu phức tạp.
B. Định nghĩa các kiểu dữ liệu mới.
C. Kiểm soát quyền truy cập và phân quyền đối với cơ sở dữ liệu.
D. Sửa đổi cấu trúc các bảng hiện có.
Đáp án: C
Giải thích: DCL bao gồm các câu lệnh cấp quyền (`GRANT`) và thu hồi quyền (`REVOKE`) truy cập dữ liệu.

Câu 12. Định danh thông thường (Ordinary Identifier) trong quy tắc đặt tên SQL quy định độ dài tối đa là bao nhiêu ký tự?
A. 16 ký tự
B. 32 ký tự
C. 64 ký tự
D. Không giới hạn
Đáp án: B
Giải thích: Theo chuẩn đặt tên, định danh thông thường (Ordinary Identifier) có độ dài không vượt quá 32 ký tự.

Câu 13. Định danh thông thường (Ordinary Identifier) bắt buộc phải bắt đầu bằng ký tự nào?
A. Chữ số [0-9]
B. Dấu gạch dưới `_`
C. Một chữ cái [a-z]
D. Ký tự đặc biệt bất kỳ
Đáp án: C
Giải thích: Ordinary Identifier phải bắt đầu bằng một chữ cái và chỉ chứa chữ cái, chữ số và dấu gạch dưới.

Câu 14. Định danh giới hạn (Delimited Identifier) trong SQL được bao quanh bởi ký hiệu nào sau đây?
A. Dấu nháy đơn `'`
B. Dấu nháy kép `"`
C. Dấu ngoặc vuông `[` và `]`
D. Dấu nháy đơn ngược \`
Đáp án: B
Giải thích: Delimited Identifier là các định danh được bao quanh bởi dấu nháy kép `"`, cho phép chứa ký tự đặc biệt và khoảng trắng.

Câu 15. Theo quy tắc đặt tên được khuyên dùng trong Slide 4, tên của các bảng dữ liệu nên đặt ở dạng nào?
A. Dạng số nhiều (Plural)
B. Dạng viết hoa toàn bộ
C. Dạng số ít (Singular)
D. Dạng viết tắt không nghĩa
Đáp án: C
Giải thích: Tên bảng/view nên đặt ở dạng danh từ số ít (ví dụ: `student` thay vì `students`).

Câu 16. Kiểu dữ liệu nào sau đây biểu diễn chuỗi ký tự có độ dài cố định trong chuẩn SQL 92?
A. varchar(n)
B. character(n)
C. text
D. char_varying(n)
Đáp án: B
Giải thích: Kiểu `character(n)` (hoặc `char(n)`) dùng để lưu trữ chuỗi ký tự có độ dài cố định $n$.

Câu 17. Kiểu dữ liệu nào sau đây biểu diễn chuỗi ký tự có độ dài biến đổi trong chuẩn SQL 92?
A. character(n)
B. char(n)
C. varchar(n)
D. text
Đáp án: C
Giải thích: Kiểu `varchar(n)` dùng để lưu trữ chuỗi ký tự có độ dài thay đổi, tối đa là $n$ ký tự.

Câu 18. Trong kiểu dữ liệu số thực chính xác `decimal(p, s)`, thông số `p` đại diện cho điều gì?
A. Số lượng chữ số sau dấu phẩy thập phân.
B. Tổng số chữ số của toàn bộ con số (precision).
C. Số byte bộ nhớ dùng để lưu trữ.
D. Độ chính xác dấu phẩy động.
Đáp án: B
Giải thích: Trong `decimal(p,s)`, $p$ là precision (tổng số chữ số của số đó), còn $s$ là scale (số chữ số sau dấu phẩy thập phân).

Câu 19. Trong kiểu dữ liệu số thực chính xác `decimal(p, s)`, thông số `s` đại diện cho điều gì?
A. Tổng số chữ số của toàn bộ con số.
B. Số chữ số nằm sau dấu phẩy thập phân (scale).
C. Số chữ số nằm trước dấu phẩy thập phân.
D. Tổng dung lượng tính bằng byte.
Đáp án: B
Giải thích: $s$ là scale, quy định số lượng chữ số thập phân sau dấu phẩy.

Câu 20. Kiểu dữ liệu nào được khuyên dùng để lưu trữ các giá trị tiền tệ (monetary amounts) trong CSDL?
A. float
B. real
C. double precision
D. decimal (hoặc numeric)
Đáp án: D
Giải thích: Kiểu `decimal` hoặc `numeric` với độ chính xác người dùng tự định nghĩa được khuyên dùng để lưu tiền tệ nhằm tránh sai số làm tròn của số thực dấu phẩy động.

Câu 21. Kiểu dữ liệu số nguyên ngắn chiếm 2 byte có dấu trong chuẩn SQL 92 là gì?
A. integer
B. int
C. smallint
D. real
Đáp án: C
Giải thích: Kiểu `smallint` biểu diễn số nguyên ngắn 2 bytes có dấu.

Câu 22. Ràng buộc toàn vẹn thực thể (Entity Integrity) nào dùng để ngăn chặn trùng lặp bộ dữ liệu và cấm giá trị NULL trên thuộc tính định danh?
A. FOREIGN KEY
B. CHECK
C. PRIMARY KEY
D. DEFAULT
Đáp án: C
Giải thích: Ràng buộc `PRIMARY KEY` đảm bảo tính duy nhất và không cho phép chứa giá trị NULL.

Câu 23. Mỗi bảng dữ liệu trong hệ CSDL quan hệ có thể có tối đa bao nhiêu khóa chính (Primary Key)?
A. 0
B. 1
C. 2
D. Không giới hạn
Đáp án: B
Giải thích: Một bảng chỉ có thể định nghĩa tối đa 1 khóa chính (Primary Key), khóa chính này có thể gồm 1 hoặc nhiều thuộc tính.

Câu 24. Ràng buộc toàn vẹn nào dùng để kiểm tra tính hợp lệ của dữ liệu trên một thuộc tính hoặc giữa các thuộc tính trong một dòng?
A. PRIMARY KEY
B. FOREIGN KEY
C. CHECK
D. DEFAULT
Đáp án: C
Giải thích: Ràng buộc `CHECK` quy định điều kiện logic hợp lệ của dữ liệu đầu vào.

Câu 25. Hành vi ứng xử mặc định của khóa ngoại khi xóa hoặc sửa dòng ở bảng cha trong SQL là gì?
A. CASCADE
B. SET NULL
C. RESTRICT (hoặc NO ACTION)
D. SET DEFAULT
Đáp án: C
Giải thích: RESTRICT (hoặc NO ACTION) là hành vi mặc định của hệ thống khi không khai báo tùy chọn, nó sẽ chặn thao tác xóa/sửa cha nếu có con đang tham chiếu.

Câu 26. Câu lệnh DDL nào dùng để xóa hoàn toàn một bảng và dữ liệu của nó khỏi cơ sở dữ liệu?
A. DELETE TABLE
B. REMOVE TABLE
C. DROP TABLE
D. ALTER TABLE
Đáp án: C
Giải thích: Lệnh `DROP TABLE` dùng để tiêu hủy cấu trúc bảng và toàn bộ dữ liệu của bảng đó.

Câu 27. Từ khóa nào trong câu lệnh `DROP TABLE` cho phép tự động xóa bảng và xóa toàn bộ các đối tượng phụ thuộc liên quan (như ràng buộc khóa ngoại)?
A. RESTRICT
B. CASCADE
C. PURGE
D. FORCE
Đáp án: B
Giải thích: Tùy chọn `CASCADE` sẽ tự động lan truyền việc xóa đến các đối tượng phụ thuộc.

Câu 28. Từ khóa nào trong câu lệnh `DROP TABLE` quy định hệ thống sẽ từ chối xóa bảng nếu có bất kỳ đối tượng nào khác đang phụ thuộc vào nó?
A. CASCADE
B. RESTRICT
C. NO ACTION
D. PREVENT
Đáp án: B
Giải thích: Tùy chọn `RESTRICT` ngăn chặn việc xóa bảng cha nếu có đối tượng khác phụ thuộc (đây là chế độ mặc định).

Câu 29. Lệnh DML nào dùng để sửa đổi giá trị dữ liệu của các bản ghi hiện có trong bảng?
A. CHANGE
B. ALTER
C. UPDATE
D. MODIFY
Đáp án: C
Giải thích: Lệnh `UPDATE` dùng để sửa đổi dữ liệu, còn `ALTER` dùng để sửa đổi cấu trúc lược đồ (DDL).

Câu 30. Ký hiệu khớp mẫu nào trong toán tử `LIKE` đại diện cho một chuỗi ký tự bất kỳ có độ dài tùy ý?
A. Dấu gạch dưới `_`
B. Dấu phần trăm `%`
C. Dấu sao `*`
D. Dấu hỏi `?`
Đáp án: B
Giải thích: Trong toán tử `LIKE`, dấu `%` đại diện cho chuỗi ký tự bất kỳ (bao gồm cả chuỗi có độ dài bằng 0).

---

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 31 ĐẾN 40

Câu 31. Những kiểu dữ liệu nào sau đây thuộc chuẩn SQL 92 dùng để biểu diễn số thực dấu phẩy động (chọn nhiều đáp án)?
A. float
B. real
C. double precision
D. decimal
Đáp án: A, B, C
Giải thích: Kiểu `decimal` và `numeric` là các kiểu số thực chính xác (exact numeric), còn `float`, `real`, `double precision` là các kiểu số thực dấu phẩy động (approximate numeric).

Câu 32. Những câu lệnh nào sau đây thuộc nhóm ngôn ngữ định nghĩa dữ liệu DDL (chọn nhiều đáp án)?
A. CREATE TABLE
B. ALTER TABLE
C. UPDATE TABLE
D. DROP TABLE
Đáp án: A, B, D
Giải thích: Các câu lệnh tác động đến cấu trúc bảng gồm CREATE, ALTER, DROP. Không có lệnh `UPDATE TABLE` (chỉ có lệnh DML `UPDATE table_name SET...`).

Câu 33. Khi định nghĩa khóa ngoại, các tùy chọn hành vi xử lý vi phạm nào sau đây là hợp lệ (chọn nhiều đáp án)?
A. CASCADE
B. RESTRICT
C. SET NULL
D. NO ACTION
Đáp án: A, B, C, D
Giải thích: SQL hỗ trợ các chế độ ứng xử cho khóa ngoại khi xóa/sửa bảng cha là: CASCADE, RESTRICT, NO ACTION, SET NULL và SET DEFAULT.

Câu 34. Những toán tử so sánh nào sau đây có thể sử dụng hợp lệ trong mệnh đề `WHERE` của câu lệnh truy vấn SQL (chọn nhiều đáp án)?
A. =
B. !=
C. <>
D. IS NULL
Đáp án: A, B, C, D
Giải thích: Tất cả các toán tử so sánh trên đều hợp lệ. Lưu ý `=` là so sánh bằng, `!=` và `<>` đều biểu thị so sánh không bằng (khác), `IS NULL` dùng so sánh với NULL.

Câu 35. Những toán tử nào sau đây dùng để xây dựng các biểu thức điều kiện phức tạp trong SQL (chọn nhiều đáp án)?
A. BETWEEN
B. IN
C. LIKE
D. MATCH
Đáp án: A, B, C
Giải thích: Chuẩn SQL hỗ trợ `BETWEEN` (nằm trong đoạn), `IN` (thuộc tập hợp) và `LIKE` (khớp mẫu chuỗi). Không có toán tử `MATCH` trong các toán tử cơ bản ở slide.

Câu 36. Khi khớp mẫu chuỗi bằng toán tử `LIKE`, những ký tự đặc biệt nào được sử dụng làm ký tự đại diện (wildcards) (chọn nhiều đáp án)?
A. Dấu phần trăm `%`
B. Dấu gạch dưới `_`
C. Dấu sao `*`
D. Dấu hỏi `?`
Đáp án: A, B
Giải thích: Chuẩn SQL sử dụng `%` (chuỗi ký tự bất kỳ) và `_` (đúng một ký tự bất kỳ) làm ký tự đại diện trong toán tử LIKE.

Câu 37. Những phát biểu nào sau đây đúng khi nói về giá trị `NULL` trong các biểu thức số học và so sánh (chọn nhiều đáp án)?
A. Mọi phép toán số học (+, -, *, /) với giá trị NULL đều trả về kết quả là NULL.
B. Mọi phép toán so sánh (=, !=, <, >) với giá trị NULL đều trả về kết quả là UNKNOWN.
C. Giá trị NULL tương đương với giá trị 0 hoặc khoảng trắng.
D. Biểu thức logic `NULL + 3` là biểu thức SQL hợp lệ nếu viết dạng hằng số.
Đáp án: A, B
Giải thích: NULL đại diện cho giá trị chưa biết và không tương đương với 0 hay khoảng trắng (C sai). Biểu thức `NULL + 3` viết trực tiếp dạng hằng số không phải là biểu thức SQL hợp lệ (D sai - slide ghi rõ "NULL + 3 : not a legal SQL expression").

Câu 38. Bảng chân trị logic 3 giá trị của SQL bao gồm những giá trị logic nào sau đây (chọn nhiều đáp án)?
A. TRUE
B. FALSE
C. UNKNOWN
D. NULL
Đáp án: A, B, C
Giải thích: Logic 3 trị trong CSDL quan hệ gồm TRUE, FALSE và UNKNOWN. Giá trị NULL là một giá trị dữ liệu, không phải giá trị logic.

Câu 39. Mệnh đề `WHERE` trong câu lệnh truy vấn `SELECT` sẽ lọc và giữ lại những dòng dữ liệu thỏa mãn điều kiện logic nào (chọn nhiều đáp án)?
A. TRUE
B. FALSE
C. UNKNOWN
D. Chỉ những dòng có kết quả TRUE
Đáp án: A, D
Giải thích: Mệnh đề `WHERE` chỉ chấp nhận các dòng dữ liệu có giá trị biểu thức điều kiện trả về chính xác là `TRUE`. Các dòng trả về `FALSE` hoặc `UNKNOWN` sẽ bị loại.

Câu 40. Từ khóa `AS` dùng để đổi tên thuộc tính đầu ra (alias) trong câu lệnh `SELECT` có những đặc điểm nào (chọn nhiều đáp án)?
A. Là từ khóa tùy chọn (có thể viết hoặc bỏ qua).
B. Tên gọi mới (alias) có thể sử dụng trong mệnh đề ORDER BY.
C. Tên gọi mới (alias) có thể sử dụng bình thường trong mệnh đề WHERE hoặc HAVING.
D. Tên gọi mới bắt buộc phải đặt trong dấu nháy kép.
Đáp án: A, B
Giải thích: Từ khóa `AS` là tùy chọn (A đúng). Tên bí danh có thể dùng ở ORDER BY (B đúng) nhưng KHÔNG được phép dùng ở WHERE hoặc HAVING (C sai). Tên bí danh không bắt buộc phải đặt trong dấu nháy kép trừ khi là Delimited Identifier (D sai).

---

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 41 ĐẾN 50

Câu 41. Để tạo lập một bảng dữ liệu mới cùng các cột và ràng buộc trong cơ sở dữ liệu, ta dùng câu lệnh _____.
Đáp án: CREATE TABLE
Giải thích: Lệnh CREATE TABLE dùng để định nghĩa cấu trúc bảng mới.

Câu 42. Để sửa đổi cấu trúc của một bảng đã tồn tại (thêm cột, xóa cột, sửa kiểu dữ liệu...), ta sử dụng câu lệnh DDL _____.
Đáp án: ALTER TABLE
Giải thích: Lệnh ALTER TABLE dùng để sửa đổi lược đồ bảng.

Câu 43. Trong câu lệnh `DROP TABLE`, tùy chọn _____ cho phép tự động xóa bảng đồng thời xóa bỏ tất cả các ràng buộc khóa ngoại đang tham chiếu tới bảng đó ở các bảng con.
Đáp án: CASCADE
Giải thích: CASCADE thực hiện xóa lan truyền các đối tượng phụ thuộc.

Câu 44. Trong câu lệnh `DROP TABLE`, tùy chọn _____ (là chế độ mặc định) sẽ từ chối thực hiện lệnh xóa bảng nếu như đang có bảng khác tham chiếu đến bảng đó.
Đáp án: RESTRICT
Giải thích: RESTRICT ngăn chặn việc xóa nếu có đối tượng khác phụ thuộc.

Câu 45. Ràng buộc toàn vẹn _____ yêu cầu khóa chính của một bảng không được phép chứa giá trị NULL.
Đáp án: thực thể
Giải thích: Ràng buộc toàn vẹn thực thể (Entity Integrity) quy định tính toàn vẹn của thực thể định danh bằng khóa chính.

Câu 46. Phép toán logic `AND` trong logic 3 trị của SQL hoạt động tương đương với phép toán tìm giá trị _____ (MIN) giữa các giá trị chân trị thành phần.
Đáp án: nhỏ nhất
Giải thích: AND tương đương với việc tìm giá trị MIN trong tập {TRUE (1), UNKNOWN (1/2), FALSE (0)}.

Câu 47. Phép toán logic `OR` trong logic 3 trị của SQL hoạt động tương đương với phép toán tìm giá trị _____ (MAX) giữa các giá trị chân trị thành phần.
Đáp án: lớn nhất
Giải thích: OR tương đương với việc tìm giá trị MAX trong tập {TRUE (1), UNKNOWN (1/2), FALSE (0)}.

Câu 48. Để kiểm tra xem một thuộc tính có chứa giá trị trống hay không, ta phải dùng toán tử điều kiện `IS _____` thay vì sử dụng phép so sánh bằng `=`.
Đáp án: NULL
Giải thích: So sánh với NULL bằng toán tử `=` sẽ cho ra kết quả UNKNOWN. Ta bắt buộc phải dùng `IS NULL` hoặc `IS NOT NULL`.

Câu 49. Trong mệnh đề điều kiện `LIKE`, để tìm kiếm chính xác ký tự đặc biệt `%` hoặc `_`, ta phải khai báo một ký tự thoát thông qua từ khóa _____.
Đáp án: ESCAPE
Giải thích: Từ khóa ESCAPE dùng để chỉ định ký tự thoát giúp vô hiệu hóa ý nghĩa đại diện của `%` và `_`.

Câu 50. Phân nhóm ngôn ngữ DML chịu trách nhiệm thao tác dữ liệu, trong đó lệnh _____ dùng để xóa bớt các bản ghi dữ liệu khỏi bảng.
Đáp án: DELETE
Giải thích: Lệnh DELETE dùng để xóa các dòng dữ liệu trong bảng.

---

## ĐỢT 2: MỨC ĐỘ THÔNG HIỂU (CÂU 51 ĐẾN 100)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 51 ĐẾN 80

Câu 51. Tại sao người quản trị CSDL bắt buộc phải chỉ định tùy chọn `CASCADE` hoặc `RESTRICT` khi viết lệnh `DROP TABLE` trong một hệ CSDL quan hệ chuẩn?
A. Để định cấu hình tốc độ xóa dữ liệu nhanh hay chậm.
B. Để hướng dẫn hệ thống RDBMS xử lý các đối tượng phụ thuộc (như khóa ngoại trỏ tới bảng sắp xóa) như thế nào nhằm bảo vệ tính toàn vẹn hệ thống.
C. Để hệ thống tự động sao lưu bảng trước khi xóa.
D. Để chuyển đổi bảng thành một View tạm thời.
Đáp án: B
Giải thích: Tùy chọn này quy định hành vi của hệ thống: từ chối xóa bảng nếu có liên kết (RESTRICT) hoặc tự động xóa liên kết phụ thuộc (CASCADE) để giữ tính toàn vẹn.

Câu 52. Cho bảng `subject` chứa cột `percentage_final_exam` có thể nhận giá trị `NULL`. Sự khác biệt logic giữa câu lệnh truy vấn có mệnh đề `WHERE percentage_final_exam >= 60 OR percentage_final_exam < 60` và câu lệnh không chứa mệnh đề `WHERE` là gì?
A. Hai câu lệnh luôn trả về kết quả giống nhau hoàn toàn trong mọi trường hợp.
B. Câu lệnh có WHERE sẽ tự động chuyển tất cả giá trị NULL thành 0 trước khi trả về.
C. Câu lệnh không chứa WHERE sẽ trả về tất cả các bộ dữ liệu trong bảng; còn câu lệnh có WHERE ở trên sẽ bỏ qua các bộ dữ liệu có giá trị `percentage_final_exam` là `NULL`.
D. Câu lệnh có WHERE sẽ báo lỗi hệ thống.
Đáp án: C
Giải thích: Vì phép so sánh bất kỳ với NULL đều trả về giá trị logic UNKNOWN. Do đó điều kiện WHERE trên dòng có NULL sẽ có chân trị UNKNOWN (không phải TRUE) nên dòng đó bị loại bỏ. Lệnh không WHERE sẽ trả về toàn bộ dữ liệu hiện có kể cả NULL.

Câu 53. Giả sử thuộc tính `address` của bảng sinh viên hiện đang nhận giá trị `NULL`. Kết quả của biểu thức logic `NOT (address IS NULL)` sẽ trả về giá trị chân trị nào?
A. TRUE
B. FALSE
C. UNKNOWN
D. NULL
Đáp án: B
Giải thích: Do `address` là NULL nên biểu thức `address IS NULL` trả về kết quả TRUE. Phép toán phủ định `NOT (TRUE)` cho kết quả là FALSE.

Câu 54. Trong logic 3 trị của SQL, kết quả chân trị của biểu thức logic phức hợp `(TRUE AND UNKNOWN) OR FALSE` là gì?
A. TRUE
B. FALSE
C. UNKNOWN
D. NULL
Đáp án: C
Giải thích: 
- `TRUE AND UNKNOWN` tương đương $\text{MIN}(1, 1/2) = 1/2$ (UNKNOWN).
- `UNKNOWN OR FALSE` tương đương $\text{MAX}(1/2, 0) = 1/2$ (UNKNOWN).

Câu 55. Trong logic 3 trị của SQL, kết quả chân trị của biểu thức logic phức hợp `(FALSE OR UNKNOWN) AND TRUE` là gì?
A. TRUE
B. FALSE
C. UNKNOWN
D. NULL
Đáp án: C
Giải thích:
- `FALSE OR UNKNOWN` tương đương $\text{MAX}(0, 1/2) = 1/2$ (UNKNOWN).
- `UNKNOWN AND TRUE` tương đương $\text{MIN}(1/2, 1) = 1/2$ (UNKNOWN).

Câu 56. Trong logic 3 trị của SQL, kết quả chân trị của biểu thức logic phức hợp `NOT (UNKNOWN OR FALSE)` là gì?
A. TRUE
B. FALSE
C. UNKNOWN
D. NULL
Đáp án: C
Giải thích:
- `UNKNOWN OR FALSE` tương đương $\text{MAX}(1/2, 0) = 1/2$ (UNKNOWN).
- `NOT (UNKNOWN)` tương đương $1 - 1/2 = 1/2$ (UNKNOWN).

Câu 57. Biểu thức điều kiện `credit BETWEEN 1 AND 5` trong chuẩn SQL 92 tương đương hoàn toàn với biểu thức logic nào sau đây?
A. `credit > 1 AND credit < 5`
B. `credit >= 1 OR credit <= 5`
C. `credit >= 1 AND credit <= 5`
D. `credit = 1 OR credit = 5`
Đáp án: C
Giải thích: Toán tử `BETWEEN` trong SQL kiểm tra giá trị nằm trong một đoạn đóng (bao gồm cả hai đầu mút), tương đương với phép toán $\ge$ và $\le$ kết hợp bằng toán tử `AND`.

Câu 58. Biểu thức điều kiện `ma_khoa IN ('CNTT', 'VL', 'HH')` tương đương hoàn toàn với biểu thức logic nào sau đây?
A. `ma_khoa = 'CNTT' AND ma_khoa = 'VL' AND ma_khoa = 'HH'`
B. `ma_khoa = 'CNTT' OR ma_khoa = 'VL' OR ma_khoa = 'HH'`
C. `ma_khoa LIKE 'CNTT%VL%HH%'`
D. `ma_khoa = 'CNTT' AND ma_khoa <> 'VL' AND ma_khoa <> 'HH'`
Đáp án: B
Giải thích: Toán tử `IN` kiểm tra xem giá trị thuộc tính có khớp với một trong các phần tử trong danh sách hay không, tương đương với chuỗi phép so sánh bằng kết hợp với nhau bằng toán tử `OR`.

Câu 59. Nếu thuộc tính `ho_ten` có giá trị chuỗi là `'Nguyen Kim Anh'`. Biểu thức so sánh khớp mẫu nào sau đây sẽ trả về kết quả chân trị là `TRUE`?
A. `ho_ten LIKE 'Nguyen'`
B. `ho_ten LIKE 'Nguyen_Anh'`
C. `ho_ten LIKE 'Nguyen%'`
D. `ho_ten LIKE '%Kim%'`
Đáp án: C (hoặc D - chờ chút: cả C và D đều đúng vì 'Nguyen%' khớp chuỗi bắt đầu bằng 'Nguyen', và '%Kim%' khớp chuỗi chứa 'Kim'. Hãy điều chỉnh phương án D để chỉ có C đúng. Ta đổi phương án D thành `ho_ten LIKE '%Van%'`).
*Điều chỉnh phương án D*: `ho_ten LIKE '%Van%'`.
Đáp án đúng: C
Giải thích: Ký tự đại diện `%` khớp với mọi chuỗi ký tự độ dài tùy ý. Do đó `'Nguyen%'` sẽ khớp với chuỗi bắt đầu bằng `'Nguyen'`. Phương án D sai vì chuỗi không chứa chữ `'Van'`.

Câu 60. Nếu thuộc tính `ma_mh` có giá trị chuỗi là `'IT3090'`. Biểu thức so sánh nào sau đây trả về kết quả chân trị là `TRUE`?
A. `ma_mh LIKE 'IT_90'`
B. `ma_mh LIKE 'IT__9_'`
C. `ma_mh LIKE 'IT%30%'`
D. `ma_mh LIKE 'IT_3090'`
Đáp án: B
Giải thích: Ký tự đại diện `_` thay thế cho đúng một ký tự bất kỳ. Chuỗi `'IT3090'` có 6 ký tự. Biểu thức `'IT__9_'` gồm chữ 'IT', hai ký tự bất kỳ ('30'), chữ '9', và một ký tự bất kỳ ('0') $\rightarrow$ Khớp hoàn toàn.

Câu 61. Tại sao trong mô hình dữ liệu quan hệ, việc đặt tên bảng ở dạng danh từ số ít (ví dụ: `student` thay vì `students`) lại là quy ước được khuyên dùng?
A. Để tiết kiệm bộ nhớ lưu trữ tên lược đồ.
B. Vì theo lý thuyết mô hình quan hệ, mỗi quan hệ đại diện cho một tập hợp các thực thể, và mỗi bộ (tuple) là một thực thể đơn lẻ cụ thể, việc dùng danh từ số ít giúp mô tả logic tự nhiên của dòng dữ liệu.
C. Vì hệ quản trị CSDL SQL không hỗ trợ ký tự 's' ở cuối tên bảng.
D. Để phân biệt bảng dữ liệu với các View.
Đáp án: B
Giải thích: Quy ước đặt tên số ít giúp tăng tính nhất quán và tự nhiên khi ánh xạ từ lược đồ logic sang đối tượng dữ liệu thực tế (mỗi dòng là một thực thể).

Câu 62. Mục đích cốt lõi của việc sử dụng từ khóa `AS` trong mệnh đề truy vấn `SELECT` là gì?
A. Để tạo liên kết khóa ngoại với bảng khác.
B. Để đổi tên hiển thị của thuộc tính (tạo bí danh/alias) ở kết quả đầu ra.
C. Để gán giá trị mặc định cho thuộc tính.
D. Để lọc bỏ các bộ trùng lặp trong bảng.
Đáp án: B
Giải thích: Từ khóa `AS` dùng để đổi tên hiển thị các cột hoặc biểu thức tính toán ở bảng kết quả (Alias).

Câu 63. Tại sao bí danh (Alias) được định nghĩa ở mệnh đề `SELECT` của câu truy vấn lại KHÔNG thể sử dụng làm điều kiện lọc trong mệnh đề `WHERE` của chính câu truy vấn đó?
A. Vì từ khóa AS chỉ được dùng cho dữ liệu kiểu số.
B. Vì theo logic thực thi câu lệnh SQL, mệnh đề WHERE được xử lý trước mệnh đề SELECT, lúc đó bí danh chưa tồn tại trong ngữ cảnh thực thi.
C. Vì bí danh bắt buộc phải viết in hoa toàn bộ.
D. Vì WHERE chỉ chấp nhận tên thuộc tính gốc của bảng vật lý.
Đáp án: B
Giải thích: Thứ tự xử lý logic của SQL là FROM $\rightarrow$ WHERE $\rightarrow$ SELECT. Khi WHERE chạy để lọc dòng, SELECT chưa được thực thi nên bí danh khai báo ở SELECT chưa được định nghĩa.

Câu 64. Khi một thuộc tính khóa ngoại được cấu hình tùy chọn hành vi là `ON UPDATE CASCADE`, điều này có nghĩa là gì?
A. Mọi cập nhật ở bảng con sẽ được tự động lan truyền ngược lên bảng cha.
B. Khi khóa chính của một bộ ở bảng cha thay đổi, hệ thống sẽ tự động cập nhật giá trị khóa ngoại tương ứng ở tất cả các dòng con liên quan.
C. Hệ thống ngăn chặn tuyệt đối việc cập nhật khóa chính ở bảng cha.
D. Thuộc tính khóa ngoại sẽ tự động chuyển thành NULL khi bảng cha cập nhật.
Đáp án: B
Giải thích: Chế độ CASCADE (lan truyền) cập nhật đồng bộ từ khóa chính bảng cha xuống khóa ngoại bảng con.

Câu 65. Sự khác biệt cốt lõi về mặt cấu trúc cơ sở dữ liệu giữa hai câu lệnh `DELETE FROM student;` (không có WHERE) và `DROP TABLE student;` là gì?
A. Hai câu lệnh này hoàn toàn tương đương nhau.
B. Lệnh DELETE xóa toàn bộ bảng và cấu trúc bảng; còn lệnh DROP TABLE chỉ xóa các dòng dữ liệu.
C. Lệnh DELETE chỉ xóa sạch dữ liệu bên trong bảng nhưng giữ lại cấu trúc định nghĩa bảng; còn lệnh DROP TABLE xóa sạch cả dữ liệu lẫn cấu trúc định nghĩa bảng khỏi CSDL.
D. Lệnh DELETE yêu cầu hệ thống phải tắt hoàn toàn, còn DROP TABLE thì không.
Đáp án: C
Giải thích: DELETE là lệnh DML tác động lên dữ liệu (giữ lại cấu trúc bảng rỗng), còn DROP TABLE là lệnh DDL tác động lên cấu trúc lược đồ (xóa bỏ bảng khỏi từ điển hệ thống).

Câu 66. Nếu người dùng thực hiện câu lệnh chèn dữ liệu `INSERT` vào bảng nhưng không cung cấp giá trị cho một cột có ràng buộc `NOT NULL` và cột đó cũng không có giá trị `DEFAULT` định sẵn. Điều gì sẽ xảy ra?
A. Bộ dữ liệu mới được chèn thành công và cột đó tự động nhận giá trị NULL.
B. Bộ dữ liệu mới được chèn thành công và cột đó tự động nhận giá trị chuỗi rỗng.
C. Hệ thống từ chối thực hiện phép chèn và báo lỗi vi phạm ràng buộc NOT NULL.
D. Bảng dữ liệu tự động bị khóa lại.
Đáp án: C
Giải thích: Cột bắt buộc có dữ liệu (NOT NULL) nhưng không được cấp dữ liệu và cũng không có mặc định (DEFAULT) để tự gán, nên thao tác vi phạm ràng buộc và bị chặn.

Câu 67. Bảng `MonHoc` có khóa ngoại `MaKhoa` trỏ đến `Khoa.MaKhoa` được cấu hình ở chế độ `ON DELETE RESTRICT`. Nếu ta chạy lệnh xóa một khoa trong bảng `Khoa` khi đang có nhiều môn học thuộc khoa đó, hệ quản trị CSDL sẽ phản ứng thế nào?
A. Xóa thành công khoa đó và tự động xóa toàn bộ môn học liên quan.
B. Xóa thành công khoa đó và chuyển MaKhoa của các môn học liên quan thành NULL.
C. Ngăn chặn hành động xóa, báo lỗi vi phạm ràng buộc tham chiếu và giữ nguyên dữ liệu.
D. Xóa thành công khoa đó và giữ nguyên các môn học liên quan ở trạng thái mất gốc.
Đáp án: C
Giải thích: Chế độ `RESTRICT` chặn việc xóa cha nếu đang có con tham chiếu tới. Do đó giao dịch bị hủy bỏ và báo lỗi.

Câu 68. Nếu cột `midterm_score` của một bộ đang nhận giá trị `NULL`. Kết quả của biểu thức điều kiện `midterm_score IS NOT NULL` sẽ là gì?
A. TRUE
B. FALSE
C. UNKNOWN
D. NULL
Đáp án: B
Giải thích: Vì thuộc tính là NULL, phép kiểm tra `IS NOT NULL` (không phải NULL) sẽ trả về giá trị logic FALSE.

Câu 69. Cú pháp so sánh khớp mẫu `name LIKE 'x%%' ESCAPE 'x'` trong SQL được hiểu là gì?
A. Tìm kiếm các chuỗi ký tự chứa hai chữ x ở đầu.
B. Tìm kiếm các chuỗi ký tự bắt đầu bằng ký tự `%`.
C. Tìm kiếm các chuỗi ký tự kết thúc bằng ký tự `%`.
D. Tìm kiếm các chuỗi ký tự có độ dài bằng 2.
Đáp án: B
Giải thích: Từ khóa `ESCAPE 'x'` quy định chữ 'x' làm ký tự thoát. Do đó cụm `'x%'` biểu thị ký tự phần trăm bình thường chứ không phải ký tự đại diện. Chuỗi khớp mẫu bắt đầu bằng `%` và theo sau bởi `%` đại diện (tức bắt đầu bằng ký tự `%`).

Câu 70. Để tìm kiếm tất cả các dòng có cột `title` chứa ký tự nháy đơn `'`, biểu thức mẫu chuỗi trong toán tử `LIKE` được viết như thế nào theo chuẩn SQL?
A. `title LIKE '%\'%'`
B. `title LIKE '%''%'`
C. `title LIKE '%"%'`
D. `title LIKE '%escape%'`
Đáp án: B
Giải thích: Trong chuẩn SQL, để biểu diễn một dấu nháy đơn `'` bên trong hằng chuỗi, ta phải viết hai dấu nháy đơn liên tiếp `''`. Mẫu tìm kiếm chuỗi chứa nháy đơn là `'%''%'`.

Câu 71. Tại sao hệ quản trị CSDL tuyệt đối không cho phép chèn giá trị `NULL` vào cột đang là thành phần của khóa chính (Primary Key)?
A. Vì giá trị NULL sẽ chiếm dụng nhiều bộ nhớ hơn số nguyên.
B. Vì khóa chính dùng để định danh thực thể, nếu nhận NULL (chưa biết) sẽ vi phạm ràng buộc toàn vẹn thực thể (không xác định được thực thể).
C. Vì khóa chính bắt buộc phải là kiểu chuỗi ký tự.
D. Vì giá trị NULL chỉ được dùng cho khóa ngoại.
Đáp án: B
Giải thích: Đây là bản chất của Ràng buộc toàn vẹn thực thể (Entity Integrity): Khóa chính phải định danh duy nhất và đầy đủ cho thực thể, không được phép rỗng.

Câu 72. Xét ràng buộc kiểm tra `CONSTRAINT subject_chk_credit CHECK (credit >= 1 AND credit <= 5)`. Giá trị nào sau đây sẽ bị hệ thống từ chối cập nhật vào cột `credit`?
A. 1
B. 3
C. 5
D. 6
Đáp án: D
Giải thích: Số 6 nằm ngoài khoảng cho phép từ 1 đến 5 của ràng buộc CHECK nên bị hệ thống từ chối.

Câu 73. Khi ta thực hiện câu lệnh xóa bảng cha `DROP TABLE parent_table CASCADE;`, điều gì sẽ xảy ra với các bảng con đang có khóa ngoại tham chiếu tới nó?
A. Các bảng con cũng bị xóa hoàn toàn khỏi CSDL.
B. Bảng cha bị xóa, các ràng buộc khóa ngoại phụ thuộc ở bảng con bị xóa bỏ, dữ liệu bảng con vẫn được giữ lại.
C. Lệnh bị báo lỗi và từ chối xóa vì có bảng con đang tham chiếu.
D. Cột khóa ngoại ở bảng con tự động chuyển thành NULL.
Đáp án: B
Giải thích: Tùy chọn `CASCADE` của lệnh `DROP TABLE` (DDL) sẽ xóa bảng cha và tự động gỡ bỏ các ràng buộc tham chiếu (khóa ngoại) trỏ đến bảng đó ở bảng con, chứ không xóa bảng con.

Câu 74. Khi thiết kế cơ sở dữ liệu, việc lựa chọn kiểu dữ liệu `VARCHAR(n)` thay vì `CHAR(n)` cho thuộc tính chuỗi ký tự mang lại lợi ích gì?
A. Giúp tăng tốc độ truy vấn tuyệt đối cho mọi câu lệnh.
B. Tiết kiệm không gian bộ nhớ lưu trữ thực tế trên đĩa cứng đối với các thuộc tính có độ dài dữ liệu biến động nhiều giữa các dòng.
C. Bắt buộc phải dùng VARCHAR để thiết lập được khóa chính.
D. VARCHAR hỗ trợ lưu trữ số thực tốt hơn.
Đáp án: B
Giải thích: Kiểu `VARCHAR` chỉ chiếm dung lượng bằng độ dài thực tế của chuỗi ký tự được lưu cộng thêm một ít byte quản lý, khác với `CHAR` luôn chiếm đủ $n$ ký tự bất kể chuỗi ngắn hay dài.

Câu 75. Nếu một cột trong bảng được định nghĩa kiểu dữ liệu `CHAR(10)` và ta tiến hành lưu giá trị chuỗi `'Database'` (độ dài 8 ký tự). Giá trị lưu trữ thực tế trong cơ sở dữ liệu sẽ như thế nào?
A. Hệ thống báo lỗi vì độ dài chuỗi không khớp với định nghĩa 10 ký tự.
B. Chuỗi được lưu bình thường dưới dạng 8 ký tự.
C. Hệ thống tự động điền thêm 2 ký tự khoảng trắng vào cuối chuỗi cho đủ độ dài 10 ký tự.
D. Chuỗi bị cắt bỏ 2 ký tự đầu tiên.
Đáp án: C
Giải thích: Đặc trưng của kiểu dữ liệu độ dài cố định `CHAR(n)` là nếu chuỗi ngắn hơn $n$, RDBMS sẽ tự động đệm thêm các khoảng trắng vào cuối chuỗi cho đủ $n$ ký tự.

Câu 76. Điểm khác biệt cốt lõi về mặt miền giá trị giữa kiểu dữ liệu `smallint` và `integer` (hoặc `int`) trong SQL 92 là gì?
A. `smallint` dùng để lưu trữ số thực, còn `integer` dùng để lưu số nguyên.
B. Dung lượng bộ nhớ chiếm dụng (2 bytes so với 4 bytes) dẫn đến khoảng giá trị số nguyên lưu trữ được của `integer` rộng hơn rất nhiều so với `smallint`.
C. `smallint` cho phép chứa giá trị NULL, còn `integer` thì cấm tuyệt đối.
D. Chỉ có `integer` mới thiết lập làm khóa chính được.
Đáp án: B
Giải thích: Cả hai đều là kiểu số nguyên có dấu, nhưng `smallint` chiếm 2 byte (khoảng từ -32,768 đến 32,767) còn `integer` chiếm 4 byte (khoảng giá trị rộng hơn nhiều).

Câu 77. Khi thực hiện lệnh thêm dòng mới `INSERT` nhưng không chỉ định dữ liệu cho một cột cụ thể, giá trị mặc định định nghĩa ở ràng buộc `DEFAULT` sẽ được gán cho cột đó trong trường hợp nào?
A. Trong mọi trường hợp bất kể cột đó có DEFAULT hay không.
B. Chỉ khi cột đó không được liệt kê trong danh sách cột của câu lệnh INSERT.
C. Chỉ khi cột đó được gán trực tiếp bằng giá trị NULL trong câu lệnh INSERT.
D. Khi bảng dữ liệu đang hoàn toàn trống.
Đáp án: B
Giải thích: Giá trị mặc định (DEFAULT) tự động kích hoạt khi câu lệnh INSERT hoàn toàn bỏ qua (không đề cập tên cột và giá trị) cột đó trong danh sách chèn. Nếu ta cố tình gán trị `NULL` thì cột sẽ nhận NULL chứ không nhận DEFAULT.

Câu 78. Ràng buộc khóa chính phức hợp gồm hai thuộc tính `{student_id, subject_id}` ngăn chặn hành động nào sau đây trên bảng `enrollment`?
A. Chèn 2 dòng có cùng giá trị `student_id`.
B. Chèn 2 dòng có cùng giá trị `subject_id`.
C. Chèn 2 dòng trùng nhau hoàn toàn về cặp giá trị `(student_id, subject_id)`.
D. Cập nhật điểm số của sinh viên thành NULL.
Đáp án: C
Giải thích: Khóa chính phức hợp đảm bảo sự kết hợp của toàn bộ các thuộc tính khóa là duy nhất trong bảng, do đó nó chặn trùng lặp trên cặp giá trị này. Các thuộc tính thành phần độc lập vẫn có thể trùng lặp.

Câu 79. Từ điển dữ liệu (Data Dictionary) của hệ quản trị cơ sở dữ liệu quan hệ được sử dụng để lưu trữ loại thông tin nào?
A. Dữ liệu thực tế của các dòng (tuples) do người dùng chèn vào.
B. Siêu dữ liệu (metadata) mô tả cấu trúc lược đồ bảng, view, kiểu dữ liệu và các ràng buộc toàn vẹn của hệ thống.
C. Mã nguồn ứng dụng Java hoặc C# kết nối CSDL.
D. Lịch sử các câu lệnh SELECT của người dùng.
Đáp án: B
Giải thích: Data Dictionary lưu trữ các định nghĩa lược đồ (kết quả của các lệnh DDL) tức metadata của cơ sở dữ liệu.

Câu 80. Khi ta thực hiện câu lệnh truy vấn có mệnh đề `WHERE address LIKE '%KTX%' AND gender = 'F'`, hệ thống RDBMS sẽ lọc ra các dòng dữ liệu thỏa mãn điều kiện logic nào?
A. Chỉ cần địa chỉ chứa chữ 'KTX' hoặc giới tính là Nữ ('F').
B. Bắt buộc địa chỉ phải chứa chuỗi 'KTX' và đồng thời giới tính phải là Nữ ('F').
C. Địa chỉ bắt đầu bằng chữ 'KTX' và giới tính không phải Nữ.
D. Địa chỉ kết thúc bằng chữ 'KTX' hoặc giới tính là Nữ.
Đáp án: B
Giải thích: Toán tử logic `AND` yêu cầu cả hai biểu thức điều kiện thành phần đều phải trả về giá trị logic `TRUE` thì dòng dữ liệu mới được chọn. Mẫu `'%KTX%'` khớp với chuỗi có chứa 'KTX' ở bất kỳ vị trí nào.

---

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 81 ĐẾN 90

Câu 81. Những hành vi ứng xử nào sau đây của khóa ngoại có thể được khai báo để xử lý tình huống sửa đổi khóa chính ở bảng cha (chọn nhiều đáp án)?
A. ON UPDATE CASCADE
B. ON UPDATE SET NULL
C. ON UPDATE RESTRICT
D. ON UPDATE NO ACTION
Đáp án: A, B, C, D
Giải thích: SQL hỗ trợ các tùy chọn hành vi xử lý khi cập nhật (ON UPDATE) tương tự như khi xóa (ON DELETE) bao gồm CASCADE, RESTRICT, NO ACTION, SET NULL và SET DEFAULT.

Câu 82. Những phát biểu nào sau đây mô tả đúng về sự khác biệt giữa Khóa chính (Primary Key) và Khóa ngoại (Foreign Key) (chọn nhiều đáp án)?
A. Khóa chính không bao giờ được phép chứa giá trị NULL, còn khóa ngoại có thể chứa giá trị NULL nếu không có ràng buộc cụ thể cấm NULL.
B. Một bảng chỉ có tối đa 1 khóa chính, nhưng có thể định nghĩa nhiều khóa ngoại khác nhau.
C. Khóa chính luôn có thuộc tính gạch chân, còn khóa ngoại có thuộc tính in nghiêng trong lược đồ.
D. Khóa chính bắt buộc phải là khóa ngoại của bảng khác.
Đáp án: A, B, C
Giải thích: Khóa chính không bắt buộc phải là khóa ngoại của bảng khác (D sai). Các phương án A, B, C phản ánh đúng định nghĩa lý thuyết và quy ước biểu diễn.

Câu 83. Một câu lệnh `CREATE TABLE` hợp lệ có thể chứa những thành phần khai báo nào sau đây (chọn nhiều đáp án)?
A. Tên bảng và danh sách các cột cùng kiểu dữ liệu tương ứng.
B. Khai báo các ràng buộc khóa chính và khóa ngoại.
C. Khai báo các ràng buộc kiểm tra CHECK và giá trị mặc định DEFAULT cho cột.
D. Các câu lệnh UPDATE dữ liệu ban đầu.
Đáp án: A, B, C
Giải thích: Lệnh tạo bảng `CREATE TABLE` (DDL) chỉ định nghĩa cấu trúc lược đồ và ràng buộc, không chứa lệnh thao tác dữ liệu DML như UPDATE (D sai).

Câu 84. Những hành động nào dưới đây thực hiện trên bảng cha có thể kích hoạt việc kiểm tra ràng buộc toàn vẹn tham chiếu ở bảng con (chọn nhiều đáp án)?
A. Xóa một dòng dữ liệu khỏi bảng cha.
B. Sửa đổi giá trị khóa chính của một dòng trong bảng cha.
C. Thêm một dòng dữ liệu mới vào bảng cha.
D. Sửa đổi một cột không phải là khóa ở bảng cha.
Đáp án: A, B
Giải thích: Thêm dòng mới vào bảng cha (C) hoặc sửa cột không khóa ở bảng cha (D) không ảnh hưởng đến liên kết tham chiếu khóa ngoại ở bảng con, do đó không kích hoạt kiểm tra vi phạm tham chiếu.

Câu 85. Những phát biểu nào sau đây đúng về logic 3 trị (Three-valued Logic) trong SQL (chọn nhiều đáp án)?
A. Logic 3 trị bao gồm các chân trị: TRUE, FALSE và UNKNOWN.
B. Chân trị UNKNOWN xuất hiện khi ta thực hiện các so sánh liên quan đến giá trị NULL.
C. Biểu thức logic `UNKNOWN AND FALSE` trả về kết quả là FALSE.
D. Biểu thức logic `UNKNOWN OR TRUE` trả về kết quả là UNKNOWN.
Đáp án: A, B, C
Giải thích:
- `UNKNOWN AND FALSE` tương đương $\text{MIN}(1/2, 0) = 0$ (FALSE) $\rightarrow$ C đúng.
- `UNKNOWN OR TRUE` tương đương $\text{MAX}(1/2, 1) = 1$ (TRUE) $\rightarrow$ D sai (kết quả phải là TRUE chứ không phải UNKNOWN).

Câu 86. Giả sử lược đồ quan hệ `MonHoc(MaMH, TenMH, SoTinChi)` có khóa chính là `MaMH` và ràng buộc `CHECK (SoTinChi BETWEEN 1 AND 5)`. Những dòng dữ liệu nào sau đây chắc chắn sẽ bị hệ thống báo lỗi khi cố tình chèn vào bảng (chọn nhiều đáp án)?
A. `('MH01', 'Co so du lieu', 3)`
B. `('MH02', 'Lien ket du lieu', 0)`
C. `('MH01', 'Lap trinh Java', 4)`
D. `(NULL, 'Toan cao cap', 3)`
Đáp án: B, C, D
Giải thích:
- B vi phạm ràng buộc CHECK vì số tín chỉ bằng 0 (nằm ngoài khoảng [1, 5]).
- C vi phạm ràng buộc khóa chính vì mã `'MH01'` bị trùng lặp với dòng A (giả sử A đã chèn thành công).
- D vi phạm ràng buộc thực thể vì khóa chính `MaMon` nhận giá trị NULL.

Câu 87. Những phát biểu nào sau đây đúng khi phân tích về tùy chọn `CASCADE` và `RESTRICT` trong câu lệnh `DROP TABLE` (chọn nhiều đáp án)?
A. Chế độ RESTRICT (mặc định) sẽ chặn thao tác xóa bảng cha nếu có bảng con đang tham chiếu khóa ngoại đến nó.
B. Chế độ CASCADE sẽ xóa bảng cha và tự động gỡ bỏ các ràng buộc khóa ngoại liên quan ở bảng con.
C. Chế độ CASCADE sẽ xóa sạch bảng cha và xóa luôn cả các bảng con đang tham chiếu tới nó.
D. Sử dụng CASCADE giúp tránh lỗi xung đột ràng buộc phụ thuộc khi dọn dẹp cấu trúc CSDL.
Đáp án: A, B, D
Giải thích: CASCADE của lệnh `DROP TABLE` chỉ xóa cấu trúc bảng cha và các ràng buộc khóa ngoại phụ thuộc ở bảng con chứ không xóa bảng con (C sai). Các phương án A, B, D đều đúng.

Câu 88. Trong mô hình dữ liệu quan hệ chuẩn, các kiểu dữ liệu nào sau đây thuộc nhóm kiểu dữ liệu lưu trữ thời gian (chọn nhiều đáp án)?
A. date
B. time
C. timestamp
D. interval
Đáp án: A, B, C
Giải thích: SQL 92 định nghĩa 3 kiểu dữ liệu thời gian cơ bản được đề cập trong slide là `date`, `time`, và `timestamp`.

Câu 89. Khi thực hiện truy vấn dữ liệu bằng câu lệnh `SELECT`, việc sử dụng dấu phần trăm `%` và dấu gạch dưới `_` trong toán tử `LIKE` có đặc điểm gì (chọn nhiều đáp án)?
A. Dấu `%` khớp với một chuỗi ký tự có độ dài bất kỳ (kể cả 0 ký tự).
B. Dấu `_` khớp với đúng một ký tự đơn lẻ bất kỳ.
C. Dấu `%` và `_` hoạt động giống hệt nhau trong mọi trường hợp.
D. Dấu `_` có thể khớp với chuỗi ký tự rỗng.
Đáp án: A, B
Giải thích: Dấu `%` và `_` có ý nghĩa đại diện khác nhau hoàn toàn: `%` cho chuỗi tùy ý, `_` cho đúng 1 ký tự (C, D sai).

Câu 90. Những phép toán nào sau đây thực hiện với giá trị dữ liệu `NULL` chắc chắn sẽ cho kết quả là `NULL` hoặc `UNKNOWN` (chọn nhiều đáp án)?
A. `NULL + 10`
B. `5 * NULL`
C. `NULL = 5`
D. `NULL IS NULL`
Đáp án: A, B, C
Giải thích:
- A và B là phép toán số học với NULL $\rightarrow$ kết quả là NULL.
- C là so sánh bằng với NULL $\rightarrow$ kết quả là UNKNOWN.
- D là phép kiểm tra sự tồn tại của NULL bằng toán tử chuyên dụng `IS NULL` $\rightarrow$ kết quả trả về logic TRUE (không phải NULL hay UNKNOWN).

---

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 91 ĐẾN 100

Câu 91. Khi viết điều kiện truy vấn lọc dữ liệu trong mệnh đề `WHERE`, hệ thống RDBMS chỉ trả về những dòng dữ liệu có biểu thức điều kiện đạt chân trị bằng _____.
Đáp án: TRUE
Giải thích: Mệnh đề WHERE chỉ giữ lại các bộ dữ liệu thỏa mãn điều kiện có kết quả trả về là TRUE.

Câu 92. Biểu thức logic `NOT (UNKNOWN)` trong logic 3 trị của SQL sẽ trả về kết quả chân trị là _____.
Đáp án: UNKNOWN
Giải thích: Phủ định của UNKNOWN vẫn là UNKNOWN (tương đương phép toán $1 - 1/2 = 1/2$).

Câu 93. Trong SQL 92, kiểu dữ liệu chuỗi ký tự có độ dài biến đổi tối đa $n$ ký tự được khai báo bằng từ khóa _____.
Đáp án: varchar
Giải thích: Từ khóa varchar(n) đại diện cho kiểu dữ liệu chuỗi ký tự độ dài thay đổi.

Câu 94. Ràng buộc toàn vẹn _____ yêu cầu giá trị khóa ngoại ở bảng con phải tồn tại thực sự trong cột khóa chính của bảng cha được tham chiếu.
Đáp án: tham chiếu
Giải thích: Ràng buộc tham chiếu (Referential Integrity) đảm bảo tính nhất quán liên kết dữ liệu giữa các bảng.

Câu 95. Phép so sánh `percentage_final_exam = NULL` trong SQL sẽ trả về kết quả chân trị là _____ chứ không phải TRUE hay FALSE.
Đáp án: UNKNOWN
Giải thích: So sánh bằng với NULL luôn cho ra kết quả UNKNOWN. Bắt buộc phải dùng toán tử `IS NULL`.

Câu 96. Để thay đổi cấu trúc bảng như thêm một cột mới hoặc xóa bỏ một ràng buộc, ta dùng câu lệnh _____.
Đáp án: ALTER TABLE
Giải thích: ALTER TABLE là lệnh DDL dùng để sửa đổi cấu trúc lược đồ bảng.

Câu 97. Tùy chọn _____ trong câu lệnh `ALTER TABLE... DROP COLUMN` hoặc `DROP TABLE` cho phép tự động tiêu hủy các ràng buộc hoặc đối tượng phụ thuộc liên quan.
Đáp án: CASCADE
Giải thích: CASCADE biểu thị hành vi xóa lan truyền dây chuyền.

Câu 98. Khi tạo bảng, từ khóa _____ dùng để chỉ định giá trị sẽ tự động được điền vào cột nếu câu lệnh chèn dữ liệu không khai báo cột đó.
Đáp án: DEFAULT
Giải thích: DEFAULT xác định giá trị mặc định cho thuộc tính.

Câu 99. Biểu thức điều kiện `gender = 'F' OR gender = 'M'` khai báo trong mệnh đề `CHECK` giới hạn thuộc tính giới tính chỉ nhận một trong hai giá trị, thuộc loại ràng buộc _____.
Đáp án: miền giá trị
Giải thích: Ràng buộc CHECK quy định tập hợp con các giá trị hợp lệ của thuộc tính, thuộc nhóm ràng buộc miền giá trị.

Câu 100. Ngôn ngữ SQL2 ra đời năm 1992 còn được cộng đồng công nghệ gọi với tên thông dụng là chuẩn SQL _____.
Đáp án: 92
Giải thích: SQL2 chính là chuẩn SQL 92 được công nhận chính thức bởi ISO năm 1992.

---

## ĐỢT 3: MỨC ĐỘ VẬN DỤNG (CÂU 101 ĐẾN 150)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 101 ĐẾN 130

Câu 101. Khi bảng `lecturer` đã tồn tại dữ liệu thực tế và ta muốn bổ sung thêm một thuộc tính mới có tên `email` kiểu `VARCHAR(50)` bắt buộc phải có dữ liệu (không được phép nhận `NULL`). Câu lệnh SQL nào dưới đây hợp lệ nhất?
A. `ALTER TABLE lecturer ADD COLUMN email VARCHAR(50) NOT NULL;`
B. `ALTER TABLE lecturer ADD COLUMN email VARCHAR(50) NOT NULL DEFAULT 'chua_co@school.edu.vn';`
C. `ALTER TABLE lecturer ADD COLUMN email VARCHAR(50) DEFAULT NULL;`
D. `ALTER TABLE lecturer MODIFY COLUMN email VARCHAR(50) NOT NULL;`
Đáp án: B
Giải thích: Khi bảng đã có sẵn các dòng dữ liệu cũ, nếu thêm cột mới với ràng buộc `NOT NULL` bắt buộc phải khai báo giá trị mặc định `DEFAULT`. Nếu không, DBMS sẽ báo lỗi vì các bản ghi cũ không có giá trị nào để điền vào cột mới.

Câu 102. Viết câu lệnh SQL để loại bỏ ràng buộc khóa ngoại có tên là `student_fk_clazz` khỏi bảng `student`?
A. `ALTER TABLE student DROP FOREIGN KEY student_fk_clazz;`
B. `ALTER TABLE student DROP CONSTRAINT student_fk_clazz;`
C. `ALTER TABLE student REMOVE CONSTRAINT student_fk_clazz;`
D. `ALTER TABLE student DROP COLUMN student_fk_clazz;`
Đáp án: B
Giải thích: Theo cú pháp sửa đổi lược đồ quy định trong Slide 4, để xóa một ràng buộc hiện có ta dùng lệnh: `ALTER TABLE <table_name> DROP CONSTRAINT <constraint_name>;`.

Câu 103. Viết câu lệnh SQL để xóa bỏ cột địa chỉ (`address`) ra khỏi lược đồ định nghĩa của bảng `student`?
A. `ALTER TABLE student REMOVE COLUMN address;`
B. `ALTER TABLE student DROP COLUMN address;`
C. `ALTER TABLE student DELETE COLUMN address;`
D. `ALTER TABLE student DROP CONSTRAINT address;`
Đáp án: B
Giải thích: Cú pháp xóa cột trong Slide 4 quy định: `ALTER TABLE <table_name> DROP COLUMN <column_name>;`.

Câu 104. Cho bảng `subject` gồm các thuộc tính `subject_id`, `name`, `credit`. Ta muốn cập nhật tên môn học của môn có mã `'IT3090'` thành `'He co so du lieu'`. Câu lệnh SQL nào sau đây thực hiện đúng yêu cầu?
A. `UPDATE subject SET name = 'He co so du lieu' WHERE subject_id = 'IT3090';`
B. `UPDATE TABLE subject SET name = 'He co so du lieu' WHERE subject_id = 'IT3090';`
C. `ALTER TABLE subject SET name = 'He co so du lieu' WHERE subject_id = 'IT3090';`
D. `UPDATE subject SET name = 'He co so du lieu' SET subject_id = 'IT3090';`
Đáp án: A
Giải thích: Câu lệnh cập nhật dữ liệu có cấu pháp chuẩn: `UPDATE <table_name> SET <col> = <val> WHERE <condition>;`. Không có từ khóa `TABLE` sau `UPDATE`.

Câu 105. Bảng `clazz` và bảng `student` liên kết qua khóa ngoại `clazz_id` ở bảng con ở chế độ `ON DELETE SET NULL`. Bảng `clazz` có lớp `'C01'`. Bảng `student` có sinh viên `'SV01'` thuộc lớp `'C01'`. Nếu ta chạy lệnh:
`DELETE FROM clazz WHERE clazz_id = 'C01';`
Sau thao tác, bộ dữ liệu của sinh viên `'SV01'` trong bảng `student` thay đổi như thế nào?
A. Bản ghi của sinh viên SV01 bị xóa sạch khỏi bảng student.
B. Cột clazz_id của sinh viên SV01 tự động chuyển thành NULL, các thông tin khác giữ nguyên.
C. Bản ghi sinh viên SV01 giữ nguyên giá trị lớp là 'C01'.
D. Hệ thống báo lỗi và không cho phép xóa lớp 'C01'.
Đáp án: B
Giải thích: Chế độ `ON DELETE SET NULL` sẽ tự động cập nhật thuộc tính khóa ngoại ở bảng con thành `NULL` khi dòng cha tương ứng bị xóa, do đó cột `clazz_id` của `'SV01'` chuyển sang NULL.

Câu 106. Viết câu lệnh truy vấn tìm danh sách tất cả các sinh viên sinh trong khoảng từ ngày 01/01/2000 đến ngày 31/12/2005 trong bảng `student`?
A. `SELECT * FROM student WHERE dob >= '2000-01-01' OR dob <= '2005-12-31';`
B. `SELECT * FROM student WHERE dob BETWEEN '2000-01-01' AND '2005-12-31';`
C. `SELECT * FROM student WHERE dob IN ('2000-01-01', '2005-12-31');`
D. `SELECT * FROM student WHERE dob LIKE '200_%';`
Đáp án: B
Giải thích: Toán tử `BETWEEN ... AND ...` kiểm tra giá trị nằm trong đoạn đóng $[val1, val2]$, rất phù hợp để tìm kiếm khoảng ngày tháng từ `'2000-01-01'` đến `'2005-12-31'`.

Câu 107. Viết câu lệnh truy vấn tìm tất cả các sinh viên có họ (`last_name`) bắt đầu bằng từ `'Nguyen'`?
A. `SELECT * FROM student WHERE last_name = 'Nguyen';`
B. `SELECT * FROM student WHERE last_name LIKE '_Nguyen%';`
C. `SELECT * FROM student WHERE last_name LIKE 'Nguyen%';`
D. `SELECT * FROM student WHERE last_name IN ('Nguyen');`
Đáp án: C
Giải thích: Ký tự `%` đại diện cho chuỗi ký tự bất kỳ. Do đó, mẫu `'Nguyen%'` sẽ tìm kiếm các chuỗi bắt đầu chính xác bằng từ `'Nguyen'`.

Câu 108. Viết câu lệnh truy vấn tìm các sinh viên có cột ghi chú (`note`) chứa ký tự đặc biệt `%`?
A. `SELECT * FROM student WHERE note LIKE '%%%';`
B. `SELECT * FROM student WHERE note LIKE '%x%%' ESCAPE 'x';`
C. `SELECT * FROM student WHERE note LIKE '%\%%';`
D. `SELECT * FROM student WHERE note LIKE '%''%';`
Đáp án: B
Giải thích: Để tìm ký tự `%` mà không bị hệ thống hiểu lầm là ký tự đại diện, ta dùng một ký tự thoát (ở đây chọn ký tự `'x'`) đi kèm từ khóa `ESCAPE 'x'`. Mẫu tìm kiếm là `%x%%`, có nghĩa là: [chuỗi bất kỳ] + [ký tự % thoát] + [chuỗi bất kỳ].

Câu 109. Viết câu lệnh truy vấn tìm các môn học trong bảng `subject` có số tín chỉ (`credit`) là 2, 3 hoặc 4?
A. `SELECT * FROM subject WHERE credit = 2 AND credit = 3 AND credit = 4;`
B. `SELECT * FROM subject WHERE credit BETWEEN 2 AND 4;`
C. `SELECT * FROM subject WHERE credit IN (2, 3, 4);`
D. `SELECT * FROM subject WHERE credit LIKE '[2-4]';`
Đáp án: C
Giải thích: Toán tử `IN (2, 3, 4)` giúp kiểm tra giá trị thuộc tính có khớp với một trong các phần tử trong danh sách liệt kê hay không, tương đương với việc dùng `OR` liên tiếp.

Câu 110. Viết câu lệnh truy vấn tìm các sinh viên chưa được phân vào lớp nào (tức cột `clazz_id` nhận giá trị `NULL`)?
A. `SELECT * FROM student WHERE clazz_id = NULL;`
B. `SELECT * FROM student WHERE clazz_id IS NULL;`
C. `SELECT * FROM student WHERE clazz_id = 'NULL';`
D. `SELECT * FROM student WHERE clazz_id NOT NULL;`
Đáp án: B
Giải thích: Để kiểm tra một cột có nhận giá trị NULL hay không, ta bắt buộc phải dùng toán tử chuyên dụng `IS NULL` chứ không dùng phép so sánh bằng `=`.

Câu 111. Xét bảng `student`. Khi chèn một bản ghi mới có `student_id = '20160001'` vào bảng khi bảng này đã chứa một sinh viên có mã số `'20160001'`. DBMS báo lỗi gì?
A. Vi phạm ràng buộc NOT NULL.
B. Vi phạm ràng buộc khóa ngoại (FOREIGN KEY).
C. Vi phạm ràng buộc khóa chính / duy nhất (PRIMARY KEY / UNIQUE).
D. Vi phạm ràng buộc kiểm tra CHECK.
Đáp án: C
Giải thích: Khóa chính `student_id` cấm trùng lặp giá trị. Việc chèn mã số trùng lặp vi phạm ràng buộc khóa chính.

Câu 112. Xét hai bảng `student` và `clazz`. Khóa ngoại `clazz_id` của bảng `student` trỏ đến `clazz.clazz_id`. Khi thực hiện câu lệnh:
`INSERT INTO student(student_id, first_name, last_name, dob, clazz_id) VALUES ('20260001', 'An', 'Bui', '2005-01-01', 'CL99');`
Biết rằng trong bảng `clazz` hoàn toàn không có lớp nào mã `'CL99'`. Phép chèn này sẽ:
A. Thành công bình thường và tự động tạo lớp CL99 ở bảng clazz.
B. Bị từ chối và báo lỗi vi phạm ràng buộc khóa ngoại.
C. Thành công và cột clazz_id của sinh viên mới nhận giá trị NULL.
D. Thành công và tạo ra một thông báo cảnh báo.
Đáp án: B
Giải thích: Phép chèn ở bảng con chứa mã lớp `'CL99'` không tồn tại ở bảng cha vi phạm ràng buộc toàn vẹn tham chiếu của khóa ngoại.

Câu 113. Viết câu lệnh SQL xóa sạch toàn bộ các bản ghi trong bảng `student` nhưng vẫn giữ lại định nghĩa cấu trúc của bảng này trong cơ sở dữ liệu?
A. `DROP TABLE student;`
B. `DELETE FROM student;`
C. `REMOVE ALL FROM student;`
D. `ALTER TABLE student TRUNCATE;`
Đáp án: B
Giải thích: Câu lệnh DML `DELETE FROM student;` (không có mệnh đề WHERE) sẽ xóa toàn bộ dữ liệu hiện có trong bảng nhưng giữ lại cấu trúc lược đồ bảng.

Câu 114. Viết câu lệnh DDL để thêm một ràng buộc kiểm tra có tên `chk_credit` vào bảng `subject` để đảm bảo số tín chỉ (`credit`) luôn lớn hơn hoặc bằng 1?
A. `ALTER TABLE subject ADD CHECK (credit >= 1);`
B. `ALTER TABLE subject ADD CONSTRAINT chk_credit CHECK (credit >= 1);`
C. `ALTER TABLE subject ADD COLUMN chk_credit CHECK (credit >= 1);`
D. `UPDATE subject ADD CONSTRAINT chk_credit CHECK (credit >= 1);`
Đáp án: B
Giải thích: Cú pháp thêm ràng buộc mới bằng ALTER TABLE: `ALTER TABLE <table_name> ADD CONSTRAINT <constraint_name> <constraint_type> clause;`.

...

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 131 ĐẾN 140

Câu 131. Cho bảng `SinhVien(MaSV, HoTen, DiemTB)`. Ta muốn tìm các sinh viên có điểm trung bình `DiemTB` nằm ngoài khoảng từ 5.0 đến 8.0 (không tính 5.0 và 8.0). Những câu lệnh SQL nào sau đây thực hiện đúng yêu cầu (chọn nhiều đáp án)?
A. `SELECT * FROM SinhVien WHERE DiemTB < 5.0 OR DiemTB > 8.0;`
B. `SELECT * FROM SinhVien WHERE DiemTB NOT BETWEEN 5.0 AND 8.0;`
C. `SELECT * FROM SinhVien WHERE NOT (DiemTB >= 5.0 AND DiemTB <= 8.0);`
D. `SELECT * FROM SinhVien WHERE DiemTB < 5.0 AND DiemTB > 8.0;`
Đáp án: A, C
Giải thích:
- A đúng theo biểu diễn logic trực tiếp.
- C đúng vì phủ định của $[5.0, 8.0]$ là khoảng ngoài $(-\infty, 5.0) \cup (8.0, +\infty)$.
- B sai vì toán tử `NOT BETWEEN 5.0 AND 8.0` tương đương $DiemTB < 5.0 \text{ OR } DiemTB > 8.0$ nhưng có tính cả hai giá trị đầu mút (tức là $DiemTB \le 5.0$ hoặc $DiemTB \ge 8.0$, vi phạm yêu cầu không tính 5.0 và 8.0).
- D sai vì một con số không thể vừa nhỏ hơn 5 vừa lớn hơn 8 (điều kiện AND luôn trả về rỗng).

Câu 132. Những câu lệnh SQL nào sau đây thực hiện sửa đổi lược đồ bảng (DDL) một cách hợp lệ (chọn nhiều đáp án)?
A. `ALTER TABLE student ADD COLUMN phone_number VARCHAR(15);`
B. `ALTER TABLE student DROP COLUMN address;`
C. `ALTER TABLE student ADD CONSTRAINT fk_class FOREIGN KEY (clazz_id) REFERENCES clazz(clazz_id);`
D. `ALTER TABLE student SET class_id = 'C01';`
Đáp án: A, B, C
Giải thích: Các câu A, B, C đều tuân thủ đúng cú pháp ALTER TABLE sửa đổi cấu trúc (thêm/xóa cột, thêm ràng buộc). Câu D sai cú pháp (SET dùng cho lệnh UPDATE DML).

Câu 133. Cho bảng dữ liệu `subject` có cột `percentage_final_exam` cho phép nhận giá trị `NULL`. Ta muốn tìm tất cả các môn học có phần trăm điểm thi cuối kỳ khác 70 hoặc chưa xác định (nhận NULL). Những câu lệnh SQL nào dưới đây đáp ứng đúng yêu cầu (chọn nhiều đáp án)?
A. `SELECT * FROM subject WHERE percentage_final_exam != 70;`
B. `SELECT * FROM subject WHERE percentage_final_exam != 70 OR percentage_final_exam IS NULL;`
C. `SELECT * FROM subject WHERE NOT (percentage_final_exam = 70);`
D. `SELECT * FROM subject WHERE percentage_final_exam IS NULL OR percentage_final_exam <> 70;`
Đáp án: B, D
Giải thích: Phép so sánh `percentage_final_exam != 70` (hoặc `<> 70`) sẽ tự động loại bỏ các dòng có giá trị NULL (vì so sánh với NULL ra UNKNOWN). Do đó, để lấy được cả các dòng có NULL, ta bắt buộc phải bổ sung điều kiện `OR percentage_final_exam IS NULL` như ở câu B và D.

Câu 134. Giả sử ta muốn thêm đồng thời 3 dòng dữ liệu vào bảng `subject(subject_id, name, credit)`. Cách viết câu lệnh nào sau đây là hợp lệ (chọn nhiều đáp án)?
A. Viết 3 câu lệnh `INSERT INTO subject VALUES (...)` độc lập ngăn cách nhau bởi dấu chấm phẩy.
B. `INSERT INTO subject VALUES ('MH1', 'Toan', 3), ('MH2', 'Ly', 4), ('MH3', 'Hoa', 2);`
C. `INSERT INTO subject VALUES ('MH1', 'Toan', 3) AND VALUES ('MH2', 'Ly', 4);`
D. `INSERT INTO subject SELECT * FROM temp_subject;` (với temp_subject có 3 dòng tương ứng).
Đáp án: A, B, D
Giải thích:
- A đúng vì chạy chuỗi câu lệnh đơn.
- B đúng vì SQL hỗ trợ chèn nhiều bộ bằng cách liệt kê các cặp ngoặc đơn ngăn cách bởi dấu phẩy.
- D đúng vì chèn từ kết quả truy vấn SELECT.
- C sai cú pháp.

...

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 141 ĐẾN 150

Câu 141. Để viết câu lệnh SQL sửa đổi giới tính của sinh viên `'SV01'` thành `'F'`, ta viết: `UPDATE student _____ gioi_tinh = 'F' WHERE student_id = 'SV01';`.
Đáp án: SET
Giải thích: Từ khóa SET dùng để chỉ định các thuộc tính cần cập nhật giá trị mới trong lệnh UPDATE.

Câu 142. Để truy vấn các sinh viên có tên bắt đầu bằng chữ 'A' và theo sau bởi đúng 3 ký tự bất kỳ, ta dùng mẫu khớp chuỗi: `first_name LIKE 'A_____'` (gồm chữ A và _____ dấu gạch dưới).
Đáp án: 3
Giải thích: Mỗi dấu gạch dưới `_` đại diện cho đúng 1 ký tự bất kỳ. Để khớp 3 ký tự tiếp theo ta dùng 3 dấu gạch dưới.

Câu 143. Cú pháp SQL để loại bỏ hoàn toàn thuộc tính `note` khỏi bảng `student` là: `ALTER TABLE student _____ COLUMN note;`.
Đáp án: DROP
Giải thích: Từ khóa DROP COLUMN dùng để xóa cột trong câu lệnh ALTER TABLE.

Câu 144. Câu lệnh truy vấn rút trích danh sách sinh viên có đổi tên cột hiển thị `student_id` thành `ma_so` được viết là: `SELECT student_id _____ ma_so FROM student;`.
Đáp án: AS
Giải thích: Từ khóa AS dùng để tạo bí danh hiển thị cho thuộc tính kết quả.

Câu 145. Để lọc ra các môn học có số tín chỉ nằm trong đoạn từ 2 đến 4, ta dùng biểu thức điều kiện: `credit _____ 2 AND 4`.
Đáp án: BETWEEN
Giải thích: Toán tử BETWEEN dùng để lọc giá trị trong một khoảng đóng.

Câu 146. Để chèn dữ liệu từ kết quả của một câu lệnh SELECT vào bảng `archive_student`, ta viết: `INSERT INTO archive_student _____ SELECT * FROM student;`.
Đáp án: không có từ khóa nào / để trống
Giải thích: Khi chèn dữ liệu từ SELECT, ta viết trực tiếp câu lệnh SELECT ngay sau tên bảng nhận mà không dùng từ khóa VALUES hay bất kỳ từ khóa nào khác.

Câu 147. Biểu thức so sánh `percentage_final_exam IS NOT _____` dùng để lọc ra các môn học đã có điểm thi cuối kỳ được xác định.
Đáp án: NULL
Giải thích: IS NOT NULL dùng để kiểm tra thuộc tính có chứa giá trị xác định (khác NULL).

Câu 148. Để xóa bảng `khoa` khỏi CSDL và tự động gỡ bỏ các ràng buộc tham chiếu liên quan ở bảng con, ta viết: `DROP TABLE khoa _____;`.
Đáp án: CASCADE
Giải thích: Tùy chọn CASCADE trong DROP TABLE giúp xóa sạch các đối tượng phụ thuộc.

Câu 149. Khi viết điều kiện kiểm tra giới tính chỉ nhận 'M' hoặc 'F' trong lệnh tạo bảng, ta viết: `CONSTRAINT chk_gender _____ (gender IN ('M', 'F'))`.
Đáp án: CHECK
Giải thích: Từ khóa CHECK dùng để định nghĩa ràng buộc kiểm tra giá trị.

Câu 150. Lệnh DML dùng để bổ sung một bản ghi mới hoàn toàn vào bảng dữ liệu được bắt đầu bằng từ khóa _____.
Đáp án: INSERT
Giải thích: Câu lệnh INSERT INTO dùng để chèn bản ghi mới.

---

## ĐỢT 4: MỨC ĐỘ VẬN DỤNG CAO (CÂU 151 ĐẾN 200)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 151 ĐẾN 180

Câu 151. Cho hai lược đồ bảng có liên kết tham chiếu vòng:
`PhongBan(MaPhong, TruongPhong)` với `MaPhong` là khóa chính, `TruongPhong` là khóa ngoại trỏ đến `NhanVien(MaNV)`.
`NhanVien(MaNV, MaPhong)` với `MaNV` là khóa chính, `MaPhong` là khóa ngoại trỏ đến `PhongBan(MaPhong)`.
Giả sử cả hai cột khóa ngoại `TruongPhong` và `MaPhong` đều được cấu hình ràng buộc `NOT NULL` và các bảng hiện tại đang trống. Nhận định nào dưới đây chính xác nhất về khả năng chèn dữ liệu bằng các câu lệnh `INSERT` thông thường?
A. Ta có thể chèn bình thường bằng cách chèn vào bảng PhongBan trước, sau đó chèn vào bảng NhanVien.
B. Ta có thể chèn bình thường bằng cách chèn vào bảng NhanVien trước, sau đó chèn vào bảng PhongBan.
C. Hoàn toàn không thể chèn dữ liệu vào bảng nào trước do lỗi vòng lặp phụ thuộc và ràng buộc NOT NULL cấm sử dụng giá trị NULL tạm thời để gỡ bế tắc.
D. Hệ quản trị CSDL sẽ tự động tạo các dòng rác để tự gỡ lỗi bế tắc này.
Đáp án: C
Giải thích: Vì hai bảng tham chiếu chéo nhau và cả hai khóa ngoại đều là NOT NULL, ta không thể áp dụng giải pháp "chèn dòng con nhận NULL trước rồi cập nhật sau". Mọi câu lệnh INSERT đơn lẻ vào bảng nào trước cũng đều vi phạm ràng buộc khóa ngoại trỏ đến bảng kia (đang trống) hoặc vi phạm ràng buộc NOT NULL.

Câu 152. Phân tích tác động dây chuyền của chuỗi ràng buộc 3 mức:
Bảng `A(id_a)` có khóa chính `id_a`.
Bảng `B(id_b, id_a)` có khóa chính `id_b`, khóa ngoại `id_a` trỏ đến `A(id_a)` cấu hình `ON DELETE CASCADE`.
Bảng `C(id_c, id_b)` có khóa chính `id_c`, khóa ngoại `id_b` trỏ đến `B(id_b)` cấu hình `ON DELETE SET NULL`. Tuy nhiên, thuộc tính `id_b` trong bảng `C` lại có ràng buộc `NOT NULL`.
Nếu ta chạy lệnh: `DELETE FROM A WHERE id_a = 1;` (giả sử dòng này đang có liên kết đầy đủ xuống bảng B và C). Điều gì xảy ra?
A. Dòng id_a = 1 bị xóa, các dòng liên quan ở B bị xóa, các dòng ở C chuyển id_b thành NULL.
B. Dòng id_a = 1 bị xóa, các dòng liên quan ở B và C đều bị xóa hoàn toàn.
C. DBMS báo lỗi vi phạm ràng buộc NOT NULL ở bảng C; toàn bộ giao dịch bị hủy bỏ và rollback dữ liệu về trạng thái ban đầu.
D. Dòng id_a = 1 bị xóa, bảng B và C giữ nguyên dữ liệu.
Đáp án: C
Giải thích: Lệnh xóa ở A kích hoạt CASCADE xóa dòng ở B. Khi dòng ở B bị xóa, nó kích hoạt SET NULL cố gắng cập nhật `id_b` ở bảng C thành NULL. Nhưng cột này trong bảng C có ràng buộc `NOT NULL`, nên hành động cập nhật vi phạm ràng buộc miền giá trị $\rightarrow$ Giao dịch lỗi và toàn bộ thao tác bị rollback.

Câu 153. Cho câu lệnh SQL tạo bảng sau:
`CREATE TABLE student (student_id CHAR(8) PRIMARY KEY, first_name VARCHAR(20) NOT NULL);`
Người thiết kế vô tình không khai báo từ khóa `NOT NULL` cho cột `student_id`. Hành vi của hệ quản trị CSDL sẽ là:
A. Từ chối tạo bảng và báo lỗi thiếu NOT NULL ở khóa chính.
B. Tạo bảng thành công và tự động áp đặt ràng buộc NOT NULL cho cột student_id vì chuẩn SQL quy định thuộc tính khóa chính bắt buộc phải cấm NULL.
C. Tạo bảng thành công và cho phép chèn tối đa một sinh viên có mã student_id là NULL.
D. Tạo bảng thành công nhưng vô hiệu hóa tính năng kiểm tra trùng lặp khóa chính.
Đáp án: B
Giải thích: Theo đặc tả chuẩn của SQL, thuộc tính tham gia vào khóa chính bắt buộc phải cấm NULL. RDBMS sẽ tự động ngầm định gán thuộc tính khóa chính là NOT NULL khi thực thi câu lệnh tạo bảng.

Câu 154. Xét bảng `subject` chứa dữ liệu về điểm thi. Thuộc tính `percentage_final_exam` cho phép nhận giá trị `NULL`. So sánh hai câu truy vấn sau:
Truy vấn 1: `SELECT * FROM subject WHERE percentage_final_exam >= 50 OR percentage_final_exam < 50 OR percentage_final_exam IS NULL;`
Truy vấn 2: `SELECT * FROM subject;`
Nhận định nào sau đây là chính xác nhất?
A. Truy vấn 1 trả về ít bộ dữ liệu hơn Truy vấn 2.
B. Truy vấn 1 trả về nhiều bộ dữ liệu hơn Truy vấn 2.
C. Hai câu truy vấn luôn trả về kết quả giống hệt nhau trên mọi trạng thái dữ liệu của bảng.
D. Truy vấn 1 bị báo lỗi cú pháp do lạm dụng từ khóa OR.
Đáp án: C
Giải thích: Điều kiện lọc của Truy vấn 1 bao phủ toàn bộ các khả năng chân trị: giá trị thực $\ge 50$ (TRUE), giá trị thực $< 50$ (FALSE), và trường hợp NULL (`IS NULL`). Do đó, mọi dòng trong bảng đều thỏa mãn và được trả về đầy đủ giống như Truy vấn 2.

Câu 155. Cho bảng `subject` như ở câu 154. Phân tích câu lệnh truy vấn sau:
`SELECT * FROM subject WHERE NOT (percentage_final_exam = 70);`
Những dòng dữ liệu nào sau đây sẽ bị loại bỏ khỏi kết quả trả về của câu truy vấn này?
A. Chỉ những dòng có `percentage_final_exam` bằng 70.
B. Những dòng có `percentage_final_exam` bằng 70 và những dòng có `percentage_final_exam` nhận giá trị `NULL`.
C. Những dòng có `percentage_final_exam` khác 70.
D. Không có dòng nào bị loại bỏ.
Đáp án: B
Giải thích:
- Dòng có điểm bằng 70: phép so sánh trả về TRUE, `NOT (TRUE) = FALSE` $\rightarrow$ bị loại.
- Dòng có điểm nhận NULL: phép so sánh trả về UNKNOWN, `NOT (UNKNOWN) = UNKNOWN` $\rightarrow$ bị loại (vì WHERE chỉ lấy dòng có kết quả TRUE).
Do đó cả hai nhóm dòng này đều bị loại bỏ khỏi kết quả.

Câu 156. Xét hai bảng `clazz(clazz_id, name)` và `student(student_id, ho_ten, clazz_id)`. Bảng `student` có khóa ngoại `clazz_id` trỏ đến `clazz.clazz_id`.
Nếu người thiết kế khai báo khóa ngoại ở bảng `student` mà hoàn toàn bỏ qua tùy chọn `ON DELETE`, điều gì xảy ra khi ta thực hiện xóa một lớp học ở bảng cha đang có sinh viên tham chiếu?
A. Lớp học bị xóa thành công và các sinh viên tự động bị xóa theo (CASCADE).
B. Lớp học bị xóa thành công và cột clazz_id của sinh viên tự động chuyển sang NULL.
C. DBMS từ chối xóa và báo lỗi vi phạm ràng buộc tham chiếu, vì hệ thống mặc định áp dụng chế độ ứng xử `RESTRICT / NO ACTION`.
D. Lớp học bị xóa và dữ liệu bảng sinh viên giữ nguyên lớp cũ ở dạng mất gốc.
Đáp án: C
Giải thích: Khi không chỉ định hành vi `ON DELETE`, hệ thống SQL mặc định áp dụng chế độ bảo vệ dữ liệu `NO ACTION` hoặc `RESTRICT`, chặn đứng thao tác xóa bảng cha khi đang có bảng con tham chiếu.

Câu 157. Cho biểu thức logic trong SQL: `A OR (B AND C)`. Biết rằng thuộc tính `A` nhận giá trị `NULL` (UNKNOWN), `B` nhận giá trị `TRUE`, và `C` nhận giá trị `FALSE`. Kết quả logic cuối cùng của biểu thức này là:
A. TRUE
B. FALSE
C. UNKNOWN
D. NULL
Đáp án: C
Giải thích:
- Biểu thức trong ngoặc: `B AND C` $\rightarrow$ `TRUE AND FALSE` $\rightarrow$ `FALSE`.
- Phép toán ngoài: `A OR FALSE` $\rightarrow$ `UNKNOWN OR FALSE` $\rightarrow$ `UNKNOWN` (tương đương $\text{MAX}(1/2, 0) = 1/2$).
Do đó kết quả cuối cùng là UNKNOWN.

Câu 158. Cho cùng biểu thức logic `A OR (B AND C)` ở câu 157, nhưng thuộc tính `A` nhận giá trị `TRUE`, `B` nhận giá trị `NULL` (UNKNOWN), và `C` nhận giá trị `NULL` (UNKNOWN). Kết quả logic cuối cùng của biểu thức là gì?
A. TRUE
B. FALSE
C. UNKNOWN
D. NULL
Đáp án: A
Giải thích:
- Biểu thức trong ngoặc: `B AND C` $\rightarrow$ `UNKNOWN AND UNKNOWN` $\rightarrow$ `UNKNOWN`.
- Phép toán ngoài: `A OR UNKNOWN` $\rightarrow$ `TRUE OR UNKNOWN` $\rightarrow$ `TRUE` (tương đương $\text{MAX}(1, 1/2) = 1$).
Kết quả cuối cùng là TRUE.

Câu 159. Cho bảng dữ liệu `subject` gồm các môn học. Ta chạy hai câu truy vấn sau:
Truy vấn 1: `SELECT * FROM subject WHERE percentage_final_exam >= 60;`
Truy vấn 2: `SELECT * FROM subject WHERE NOT (percentage_final_exam < 60);`
Nhận định nào sau đây là chính xác khi đánh giá kết quả của hai câu truy vấn trên đối với các dòng có `percentage_final_exam` nhận giá trị `NULL`?
A. Cả hai câu truy vấn đều trả về các dòng có giá trị NULL.
B. Cả hai câu truy vấn đều KHÔNG trả về các dòng có giá trị NULL.
C. Truy vấn 2 trả về các dòng có giá trị NULL, còn Truy vấn 1 thì không.
D. Truy vấn 1 trả về các dòng có giá trị NULL, còn Truy vấn 2 thì không.
Đáp án: B
Giải thích:
- Ở Truy vấn 1: so sánh `NULL >= 60` cho kết quả UNKNOWN $\rightarrow$ bị loại.
- Ở Truy vấn 2: so sánh `NULL < 60` cho kết quả UNKNOWN, phủ định `NOT (UNKNOWN)` vẫn cho kết quả UNKNOWN $\rightarrow$ bị loại.
Do đó cả hai câu truy vấn đều không trả về dòng chứa NULL.

Câu 160. Thiết kế cơ sở dữ liệu có hai bảng liên kết:
`NhanVien(MaNV, HoTen, MaPhong)` với khóa ngoại `MaPhong` trỏ đến `PhongBan(MaPhong)`.
Nếu người quản trị thực hiện câu lệnh:
`ALTER TABLE PhongBan DROP COLUMN MaPhong;`
DBMS sẽ xử lý như thế nào?
A. Xóa cột MaPhong ở bảng PhongBan và tự động xóa cột MaPhong ở bảng NhanVien.
B. Báo lỗi và từ chối xóa cột MaPhong vì nó đang được tham chiếu bởi ràng buộc khóa ngoại ở bảng NhanVien.
C. Xóa cột MaPhong thành công và chuyển khóa ngoại ở bảng con thành NULL.
D. Vô hiệu hóa tính năng kiểm tra khóa ngoại của toàn hệ thống.
Đáp án: B
Giải thích: Cột `MaPhong` của bảng `PhongBan` đang đóng vai trò là khóa chính được tham chiếu bởi bảng con. Hệ thống sẽ chặn hành vi xóa cột này (RESTRICT) để bảo vệ tính nhất quán cấu trúc, trừ khi ta chạy lệnh xóa lan truyền.

Câu 161. Cho bảng dữ liệu `subject(subject_id, name, credit)`. Khi thực hiện câu lệnh:
`INSERT INTO subject VALUES ('IT3090', 'Co so du lieu', NULL);`
Biết rằng cột `credit` được định nghĩa có ràng buộc `NOT NULL` và giá trị `DEFAULT 3`. Kết quả của thao tác chèn này là gì?
A. Thành công, cột credit nhận giá trị NULL.
B. Thành công, cột credit nhận giá trị mặc định là 3.
C. Thất bại, hệ thống báo lỗi vi phạm ràng buộc NOT NULL.
D. Thành công, cột credit tự động nhận giá trị 0.
Đáp án: C
Giải thích: Ràng buộc `DEFAULT` chỉ được kích hoạt khi câu lệnh INSERT hoàn toàn bỏ qua cột đó (không đề cập tên cột). Trong câu lệnh trên, cột `credit` được chèn trực tiếp bằng giá trị hằng số `NULL` $\rightarrow$ Hệ thống cố gắng gán NULL cho cột $\rightarrow$ Vi phạm ràng buộc `NOT NULL` và báo lỗi (không kích hoạt DEFAULT).

Câu 162. Xét bảng `student(student_id, first_name, last_name, dob, gender, address, note, clazz_id)`. Ta chạy câu lệnh truy vấn sau:
`SELECT student_id AS code, first_name, last_name FROM student WHERE code = '20160001';`
Kết quả thực thi câu lệnh này trên hệ quản trị CSDL chuẩn là:
A. Trả về đúng thông tin của sinh viên có mã số 20160001.
B. Báo lỗi cú pháp vì thuộc tính 'code' không tồn tại trong bảng student.
C. Trả về toàn bộ danh sách sinh viên trong bảng.
D. Trả về bảng kết quả rỗng.
Đáp án: B
Giải thích: Bí danh (Alias) `code` được khai báo ở mệnh đề `SELECT`. Do logic thực thi của SQL xử lý mệnh đề `WHERE` trước mệnh đề `SELECT`, nên tại thời điểm chạy `WHERE`, bí danh `code` chưa được định nghĩa $\rightarrow$ Hệ thống báo lỗi cột `code` không tồn tại.

Câu 163. Cho lược đồ quan hệ $R(A, B, C, D)$. Giả sử duy nhất tập $\{A, B\}$ là khóa ứng viên của $R$. Nhận định nào sau đây là chính xác nhất khi phân tích về sự ảnh hưởng của thuộc tính $C$ đối với khóa chính?
A. Thuộc tính $C$ bắt buộc phải được thiết lập ràng buộc NOT NULL.
B. Thuộc tính $C$ có thể nhận giá trị NULL tùy ý mà không làm ảnh hưởng đến tính hợp lệ của khóa chính của bảng.
C. Nếu chọn {A, B} làm khóa chính, ta bắt buộc phải khai báo DEFAULT cho thuộc tính C.
D. Thuộc tính C không bao giờ được phép nhận giá trị NULL.
Đáp án: B
Giải thích: Khóa chính của bảng được chọn là $\{A, B\}$. Theo ràng buộc thực thể, chỉ có các thuộc tính tham gia vào khóa chính ($A$ và $B$) mới bắt buộc cấm NULL. Các thuộc tính khác không tham gia khóa chính như $C$ hoàn toàn có thể nhận NULL bình thường mà không vi phạm tính toàn vẹn thực thể.

Câu 164. Một bảng `grade(code, fromScore, toScore)` có ràng buộc `CHECK (fromScore < toScore)`. Khi thực hiện phép chèn bản ghi `('A', 8.0, NULL)`. Kết quả của thao tác chèn này sẽ ra sao?
A. Thành công, vì so sánh với NULL trả về kết quả UNKNOWN, và mệnh đề CHECK chấp nhận các bộ dữ liệu có kết quả là TRUE hoặc UNKNOWN.
B. Thất bại, vì phép so sánh với NULL không trả về TRUE.
C. Thất bại, hệ thống tự động đổi NULL thành 10.0 rồi báo lỗi.
D. Thành công, và hệ thống tự động xóa ràng buộc CHECK.
Đáp án: A
Giải thích: Điểm đặc biệt của ràng buộc `CHECK` là nó chỉ ngăn chặn các bộ dữ liệu làm cho biểu thức điều kiện trả về kết quả là `FALSE`. Nếu biểu thức cho kết quả `UNKNOWN` (do có chứa NULL), bộ dữ liệu vẫn được chấp nhận và chèn thành công vào bảng.

Câu 165. Cho lược đồ quan hệ `MonHoc(MaMH, TenMH, SoTinChi)` với khóa chính `MaMH`. Bảng đang có dữ liệu và ta chạy câu lệnh DDL sau:
`ALTER TABLE MonHoc ADD CONSTRAINT chk_tin_chi CHECK (SoTinChi > 0);`
Biết rằng trong dữ liệu cũ của bảng đang có một môn học có số tín chỉ bằng 0. Hệ quản trị CSDL sẽ phản ứng như thế nào?
A. Thêm ràng buộc thành công và tự động xóa môn học có số tín chỉ bằng 0.
B. Thêm ràng buộc thành công và tự động sửa số tín chỉ của môn học đó thành 1.
C. Báo lỗi và từ chối tạo ràng buộc CHECK mới vì dữ liệu hiện tại trong bảng đang vi phạm ràng buộc này.
D. Tạo thành công ràng buộc nhưng chỉ áp dụng cho các dòng dữ liệu chèn mới sau này.
Đáp án: C
Giải thích: Khi thêm một ràng buộc toàn vẹn mới (`ALTER TABLE ADD CONSTRAINT`), DBMS sẽ tiến hành kiểm tra toàn bộ dữ liệu hiện có trong bảng. Nếu phát hiện có bất kỳ bản ghi nào vi phạm, lệnh DDL sẽ bị từ chối và báo lỗi để tránh mất nhất quán.

Câu 166. Xét quan hệ `NhanVien(MaNV, HoTen, MaNguoiQL)`. Cột `MaNguoiQL` là khóa ngoại trỏ đến chính `MaNV` cấu hình `ON DELETE SET NULL`. Bảng hiện có 3 bản ghi:
`t1 = ('NV01', 'An', NULL)`
`t2 = ('NV02', 'Binh', 'NV01')`
`t3 = ('NV03', 'Chi', 'NV02')`
Nếu thực hiện lệnh `DELETE FROM NhanVien WHERE MaNV = 'NV01';`, sau đó ta tiếp tục chạy lệnh `DELETE FROM NhanVien WHERE MaNV = 'NV02';`. Trạng thái dữ liệu của nhân viên `'NV03'` sau hai câu lệnh trên là gì?
A. Bản ghi NV03 bị xóa sạch khỏi CSDL.
B. Cột MaNguoiQL của NV03 nhận giá trị NULL.
C. Cột MaNguoiQL của NV03 có giá trị là 'NV01'.
D. Cột MaNguoiQL của NV03 giữ nguyên giá trị là 'NV02'.
Đáp án: B
Giải thích:
- Lệnh 1: Xóa `NV01` $\rightarrow$ Dòng `NV02` (con của `NV01`) có `MaNguoiQL` chuyển thành `NULL`. Bản ghi `NV03` vẫn giữ `MaNguoiQL = 'NV02'`.
- Lệnh 2: Xóa `NV02` $\rightarrow$ Dòng `NV03` (con của `NV02`) có `MaNguoiQL` chuyển thành `NULL`.
Do đó, sau 2 lệnh, `NV03` có `MaNguoiQL` bằng `NULL`.

Câu 167. Phân tích thiết kế: Tại sao khi thiết lập khóa ngoại liên kết giữa bảng con và bảng cha, người ta thường tránh cấu hình hành vi `ON DELETE CASCADE` cho cả hai chiều tham chiếu chéo lẫn nhau?
A. Vì hệ quản trị CSDL sẽ từ chối thực thi câu lệnh tạo bảng.
B. Vì cấu hình này có thể dẫn đến hiện tượng xóa dây chuyền vô hạn hoặc xóa sạch toàn bộ dữ liệu ở cả hai bảng một cách ngoài ý muốn khi chỉ cần xóa một dòng đơn lẻ.
C. Vì chế độ CASCADE chỉ hoạt động được trên kiểu dữ liệu chuỗi.
D. Vì nó làm tăng kích thước vật lý của tệp tin CSDL.
Đáp án: B
Giải thích: Cấu hình CASCADE chéo hai chiều rất nguy hiểm. Khi xóa một dòng ở bảng A, hệ thống xóa dòng tương ứng ở B, dòng ở B bị xóa lại kích hoạt CASCADE ngược lại xóa tiếp dòng liên quan ở A, có nguy cơ làm trống rỗng toàn bộ dữ liệu của cả hai bảng.

Câu 168. Cho lược đồ quan hệ `MonHoc(MaMH, TenMH, SoTinChi)`. Khóa chính là `MaMH`. Ta chạy câu lệnh truy vấn sau:
`SELECT * FROM MonHoc WHERE SoTinChi > 3 OR SoTinChi <= 3;`
Câu truy vấn này chắc chắn sẽ KHÔNG trả về các môn học thuộc trường hợp nào sau đây?
A. Các môn học có SoTinChi lớn hơn 3.
B. Các môn học có SoTinChi nhỏ hơn 3.
C. Các môn học có SoTinChi bằng 3.
D. Các môn học có SoTinChi nhận giá trị NULL.
Đáp án: D
Giải thích: Đối với các dòng có `SoTinChi` nhận giá trị NULL, cả hai phép so sánh `NULL > 3` và `NULL <= 3` đều cho kết quả logic `UNKNOWN`. Chân trị `UNKNOWN OR UNKNOWN` bằng `UNKNOWN` nên các dòng chứa NULL bị loại bỏ hoàn toàn.

Câu 169. Trong SQL, sự khác biệt logic lớn nhất giữa toán tử `LIKE` và toán tử `=` khi so sánh chuỗi ký tự là gì?
A. Toán tử LIKE chạy nhanh hơn toán tử =.
B. Toán tử = so sánh bằng tuyệt đối khớp từng ký tự; còn toán tử LIKE hỗ trợ so sánh khớp mẫu sử dụng các ký tự đại diện để tìm kiếm tương đối.
C. Toán tử LIKE không cho phép so sánh các cột chứa giá trị NULL.
D. Toán tử = bắt buộc phải dùng kèm từ khóa ESCAPE.
Đáp án: B
Giải thích: Phép so sánh bằng `=` yêu cầu khớp chính xác tuyệt đối chuỗi, còn `LIKE` cho phép tìm kiếm mẫu linh hoạt với `%` và `_`.

Câu 170. Cho câu lệnh SQL tạo bảng sau:
`CREATE TABLE test (id INT, value VARCHAR(10) NOT NULL DEFAULT 'test_val');`
Nếu ta thực hiện chèn dữ liệu bằng lệnh: `INSERT INTO test(id) VALUES (1);`. Giá trị thực tế của cột `value` trong dòng vừa chèn là gì?
A. NULL
B. Chuỗi rỗng ''
C. Chuỗi 'test_val'
D. Hệ thống báo lỗi vi phạm ràng buộc NOT NULL.
Đáp án: C
Giải thích: Do câu lệnh INSERT hoàn toàn bỏ qua cột `value` trong danh sách thuộc tính chèn, hệ thống RDBMS tự động áp dụng giá trị mặc định của ràng buộc `DEFAULT` là chuỗi `'test_val'` cho dòng mới này.

Câu 171. Cho hai bảng `SinhVien(MaSV, HoTen)` và `LopHoc(MaLop, TenLop, LopTruong)`. Khóa ngoại `LopHoc.LopTruong` tham chiếu đến `SinhVien.MaSV`.
Khi người dùng chạy lệnh: `DROP TABLE SinhVien;` (chế độ mặc định RESTRICT). DBMS sẽ xử lý thế nào?
A. Xóa bảng SinhVien và tự động xóa cột LopTruong ở bảng LopHoc.
B. Báo lỗi và từ chối xóa bảng SinhVien vì bảng LopHoc đang phụ thuộc vào nó thông qua ràng buộc khóa ngoại.
C. Xóa bảng SinhVien thành công và chuyển toàn bộ lớp trưởng sang NULL.
D. Xóa cả hai bảng SinhVien và LopHoc khỏi cơ sở dữ liệu.
Đáp án: B
Giải thích: Vì bảng `LopHoc` đang phụ thuộc vào bảng `SinhVien` qua khóa ngoại, chế độ mặc định `RESTRICT` sẽ từ chối lệnh xóa bảng cha `SinhVien` để bảo toàn cấu trúc hệ thống.

Câu 172. Xét biểu thức logic trong SQL: `NOT (A AND B)`. Biết thuộc tính `A` nhận giá trị `NULL` (UNKNOWN) và `B` nhận giá trị `FALSE`. Kết quả logic của biểu thức này là:
A. TRUE
B. FALSE
C. UNKNOWN
D. NULL
Đáp án: A
Giải thích:
- `A AND B` $\rightarrow$ `UNKNOWN AND FALSE` $\rightarrow$ `FALSE` (tương đương $\text{MIN}(1/2, 0) = 0$).
- Phủ định: `NOT (FALSE) = TRUE`.
Do đó kết quả cuối cùng là TRUE.

Câu 173. Đánh giá tính hợp lệ của câu lệnh SQL sau:
`ALTER TABLE student ADD CONSTRAINT student_pk PRIMARY KEY (student_id);`
Biết rằng bảng `student` đã được tạo trước đó và đã có sẵn khóa chính tên là `pk_student_code`. DBMS sẽ:
A. Xóa khóa chính cũ và thiết lập khóa chính mới student_id.
B. Báo lỗi và từ chối thực hiện vì mỗi bảng chỉ cho phép có tối đa một khóa chính và hiện bảng đã có khóa chính.
C. Thiết lập song song cả hai khóa chính cho bảng.
D. Tự động chuyển khóa chính cũ thành khóa ngoại.
Đáp án: B
Giải thích: Trong CSDL quan hệ, mỗi bảng chỉ được phép có duy nhất một khóa chính. Nếu bảng đã có khóa chính, mọi hành động thêm khóa chính mới đều bị chặn và báo lỗi.

Câu 174. Cho bảng `subject` gồm các môn học. Ta chạy câu lệnh truy vấn sau:
`SELECT * FROM subject WHERE percentage_final_exam IS NOT NULL AND percentage_final_exam = 70;`
So sánh với câu lệnh:
`SELECT * FROM subject WHERE percentage_final_exam = 70;`
Nhận định nào sau đây là chính xác về kết quả của hai câu lệnh trên?
A. Câu lệnh thứ nhất trả về nhiều dòng hơn câu lệnh thứ hai.
B. Câu lệnh thứ hai trả về nhiều dòng hơn câu lệnh thứ nhất.
C. Hai câu lệnh luôn trả về kết quả giống hệt nhau trên mọi trạng thái dữ liệu.
D. Câu lệnh thứ nhất bị báo lỗi do dư thừa điều kiện lọc.
Đáp án: C
Giải thích: Phép so sánh `percentage_final_exam = 70` chỉ trả về TRUE khi giá trị cột khác NULL và bằng 70 (nếu cột là NULL thì so sánh cho ra UNKNOWN và bị loại). Do đó, điều kiện `percentage_final_exam IS NOT NULL` ở câu lệnh 1 hoàn toàn dư thừa vì đã được bao hàm ngầm định trong phép so sánh bằng ở sau. Kết quả hai câu luôn đồng nhất.

Câu 175. Khi thiết lập một khóa ngoại phức hợp gồm hai thuộc tính `{MaLop, MaKhoa}` trỏ đến khóa chính của bảng cha, điều kiện bắt buộc nào sau đây về kiểu dữ liệu phải được thỏa mãn?
A. Cả hai thuộc tính khóa ngoại phải có chung một kiểu dữ liệu.
B. Kiểu dữ liệu của từng thuộc tính trong khóa ngoại ở bảng con phải tương thích và khớp theo đúng thứ tự với kiểu dữ liệu của các thuộc tính tương ứng trong khóa chính ở bảng cha.
C. Các thuộc tính khóa ngoại bắt buộc phải là kiểu số nguyên.
D. Kiểu dữ liệu của khóa ngoại phải dài hơn kiểu dữ liệu của khóa chính.
Đáp án: B
Giải thích: Khóa ngoại phức hợp so sánh khớp giá trị theo cặp có thứ tự với khóa chính cha, do đó kiểu dữ liệu của từng cột tương ứng phải đồng bộ để phép so sánh bằng hợp lệ.

Câu 176. Cho bảng `SinhVien` có khóa ngoại `MaKhoa` trỏ đến `Khoa.MaKhoa` ở chế độ `ON DELETE SET NULL`. Cột `MaKhoa` ở bảng con được định nghĩa cấm nhận giá trị NULL (`NOT NULL`). Khi ta thực hiện xóa một khoa ở bảng cha, điều gì xảy ra?
A. Khoa bị xóa thành công, thuộc tính MaKhoa của sinh viên chuyển sang NULL.
B. DBMS báo lỗi vi phạm ràng buộc NOT NULL của bảng con và giao dịch xóa ở bảng cha bị rollback.
C. Khoa bị xóa thành công và các sinh viên liên quan bị xóa theo.
D. Hệ thống tự động vô hiệu hóa ràng buộc NOT NULL của cột MaKhoa.
Đáp án: B
Giải thích: Khi xóa cha, hệ thống kích hoạt hành vi `SET NULL` cố gắng gán NULL cho cột `MaKhoa` ở bảng con. Nhưng cột này có ràng buộc cấm NULL (`NOT NULL`), gây ra lỗi vi phạm ràng buộc miền giá trị $\rightarrow$ Giao dịch bị hủy bỏ và báo lỗi.

Câu 177. Cho bảng `clazz` và câu lệnh truy vấn sau:
`SELECT name AS class_name FROM clazz WHERE name LIKE 'CNTT%';`
Ta muốn sắp xếp kết quả hiển thị theo tên lớp tăng dần. Cách viết mệnh đề `ORDER BY` nào sau đây là hợp lệ (chọn phương án đầy đủ nhất)?
A. Chỉ được dùng: `ORDER BY name`
B. Chỉ được dùng: `ORDER BY class_name`
C. Có thể dùng: `ORDER BY name` hoặc `ORDER BY class_name`
D. Bắt buộc phải viết: `ORDER BY clazz_id`
Đáp án: C
Giải thích: Trong SQL, mệnh đề `ORDER BY` được xử lý sau mệnh đề `SELECT`, do đó tại thời điểm này bí danh (alias) đã được định nghĩa. Ta có thể sắp xếp kết quả dựa trên tên thuộc tính gốc (`name`) hoặc tên bí danh (`class_name`) đều hợp lệ.

Câu 178. Cho lược đồ quan hệ `MonHoc(MaMH, TenMH, SoTinChi)`. Khóa chính là `MaMH`. Ta thực hiện chèn một bản ghi mới:
`INSERT INTO MonHoc VALUES ('MH01', 'Co so du lieu', 3);`
Sau đó, ta chạy tiếp lệnh:
`INSERT INTO MonHoc VALUES ('MH02', NULL, 4);`
Biết cột `TenMH` được định nghĩa có ràng buộc `NOT NULL` và không có `DEFAULT`. Kết quả của lệnh thứ hai là:
A. Thành công, cột TenMH của môn học mới nhận giá trị NULL.
B. Thất bại, hệ thống báo lỗi vi phạm ràng buộc khóa chính.
C. Thất bại, hệ thống báo lỗi vi phạm ràng buộc NOT NULL của cột TenMH.
D. Thành công, cột TenMH nhận giá trị mặc định là chuỗi rỗng.
Đáp án: C
Giải thích: Cột `TenMH` cấm nhận giá trị NULL. Việc cố tình truyền giá trị `NULL` vào cột này ở câu lệnh chèn thứ hai vi phạm ràng buộc `NOT NULL` nên bị từ chối.

Câu 179. Khi thực hiện lệnh `ALTER TABLE student DROP COLUMN class_id;` trong một hệ CSDL đang vận hành. Thao tác này sẽ gián tiếp làm ảnh hưởng như thế nào đến các ràng buộc toàn vẹn?
A. Không ảnh hưởng đến bất kỳ ràng buộc nào.
B. Làm mất hiệu lực của mọi ràng buộc CHECK trên bảng student.
C. Hệ thống sẽ báo lỗi nếu cột class_id đang tham gia vào một ràng buộc khóa ngoại hoặc khóa chính của bảng.
D. Hệ thống tự động chuyển khóa ngoại sang cột khác.
Đáp án: C
Giải thích: Nếu cột sắp xóa đang tham gia vào định nghĩa khóa ngoại (hoặc khóa chính), việc xóa cột sẽ phá vỡ cấu trúc ràng buộc. Hệ thống sẽ chặn thao tác xóa cột này trừ khi ta dọn dẹp ràng buộc liên quan trước.

Câu 180. Cho lược đồ quan hệ `MonHoc(MaMH, TenMH, SoTinChi)` với khóa chính là `MaMH`. Ta muốn viết ràng buộc kiểm tra để đảm bảo tên môn học không được viết trống (không chứa chuỗi rỗng `''`). Cách khai báo ràng buộc CHECK nào sau đây đúng?
A. `CONSTRAINT chk_name CHECK (TenMH <> NULL)`
B. `CONSTRAINT chk_name CHECK (TenMH <> '')`
C. `CONSTRAINT chk_name CHECK (TenMH IS NOT NULL)`
D. `CONSTRAINT chk_name CHECK (TenMH = '')`
Đáp án: B
Giải thích:
- `TenMH <> NULL` luôn cho kết quả UNKNOWN $\rightarrow$ vô tác dụng.
- `TenMH IS NOT NULL` chỉ chặn giá trị NULL chứ không chặn chuỗi rỗng `''`.
- `TenMH <> ''` kiểm tra giá trị thuộc tính phải khác chuỗi rỗng, đáp ứng đúng yêu cầu đề bài.

---

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 181 ĐẾN 190

Câu 181. Cho lược đồ quan hệ đệ quy `NhanVien(MaNV, HoTen, MaNguoiQL)` với `MaNV` là khóa chính, `MaNguoiQL` là khóa ngoại trỏ đến chính `MaNV` ở chế độ `ON DELETE CASCADE`. Hiện tại bảng đang có 4 bản ghi liên kết dây chuyền:
`t1 = ('NV1', 'A', NULL)`
`t2 = ('NV2', 'B', 'NV1')`
`t3 = ('NV3', 'C', 'NV2')`
`t4 = ('NV4', 'D', 'NV3')`
Khi chạy lệnh `DELETE FROM NhanVien WHERE MaNV = 'NV2';`, những bản ghi nào sau đây chắc chắn sẽ bị xóa khỏi cơ sở dữ liệu (chọn nhiều đáp án)?
A. Bản ghi t1 của nhân viên NV1
B. Bản ghi t2 của nhân viên NV2
C. Bản ghi t3 của nhân viên NV3
D. Bản ghi t4 của nhân viên NV4
Đáp án: B, C, D
Giải thích: Xóa `NV2` sẽ kích hoạt CASCADE xóa dòng con trực tiếp của nó là `NV3`. Khi `NV3` bị xóa, nó tiếp tục kích hoạt CASCADE xóa dòng con của nó là `NV4`. Dòng `NV1` là cha của `NV2` nên không bị ảnh hưởng. Vậy các dòng `t2, t3, t4` đều bị xóa.

Câu 182. Những biểu thức logic nào sau đây trả về kết quả chân trị là `UNKNOWN` trong logic 3 trị của SQL (chọn nhiều đáp án)?
A. `NULL = NULL`
B. `NOT (NULL IS NULL)`
C. `TRUE AND (NULL > 5)`
D. `FALSE OR (NULL <> 10)`
Đáp án: A, C, D
Giải thích:
- A: So sánh bằng với NULL $\rightarrow$ UNKNOWN.
- B: `NULL IS NULL` trả về TRUE, `NOT(TRUE) = FALSE` $\rightarrow$ không phải UNKNOWN.
- C: `NULL > 5` trả về UNKNOWN. `TRUE AND UNKNOWN` $\rightarrow$ UNKNOWN.
- D: `NULL <> 10` trả về UNKNOWN. `FALSE OR UNKNOWN` $\rightarrow$ UNKNOWN.

Câu 183. Cho bảng `SinhVien(MaSV, HoTen, DiemTB)` có các sinh viên với điểm trung bình lần lượt là 8.5, 9.0, và một sinh viên chưa có điểm (DiemTB nhận NULL). Những câu lệnh truy vấn nào dưới đây chắc chắn KHÔNG trả về sinh viên có điểm trung bình nhận giá trị `NULL` (chọn nhiều đáp án)?
A. `SELECT * FROM SinhVien WHERE DiemTB >= 8.0;`
B. `SELECT * FROM SinhVien WHERE DiemTB < 8.0;`
C. `SELECT * FROM DiemTB WHERE DiemTB IS NULL;`
D. `SELECT * FROM SinhVien WHERE NOT (DiemTB >= 8.0);`
Đáp án: A, B, D
Giải thích: So sánh số học lớn hơn, nhỏ hơn, hoặc phủ định so sánh lớn hơn đối với giá trị NULL đều trả về chân trị `UNKNOWN` nên dòng chứa NULL bị loại bỏ (A, B, D đúng). Chỉ có câu C (dùng toán tử IS NULL) mới trả về dòng có điểm là NULL.

Câu 184. Khi thiết kế cơ sở dữ liệu quan hệ, việc bỏ qua từ khóa `NOT NULL` khi định nghĩa các thuộc tính khóa ngoại ở bảng con có thể dẫn đến những hệ quả nào (chọn nhiều đáp án)?
A. Khóa ngoại có thể nhận giá trị NULL, biểu thị dòng dữ liệu con hiện chưa có liên kết với bất kỳ thực thể cha nào.
B. Hành vi ứng xử khóa ngoại `ON DELETE SET NULL` có thể thực hiện thành công mà không gặp lỗi ràng buộc miền giá trị.
C. Hệ thống tự động từ chối chèn các dòng dữ liệu mới.
D. Bảng dữ liệu bắt buộc phải liên kết đệ quy.
Đáp án: A, B
Giải thích: Khai báo khóa ngoại cho phép NULL giúp biểu diễn liên kết tùy chọn (optional relationship) (A đúng) và cho phép áp dụng thành công chế độ `ON DELETE SET NULL` khi xóa dòng cha (B đúng).

Câu 185. Những trường hợp nào sau đây có thể làm cho giao dịch thực thi câu lệnh DML `UPDATE` bị DBMS từ chối và rollback dữ liệu (chọn nhiều đáp án)?
A. Cập nhật một cột thuộc khóa chính trùng với giá trị đã tồn tại trong bảng.
B. Cập nhật một cột khóa ngoại trỏ đến một giá trị khóa chính không tồn tại ở bảng cha.
C. Cập nhật một thuộc tính số vượt ra ngoài khoảng giá trị của ràng buộc CHECK.
D. Cập nhật một thuộc tính không khóa thành NULL khi cột đó cho phép NULL.
Đáp án: A, B, C
Giải thích:
- A vi phạm ràng buộc khóa chính (tính duy nhất).
- B vi phạm ràng buộc toàn vẹn tham chiếu.
- C vi phạm ràng buộc miền giá trị (CHECK).
- D hoàn toàn hợp lệ và thực hiện thành công.

Câu 186. Cho bảng `MonHoc(MaMH, TenMH, SoTinChi)`. Ta chạy hai câu lệnh truy vấn sau:
Truy vấn 1: `SELECT * FROM MonHoc WHERE SoTinChi IN (2, 3);`
Truy vấn 2: `SELECT * FROM MonHoc WHERE SoTinChi = 2 OR SoTinChi = 3;`
Nhận định nào sau đây là chính xác khi so sánh kết quả của hai câu truy vấn trên (chọn nhiều đáp án)?
A. Hai câu truy vấn luôn trả về kết quả giống hệt nhau trên mọi trạng thái dữ liệu của bảng.
B. Nếu bảng chứa dòng có SoTinChi nhận NULL, cả hai câu truy vấn đều loại bỏ dòng đó.
C. Truy vấn 1 trả về nhiều dòng hơn Truy vấn 2.
D. Truy vấn 2 trả về nhiều dòng hơn Truy vấn 1.
Đáp án: A, B
Giải thích: Toán tử `IN (2, 3)` tương đương hoàn toàn với điều kiện `SoTinChi = 2 OR SoTinChi = 3` (A đúng). So sánh số học với NULL ở cả hai câu đều cho kết quả UNKNOWN nên dòng chứa NULL đều bị loại bỏ (B đúng).

Câu 187. Những phát biểu nào sau đây đúng khi mô tả về ràng buộc kiểm tra `CHECK` định nghĩa trong bảng (chọn nhiều đáp án)?
A. Ràng buộc CHECK chỉ được phép tham chiếu đến các thuộc tính có trong chính bảng chứa nó.
B. Ràng buộc CHECK có thể chứa các biểu thức so sánh kết hợp các toán tử logic AND, OR, NOT.
C. Ràng buộc CHECK sẽ chặn dòng dữ liệu mới nếu biểu thức điều kiện trả về kết quả là FALSE.
D. Ràng buộc CHECK sẽ chặn dòng dữ liệu mới nếu biểu thức điều kiện trả về kết quả là UNKNOWN.
Đáp án: A, B, C
Giải thích: Ràng buộc CHECK chỉ ngăn chặn các dòng làm biểu thức có kết quả là `FALSE`. Nếu biểu thức cho kết quả `UNKNOWN` (ví dụ do so sánh với thuộc tính NULL), dòng dữ liệu vẫn được chấp nhận (D sai). Các phương án A, B, C đều đúng.

Câu 188. Cho hai bảng `LopHoc(MaLop, TenLop)` và `SinhVien(MaSV, HoTen, MaLop)` liên kết qua khóa ngoại `MaLop` ở chế độ `ON UPDATE CASCADE`. Hiện tại bảng `LopHoc` có lớp `'LH01'`. Bảng `SinhVien` có sinh viên `'SV01'` thuộc lớp `'LH01'`.
Khi thực hiện lệnh `UPDATE LopHoc SET MaLop = 'LH02' WHERE MaLop = 'LH01';`, những biến đổi dữ liệu nào sau đây là đúng (chọn nhiều đáp án)?
A. Dòng lớp học trong bảng LopHoc đổi mã lớp thành 'LH02'.
B. Dòng sinh viên SV01 trong bảng SinhVien tự động cập nhật mã lớp thành 'LH02'.
C. Lệnh bị chặn và báo lỗi vi phạm ràng buộc tham chiếu.
D. Dòng sinh viên SV01 tự động bị xóa khỏi bảng SinhVien.
Đáp án: A, B
Giải thích: Chế độ `ON UPDATE CASCADE` cho phép cập nhật lan truyền đồng bộ. Dòng cha đổi mã lớp sang `'LH02'` và dòng con tự động đổi mã lớp sang `'LH02'` thành công.

Câu 189. Khi thực hiện lệnh `ALTER TABLE student ADD CONSTRAINT student_pk PRIMARY KEY (student_id);` trên một bảng `student` đã có sẵn dữ liệu nhưng chưa có khóa chính. DBMS sẽ báo lỗi và từ chối tạo khóa chính trong những trường hợp nào (chọn nhiều đáp án)?
A. Cột student_id trong bảng dữ liệu cũ đang chứa các giá trị trùng lặp.
B. Cột student_id trong bảng dữ liệu cũ đang có ít nhất một bản ghi nhận giá trị NULL.
C. Bảng student hiện đang hoàn toàn trống (không có dòng dữ liệu nào).
D. Bảng student có bậc lớn hơn 5.
Đáp án: A, B
Giải thích:
- A vi phạm tính duy nhất của khóa chính.
- B vi phạm ràng buộc thực thể (khóa chính không được chứa NULL).
- C tạo khóa chính thành công bình thường.
- D bậc của bảng không ảnh hưởng đến việc tạo khóa.

Câu 190. Cho lược đồ quan hệ `MonHoc(MaMH, TenMH, SoTinChi)`. Khóa chính là `MaMH`. Ta muốn viết ràng buộc kiểm tra để đảm bảo số tín chỉ (`SoTinChi`) là một số nguyên dương chẵn (tức chia hết cho 2 và lớn hơn 0). Các cách khai báo ràng buộc CHECK nào sau đây đúng (chọn nhiều đáp án)?
A. `CONSTRAINT chk_credit CHECK (SoTinChi > 0 AND SoTinChi % 2 = 0);`
B. `CONSTRAINT chk_credit CHECK (SoTinChi > 0 AND SoTinChi - (SoTinChi / 2) * 2 = 0);`
C. `CONSTRAINT chk_credit CHECK (SoTinChi > 0 OR SoTinChi % 2 = 0);`
D. `CONSTRAINT chk_credit CHECK (SoTinChi > 0 AND SoTinChi IN (2, 4, 6));` (Giả sử số tín chỉ tối đa là 6).
Đáp án: A, B, D
Giải thích:
- A và B là các biểu thức toán học biểu thị số dương chẵn chia hết cho 2.
- D cũng thỏa mãn yêu cầu chẵn dương từ 1 đến 6 (2, 4, 6).
- C sai vì dùng toán tử OR (ví dụ số 3 lớn hơn 0 thỏa mãn vế 1 nên được chấp nhận, nhưng 3 không phải số chẵn).

---

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 191 ĐẾN 200

Câu 191. Cho lược đồ quan hệ `MonHoc(MaMH, TenMH, SoTinChi)` có khóa chính là `MaMH` và ràng buộc `CHECK (SoTinChi BETWEEN 1 AND 5)`. Khi chèn một môn học mới có `SoTinChi` nhận giá trị `NULL` (cột SoTinChi cho phép NULL), hệ thống sẽ _____ (chấp nhận/từ chối) chèn bản ghi này.
Đáp án: chấp nhận
Giải thích: Ràng buộc CHECK chỉ từ chối khi biểu thức cho kết quả FALSE. Ở đây `NULL BETWEEN 1 AND 5` cho kết quả UNKNOWN nên dòng dữ liệu vẫn được chấp nhận chèn vào bảng.

Câu 192. Khi hai bảng tham chiếu chéo lẫn nhau qua các khóa ngoại có ràng buộc `NOT NULL`, hiện tượng bế tắc không thể chèn dữ liệu vào bảng nào trước được gọi là lỗi vòng lặp phụ thuộc _____.
Đáp án: khóa ngoại
Giải thích: Vòng lặp khóa ngoại chéo kèm NOT NULL tạo ra sự phụ thuộc vòng, ngăn cản việc chèn dữ liệu ban đầu.

Câu 193. Trong logic 3 trị, phủ định của một chân trị chưa biết (UNKNOWN) sẽ trả về kết quả chân trị là _____.
Đáp án: UNKNOWN
Giải thích: NOT(UNKNOWN) = UNKNOWN trong chân trị logic RDBMS.

Câu 194. Phép toán logic `NOT (A OR B)` với `A` nhận giá trị `TRUE` và `B` nhận giá trị `NULL` (UNKNOWN) sẽ cho kết quả chân trị là _____.
Đáp án: FALSE
Giải thích: `TRUE OR UNKNOWN` bằng `TRUE`. Phủ định `NOT (TRUE)` cho kết quả là `FALSE`.

Câu 195. Khi thêm một ràng buộc khóa chính mới vào bảng đã có dữ liệu, RDBMS bắt buộc phải kiểm tra tính duy nhất và tính _____ của thuộc tính khóa trên toàn bộ dữ liệu hiện thời.
Đáp án: khác NULL / NOT NULL
Giải thích: Khóa chính bắt buộc phải thỏa mãn tính duy nhất và tính không nhận NULL trên toàn bộ các dòng dữ liệu cũ thì mới tạo thành công.

Câu 196. Câu lệnh DDL dùng để tiêu hủy hoàn toàn định nghĩa cấu trúc của bảng cùng dữ liệu của nó khỏi hệ thống CSDL được bắt đầu bằng từ khóa _____.
Đáp án: DROP TABLE
Giải thích: Lệnh DROP TABLE xóa sạch bảng khỏi hệ thống CSDL.

Câu 197. Để sửa đổi kiểu dữ liệu của một cột hiện có trong bảng theo chuẩn cú pháp Slide 4, ta dùng câu lệnh: `ALTER TABLE <table_name> _____ COLUMN <column_name> <new_datatype>;`.
Đáp án: CHANGE
Giải thích: Từ khóa CHANGE COLUMN dùng để thay đổi định nghĩa cột trong ALTER TABLE.

Câu 198. Theo quy tắc đặt tên định danh, nếu tên đối tượng CSDL chứa khoảng trắng, ta bắt buộc phải đặt tên đó trong dấu _____ để biến nó thành Delimited Identifier.
Đáp án: nháy kép / nháy kép hai lần
Giải thích: Dấu nháy kép `"` dùng để bao quanh các định danh đặc biệt (Delimited Identifiers).

Câu 199. Phép so sánh `percentage_final_exam IS NULL` trả về kết quả chân trị là _____ đối với các dòng dữ liệu có điểm thi cuối kỳ chưa xác định.
Đáp án: TRUE
Giải thích: IS NULL kiểm tra giá trị rỗng, trả về TRUE nếu thuộc tính là NULL.

Câu 200. Việc thực hiện cập nhật mã khoa ở bảng `Khoa` làm tự động thay đổi mã khoa của sinh viên tương ứng ở bảng `SinhVien` là do tác động của tùy chọn hành vi `ON UPDATE _____` cấu hình trên khóa ngoại.
Đáp án: CASCADE
Giải thích: CASCADE thực hiện lan truyền đồng bộ sự thay đổi từ cha xuống con.
