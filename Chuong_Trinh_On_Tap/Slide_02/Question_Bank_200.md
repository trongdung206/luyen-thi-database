# Ngân hàng Câu hỏi Trắc nghiệm - Slide 02: Relational Databases

---

## ĐỢT 1: CÂU HỎI MỨC ĐỘ NHẬN BIẾT (CÂU 1 - 50)

### HÌNH THỨC 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) (CÂU 1 - 30)

Câu 1. Ai là tác giả đầu tiên đề xuất mô hình dữ liệu quan hệ (Relational Data Model)?
A. Peter Chen
B. Ted Codd
C. Raghu Ramakrishnan
D. Johannes Gehrke
Đáp án: B
Giải thích: Mô hình dữ liệu quan hệ được giới thiệu lần đầu tiên bởi Edgar F. Codd (Ted Codd) thuộc phòng nghiên cứu IBM Research vào năm 1970.

Câu 2. Mô hình dữ liệu quan hệ được giới thiệu rộng rãi vào năm nào?
A. 1960
B. 1970
C. 1980
D. 1990
Đáp án: B
Giải thích: Theo nội dung bài học, Ted Codd giới thiệu mô hình dữ liệu quan hệ vào năm 1970.

Câu 3. Trong các thuật ngữ tương đương dưới đây, thuật ngữ nào của mô hình quan hệ tương ứng với khái niệm "Table" (Bảng) trong cấu trúc logic bảng biểu?
A. Tuple
B. Attribute
C. Relation
D. Domain
Đáp án: C
Giải thích: Relation (Quan hệ) là thuật ngữ hàn lâm tương đương với khái niệm Table (Bảng) trong thực tế.

Câu 4. Trong mô hình dữ liệu quan hệ, thuật ngữ "Tuple" tương ứng với khái niệm nào sau đây trong tệp dữ liệu vật lý?
A. Record
B. Field
C. File
D. Database
Đáp án: A
Giải thích: Tuple (Bộ) tương đương với Row (Dòng/Hàng) ở mức logic và Record (Bản ghi) ở mức tệp vật lý.

Câu 5. Thuật ngữ "Attribute" trong mô hình dữ liệu quan hệ tương đương với khái niệm nào trong biểu diễn bảng biểu thông thường?
A. Hàng (Row)
B. Cột (Column)
C. Bảng (Table)
D. Ô dữ liệu (Cell)
Đáp án: B
Giải thích: Attribute (Thuộc tính) tương đương với Column (Cột) trong bảng biểu và Field (Trường) trong tệp vật lý.

Câu 6. Số lượng thuộc tính (cột) trong một lược đồ quan hệ được gọi là gì?
A. Lực lượng (Cardinality)
B. Bậc (Degree / Arity)
C. Khóa chính (Primary Key)
D. Miền giá trị (Domain)
Đáp án: B
Giải thích: Bậc (Degree hoặc Arity) là số lượng thuộc tính trong lược đồ quan hệ.

Câu 7. Lực lượng (Cardinality) của một quan hệ được định nghĩa là gì?
A. Số lượng thuộc tính có trong lược đồ
B. Số lượng khóa ứng viên của quan hệ
C. Số lượng bộ dữ liệu (hàng) trong một trạng thái quan hệ cụ thể
D. Số lượng liên kết đến các quan hệ khác
Đáp án: C
Giải thích: Cardinality (Lực lượng) biểu thị số lượng dòng (tuples) đang có trong bảng tại một thời điểm xác định.

Câu 8. Theo quy ước ký hiệu, các chữ cái in hoa (ví dụ: Q, R, S) đại diện cho đối tượng nào sau đây?
A. Tên thuộc tính
B. Tên quan hệ
C. Bộ dữ liệu cụ thể
D. Miền giá trị
Đáp án: B
Giải thích: Các chữ cái in hoa Q, R, S đại diện cho tên các quan hệ (Relation names).

Câu 9. Ký hiệu chữ thường (ví dụ: q, r, s) dùng để biểu diễn đối tượng nào trong mô hình quan hệ?
A. Lược đồ quan hệ
B. Miền giá trị thuộc tính
C. Trạng thái quan hệ (Relation state/instance)
D. Phép chiếu dữ liệu
Đáp án: C
Giải thích: Chữ thường q, r, s biểu diễn các thể hiện hoặc trạng thái quan hệ tại một thời điểm cụ thể.

Câu 10. Ký hiệu chữ thường (ví dụ: t, u, v) được dùng để đại diện cho đối tượng nào?
A. Các thuộc tính
B. Các bộ dữ liệu (Tuples)
C. Các khóa ngoại
D. Các ràng buộc miền
Đáp án: B
Giải thích: Chữ thường t, u, v đại diện cho các bộ (tuples) hoặc các dòng trong bảng.

Câu 11. Trạng thái quan hệ r(R) về mặt toán học là tập con của cấu trúc nào dưới đây?
A. Tích Descartes của miền giá trị các thuộc tính
B. Hợp của các thuộc tính trong lược đồ
C. Tập lũy thừa của thuộc tính khóa
D. Giao của các miền giá trị
Đáp án: A
Giải thích: r(R) là tập con của tích Descartes của miền giá trị các thuộc tính: r(R) ⊆ (dom(A1) x dom(A2) x ... x dom(An)).

Câu 12. Tập hợp gồm một hoặc nhiều thuộc tính giúp định danh duy nhất một bộ dữ liệu trong quan hệ được gọi là gì?
A. Khóa ngoại (Foreign Key)
B. Miền giá trị (Domain)
C. Siêu khóa (Superkey)
D. Thuộc tính nguyên tố (Atomic Attribute)
Đáp án: C
Giải thích: Siêu khóa (Superkey) là một thuộc tính hoặc nhóm các thuộc tính có tính chất định danh duy nhất các bộ dữ liệu trong quan hệ.

Câu 13. Theo quy ước trình bày lược đồ quan hệ, các thuộc tính thuộc khóa chính (Primary Key) phải được định dạng như thế nào?
A. In nghiêng
B. Gạch chân
C. In đậm
D. Viết hoa toàn bộ
Đáp án: B
Giải thích: Tất cả các thuộc tính cấu thành nên khóa chính phải được gạch chân (underlined).

Câu 14. Quy ước trình bày nào sau đây mô tả các thuộc tính là khóa ngoại (Foreign Key)?
A. Viết in nghiêng
B. Gạch chân nét đứt
C. Đặt trong dấu ngoặc vuông
D. Tô màu đỏ
Đáp án: A
Giải thích: Theo quy ước trong slide học tập, thuộc tính khóa ngoại được trình bày bằng chữ in nghiêng (italic).

Câu 15. Một siêu khóa K được gọi là khóa ứng viên (Candidate Key) khi thỏa mãn thêm điều kiện nào sau đây?
A. Phải chứa tất cả thuộc tính của quan hệ
B. Không có tập con thực sự nào của K cũng là siêu khóa (tính tối thiểu)
C. Được người dùng lựa chọn để làm khóa đại diện
D. Phải là một thuộc tính đơn lẻ
Đáp án: B
Giải thích: Khóa ứng viên là siêu khóa tối thiểu, nghĩa là không thể loại bỏ bất kỳ thuộc tính nào khỏi khóa mà vẫn giữ được tính duy nhất.

Câu 16. Khóa thay thế (Alternate Key) là khái niệm để chỉ đối tượng nào?
A. Các khóa chính tạm thời khi khóa chính cũ bị lỗi
B. Các khóa ứng viên không được lựa chọn làm khóa chính
C. Các thuộc tính khóa ngoại trỏ tới chính bảng đó
D. Khóa do hệ thống tự sinh tự động
Đáp án: B
Giải thích: Khóa thay thế (Alternate Key) chính là các khóa ứng viên còn lại sau khi đã chọn ra một khóa làm khóa chính.

Câu 17. Khái niệm "Minimal Key" (Khóa tối thiểu) trong mô hình quan hệ đồng nghĩa với khái niệm nào?
A. Siêu khóa (Superkey)
B. Khóa ngoại (Foreign Key)
C. Khóa ứng viên (Candidate Key)
D. Thuộc tính nguyên tố (Atomic Attribute)
Đáp án: C
Giải thích: Khóa ứng viên là tập thuộc tính tối thiểu có tính chất xác định duy nhất một bộ, do đó nó đồng nghĩa với khóa tối thiểu.

Câu 18. Ràng buộc toàn vẹn thực thể (Entity Integrity Constraint) yêu cầu điều gì đối với khóa chính?
A. Khóa chính phải chứa từ hai thuộc tính trở lên
B. Khóa chính không được phép nhận giá trị NULL
C. Khóa chính phải trùng khớp với khóa ngoại của bảng khác
D. Khóa chính phải là kiểu số tự tăng
Đáp án: B
Giải thích: Ràng buộc thực thể yêu cầu mọi thuộc tính tham gia vào khóa chính không được nhận giá trị rỗng (NULL).

Câu 19. Ràng buộc miền giá trị (Domain Constraints) quy định mỗi thuộc tính trong bộ phải nhận giá trị như thế nào?
A. Là một giá trị phức hợp (composite)
B. Là một giá trị nguyên tố (atomic value)
C. Bắt buộc phải là giá trị số
D. Phải trùng với giá trị của khóa ngoại
Đáp án: B
Giải thích: Mọi giá trị thuộc tính phải là giá trị nguyên tố (atomic), không thể chia nhỏ hơn nữa trong ngữ cảnh cơ sở dữ liệu.

Câu 20. Giá trị NULL trong mô hình dữ liệu quan hệ được định nghĩa là gì?
A. Giá trị tương đương với số 0
B. Giá trị tương đương với một chuỗi rỗng (khoảng trắng)
C. Giá trị biểu thị dữ liệu hiện chưa biết hoặc không áp dụng được
D. Mã lỗi hệ thống khi truy vấn thất bại
Đáp án: C
Giải thích: NULL đại diện cho sự thiếu vắng giá trị (chưa biết hoặc không áp dụng), không phải số 0 hay khoảng trắng.

Câu 21. Khóa ngoại (Foreign Key) được sử dụng chủ yếu để thực hiện chức năng nào?
A. Tăng tốc độ tìm kiếm bản ghi
B. Mô hình hóa mối quan hệ giữa các quan hệ
C. Đảm bảo tất cả các cột không được chứa NULL
D. Phân quyền truy cập cho người dùng
Đáp án: B
Giải thích: Khóa ngoại dùng để liên kết dữ liệu giữa các quan hệ (bảng), thể hiện mối quan hệ thực tế giữa các thực thể.

Câu 22. Ràng buộc toàn vẹn tham chiếu (Referential Integrity Constraint) được thực thi dựa trên khái niệm nào sau đây?
A. Siêu khóa (Superkey)
B. Khóa ngoại (Foreign Key)
C. Khóa thay thế (Alternate Key)
D. Ràng buộc thực thể
Đáp án: B
Giải thích: Ràng buộc tham chiếu hoạt động dựa trên cơ chế khóa ngoại, đối chiếu dữ liệu của bảng tham chiếu với bảng được tham chiếu.

Câu 23. Phát biểu nào sau đây đúng về số lượng khóa chính (Primary Key) trong một quan hệ?
A. Có thể có nhiều khóa chính chạy song song
B. Bắt buộc phải có đúng 2 khóa chính
C. Có tối đa một khóa chính cho mỗi quan hệ
D. Không giới hạn số lượng khóa chính
Đáp án: C
Giải thích: Mỗi quan hệ có thể có nhiều khóa ứng viên nhưng chỉ được chọn duy nhất tối đa một khóa chính.

Câu 24. Đâu là tập khái niệm đầy đủ dùng để mô tả cấu trúc của một cơ sở dữ liệu (Data model)?
A. Chỉ gồm các kiểu dữ liệu và bảng
B. Các kiểu dữ liệu, các mối quan hệ, các ràng buộc và ngữ nghĩa dữ liệu
C. Các câu lệnh SQL và thủ tục lưu trữ
D. Hệ quản trị cơ sở dữ liệu và các tệp vật lý
Đáp án: B
Giải thích: Mô hình dữ liệu (Data model) là một tập hợp các khái niệm mô tả cấu trúc DB gồm kiểu dữ liệu, mối liên kết, ràng buộc và ngữ nghĩa.

Câu 25. "Relation Schema" (Lược đồ quan hệ) cung cấp điều gì cho cơ sở dữ liệu?
A. Các dữ liệu thực tế tại thời điểm hiện tại
B. Sự mô tả về cấu trúc (structural description) của các quan hệ trong database
C. Lịch sử thay đổi dữ liệu của người dùng
D. Cơ chế phân mảnh đĩa cứng vật lý
Đáp án: B
Giải thích: Lược đồ quan hệ là mô tả cấu trúc của các bảng trong CSDL (phần khung tĩnh).

Câu 26. Ràng buộc nào sau đây ĐỒNG THỜI còn được gọi là ràng buộc thực thể (Entity Constraints) trong các tài liệu lý thuyết mô tả ở Slide 2?
A. Domain constraints
B. Key constraints
C. Referential integrity constraints
D. NULL constraints
Đáp án: B
Giải thích: Trong slide bài học đề cập: "Key constraints are also referred to as Entity Constraints. - a key can not have NULL values".

Câu 27. Thuộc tính khóa ngoại trong một quan hệ phải tham chiếu khớp với loại khóa nào ở quan hệ được tham chiếu?
A. Siêu khóa bất kỳ
B. Khóa ứng viên (hoặc Khóa chính)
C. Một khóa ngoại khác
D. Thuộc tính không khóa bất kỳ
Đáp án: B
Giải thích: Khóa ngoại trỏ đến và phải khớp giá trị với một khóa ứng viên (thông thường là khóa chính) của quan hệ được tham chiếu.

Câu 28. Sự khác biệt cơ bản giữa giá trị NULL và khoảng trắng (spaces) là gì?
A. Không có sự khác biệt nào
B. NULL là biểu thị sự vắng mặt của giá trị, còn khoảng trắng là một giá trị chuỗi ký tự hợp lệ
C. NULL chiếm nhiều bộ nhớ hơn khoảng trắng
D. Chỉ có khoảng trắng mới được dùng trong khóa ngoại
Đáp án: B
Giải thích: NULL không phải là dữ liệu ký tự khoảng trắng hay số 0, nó đại diện cho việc thuộc tính chưa có dữ liệu hoặc không khả dụng.

Câu 29. Lược đồ cơ sở dữ liệu (Database Schema) là gì?
A. Tập hợp các bảng chứa dữ liệu thực tế
B. Tập hợp các lược đồ quan hệ (Relation schemas) được đặt tên trong cơ sở dữ liệu
C. Các chỉ mục được xây dựng trên bảng
D. Tập hợp các ràng buộc khóa ngoại của hệ thống
Đáp án: B
Giải thích: Database là tập hợp các quan hệ có tên, và lược đồ CSDL là tập hợp các lược đồ quan hệ của chúng.

Câu 30. Khái niệm nào dưới đây dùng để chỉ điều kiện ràng buộc đảm bảo các thay đổi do người dùng được ủy quyền không làm mất tính nhất quán của dữ liệu?
A. Khóa tối thiểu (Minimal key)
B. Bậc quan hệ (Degree)
C. Ràng buộc toàn vẹn (Integrity constraints)
D. Tích Descartes
Đáp án: C
Giải thích: Ràng buộc toàn vẹn cung cấp cơ chế đảm bảo các cập nhật hợp lệ không làm mất đi tính nhất quán dữ liệu của hệ thống.

---

### HÌNH THỨC 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) (CÂU 31 - 40)

Câu 31. Những thuật ngữ nào dưới đây thuộc về bộ thuật ngữ của "Mô hình quan hệ" (thuật ngữ toán học)?
A. Relation
B. Table
C. Tuple
D. Record
Đáp án: A, C
Giải thích: Relation và Tuple thuộc về thuật ngữ toán học của Mô hình quan hệ. Table thuộc thuật ngữ logic bảng biểu, Record thuộc về tệp vật lý.

Câu 32. Những phát biểu nào sau đây mô tả đúng về khóa chính (Primary Key)?
A. Là khóa ứng viên được chọn để định danh duy nhất các bộ
B. Các thuộc tính khóa chính phải được gạch chân
C. Khóa chính có thể nhận giá trị NULL nếu không có dữ liệu nhập vào
D. Mỗi quan hệ có tối đa một khóa chính
Đáp án: A, B, D
Giải thích: Khóa chính được chọn từ khóa ứng viên, được gạch chân, tối đa có 1 khóa chính và tuyệt đối không được phép nhận giá trị NULL (ràng buộc thực thể).

Câu 33. Những loại ràng buộc toàn vẹn nào sau đây được liệt kê và mô tả chi tiết trong Slide 2?
A. Key constraints (Ràng buộc khóa)
B. Domain constraints (Ràng buộc miền giá trị)
C. Referential integrity constraints (Ràng buộc toàn vẹn tham chiếu)
D. Semantic integrity constraints (Ràng buộc ngữ nghĩa nâng cao)
Đáp án: A, B, C
Giải thích: Slide 2 phân loại ràng buộc gồm 3 loại chính: Key constraints, Domain constraints, và Referential integrity constraints.

Câu 34. Nhóm các khóa nào dưới đây bắt buộc phải thỏa mãn tính chất "xác định duy nhất một bộ dữ liệu" (uniqueness) trong bất kỳ trạng thái quan hệ hợp lệ nào?
A. Superkey
B. Candidate Key
C. Primary Key
D. Foreign Key
Đáp án: A, B, C
Giải thích: Superkey, Candidate Key, Primary Key đều có tính duy nhất (uniqueness) để định danh bộ dữ liệu. Foreign Key không có tính chất này (nhiều dòng có thể trùng khóa ngoại).

Câu 35. Giá trị NULL được hệ thống chấp nhận để đại diện cho những trường hợp nào dưới đây?
A. Giá trị thuộc tính hiện tại chưa được biết (unknown)
B. Giá trị không áp dụng được cho thực thể đó (not applicable)
C. Giá trị số 0
D. Chuỗi ký tự trống rỗng
Đáp án: A, B
Giải thích: NULL biểu diễn giá trị chưa biết hoặc không áp dụng được, không đồng nhất với số 0 hay chuỗi rỗng.

Câu 36. Những kiểu dữ liệu nào dưới đây có thể được sử dụng để định nghĩa miền giá trị (Domain) của một thuộc tính?
A. Số nguyên (short, long, integer) và số thực (float, double)
B. Ký tự và chuỗi ký tự (fixed-length, variable-length)
C. Ngày tháng (date), thời gian (time), nhãn thời gian (timestamp)
D. Kiểu liệt kê (enumerated data type)
Đáp án: A, B, C, D
Giải thích: Tất cả các kiểu dữ liệu trên đều được slide bài học nhắc tới như là kiểu dữ liệu hợp lệ gắn liền với miền giá trị thuộc tính.

Câu 37. Một tập hợp thuộc tính K để trở thành khóa ứng viên (Candidate Key) cần thỏa mãn những điều kiện nào?
A. Tính duy nhất (Uniqueness)
B. Tính không thể thu gọn / tối thiểu (Irreducibility)
C. Phải chứa thuộc tính khóa ngoại
D. Phải được người dùng nhập trực tiếp từ bàn phím
Đáp án: A, B
Giải thích: Khóa ứng viên phải thỏa mãn đồng thời hai thuộc tính: Uniqueness (duy nhất) và Irreducibility (tối thiểu/không thể thu gọn).

Câu 38. Những khẳng định nào sau đây là đúng khi nói về khóa ngoại (Foreign Key)?
A. Dùng để biểu diễn mối quan hệ giữa các bảng
B. Các thuộc tính khóa ngoại được trình bày bằng chữ in nghiêng
C. Giá trị của khóa ngoại bắt buộc phải khác NULL trong mọi trường hợp
D. Giá trị khóa ngoại phải khớp với giá trị khóa ứng viên/khóa chính của bảng được tham chiếu
Đáp án: A, B, D
Giải thích: Khóa ngoại có thể mang giá trị NULL nếu không bắt buộc. Các ý A, B, D đều đúng theo quy định lý thuyết của khóa ngoại.

Câu 39. Những bộ thuật ngữ tương đương nào sau đây khớp đúng giữa [Mô hình quan hệ] - [Bảng biểu] - [Tệp vật lý]?
A. Relation - Table - File
B. Tuple - Row - Record
C. Attribute - Column - Field
D. Domain - Constraint - DataType
Đáp án: A, B, C
Giải thích: Các bộ ba tương ứng ở các ý A, B, C là hoàn toàn chính xác theo bảng thuật ngữ tương đương ở Slide 2.

Câu 40. Những đặc điểm nào sau đây thuộc về mô hình dữ liệu quan hệ?
A. Được giới thiệu bởi Ted Codd của hãng IBM Research năm 1970
B. Dựa trên lý thuyết toán học chặt chẽ
C. Dữ liệu được tổ chức dưới dạng cấu trúc cây (tree structure)
D. Cho phép truy vấn dữ liệu thông qua các ngôn ngữ bậc cao
Đáp án: A, B, D
Giải thích: Mô hình quan hệ tổ chức dữ liệu dạng bảng (tables/relations), không phải dạng cây (đó là mô hình phân cấp - Hierarchical model). Do đó C sai.

---

### HÌNH THỨC 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) (CÂU 41 - 50)

Câu 41. Theo quy ước trình bày, các thuộc tính tham gia cấu thành khóa chính (Primary Key) phải được _____ dưới tên của chúng.
Đáp án: gạch chân
Giải thích: Mỗi thuộc tính của khóa chính có tên được gạch chân (underlined) để phân biệt với các thuộc tính thông thường.

Câu 42. Trong mô hình dữ liệu quan hệ, số lượng thuộc tính trong một lược đồ quan hệ được gọi là _____ của quan hệ đó.
Đáp án: bậc
Giải thích: Bậc (Degree hoặc Arity) là số lượng thuộc tính của lược đồ quan hệ.

Câu 43. Số lượng các bộ (tuples) dữ liệu trong một trạng thái quan hệ tại thời điểm cụ thể được gọi là _____ của quan hệ đó.
Đáp án: lực lượng
Giải thích: Lực lượng (Cardinality) đại diện cho số dòng thực tế đang có trong bảng.

Câu 44. Một siêu khóa K mà không có tập con thực sự nào của nó cũng là một siêu khóa thì K được gọi là _____ .
Đáp án: khóa ứng viên
Giải thích: Định nghĩa của khóa ứng viên (Candidate Key) là một siêu khóa tối thiểu (có tính duy nhất và không thể thu gọn).

Câu 45. Các khóa ứng viên không được lựa chọn để làm khóa chính của quan hệ được gọi là _____ .
Đáp án: khóa thay thế
Giải thích: Khóa ứng viên còn lại sau khi chọn khóa chính được gọi là khóa thay thế (Alternate Keys).

Câu 46. Ràng buộc toàn vẹn thực thể (Entity Integrity Constraint) quy định rằng các thuộc tính khóa chính không được phép nhận giá trị _____ .
Đáp án: NULL
Giải thích: Khóa chính dùng để định danh thực thể nên tuyệt đối không được phép chứa giá trị rỗng (NULL).

Câu 47. Trong mô hình quan hệ, giá trị của mỗi thuộc tính trong mọi bộ phải là một giá trị _____ từ miền giá trị của thuộc tính đó.
Đáp án: nguyên tố
Giải thích: Domain Constraints yêu cầu giá trị thuộc tính phải là giá trị nguyên tố (atomic value) - tức là giá trị đơn, không phân chia được.

Câu 48. Theo quy ước ký hiệu, tên các thuộc tính đóng vai trò là khóa ngoại (Foreign Key) được viết dưới dạng chữ _____ .
Đáp án: in nghiêng
Giải thích: Để dễ nhận diện trực quan, các thuộc tính khóa ngoại được trình bày dưới dạng in nghiêng (italic).

Câu 49. Khóa ngoại được thiết kế và sử dụng để mô hình hóa _____ giữa các quan hệ trong cơ sở dữ liệu.
Đáp án: mối quan hệ
Giải thích: Khóa ngoại đóng vai trò liên kết các dòng dữ liệu giữa các bảng, biểu diễn các mối quan hệ (relationships).

Câu 50. Ràng buộc _____ phát biểu rằng nếu một quan hệ tham chiếu đến một thuộc tính khóa của quan hệ khác (hoặc chính nó), thì phần tử khóa được tham chiếu đó phải tồn tại thực tế.
Đáp án: toàn vẹn tham chiếu
Giải thích: Ràng buộc toàn vẹn tham chiếu (Referential integrity constraints) yêu cầu các giá trị khóa ngoại phải tồn tại ở bảng được tham chiếu.
