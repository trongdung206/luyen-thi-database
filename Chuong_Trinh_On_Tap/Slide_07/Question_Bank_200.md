# NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM CHI TIẾT (SLIDE 07: ENTITY RELATIONSHIP MODEL)
## ĐỢT 1: MỨC ĐỘ NHẬN BIẾT (CÂU 1 ĐẾN 50)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 1 ĐẾN 30

Câu 1. Mô hình Thực thể - Liên kết (Entity Relationship model - ER) đại diện cho phương pháp tiếp cận thiết kế cơ sở dữ liệu nào?
A. Bottom-up (Dưới lên)
B. Top-down (Trên xuống)
C. Inside-out (Từ trong ra)
D. Hybrid (Hỗn hợp)
Đáp án: B
Giải thích: Theo Slide 07, phương pháp thiết kế CSDL sử dụng mô hình ER là tiếp cận Top-down (Từ trên xuống), đi từ mô hình mức khái niệm đến lược đồ quan hệ cụ thể.

Câu 2. Phương pháp tiếp cận thiết kế cơ sở dữ liệu "Bottom-up" (Từ dưới lên) thường sử dụng lý thuyết nào sau đây?
A. Sơ đồ tuần tự (Sequence Diagram)
B. Phụ thuộc hàm và Chuẩn hóa (Functional Dependencies and Normalization)
C. Mô hình ER (Entity Relationship model)
D. Mô hình mạng (Network model)
Đáp án: B
Giải thích: Theo nội dung bài học, thiết kế Bottom-up dựa trên việc chuẩn hóa các thuộc tính thông qua Phụ thuộc hàm và các dạng chuẩn.

Câu 3. Trong mô hình ER, ba thành phần chính dùng để biểu diễn cấu trúc dữ liệu là gì?
A. Bảng, Dòng, Cột
B. Thực thể (Entities), Khóa (Keys), Lớp (Classes)
C. Tập thực thể (Entity sets), Thuộc tính (Attributes), Mối quan hệ (Relationships)
D. Chỉ mục (Indexes), Khóa ngoại (Foreign Keys), Trình kích hoạt (Triggers)
Đáp án: C
Giải thích: Ba thành phần cốt lõi của sơ đồ ERD là Tập thực thể (Entity sets), Thuộc tính (Attributes) và Mối quan hệ (Relationships).

Câu 4. Thực thể (Entity) được định nghĩa là gì trong thế giới thực?
A. Một dòng dữ liệu trong bảng.
B. Một đối tượng có sự tồn tại độc lập (vật lý hoặc khái niệm).
C. Một kiểu dữ liệu số nguyên.
D. Một tập tin lưu trữ trên đĩa cứng.
Đáp án: B
Giải thích: Thực thể là một đối tượng hoặc một vật trong thế giới thực có sự tồn tại độc lập, có thể là thực thể vật lý (người, ô tô) hoặc thực thể khái niệm (công ty, khóa học).

Câu 5. Tập hợp các thực thể tương tự nhau tạo thành thành phần nào trong mô hình ER?
A. Tập thuộc tính (Attribute set)
B. Tập mối quan hệ (Relationship set)
C. Tập thực thể (Entity set)
D. Lược đồ quan hệ (Relational schema)
Đáp án: C
Giải thích: Tập hợp các thực thể tương tự nhau (ví dụ: tập hợp tất cả sinh viên) tạo thành một Tập thực thể (Entity Set).

Câu 6. Trong sơ đồ ERD, hình chữ nhật nét đơn đại diện cho thành phần nào?
A. Tập thực thể mạnh (Strong entity set)
B. Tập thực thể yếu (Weak entity set)
C. Thuộc tính đa trị (Multivalued attribute)
D. Mối quan hệ xác định (Identifying relationship)
Đáp án: A
Giải thích: Hình chữ nhật nét đơn biểu diễn cho tập thực thể mạnh (Strong entity set) - tập thực thể tự có khóa riêng để định danh.

Câu 7. Ký hiệu nào trong sơ đồ ERD đại diện cho tập thực thể yếu (Weak entity set)?
A. Oval nét kép (Double oval)
B. Hình chữ nhật nét kép (Double rectangle)
C. Hình thoi nét kép (Double diamond)
D. Hình oval đứt nét (Dashed oval)
Đáp án: B
Giải thích: Tập thực thể yếu (Weak entity set) được ký hiệu bằng hình chữ nhật nét kép trong sơ đồ ERD.

Câu 8. Đặc điểm quan trọng nhất của tập thực thể yếu (Weak entity type) là gì?
A. Không thể có thuộc tính kiểu ngày tháng.
B. Không tự có thuộc tính khóa riêng của mình.
C. Có số lượng thuộc tính nhiều hơn thực thể mạnh.
D. Không được phép tham gia vào mối quan hệ 1-N.
Đáp án: B
Giải thích: Theo Slide 07, thực thể yếu không có các thuộc tính khóa của riêng mình mà phải dựa vào thực thể chủ sở hữu (owner entity) để định danh.

Câu 9. Trong sơ đồ ERD, thuộc tính (Attribute) của tập thực thể được biểu diễn bằng hình học nào?
A. Hình chữ nhật (Rectangle)
B. Hình thoi (Diamond)
C. Hình oval (Oval)
D. Hình tam giác (Triangle)
Đáp án: C
Giải thích: Các thuộc tính (Attributes) đại diện cho các đặc trưng của thực thể và được vẽ bằng hình oval.

Câu 10. Miền giá trị (Value Domain) của một thuộc tính trong mô hình ER là gì?
A. Tên của thuộc tính đó.
B. Tập hợp tất cả các giá trị hợp lệ mà thuộc tính đó có thể nhận.
C. Số lượng thực thể tối đa trong tập thực thể.
D. Khóa chính của tập thực thể.
Đáp án: B
Giải thích: Miền giá trị (domain) là tập hợp các giá trị hợp lý/hợp lệ được gán cho thuộc tính (ví dụ: miền giá trị giới tính là {nam, nữ}).

Câu 11. Thuộc tính không thể chia nhỏ hơn nữa thành các thành phần độc lập được gọi là gì?
A. Thuộc tính đơn / nguyên tố (Simple / Atomic attribute)
B. Thuộc tính phức hợp (Composite attribute)
C. Thuộc tính đa trị (Multivalued attribute)
D. Thuộc tính dẫn xuất (Derived attribute)
Đáp án: A
Giải thích: Thuộc tính đơn (Simple) hay thuộc tính nguyên tố (Atomic) là thuộc tính không thể phân chia nhỏ hơn được nữa.

Câu 12. Thuộc tính phức hợp (Composite attribute) được định nghĩa là gì?
A. Thuộc tính chứa nhiều giá trị cùng một lúc.
B. Thuộc tính có thể chia nhỏ thành các thuộc tính con có nghĩa độc lập.
C. Thuộc tính được tính toán từ thuộc tính ngày sinh.
D. Thuộc tính đóng vai trò làm khóa ngoại.
Đáp án: B
Giải thích: Thuộc tính phức hợp là thuộc tính có thể được chia nhỏ thành các thuộc tính thành phần nhỏ hơn có ý nghĩa độc lập (ví dụ: HoTen chia thành HoDem và Ten).

Câu 13. Thuộc tính đa trị (Multivalued attribute) trong sơ đồ ERD được ký hiệu bằng hình vẽ nào?
A. Hình oval đứt nét (Dashed oval)
B. Hình oval nét kép (Double oval)
C. Hình chữ nhật nét kép (Double rectangle)
D. Hình thoi nét kép (Double diamond)
Đáp án: B
Giải thích: Theo quy ước trong Slide 07, thuộc tính đa trị (Multivalued attribute) được ký hiệu bằng hình oval nét kép (Double oval).

Câu 14. Trong mô hình ER, ví dụ nào sau đây là thuộc tính đa trị (Multivalued attribute)?
A. Ngày sinh (dob)
B. Danh sách các giảng viên giảng dạy một môn học (lecturer)
C. Mã sinh viên (student_id)
D. Giới tính (gender)
Đáp án: B
Giải thích: Một môn học có thể được dạy bởi nhiều giảng viên khác nhau, do đó thuộc tính giảng viên (`lecturer`) là đa trị (nhận nhiều giá trị cùng lúc).

Câu 15. Thuộc tính dẫn xuất (Derived attribute) được ký hiệu như thế nào trong sơ đồ ERD?
A. Hình oval nét kép (Double oval)
B. Hình oval có gạch chân tên thuộc tính (Underlined oval)
C. Hình oval nét đứt (Dashed oval)
D. Hình thoi nét kép (Double diamond)
Đáp án: C
Giải thích: Thuộc tính dẫn xuất (Derived attribute) được ký hiệu bằng hình oval nét đứt (Dashed oval).

Câu 16. Trong các ví dụ dưới đây, cặp thuộc tính nào đại diện cho mối liên hệ giữa Thuộc tính lưu trữ (Stored attribute) và Thuộc tính dẫn xuất (Derived attribute)?
A. Họ (first_name) và Tên (last_name)
B. Ngày sinh (dob) và Tuổi (age)
C. Số điện thoại (phone) và Email (email)
D. Mã sinh viên (student_id) và Tên lớp (class_id)
Đáp án: B
Giải thích: Ngày sinh (`dob`) là thuộc tính lưu trữ gốc (stored), còn tuổi (`age`) được tính toán từ ngày sinh nên là thuộc tính dẫn xuất (derived).

Câu 17. Trong sơ đồ ERD, thuộc tính khóa (Key attribute) được ký hiệu bằng cách nào?
A. Tên thuộc tính được viết in hoa.
B. Tên thuộc tính được gạch chân bên trong hình oval.
C. Tên thuộc tính được in nghiêng.
D. Thuộc tính được đặt trong hình chữ nhật.
Đáp án: B
Giải thích: Thuộc tính khóa (Key attribute) giúp định danh thực thể duy nhất và được ký hiệu bằng cách gạch chân (underlined) dưới tên thuộc tính đó.

Câu 18. Trong sơ đồ ERD, mối quan hệ giữa các tập thực thể được thể hiện bằng hình học nào?
A. Hình chữ nhật (Rectangle)
B. Hình thoi (Diamond)
C. Hình oval (Oval)
D. Hình thoi nét kép (Double diamond)
Đáp án: B
Giải thích: Mối quan hệ (Relationship) nối giữa các tập thực thể được ký hiệu bằng hình thoi (Diamond).

Câu 19. Mối quan hệ đệ quy (Recursive relationship) là mối quan hệ như thế nào?
A. Mối quan hệ kết nối giữa 3 tập thực thể khác nhau.
B. Mối quan hệ kết nối một thực thể với chính nó (cùng một tập thực thể).
C. Mối quan hệ nối giữa thực thể mạnh và thực thể yếu.
D. Mối quan hệ không có thuộc tính nào.
Đáp án: B
Giải thích: Mối quan hệ đệ quy (Recursive) là mối quan hệ mà trong đó cùng một tập thực thể tham gia vào mối quan hệ với các vai trò khác nhau (nối ngược lại chính nó).

Câu 20. Bản số mối quan hệ (Cardinality ratio) gồm các loại liên kết phổ biến nào?
A. 1-1, 1-N, N-M, đệ quy (recursive)
B. Đơn, phức hợp, đa trị, dẫn xuất
C. Thực thể mạnh, thực thể yếu, mối quan hệ xác định
D. DDL, DML, DCL, TCL
Đáp án: A
Giải thích: Bản số mối quan hệ xác định số lượng liên kết giữa các thực thể gồm: 1-1, 1-N, N-M và mối quan hệ đệ quy (recursive).

Câu 21. Bước đầu tiên trong quy trình thiết kế sơ đồ ERD là gì?
A. Xác định các thuộc tính khóa chính.
B. Xác định tất cả các tập thực thể (chú ý đến các danh từ, khái niệm).
C. Xác định các khóa ngoại và khóa phụ.
D. Chuyển đổi sơ đồ sang các bảng dữ liệu.
Đáp án: B
Giải thích: Quy trình thiết kế gồm: Bước 1 là xác định các tập thực thể (thông qua danh từ), Bước 2 là xác định các mối quan hệ (thông qua động từ).

Câu 22. Khi thực hiện quy trình ánh xạ (mapping) từ ERD sang Lược đồ quan hệ, thuộc tính khóa chính của tập thực thể mạnh sẽ trở thành gì trong quan hệ mới?
A. Khóa ngoại (Foreign Key)
B. Khóa chính (Primary Key)
C. Thuộc tính thường cho phép NULL
D. Chỉ mục phụ (Secondary Index)
Đáp án: B
Giải thích: Khóa chính của thực thể mạnh sẽ trở thành khóa chính ($PK$) của quan hệ tương ứng khi chuyển đổi.

Câu 23. Khi chuyển đổi một tập thực thể yếu (Weak entity set) sang lược đồ quan hệ, khóa chính của quan hệ con này được cấu thành từ thành phần nào?
A. Chỉ gồm thuộc tính khóa bộ phận của thực thể yếu.
B. Khóa chính của thực thể mạnh chủ sở hữu kết hợp với khóa bộ phận (discriminator) của thực thể yếu.
C. Một mã tăng tự động do hệ thống sinh ra.
D. Khóa chính của thực thể mạnh chủ sở hữu kết hợp với thuộc tính mối quan hệ.
Đáp án: B
Giải thích: Khóa chính của thực thể yếu được tạo thành bởi: Khóa chính của thực thể mạnh chủ sở hữu (làm khóa ngoại) + Khóa bộ phận (Discriminator/Partial Key) của thực thể yếu.

Câu 24. Trong quy tắc ánh xạ mối quan hệ 1-N từ ERD sang lược đồ quan hệ, phương án thường được sử dụng nhất mà không tạo thêm bảng mới là gì?
A. Đưa khóa chính của tập thực thể phía N vào làm khóa ngoại ở tập thực thể phía 1.
B. Đưa khóa chính của tập thực thể phía 1 vào làm khóa ngoại ở tập thực thể phía N.
C. Chuyển cả hai thực thể thành thuộc tính đa trị.
D. Xóa bỏ mối quan hệ và gộp hai thực thể thành một.
Đáp án: B
Giải thích: Với quan hệ 1-N, phương án tối ưu nhất là đưa khóa chính phía bên 1 vào làm khóa ngoại ở bảng phía bên N (bên nhiều) để liên kết.

Câu 25. Khi chuyển đổi mối quan hệ nhiều-nhiều (N-M) từ ERD sang lược đồ quan hệ, ta phải xử lý như thế nào?
A. Đưa khóa ngoại chéo vào hai bảng thực thể ban đầu.
B. Bắt buộc tạo một quan hệ mới (bảng trung gian/quan hệ liên kết) để lưu thông tin khóa chính của cả hai bên.
C. Gộp hai bảng thực thể thành một bảng duy nhất.
D. Chuyển một trong hai thực thể thành thực thể yếu.
Đáp án: B
Giải thích: Mối quan hệ nhiều-nhiều (N-M) bắt buộc phải được chuyển đổi thành một quan hệ mới (quan hệ liên kết) chứa khóa chính của cả 2 thực thể tham gia (làm khóa ngoại) và khóa chính của bảng mới là tổ hợp 2 khóa ngoại đó.

Câu 26. Khi chuyển đổi một thuộc tính đa trị $A$ của thực thể $E$ (khóa chính $K$) sang lược đồ quan hệ, quy tắc thực hiện là gì?
A. Đưa thuộc tính đa trị đó trực tiếp vào bảng của thực thể $E$ dưới dạng danh sách ngăn cách bởi dấu phẩy.
B. Tạo một quan hệ mới chứa thuộc tính đa trị $A$ và khóa chính $K$ (đóng vai trò khóa ngoại), khóa chính của quan hệ mới là tổ hợp $\{K, A\}$.
C. Chuyển đổi thuộc tính đa trị $A$ thành một khóa chính của bảng thực thể $E$.
D. Bỏ hoàn toàn thuộc tính đa trị đó ra khỏi cơ sở dữ liệu.
Đáp án: B
Giải thích: Để tránh giá trị phi nguyên tố (non-atomic), thuộc tính đa trị bắt buộc phải tách ra một bảng riêng gồm chính thuộc tính đó và khóa chính của thực thể gốc. Khóa chính bảng mới là $\{K, A\}$.

Câu 27. Đối với mối quan hệ một-một (1-1) trong ERD, khi chuyển đổi sang lược đồ quan hệ bằng cách sử dụng khóa ngoại, ta nên đặt khóa ngoại ở bảng nào để tối ưu hóa hiệu năng và tránh giá trị NULL?
A. Bảng có sự tham gia toàn bộ (Total participation) vào mối quan hệ.
B. Bảng có sự tham gia bộ phận (Partial participation) vào mối quan hệ.
C. Đặt khóa ngoại ở cả hai bảng một cách đồng bộ.
D. Đặt ở bảng nào cũng có kết quả và hiệu năng hoàn toàn giống nhau.
Đáp án: A
Giải thích: Nên đặt khóa ngoại ở bảng tham gia toàn bộ (Total participation) để đảm bảo hầu nhất các bản ghi đều có giá trị tham chiếu, hạn chế tối đa số lượng ô nhận giá trị `NULL`.

Câu 28. Trong sơ đồ ERD, thuộc tính nào sau đây KHÔNG được chuyển thành thuộc tính cột trong lược đồ quan hệ vật lý?
A. Thuộc tính đa trị (Multivalued attribute)
B. Thuộc tính phức hợp (Composite attribute)
C. Thuộc tính dẫn xuất (Derived attribute)
D. Thuộc tính đơn (Simple attribute)
Đáp án: C
Giải thích: Thuộc tính dẫn xuất (Derived) được tính toán động khi chạy ứng dụng và không lưu trữ vật lý trên đĩa để tránh dư thừa, do đó nó hoàn toàn bị loại bỏ khi mapping.

Câu 29. Ký hiệu hình thoi nét kép (Double diamond) trong sơ đồ ERD đại diện cho thành phần nào?
A. Thuộc tính đa trị
B. Mối quan hệ đệ quy
C. Mối quan hệ xác định (Identifying relationship) gắn với thực thể yếu
D. Thực thể mạnh
Đáp án: C
Giải thích: Hình thoi nét kép đại diện cho mối quan hệ xác định (Identifying Relationship) kết nối thực thể yếu với thực thể mạnh chủ sở hữu của nó.

Câu 30. Khi mapping một thuộc tính phức hợp (Composite attribute) từ ERD sang lược đồ quan hệ, ta làm thế nào?
A. Giữ nguyên thuộc tính phức hợp và bỏ các thuộc tính con.
B. Tạo một bảng mới riêng cho thuộc tính phức hợp.
C. Loại bỏ thuộc tính phức hợp cha và chỉ đưa các thuộc tính con trực tiếp vào bảng.
D. Gộp toàn bộ thuộc tính con thành một chuỗi duy nhất.
Đáp án: C
Giải thích: Thuộc tính phức hợp được làm phẳng bằng cách bỏ tên thuộc tính phức hợp cha và đưa toàn bộ thuộc tính con trực tiếp vào quan hệ.

---

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 31 ĐẾN 40

Câu 31. Những thành phần nào sau đây được biểu diễn bằng nét kép (double lines) trong sơ đồ ERD theo chuẩn Chen (chọn nhiều đáp án)?
A. Thực thể yếu (Weak entity)
B. Mối quan hệ xác định (Identifying relationship)
C. Thuộc tính đa trị (Multivalued attribute)
D. Thuộc tính dẫn xuất (Derived attribute)
Đáp án: A, B, C
Giải thích:
- Thực thể yếu được vẽ bằng hình chữ nhật kép.
- Mối quan hệ xác định vẽ bằng hình thoi kép.
- Thuộc tính đa trị vẽ bằng hình oval kép.
- Thuộc tính dẫn xuất vẽ bằng hình oval nét đứt (dashed).

Câu 32. Những thuộc tính nào sau đây thuộc nhóm thuộc tính đặc biệt cần xử lý khác biệt khi tiến hành mapping sang lược đồ quan hệ (chọn nhiều đáp án)?
A. Thuộc tính phức hợp (Composite attribute).
B. Thuộc tính đa trị (Multivalued attribute).
C. Thuộc tính dẫn xuất (Derived attribute).
D. Thuộc tính đơn trị (Single-valued attribute).
Đáp án: A, B, C
Giải thích:
- Thuộc tính phức hợp phải phân rã thành các thuộc tính con.
- Thuộc tính đa trị phải tách ra bảng riêng.
- Thuộc tính dẫn xuất bị loại bỏ hoàn toàn.
- Thuộc tính đơn trị được ánh xạ bình thường thành cột dữ liệu.

Câu 33. Khi thiết kế ERD, những nguồn thông tin nào trong văn bản đặc tả bài toán thực tế thường giúp ta nhận diện các Tập thực thể và Mối quan hệ (chọn nhiều đáp án)?
A. Các danh từ, khái niệm chỉ đối tượng thường chỉ ra Tập thực thể.
B. Các động từ chỉ sự liên kết, hành động thường chỉ ra Mối quan hệ.
C. Các tính từ mô tả trạng thái thường chỉ ra khóa chính.
D. Các giới từ thường chỉ ra thực thể yếu.
Đáp án: A, B
Giải thích: Theo quy trình thiết kế ERD (Slide 07): danh từ đại diện cho thực thể (Entity) và động từ đại diện cho liên kết (Relationship). Các tính từ hay giới từ không dùng để định danh khóa hay thực thể yếu một cách hệ thống.

Câu 34. Khi ánh xạ mối quan hệ một-nhiều (1-N) giữa hai thực thể $A$ (phía 1) và $B$ (phía N) sang các bảng dữ liệu, những cách làm nào sau đây là hợp lệ (chọn nhiều đáp án)?
A. Tạo bảng mới riêng chứa khóa chính của cả $A$ và $B$.
B. Thêm khóa chính của $A$ làm khóa ngoại trong bảng của $B$.
C. Thêm khóa chính của $B$ làm khóa ngoại trong bảng của $A$.
D. Gộp hai bảng $A$ và $B$ thành một bảng duy nhất chứa mọi thuộc tính.
Đáp án: A, B
Giải thích:
- Cách 1: Tạo bảng liên kết riêng (hợp lệ nhưng ít dùng vì tốn thêm bảng).
- Cách 2: Thêm khóa chính bên 1 ($A$) làm khóa ngoại bên N ($B$) (đây là cách tối ưu và phổ biến nhất).
- Cách C sai vì vi phạm bản số (sẽ có nhiều giá trị lặp hoặc NULL ở bảng A).
- Cách D sai vì gây trùng lặp và dư thừa dữ liệu nghiêm trọng.

Câu 35. Những phát biểu nào sau đây về thực thể yếu (Weak Entity) trong mô hình ER là đúng (chọn nhiều đáp án)?
A. Thực thể yếu không thể định danh nếu không có thực thể mạnh chủ sở hữu.
B. Thực thể yếu được biểu diễn bằng hình chữ nhật nét kép.
C. Thực thể yếu bắt buộc phải có thuộc tính khóa chính độc lập.
D. Mối quan hệ kết nối nó với thực thể mạnh chủ sở hữu là mối quan hệ xác định (Identifying relationship).
Đáp án: A, B, D
Giải thích: Thực thể yếu không tự có thuộc tính khóa (C sai). Các phát biểu A, B, D đều là các đặc tính và quy ước định nghĩa thực thể yếu trong bài học.

Câu 36. Những phát biểu nào sau đây đúng khi nói về thuộc tính đa trị (Multivalued attribute) (chọn nhiều đáp án)?
A. Một thực thể cụ thể có thể có nhiều giá trị khác nhau cho thuộc tính này.
B. Được ký hiệu bằng hình oval nét kép trong sơ đồ ERD.
C. Có thể lưu trữ trực tiếp nhiều giá trị trong một ô dữ liệu của lược đồ quan hệ mà không cần tách bảng.
D. Khi chuyển đổi sang lược đồ quan hệ, nó bắt buộc phải được tách thành một quan hệ mới để đảm bảo tính nguyên tố của thuộc tính.
Đáp án: A, B, D
Giải thích: Cột dữ liệu của mô hình quan hệ chỉ được chứa giá trị nguyên tố (atomic value) nên không được phép lưu trữ danh sách giá trị trực tiếp trong một ô (C sai).

Câu 37. Những phương án nào sau đây mô tả đúng cách xử lý thuộc tính phức hợp (Composite attribute) như `DiaChi` (gồm `SoNha`, `Duong`, `ThanhPho`) khi mapping (chọn nhiều đáp án)?
A. Loại bỏ thuộc tính cha `DiaChi`.
B. Tạo một bảng mới tên là `DiaChi`.
C. Đưa trực tiếp các thuộc tính con `SoNha`, `Duong`, `ThanhPho` vào bảng thực thể chính.
D. Giữ nguyên thuộc tính `DiaChi` và bỏ các thuộc tính con.
Đáp án: A, C
Giải thích: Quy tắc mapping thuộc tính phức hợp là phân rã nó: loại bỏ thuộc tính phức hợp cha (A đúng) và đưa trực tiếp tất cả thuộc tính con vào quan hệ chính làm cột (C đúng).

Câu 38. Những mối liên kết nào sau đây biểu thị mối quan hệ đệ quy (Recursive relationship) trong thực tế (chọn nhiều đáp án)?
A. Nhân viên giám sát nhân viên khác trong cùng một công ty.
B. Môn học yêu cầu một môn học khác làm môn học tiên quyết.
C. Khách hàng mua sản phẩm tại cửa hàng.
D. Học sinh học lớp học tương ứng.
Đáp án: A, B
Giải thích:
- A kết nối thực thể `NhanVien` với chính nó.
- B kết nối thực thể `MonHoc` với chính nó.
- C và D là các mối quan hệ thông thường giữa các thực thể khác nhau.

Câu 39. Khi thực hiện mapping mối quan hệ nhiều-nhiều (N-M) giữa hai bảng $A$ và $B$ sang lược đồ quan hệ, bảng trung gian được tạo ra sẽ có các đặc điểm nào (chọn nhiều đáp án)?
A. Có khóa chính là sự kết hợp khóa chính của cả bảng $A$ và bảng $B$.
B. Chứa các khóa ngoại trỏ về khóa chính của bảng $A$ và bảng $B$.
C. Chỉ chứa duy nhất một cột khóa chính tự tăng.
D. Có thể chứa thêm các thuộc tính riêng của mối quan hệ (ví dụ: số lượng, ngày tạo).
Đáp án: A, B, D
Giải thích: Bảng trung gian chuyển đổi từ mối quan hệ N-M có khóa chính phức hợp gồm khóa chính của 2 bảng tham gia (A đúng), các khóa này đồng thời là khóa ngoại (B đúng), và bảng này chứa các thuộc tính mô tả mối quan hệ (D đúng).

Câu 40. Những phát biểu nào sau đây mô tả đúng về thuộc tính dẫn xuất (Derived attribute) (chọn nhiều đáp án)?
A. Là thuộc tính có giá trị được tính toán từ các thuộc tính khác.
B. Ký hiệu bằng hình oval nét đứt (dashed oval) trong sơ đồ ERD.
C. Bắt buộc phải lưu trữ vật lý trong bảng của lược đồ quan hệ để tối ưu truy vấn.
D. Được loại bỏ khi ánh xạ sang lược đồ quan hệ vật lý.
Đáp án: A, B, D
Giải thích: Thuộc tính dẫn xuất không được lưu trữ vật lý nhằm tránh dư thừa dữ liệu và lỗi không đồng bộ dữ liệu (C sai). Nó được tính toán động và bị loại bỏ khi mapping (A, B, D đúng).

---

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 41 ĐẾN 50

Câu 41. Trong sơ đồ ERD, tập thực thể yếu được ký hiệu bằng hình chữ nhật nét _____.
Đáp án: kép
Giải thích: Quy ước vẽ sơ đồ ERD yêu cầu sử dụng hình chữ nhật nét kép (double rectangle) cho thực thể yếu.

Câu 42. Một thuộc tính có thể được chia nhỏ thành các thuộc tính con có ý nghĩa độc lập được gọi là thuộc tính _____.
Đáp án: phức hợp
Giải thích: Thuộc tính phức hợp (Composite attribute) là thuộc tính gồm nhiều thuộc tính con tạo thành.

Câu 43. Thuộc tính tuổi (`age`) được tính từ ngày sinh (`dob`) là một ví dụ tiêu biểu về thuộc tính _____.
Đáp án: dẫn xuất
Giải thích: Tuổi được tính toán từ thuộc tính ngày sinh nên được gọi là thuộc tính dẫn xuất (Derived attribute).

Câu 44. Trong sơ đồ ERD, thuộc tính đa trị được ký hiệu bằng hình oval nét _____.
Đáp án: kép
Giải thích: Thuộc tính đa trị (Multivalued attribute) được ký hiệu bằng hình oval nét kép (Double oval).

Câu 45. Mối quan hệ liên kết giữa thực thể yếu và thực thể mạnh chủ sở hữu của nó được gọi là mối quan hệ _____.
Đáp án: xác định
Giải thích: Mối quan hệ xác định (Identifying relationship) gắn kết thực thể yếu vào thực thể chủ sở hữu để định danh.

Câu 46. Khi mapping mối quan hệ nhiều-nhiều (N-M) sang lược đồ quan hệ, ta bắt buộc phải tạo thêm một _____ mới để lưu trữ mối liên kết.
Đáp án: quan hệ
Giải thích: Ta bắt buộc phải tạo một quan hệ (bảng trung gian) mới chứa khóa chính của hai thực thể tham gia.

Câu 47. Trong thiết kế lược đồ quan hệ vật lý, thuộc tính _____ hoàn toàn bị loại bỏ và không được tạo cột để tránh dư thừa dữ liệu.
Đáp án: dẫn xuất
Giải thích: Thuộc tính dẫn xuất (Derived attribute) bị loại bỏ khi chuyển đổi sang lược đồ quan hệ.

Câu 48. Một mối quan hệ mà trong đó các thực thể tham gia thuộc cùng một tập thực thể được gọi là mối quan hệ _____.
Đáp án: đệ quy
Giải thích: Mối quan hệ đệ quy (Recursive relationship) là mối quan hệ tự nối về chính tập thực thể đó.

Câu 49. Khi ánh xạ thuộc tính đa trị sang một bảng riêng biệt, khóa chính của bảng mới này là sự _____ của thuộc tính đa trị đó và khóa chính của thực thể chủ sở hữu.
Đáp án: kết hợp
Giải thích: Khóa chính của bảng thuộc tính đa trị là tổ hợp (sự kết hợp) của khóa ngoại trỏ về bảng chủ và thuộc tính đa trị đó.

Câu 50. Trong biểu diễn lược đồ quan hệ kết quả từ việc mapping, các thuộc tính khóa ngoại được ký hiệu bằng cách viết _____.
Đáp án: in nghiêng
Giải thích: Quy ước viết lược đồ quan hệ yêu cầu in nghiêng (italic) đối với các thuộc tính khóa ngoại để phân biệt với khóa chính (gạch chân).

---

## ĐỢT 2: MỨC ĐỘ THÔNG HIỂU (CÂU 51 ĐẾN 100)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 51 ĐẾN 80

Câu 51. Bản chất sự khác biệt giữa thuộc tính đa trị (multivalued) và thuộc tính phức hợp (composite) trong mô hình ER là gì?
A. Thuộc tính đa trị lưu trữ nhiều giá trị độc lập của cùng một đặc đặc trưng, còn thuộc tính phức hợp gồm nhiều thuộc tính con có nghĩa cấu thành nên một đặc trưng.
B. Thuộc tính đa trị có thể được chia nhỏ thành các thuộc tính con, còn thuộc tính phức hợp thì không thể.
C. Thuộc tính phức hợp ký hiệu bằng nét đứt, còn thuộc tính đa trị ký hiệu bằng nét liền gạch chân.
D. Thuộc tính đa trị bị loại bỏ khi chuyển sang quan hệ, còn thuộc tính phức hợp được giữ lại nguyên vẹn.
Đáp án: A
Giải thích: Thuộc tính đa trị nhận nhiều giá trị (ví dụ: 1 người có nhiều số điện thoại), còn thuộc tính phức hợp gồm các thuộc tính con cấu thành (ví dụ: địa chỉ gồm số nhà, đường, quận).

Câu 52. Tại sao một thực thể yếu (Weak Entity) bắt buộc phải đi kèm với một thực thể chủ sở hữu (Owner Entity) trong thiết kế ERD?
A. Để hệ thống tự động tăng giá trị của thuộc tính đa trị.
B. Vì thực thể yếu không có thuộc tính khóa riêng của mình, bắt buộc phải mượn khóa chính của thực thể chủ để tạo lập định danh duy nhất.
C. Để tăng số lượng thuộc tính phức hợp trong bảng con.
D. Vì thực thể yếu không được tham gia vào các mối quan hệ nhiều-nhiều.
Đáp án: B
Giải thích: Thực thể yếu không có thuộc tính khóa riêng (chỉ có khóa bộ phận) nên không thể xác định duy nhất nếu không kết hợp với khóa chính của thực thể chủ sở hữu.

Câu 53. Ý nghĩa thực tế của mối quan hệ đệ quy (recursive relationship) trong cơ sở dữ liệu là gì?
A. Biểu diễn liên kết giữa hai thực thể thuộc hai lớp hoàn toàn khác biệt.
B. Biểu diễn mối liên kết logic giữa các đối tượng trong cùng một tập thực thể nhưng đảm nhận các vai trò (roles) khác nhau.
C. Cho phép xóa toàn bộ dữ liệu của bảng con khi bảng cha bị cập nhật.
D. Tạo ra một bảng trung gian tự động tăng khóa chính.
Đáp án: B
Giải thích: Mối quan hệ đệ quy biểu diễn sự liên kết giữa các thực thể trong cùng một tập thực thể (ví dụ: nhân viên quản lý nhân viên cấp dưới).

Câu 54. So sánh hai cách tiếp cận thiết kế cơ sở dữ liệu, ưu điểm lớn nhất của cách tiếp cận Top-down (sử dụng mô hình ER) so với Bottom-up (Chuẩn hóa) là gì?
A. Top-down cho phép định nghĩa các kiểu dữ liệu vật lý chính xác hơn.
B. Top-down giúp nắm bắt toàn diện cấu trúc logic và các ràng buộc nghiệp vụ ở mức khái niệm từ góc nhìn thực tế trước khi đi vào chi tiết kỹ thuật.
C. Top-down luôn tạo ra ít bảng dữ liệu hơn Bottom-up.
D. Top-down loại bỏ hoàn toàn các thuộc tính đa trị một cách tự động.
Đáp án: B
Giải thích: Tiếp cận Top-down đi từ bức tranh tổng thể thế giới thực (ERD) giúp người thiết kế dễ dàng trao đổi với khách hàng và nắm bắt nghiệp vụ trước khi mapping chi tiết, ngược lại với Bottom-up đi từ danh sách thuộc tính thô.

Câu 55. Khi ánh xạ mối quan hệ một-nhiều (1-N) sang lược đồ quan hệ, tại sao ta thường đưa khóa chính bên phía 1 sang làm khóa ngoại bên phía N mà không làm ngược lại?
A. Vì nếu đưa khóa chính bên N sang bên 1, cột khóa ngoại đó sẽ chứa nhiều giá trị (đa trị) hoặc vi phạm tính nguyên tố của thuộc tính do một thực thể phía 1 liên kết với nhiều thực thể phía N.
B. Vì bên phía N luôn có số lượng thực thể ít hơn bên phía 1.
C. Vì hệ quản trị CSDL cấm đặt khóa ngoại tại bảng phía bên 1.
D. Vì cách làm này giúp loại bỏ thuộc tính dẫn xuất tốt hơn.
Đáp án: A
Giải thích: Một thực thể bên 1 liên kết với nhiều thực thể bên N. If đặt khóa ngoại ở bên 1, ô đó phải chứa danh sách các khóa của bên N (vi phạm thuộc tính nguyên tố) hoặc lặp dòng (vi phạm khóa chính). Đặt khóa ngoại ở bên N là tối ưu vì mỗi thực thể bên N chỉ liên kết với tối đa một thực thể bên 1.

Câu 56. Tại sao mối quan hệ nhiều-nhiều (N-M) giữa hai tập thực thể bắt buộc phải chuyển đổi thành một quan hệ (bảng trung gian) mới?
A. Để hệ quản trị CSDL có thể tự động gạch chân khóa ngoại.
B. Vì không thể đặt khóa ngoại ở bảng này trỏ đến bảng kia mà không gây ra giá trị đa trị (lưu danh sách khóa) hoặc trùng lặp dữ liệu nghiêm trọng ở cả hai bên.
C. Để chuyển đổi thuộc tính phức hợp thành thuộc tính dẫn xuất.
D. Để đảm bảo thuộc tính khóa chính của hai bảng ban đầu không nhận giá trị NULL.
Đáp án: B
Giải thích: Do quan hệ là nhiều-nhiều, việc đưa khóa ngoại vào bất kỳ bảng nào trong hai bảng ban đầu đều dẫn đến việc một ô phải lưu nhiều giá trị hoặc lặp dòng dữ liệu, vi phạm quy tắc mô hình quan hệ phẳng. Bảng trung gian giải quyết việc này bằng cách tách thành hai quan hệ 1-N.

Câu 57. Trong mối quan hệ một-một (1-1), nếu thực thể A tham gia toàn bộ (Total participation) và thực thể B tham gia bộ phận (Partial participation), tại sao ta nên đặt khóa ngoại ở bảng A?
A. Vì đặt ở bảng A sẽ giúp giảm số lượng thuộc tính dẫn xuất của bảng B.
B. Vì mọi thực thể A đều liên kết với một thực thể B, do đó cột khóa ngoại trong bảng A sẽ không bị nhận giá trị `NULL`, tối ưu lưu trữ và truy vấn.
C. Vì bảng A có khóa chính ngắn hơn bảng B.
D. Vì thực thể A là thực thể yếu của thực thể B.
Đáp án: B
Giải thích: Sự tham gia toàn bộ của A có nghĩa là mọi dòng trong bảng A đều có liên kết với B. Đặt khóa ngoại ở bảng A giúp đảm bảo cột khóa ngoại này luôn có giá trị (không chứa NULL), tránh lãng phí tài nguyên lưu trữ.

Câu 58. Tại sao thuộc tính dẫn xuất (derived attribute) như `Tuoi` không nên được ánh xạ thành một cột lưu trữ vật lý trong bảng của lược đồ quan hệ?
A. Vì thuộc tính dẫn xuất có dung lượng lưu trữ lớn hơn thuộc tính lưu trữ.
B. Vì giá trị của nó thay đổi theo thời gian và việc lưu trữ cố định sẽ gây ra lỗi không đồng bộ (dữ liệu bị cũ/sai lệch) so với thuộc tính nguồn (`NgaySinh`).
C. Vì ngôn ngữ SQL không hỗ trợ kiểu dữ liệu cho thuộc tính dẫn xuất.
D. Vì thuộc tính dẫn xuất bắt buộc phải là khóa chính của một bảng khác.
Đáp án: B
Giải thích: Tuổi thay đổi theo thời gian thực. Nếu lưu trữ cố định trên đĩa, dữ liệu sẽ bị lỗi thời và không khớp với ngày sinh khi thời gian trôi qua. Ta nên tính toán động qua câu lệnh truy vấn.

Câu 59. Vai trò của thuộc tính khóa bộ phận (discriminator hoặc partial key) trong tập thực thể yếu là gì?
A. Dùng để làm khóa ngoại trỏ đến thực thể mạnh.
B. Kết hợp với khóa chính của thực thể mạnh chủ sở hữu nhằm phân biệt các thực thể yếu thuộc cùng một thực thể chủ.
C. Định danh duy nhất cho toàn bộ các thực thể yếu trong cơ sở dữ liệu mà không cần thực thể chủ.
D. Dùng để tính toán các thuộc tính dẫn xuất.
Đáp án: B
Giải thích: Khóa bộ phận (Discriminator) không thể định danh toàn cục, nhưng giúp phân biệt các thực thể yếu trong phạm vi cùng liên kết với một thực thể chủ sở hữu (ví dụ: phân biệt các con của cùng một nhân viên).

Câu 60. Khi thuộc tính đa trị `phone` của thực thể `NhanVien(MaNV)` được ánh xạ sang một bảng riêng `NV_Phone(MaNV, Phone)`, cột `MaNV` trong bảng mới đóng vai trò gì?
A. Khóa chính độc lập của bảng `NV_Phone`.
B. Khóa ngoại tham chiếu đến `NhanVien(MaNV)` và đồng thời là một phần của khóa chính phức hợp trong bảng `NV_Phone`.
C. Thuộc tính dẫn xuất không thể nhận giá trị NULL.
D. Khóa thay thế của bảng `NhanVien`.
Đáp án: B
Giải thích: `MaNV` ở bảng mới đóng vai trò là khóa ngoại tham chiếu về bảng cha `NhanVien` để giữ liên kết, đồng thời tổ hợp `{MaNV, Phone}` làm khóa chính để đảm bảo tính duy nhất của số điện thoại của nhân viên đó.

Câu 61. Tại sao cách tiếp cận thiết kế Bottom-up (Phụ thuộc hàm và Chuẩn hóa) lại khó áp dụng trực tiếp cho các hệ thống phần mềm lớn ngay từ ban đầu?
A. Vì chuẩn hóa dữ liệu sẽ tạo ra quá nhiều khóa ngoại đệ quy.
B. Vì rất khó để thu thập và liệt kê đầy đủ tất cả các thuộc tính của một hệ thống lớn ngay từ đầu, và việc tìm phụ thuộc hàm trên hàng ngàn thuộc tính là cực kỳ phức tạp.
C. Vì cách tiếp cận này yêu cầu vẽ sơ đồ ERD quá phức tạp.
D. Vì các dạng chuẩn không áp dụng được cho kiểu dữ liệu chuỗi ký tự.
Đáp án: B
Giải thích: Bottom-up yêu cầu có một danh sách thuộc tính đầy đủ trước để phân tích phụ thuộc hàm. Với hệ thống lớn, việc này là không khả thi và quá tải về mặt logic toán học.

Câu 62. Trong mối quan hệ đệ quy, việc gán tên vai trò (Roles) cho các đường liên kết nhằm mục đích gì?
A. Để phân biệt ý nghĩa logic và nhiệm vụ của cùng một tập thực thể khi tham gia vào các đầu của mối liên kết đệ quy.
B. Để hệ quản trị CSDL biết cột nào được gạch dưới.
C. Để chuyển đổi thực thể đó thành thực thể yếu.
D. Để loại bỏ các giá trị NULL ở khóa ngoại.
Đáp án: A
Giải thích: Vì mối quan hệ đệ quy kết nối một tập thực thể với chính nó, các đường nối cần mang tên vai trò (ví dụ: "Người quản lý" và "Cấp dưới") để phân biệt chức năng logic của từng đầu nối.

Câu 63. Khái niệm "Conceptual existence" (Sự tồn tại khái niệm) của thực thể được hiểu là gì?
A. Thực thể có thể nhìn thấy, sờ thấy được trong thế giới vật lý.
B. Thực thể tồn tại như một khái niệm logic hoặc một cấu trúc tổ chức trong nghiệp vụ mà không có dạng vật lý.
C. Thực thể chỉ tồn tại tạm thời trong bộ nhớ RAM khi chạy chương trình.
D. Thực thể không có bất kỳ thuộc tính nào.
Đáp án: B
Giải thích: Thực thể khái niệm (conceptual existence) tồn tại dưới dạng thông tin phi vật lý như một công ty, một phòng ban, một khóa học, trái ngược với thực thể vật lý (physical) như ô tô, con người.

Câu 64. Bản số mối quan hệ (Cardinality ratio) 1-N giữa hai tập thực thể A và B biểu thị quy tắc nào?
A. Một thực thể A liên kết với duy nhất một thực thể B.
B. Một thực thể A có thể liên kết với nhiều thực thể B, nhưng một thực thể B chỉ liên kết với tối đa một thực thể A.
C. Nhiều thực thể A liên kết với nhiều thực thể B.
D. Thực thể A và B không có liên kết nào.
Đáp án: B
Giải thích: Liên kết 1-N (một - nhiều) quy định một đối tượng A (phía 1) liên kết với nhiều đối tượng B (phía N), còn mỗi đối tượng B chỉ thuộc về hoặc liên kết với tối đa một đối tượng A.

Câu 65. Tại sao thuộc tính phức hợp cha bị loại bỏ khi mapping sơ đồ ERD sang lược đồ quan hệ?
A. Vì nó chiếm quá nhiều dung lượng bộ nhớ.
B. Để làm phẳng cấu trúc dữ liệu, đưa các thuộc tính con trực tiếp vào bảng nhằm đảm bảo các thuộc tính trong mô hình quan hệ đều là đơn và nguyên tố.
C. Vì hệ quản trị CSDL không hỗ trợ lưu trữ khóa ngoại.
D. Vì thuộc tính phức hợp cha luôn nhận giá trị NULL.
Đáp án: B
Giải thích: Mô hình quan hệ chỉ chấp nhận các thuộc tính nguyên tố. Vì thế thuộc tính phức hợp được phân rã thành các cột con trực tiếp, thuộc tính phức hợp cha chỉ mang ý nghĩa nhóm logic trên ERD nên bị loại bỏ.

Câu 66. Khi ta thực hiện xóa một dòng trong bảng cha (thực thể mạnh chủ sở hữu), điều gì xảy ra với các dòng tương ứng ở bảng con (thực thể yếu)?
A. Các dòng ở bảng con vẫn giữ nguyên và cột khóa ngoại nhận giá trị NULL.
B. Các dòng ở bảng con bắt buộc phải bị xóa theo (ON DELETE CASCADE) vì thực thể yếu không thể tồn tại độc lập mà không có thực thể chủ định danh.
C. Hệ thống tự động chuyển các dòng con sang một thực thể mạnh khác.
D. Không có thay đổi nào xảy ra ở cả hai bảng.
Đáp án: B
Giải thích: Thực thể yếu tồn tại phụ thuộc hoàn toàn vào thực thể chủ. Nếu thực thể chủ bị xóa, thực thể yếu mất đi gốc định danh của mình, do đó hành vi mặc định bắt buộc là xóa lan truyền (CASCADE).

Câu 67. Tại sao mối quan hệ xác định (Identifying Relationship) kết nối thực thể yếu với thực thể chủ lại được ký hiệu bằng hình thoi nét kép?
A. Để biểu thị đây là mối quan hệ có bản số nhiều-nhiều.
B. Để nhấn mạnh mối quan hệ phụ thuộc tồn tại và định danh của thực thể yếu đối với thực thể mạnh chủ sở hữu của nó.
C. Để hệ quản trị CSDL tự động gán kiểu dữ liệu số cho khóa ngoại.
D. Để cho biết mối quan hệ này chứa thuộc tính đa trị.
Đáp án: B
Giải thích: Ký hiệu thoi nét kép (Identifying Relationship) dùng để chỉ ra mối quan hệ phụ thuộc tồn tại và định danh của thực thể yếu đối với thực thể mạnh chủ sở hữu của nó.

Câu 68. Sự khác biệt cốt lõi giữa "Tập thực thể" (Entity Set) và "Thực thể" (Entity) cụ thể là gì?
A. Tập thực thể là khái niệm vật lý, còn thực thể là khái niệm logic.
B. Tập thực thể là lớp/tập hợp định nghĩa cấu trúc chung, còn thực thể là một đối tượng dữ liệu cụ thể (thể hiện) trong tập hợp đó.
C. Tập thực thể không có thuộc tính khóa, còn thực thể thì có.
D. Thực thể chứa nhiều tập thực thể con bên trong.
Đáp án: B
Giải thích: Tập thực thể (Entity set) giống như một Class/Bảng định nghĩa cấu trúc, còn thực thể (Entity) là một đối tượng/bản ghi cụ thể trong lớp đó (ví dụ: tập thực thể `SinhVien` chứa thực thể sinh viên `Nguyen Van A`).

Câu 69. Tại sao trong sơ đồ ERD, thuộc tính khóa chính lại được ký hiệu bằng cách gạch chân tên thuộc tính đó?
A. Để biểu thị thuộc tính đó là thuộc tính dẫn xuất.
B. Để người thiết kế và lập trình viên nhận diện ngay thuộc tính định danh duy nhất của tập thực thể đó khi ánh xạ bảng.
C. Để cấm thuộc tính đó không được nhận giá trị là chuỗi ký tự.
D. Để biểu thị mối quan hệ đệ quy.
Đáp án: B
Giải thích: Quy ước gạch chân tên thuộc tính trong hình oval giúp nhận diện trực quan thuộc tính đóng vai trò làm khóa định danh duy nhất (Primary Key).

Câu 70. Trong mối quan hệ đệ quy 1-N (nhân viên quản lý nhân viên), thuộc tính khóa ngoại trong quan hệ kết quả sẽ tham chiếu đến đâu?
A. Tham chiếu đến khóa chính của một bảng khác.
B. Tham chiếu đến chính khóa chính của cùng bảng đó.
C. Không tham chiếu đến đâu cả.
D. Tham chiếu đến thuộc tính dẫn xuất của bảng.
Đáp án: B
Giải thích: Bảng tự tham chiếu (Self-referencing table). Khóa ngoại (ví dụ: `MaNguoiQL`) sẽ tham chiếu ngược về khóa chính (ví dụ: `MaNV`) của chính bảng `NhanVien` đó.

Câu 71. Khi mapping mối quan hệ 1-1, nếu ta không muốn đặt khóa ngoại ở một trong hai bảng (để tránh sửa đổi cấu trúc bảng cũ), ta có thể giải quyết thế nào?
A. Chuyển một bảng thành thực thể yếu.
B. Tạo một quan hệ mới (bảng trung gian) chứa khóa chính của cả hai thực thể tham gia.
C. Gộp toàn bộ thuộc tính của hai bảng thành thuộc tính đa trị.
D. Loại bỏ hoàn toàn mối quan hệ.
Đáp án: B
Giải thích: Tạo bảng liên kết trung gian là phương án thứ hai khi mapping quan hệ 1-1 hoặc 1-N, giúp giữ nguyên cấu trúc hai bảng ban đầu độc lập, tuy nhiên nhược điểm là làm tăng số lượng bảng và phép nối (JOIN) khi truy vấn thông tin liên kết.

Câu 72. Sự tương đồng giữa "Value Domain" (Miền giá trị) của thuộc tính trong mô hình ER và cấu trúc trong cơ sở dữ liệu quan hệ là gì?
A. Tương đương với các dòng dữ liệu trong bảng.
B. Tương đương với định nghĩa kiểu dữ liệu (data types) và các ràng buộc kiểm tra (CHECK constraints) của cột.
C. Tương đương với các chỉ mục của bảng.
D. Tương đương với định nghĩa khóa chính.
Đáp án: B
Giải thích: Miền giá trị xác định các giá trị hợp lệ mà thuộc tính nhận, tương đương với kiểu dữ liệu (INT, VARCHAR...) và các ràng buộc dữ liệu đầu vào trong SQL.

Câu 73. Điều kiện cần để thực thể yếu A và thực thể yếu B có mối liên kết xác định chéo nhau là gì?
A. Chúng phải có chung một thực thể mạnh chủ sở hữu.
B. Chúng phải có chung thuộc tính dẫn xuất.
C. Chúng không được phép có thuộc tính đơn nào.
D. Hệ CSDL quan hệ cấm hoàn toàn liên kết chéo giữa hai thực thể yếu.
Đáp án: A
Giải thích: Một thực thể yếu chỉ có thể liên kết nếu chúng được định danh gián tiếp thông qua việc chia sẻ chung thực thể mạnh chủ sở hữu để cấu thành khóa chính.

Câu 74. Tại sao trong quy trình thiết kế Top-down, việc vẽ sơ đồ ERD lại được thực hiện trước khi tạo bảng bằng lệnh SQL?
A. Để hệ quản trị CSDL chạy nhanh hơn.
B. Để có một thiết kế mức khái niệm độc lập với hệ quản trị CSDL cụ thể, giúp dễ hiểu, dễ sửa đổi cấu trúc nghiệp vụ trước khi cài đặt vật lý.
C. Vì sơ đồ ERD là bắt buộc để hệ thống tạo chỉ mục tự động.
D. Để tránh phải sử dụng các kiểu dữ liệu ngày tháng.
Đáp án: B
Giải thích: Mô hình ERD là mô hình dữ liệu mức khái niệm (Conceptual data model). Nó độc lập với hệ quản trị CSDL (Oracle, SQL Server, MySQL), giúp tập trung vào logic nghiệp vụ của khách hàng trước khi bị ràng buộc bởi cú pháp hệ thống cụ thể.

Câu 75. Một mối quan hệ đệ quy nhiều-nhiều (N-M) (ví dụ: môn học tiên quyết, một môn học có thể có nhiều môn tiên quyết, và bản thân nó có thể là môn tiên quyết của nhiều môn khác) khi chuyển đổi sang lược đồ quan hệ sẽ tạo ra bao nhiêu bảng?
A. 1 bảng duy nhất.
B. 2 bảng (bảng thực thể chính và bảng liên kết đệ quy).
C. 3 bảng.
D. Không tạo ra bảng nào.
Đáp án: B
Giải thích:
- 1 bảng cho thực thể mạnh `MonHoc`.
- 1 bảng trung gian biểu diễn mối quan hệ N-M đệ quy `MonHoc_TienQuet(MaMonHoc, MaMonTienQuet)` chứa 2 khóa ngoại đều trỏ về `MonHoc(MaMonHoc)`.

Câu 76. Tại sao thuộc tính đơn trị (Single-valued) lại là loại thuộc tính phổ biến nhất trong thiết kế CSDL?
A. Vì nó chiếm ít không gian bộ nhớ nhất.
B. Vì nó biểu diễn các thuộc tính đơn giản, trực quan và khớp trực tiếp với cấu trúc cột dữ liệu trong các hệ quản trị CSDL quan hệ thông thường.
C. Vì nó cấm sử dụng các giá trị NULL.
D. Vì nó tự động làm khóa chính của bảng.
Đáp án: B
Giải thích: Phần lớn các đặc trưng của đối tượng đều là đơn trị (ví dụ: tên, ngày sinh, mã số). Thuộc tính đơn trị rất dễ chuyển đổi trực tiếp thành cột dữ liệu phẳng mà không cần xử lý phân rã hay tách bảng phức tạp.

Câu 77. Bản chất của mối quan hệ xác định (Identifying Relationship) đối với vòng đời của thực thể yếu là gì?
A. Khi thực thể yếu bị xóa, thực thể mạnh chủ sở hữu cũng bị xóa theo.
B. Thực thể yếu không thể tồn tại hoặc được tạo mới nếu không chỉ ra thực thể mạnh chủ sở hữu tương ứng để liên kết.
C. Nó cho phép thực thể yếu có khóa chính riêng.
D. Nó biến thực thể yếu thành thuộc tính dẫn xuất.
Đáp án: B
Giải thích: Mối quan hệ xác định thiết lập sự phụ thuộc sinh tồn. Thực thể yếu chỉ được tạo ra và có ý nghĩa khi gắn liền với một dòng của thực thể mạnh chủ sở hữu.

Câu 78. Thế nào là "Physical existence" (Sự tồn tại vật lý) của thực thể?
A. Thực thể tồn tại dưới dạng một khái niệm trừu tượng.
B. Thực thể là một đối tượng cụ thể có thể sờ, nhìn thấy trong thế giới thực (ví dụ: con người, ô tô, nhà cửa).
C. Thực thể chỉ là một câu lệnh SQL được lưu trên đĩa.
D. Thực thể không chứa bất kỳ khóa ngoại nào.
Đáp án: B
Giải thích: Thực thể vật lý (physical existence) là các đối tượng hữu hình như một nhân viên, một khách hàng, một chiếc xe, trái ngược với thực thể khái niệm (conceptual) vô hình như một vị trí công việc, một phòng ban.

Câu 79. Khi chuyển đổi ERD sang quan hệ, tại sao thuộc tính khóa của thực thể mạnh được chọn làm khóa chính cho quan hệ?
A. Vì thuộc tính khóa của thực thể mạnh được định nghĩa là có tính duy nhất toàn cục và khác NULL cho mọi thực thể, hoàn toàn thỏa mãn các điều kiện của khóa chính trong mô hình quan hệ.
B. Vì thuộc tính khóa bắt buộc phải là số nguyên tăng tự động.
C. Để hệ thống tự động loại bỏ các thuộc tính phức hợp.
D. Vì thuộc tính khóa có kiểu dữ liệu đặc biệt.
Đáp án: A
Giải thích: Khóa của tập thực thể mạnh có tính chất định danh duy nhất cho từng đối tượng trong tập thực thể, do đó khi ánh xạ thành bảng, thuộc tính này tự nhiên đảm nhận vai trò khóa chính để duy trì tính duy nhất của dòng.

Câu 80. Khi mapping mối quan hệ 1-N, nếu ta chọn phương án tạo bảng riêng (bảng liên kết) thay vì thêm khóa ngoại, nhược điểm lớn nhất của phương án này là gì?
A. Làm giảm tính nhất quán dữ liệu.
B. Làm tăng số lượng bảng trong cơ sở dữ liệu và yêu cầu thêm các phép nối (JOIN) khi truy vấn, làm giảm hiệu năng hệ thống.
C. Gây ra vi phạm ràng buộc miền giá trị.
D. Bắt buộc các thuộc tính khác phải nhận giá trị NULL.
Đáp án: B
Giải thích: Tạo thêm bảng liên kết cho quan hệ 1-N là hoàn toàn hợp lệ về mặt logic, nhưng sẽ làm phình to số lượng bảng và buộc hệ thống phải thực hiện phép JOIN phức tạp hơn khi truy vấn thông tin liên kết, thay vì chỉ cần truy vấn một bảng có chứa khóa ngoại.

---

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 81 ĐẾN 90

Câu 81. Những phát biểu nào sau đây đúng khi phân biệt thuộc tính đơn (simple) và thuộc tính phức hợp (composite) (chọn nhiều đáp án)?
A. Thuộc tính đơn không thể chia nhỏ, thuộc tính phức hợp gồm nhiều thuộc tính con.
B. Thuộc tính phức hợp được giữ nguyên tên thuộc tính cha làm cột khi chuyển sang lược đồ quan hệ.
C. Việc phân rã thuộc tính phức hợp khi mapping giúp đảm bảo thuộc tính quan hệ đạt tính chất nguyên tố (atomic).
D. Thuộc tính phức hợp được ký hiệu bằng hình oval nét đứt trong sơ đồ ERD.
Đáp án: A, C
Giải thích:
- B sai vì thuộc tính phức hợp cha bị loại bỏ khi mapping.
- D sai vì oval nét đứt là ký hiệu của thuộc tính dẫn xuất.
- A và C phản ánh chính xác định nghĩa và mục đích xử lý thuộc tính đơn/phức hợp.

Câu 82. Tại sao thực thể yếu (Weak Entity) bắt buộc phải đi kèm với một mối quan hệ xác định (Identifying Relationship) (chọn nhiều đáp án)?
A. Vì thực thể yếu không có thuộc tính khóa riêng để định danh độc lập.
B. Để mượn khóa chính của thực thể mạnh chủ sở hữu tham gia vào khóa chính của mình thông qua mối quan hệ đó.
C. Để đảm bảo tính phụ thuộc sinh tồn (khi xóa thực thể chủ, thực thể yếu bị xóa theo).
D. Để chuyển các thuộc tính đa trị của thực thể yếu sang thực thể mạnh.
Đáp án: A, B, C
Giải thích: Thực thể yếu không có khóa riêng (A đúng), cần mối quan hệ xác định để lấy khóa chủ làm một phần khóa chính của mình (B đúng), và duy trì quan hệ sinh tồn (C đúng). Câu D không liên quan đến vai trò mối quan hệ xác định.

Câu 83. So sánh hai cách tiếp cận thiết kế cơ sở dữ liệu Top-down và Bottom-up, những nhận định nào sau đây là đúng (chọn nhiều đáp án)?
A. Top-down (ERD) đi từ mức khái niệm khái quát xuống chi tiết vật lý, thích hợp cho hệ thống lớn.
B. Bottom-up (Chuẩn hóa) đi từ thuộc tính chi tiết lên cấu trúc bảng, thích hợp cho hệ thống nhỏ hoặc khi đã có sẵn danh sách dữ liệu thô.
C. Top-down luôn tạo ra các quan hệ chuẩn hóa tốt hơn Bottom-up.
D. Cả hai phương pháp bổ trợ cho nhau: thiết kế sơ bộ bằng Top-down, sau đó kiểm tra và tối ưu cấu trúc bảng bằng Bottom-up.
Đáp án: A, B, D
Giải thích: Top-down không tự động tạo ra bảng chuẩn hóa tốt hơn (C sai), ta vẫn cần chuẩn hóa ở bước sau. A, B và D mô tả đúng ưu nhược điểm và sự kết hợp của hai phương pháp thiết kế này.

Câu 84. Khi mapping mối quan hệ nhiều-nhiều (N-M) từ ERD sang lược đồ quan hệ, tại sao khóa chính của bảng trung gian phải chứa khóa chính của cả hai bảng tham gia (chọn nhiều đáp án)?
A. Để đảm bảo tính định danh duy nhất của mỗi dòng liên kết giữa hai thực thể.
B. Để làm khóa ngoại tham chiếu ngược về hai bảng thực thể ban đầu nhằm duy trì toàn vẹn tham chiếu.
C. Để cấm người dùng cập nhật thuộc tính dẫn xuất của hai bên.
D. Để biến bảng trung gian thành thực thể yếu.
Đáp án: A, B
Giải thích: Tổ hợp 2 khóa chính đóng vai trò định danh duy nhất cho dòng liên kết (A đúng) và đồng thời là các khóa ngoại trỏ về 2 bảng cha để bảo đảm ràng buộc tham chiếu (B đúng). C và D sai logic.

Câu 85. Những đặc trưng nào sau đây của mối quan hệ đệ quy (recursive relationship) cần lưu ý khi thực hiện chuyển đổi sang lược đồ quan hệ (chọn nhiều đáp án)?
A. Quan hệ đệ quy 1-N chỉ cần dùng một cột khóa ngoại tự tham chiếu trong bảng thực thể đó.
B. Quan hệ đệ quy N-M bắt buộc phải tạo một bảng trung gian riêng chứa 2 khóa ngoại cùng trỏ về một bảng cha.
C. Cột khóa ngoại biểu diễn liên kết đệ quy bắt buộc phải cho phép nhận giá trị `NULL` (nếu không sẽ bị lỗi bế tắc dữ liệu, không thể chèn dòng đầu tiên).
D. Quan hệ đệ quy bắt buộc phải gộp hai bảng thực thể khác nhau thành một.
Đáp án: A, B, C
Giải thích:
- A đúng: dùng 1 cột khóa ngoại tự tham chiếu (ví dụ: `MaNguoiQL` trỏ về `MaNV`).
- B đúng: quan hệ N-M đệ quy cần bảng trung gian (ví dụ: `MonHocTienQuet`).
- C đúng: cột khóa ngoại đệ quy phải nhận NULL để dòng đầu tiên (hoặc cấp cao nhất) có thể được chèn vào bảng mà không bị báo lỗi khóa ngoại mất gốc.
- D sai vì đệ quy chỉ xảy ra trên 1 thực thể.

Câu 86. Về thuộc tính đa trị (multivalued attribute), những hành vi nào sau đây vi phạm quy tắc thiết kế lược đồ quan hệ phẳng (chọn nhiều đáp án)?
A. Lưu trữ danh sách các giá trị phân tách bằng dấu phẩy trong một cột duy nhất.
B. Tạo nhiều cột cố định (ví dụ: `phone1`, `phone2`, `phone3`) trong bảng chính.
C. Tách thuộc tính đa trị sang một bảng riêng gồm khóa ngoại và thuộc tính đó.
D. Chuyển đổi thuộc tính đa trị thành một thực thể yếu.
Đáp án: A, B
Giải thích:
- A vi phạm thuộc tính nguyên tố (atomic value) của mô hình quan hệ phẳng.
- B là cách làm tồi vì giới hạn số lượng giá trị tối đa và gây lãng phí khoảng trống (nhiều ô NULL) nếu thực thể chỉ có 1 số điện thoại.
- C và D là các cách thiết kế chuẩn hóa và hợp lệ.

Câu 87. Những yếu tố nào giúp xác định một mối quan hệ trong ERD là mối quan hệ xác định (Identifying Relationship) (chọn nhiều đáp án)?
A. Mối quan hệ đó kết nối giữa một tập thực thể yếu và một tập thực thể mạnh (chủ sở hữu).
B. Nó được ký hiệu bằng hình thoi nét kép.
C. Nó là mối quan hệ nhiều-nhiều (N-M).
D. Thực thể yếu tham gia vào mối quan hệ này không có khóa chính độc lập.
Đáp án: A, B, D
Giải thích: Mối quan hệ xác định liên kết thực thể yếu và thực thể mạnh chủ sở hữu (A đúng), ký hiệu hình thoi nét kép (B đúng), và thực thể yếu không có khóa riêng (D đúng). Nó thường có tỉ lệ 1-N chứ không phải N-M (C sai).

Câu 88. Trong mối quan hệ một-một (1-1), tại sao không nên đưa khóa ngoại vào cả hai bảng một cách đồng bộ (chọn nhiều đáp án)?
A. Gây dư thừa thông tin liên kết không cần thiết.
B. Tạo ra sự phụ thuộc lẫn nhau phức tạp khi thực hiện các thao tác chèn (INSERT) hoặc xóa (DELETE) dữ liệu (gây lỗi tham chiếu vòng).
C. Hệ quản trị CSDL cấm hoàn toàn việc khai báo khóa ngoại chéo giữa 2 bảng.
D. Làm tăng dung lượng đĩa lưu trữ thuộc tính dẫn xuất.
Đáp án: A, B
Giải thích:
- Đưa khóa ngoại vào cả 2 bảng là dư thừa vì chỉ cần 1 bảng có khóa ngoại là đủ tìm được liên kết 1-1.
- Gây lỗi tham chiếu chéo (tham chiếu vòng) khi chèn dữ liệu (phải tắt kiểm tra khóa ngoại mới chèn được).
- C sai vì DBMS không cấm mà chỉ gây khó khăn khi thao tác DML.
- D không liên quan.

Câu 89. Những thuộc tính nào sau đây trong sơ đồ ERD sẽ KHÔNG được lưu trữ trực tiếp dưới dạng một cột dữ liệu độc lập cùng tên trong bảng chính tương ứng khi mapping (chọn nhiều đáp án)?
A. Thuộc tính phức hợp cha (Composite attribute).
B. Thuộc tính đa trị (Multivalued attribute).
C. Thuộc tính dẫn xuất (Derived attribute).
D. Thuộc tính khóa chính (Primary Key).
Đáp án: A, B, C
Giải thích:
- Thuộc tính phức hợp cha bị loại bỏ (chỉ giữ các con).
- Thuộc tính đa trị được tách ra bảng riêng.
- Thuộc tính dẫn xuất bị loại bỏ hoàn toàn (tính toán động).
- Thuộc tính khóa chính bắt buộc phải lưu trữ làm cột chính trong bảng.

Câu 90. Sau khi đã chuyển đổi (mapping) hoàn chỉnh sang lược đồ quan hệ, những đặc điểm nào sau đây là giống nhau giữa bảng thực thể mạnh và bảng thực thể yếu (chọn nhiều đáp án)?
A. Đều trở thành một bảng (quan hệ) độc lập trong cơ sở dữ liệu vật lý.
B. Đều có khóa chính để định danh duy nhất cho mỗi dòng dữ liệu.
C. Đều tự có khóa chính đơn chỉ gồm một thuộc tính duy nhất của riêng mình.
D. Đều có thể chứa các thuộc tính thông thường khác và tham gia vào các mối quan hệ khác.
Đáp án: A, B, D
Giải thích: Cả hai đều thành bảng độc lập (A đúng), có khóa chính (B đúng), có thuộc tính thường và liên kết khác (D đúng). C sai vì bảng thực thể yếu có khóa chính phức hợp gồm ít nhất 2 thuộc tính (khóa ngoại trỏ về chủ + khóa bộ phận).

---

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 91 ĐẾN 100

Câu 91. Thuộc tính đa trị có thể nhận nhiều giá trị cho một thực thể, trong khi thuộc tính _____ chỉ được chia nhỏ thành nhiều thuộc tính con có nghĩa độc lập.
Đáp án: phức hợp
Giải thích: Thuộc tính phức hợp (Composite) chia nhỏ thành các thuộc tính con có nghĩa để quản lý.

Câu 92. Thực thể yếu không có khóa riêng và phải phụ thuộc vào thực thể _____ chủ sở hữu để định danh.
Đáp án: mạnh
Giải thích: Thực thể yếu (Weak Entity) bắt buộc phải dựa vào thực thể mạnh chủ sở hữu (Owner Entity) để định danh.

Câu 93. Tiếp cận thiết kế Top-down bắt đầu bằng việc vẽ sơ đồ _____, sau đó mới chuyển sang lược đồ quan hệ.
Đáp án: ERD
Giải thích: Sơ đồ ERD (Entity Relationship Diagram) là kết quả của thiết kế mức khái niệm trong tiếp cận Top-down.

Câu 94. Khi ánh xạ mối quan hệ 1-N, ta đưa khóa chính của thực thể phía 1 vào làm _____ của thực thể phía N.
Đáp án: khóa ngoại
Giải thích: Đây là quy tắc chuẩn để biểu diễn mối liên kết 1-N mà không làm phình to số lượng bảng.

Câu 95. Khóa chính của bảng trung gian chuyển đổi từ mối quan hệ N-M là sự _____ của khóa chính hai thực thể tham gia.
Đáp án: kết hợp
Giải thích: Khóa chính của bảng trung gian là tổ hợp (sự kết hợp) của 2 khóa ngoại trỏ về 2 thực thể gốc.

Câu 96. Mối quan hệ đệ quy là mối quan hệ trong đó một thực thể liên kết với chính các thực thể thuộc _____ tập thực thể đó.
Đáp án: cùng
Giải thích: Mối quan hệ đệ quy mô tả liên kết nội bộ giữa các đối tượng trong cùng một tập thực thể.

Câu 97. Trong sơ đồ ERD, thuộc tính dẫn xuất được vẽ bằng hình oval nét _____.
Đáp án: đứt
Giải thích: Hình oval nét đứt (dashed oval) là ký hiệu chuẩn dành cho thuộc tính dẫn xuất.

Câu 98. Việc phân rã thuộc tính phức hợp giúp đảm bảo các thuộc tính trong lược đồ quan hệ đều ở dạng _____ (atomic).
Đáp án: nguyên tố
Giải thích: Tính nguyên tố (atomic value) là yêu cầu cơ bản của mô hình quan hệ dạng phẳng.

Câu 99. Trong mối quan hệ 1-1, ta nên đặt khóa ngoại ở bảng có sự tham gia _____ để hạn chế tối đa giá trị NULL.
Đáp án: toàn bộ
Giải thích: Đặt khóa ngoại ở bảng tham gia toàn bộ (Total participation) giúp đảm bảo hầu như mọi dòng đều có giá trị liên kết, giảm thiểu NULL.

Câu 100. Ký hiệu hình chữ nhật nét kép trong sơ đồ ERD dùng để đại diện cho tập thực thể _____.
Đáp án: yếu
Giải thích: Hình chữ nhật nét kép (double rectangle) biểu diễn cho tập thực thể yếu (Weak entity set).

---

## ĐỢT 3: MỨC ĐỘ VẬN DỤNG (CÂU 101 ĐẾN 150)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 101 ĐẾN 130

Câu 101. Cho kịch bản: Một công ty quản lý các dự án nghiên cứu. Một dự án có thể có nhiều nhân viên tham gia, và một nhân viên có thể tham gia nhiều dự án. Với mỗi nhân viên tham gia vào một dự án cụ thể, công ty cần lưu trữ ngày bắt đầu tham gia dự án. Hãy xác định cách biểu diễn chính xác trong sơ đồ ERD.
A. Đặt thuộc tính `NgayBatDau` trực tiếp trong thực thể `NhanVien`.
B. Đặt thuộc tính `NgayBatDau` trực tiếp trong thực thể `DuAn`.
C. Biểu diễn mối quan hệ Nhiều-Nhiều (N-M) giữa `NhanVien` và `DuAn` và đặt thuộc tính `NgayBatDau` trực tiếp trên mối quan hệ đó.
D. Biểu diễn mối quan hệ 1-N giữa `NhanVien` và `DuAn`.
Đáp án: C
Giải thích: Ngày tham gia là thông tin phát sinh gắn với sự liên kết giữa một nhân viên cụ thể và một dự án cụ thể, không thuộc riêng về nhân viên hay dự án. Do đó nó phải được biểu diễn làm thuộc tính của mối quan hệ Nhiều-Nhiều (N-M).

Câu 102. Cho kịch bản: Mỗi phòng ban trong công ty chỉ có duy nhất một trưởng phòng và giảng viên đó chỉ làm trưởng phòng cho tối đa một phòng ban. Hãy xác định bản số mối quan hệ (cardinality ratio) giữa hai thực thể `PhongBan` và `GiangVien` trong mối quan hệ `TruongPhong`.
A. 1 - N
B. N - M
C. 1 - 1
D. Đệ quy
Đáp án: C
Giải thích: Mỗi phòng ban có tối đa 1 trưởng phòng, mỗi giảng viên làm trưởng phòng cho tối đa 1 phòng. Đây là mối liên kết có bản số 1-1.

Câu 103. Cho thực thể yếu `NguoiPhuThuoc` phụ thuộc vào thực thể mạnh `NhanVien` (có khóa chính là `MaNV`). Biết thực thể `NguoiPhuThuoc` có thuộc tính `HoTen` làm khóa bộ phận (discriminator). Sau khi thực hiện mapping, khóa chính của lược đồ quan hệ `NguoiPhuThuoc` sẽ là gì?
A. Cột `HoTen` đơn lẻ.
B. Cột `MaNV` đơn lẻ.
C. Tổ hợp `{MaNV, HoTen}`.
D. Hệ thống tự động tạo mã khóa chính mới.
Đáp án: C
Giải thích: Theo quy tắc mapping thực thể yếu, khóa chính của bảng con được tạo ra từ sự kết hợp giữa khóa chính thực thể chủ sở hữu (`MaNV` đóng vai trò khóa ngoại) và khóa bộ phận (`HoTen`) của thực thể yếu đó.

Câu 104. Sơ đồ ERD có thực thể `SanPham(MaSP)` chứa thuộc tính đa trị `MauSac` (mỗi sản phẩm có thể có nhiều màu sắc khác nhau). Khi chuyển đổi sang lược đồ quan hệ phẳng, ta thu được bảng phụ `SP_MauSac`. Cấu trúc khóa chính của bảng phụ này được xác định như thế nào?
A. Chỉ gồm thuộc tính `MaSP` làm khóa chính.
B. Chỉ gồm thuộc tính `MauSac` làm khóa chính.
C. Tổ hợp `{MaSP, MauSac}` làm khóa chính phức hợp.
D. Tạo thuộc tính `MaMau` tự động làm khóa chính.
Đáp án: C
Giải thích: Để phân biệt và lưu trữ nhiều màu của cùng 1 sản phẩm mà không vi phạm nguyên tắc phẳng, bảng phụ phải có khóa chính phức hợp gồm cả mã sản phẩm (`MaSP`) và thuộc tính màu sắc (`MauSac`).

Câu 105. Xét mối quan hệ đệ quy nhiều-nhiều (N-M) mô tả cấu trúc "Môn học tiên quyết", trong đó một môn học có thể yêu cầu nhiều môn học khác làm điều kiện tiên quyết, và ngược lại bản thân nó là môn tiên quyết của nhiều môn khác. Khi mapping, bảng liên kết đệ quy `MonHoc_TienQuet` được tạo ra. Khóa chính của bảng này là gì?
A. Chỉ gồm `MaMonHoc` làm khóa chính.
B. Tổ hợp `{MaMonHoc, MaMonTienQuet}`.
C. Cột tự tăng ID.
D. Chỉ gồm `MaMonTienQuet` làm khóa chính.
Đáp án: B
Giải thích: Mối quan hệ N-M đệ quy yêu cầu bảng trung gian chứa 2 khóa ngoại cùng trỏ về bảng cha. Khóa chính của bảng này phải là tổ hợp của cả 2 cột khóa ngoại tự tham chiếu `{MaMonHoc, MaMonTienQuet}` để định danh duy nhất dòng liên kết.

Câu 106. Cho sơ đồ ERD gồm `NhanVien(MaNV)` và `PhongBan(MaPhong)`. Mối quan hệ là `LamViec` (1-N, một phòng ban có nhiều nhân viên). Hãy xác định lược đồ quan hệ của bảng `NhanVien` sau khi mapping tối ưu nhất.
A. `NhanVien(MaNV, HoTen)` và một bảng trung gian `LamViec(MaNV, MaPhong)`.
B. `NhanVien(MaNV, HoTen, MaPhong)` với `MaPhong` là khóa ngoại trỏ về `PhongBan`.
C. `NhanVien(MaNV, HoTen, MaNhanVienPhia1)`.
D. `NhanVien(MaNV, HoTen)` và gộp toàn bộ cột của `PhongBan` vào `NhanVien`.
Đáp án: B
Giải thích: Quy tắc mapping 1-N tối ưu nhất là đưa khóa chính phía 1 (`MaPhong`) làm khóa ngoại bên N (bảng `NhanVien`), tránh phải tạo bảng trung gian tốn kém phép nối.

Câu 107. Cho kịch bản: Mỗi khách hàng có tối đa một thẻ thành viên (`TheThanhVien`) và mỗi thẻ thành viên chỉ cấp cho duy nhất một khách hàng. Biết rằng nghiệp vụ quy định khách hàng bắt buộc phải có thẻ thành viên ngay khi đăng ký (sự tham gia toàn bộ ở phía Khách hàng), còn thẻ thành viên có thể được in sẵn chưa gán cho khách hàng nào. Để mapping quan hệ 1-1 này tối ưu bằng khóa ngoại và tránh NULL, ta nên làm thế nào?
A. Đưa khóa chính của `TheThanhVien` làm khóa ngoại ở bảng `KhachHang`.
B. Đưa khóa chính của `KhachHang` làm khóa ngoại ở bảng `TheThanhVien`.
C. Tạo một bảng trung gian riêng chứa khóa chính hai bên.
D. Đưa khóa ngoại chéo vào cả hai bảng.
Đáp án: A
Giải thích: Khách hàng tham gia toàn bộ (Total participation), nghĩa là mọi khách hàng đều có thẻ thành viên. Đặt khóa ngoại `MaThe` ở bảng `KhachHang` giúp đảm bảo cột này không bị NULL ở bất kỳ dòng nào của khách hàng.

Câu 108. Trong sơ đồ ERD, thực thể `TacGia` có thuộc tính phức hợp `TenTacGia` được cấu thành từ 3 thuộc tính con là `Ho`, `TenDem`, `Ten`. Sau khi ánh xạ sang lược đồ quan hệ, thuộc tính nào sẽ xuất hiện trực tiếp trong quan hệ `TacGia`?
A. Thuộc tính phức hợp `TenTacGia`.
B. Ba thuộc tính con `Ho`, `TenDem`, `Ten`.
C. Chỉ có thuộc tính `Ten`.
D. Thuộc tính `HoTen` được nối lại thành một chuỗi duy nhất.
Đáp án: B
Giải thích: Ánh xạ thuộc tính phức hợp yêu cầu phân rã hoàn toàn thuộc tính cha và đưa trực tiếp các thuộc tính con vào làm cột thông thường trong bảng.

Câu 109. Sơ đồ ERD có thực thể `DoiTac` chứa thuộc tính đa trị `LinhVucHoatDong`. Khi chuyển đổi sang lược đồ quan hệ phẳng, ta thu được tổng cộng tối thiểu bao nhiêu bảng (quan hệ)?
A. 1 bảng duy nhất.
B. 2 bảng độc lập.
C. 3 bảng.
D. Không tạo bảng nào.
Đáp án: B
Giải thích: 1 bảng dành cho thực thể chính `DoiTac` lưu các thuộc tính đơn trị, và 1 bảng phụ dành riêng cho thuộc tính đa trị `LinhVucHoatDong` kết hợp với khóa chính của đối tác. Tổng cộng là 2 bảng.

Câu 110. Cho kịch bản: Một công ty quản lý nhân viên dưới dạng sơ đồ hình cây, trong đó một nhân viên được giám sát trực tiếp bởi tối đa một nhân viên khác cấp cao hơn (mối quan hệ đệ quy `QuanLy` 1-N). Sau khi mapping, bảng `NhanVien` thu được có khóa chính `MaNV`. Cột khóa ngoại biểu diễn đệ quy này là gì?
A. Cột `MaPhong` trỏ đến bảng `PhongBan`.
B. Cột `MaNguoiQL` trỏ ngược về `NhanVien(MaNV)`.
C. Bắt buộc phải tạo bảng trung gian `QuanLy`.
D. Không cần khóa ngoại, chỉ cần lưu chức vụ.
Đáp án: B
Giải thích: Với mối quan hệ đệ quy 1-N, ta chỉ cần thêm 1 cột khóa ngoại tự tham chiếu ngay trong chính bảng đó (ví dụ: `MaNguoiQL` trỏ đến `MaNV` cùng bảng).

Câu 111. Cho sơ đồ ERD gồm ba thực thể: `SinhVien(MaSV)`, `LopHoc(MaLop)` (quan hệ 1-N giữa LopHoc và SinhVien), và `Khoa(MaKhoa)` (quan hệ 1-N giữa Khoa và LopHoc). Sau khi ánh xạ tối ưu nhất, bảng `SinhVien` thu được sẽ chứa khóa ngoại nào?
A. Chứa cả `MaLop` và `MaKhoa` làm khóa ngoại.
B. Chỉ chứa `MaLop` làm khóa ngoại.
C. Chỉ chứa `MaKhoa` làm khóa ngoại.
D. Không chứa khóa ngoại nào.
Đáp án: B
Giải thích: Mối quan hệ 1-N từ Khoa đến LopHoc làm phát sinh khóa ngoại `MaKhoa` nằm ở bảng `LopHoc`. Mối quan hệ 1-N từ LopHoc đến SinhVien làm phát sinh khóa ngoại `MaLop` nằm ở bảng `SinhVien`. Do đó bảng `SinhVien` chỉ chứa trực tiếp khóa ngoại `MaLop`.

Câu 112. Cho thực thể yếu `ChiTietDonHang` phụ thuộc vào thực thể mạnh `DonHang(MaDH)`. Biết thực thể yếu này có thuộc tính bộ phận là `STT` (số thứ tự dòng trong đơn hàng, chạy từ 1, 2, 3... cho từng đơn hàng). Hãy xác định khóa chính của lược đồ quan hệ `ChiTietDonHang` sau khi mapping.
A. Cột `STT` đơn lẻ.
B. Cột `MaDH` đơn lẻ.
C. Tổ hợp `{MaDH, STT}`.
D. Tạo thuộc tính `ID` tự tăng độc lập.
Đáp án: C
Giải thích: `STT` chỉ là khóa bộ phận (discriminator), không thể định danh duy nhất nếu không có `MaDH` của thực thể mạnh chủ sở hữu đi kèm. Tổ hợp `{MaDH, STT}` là khóa chính của quan hệ này.

Câu 113. Khách hàng mua sản phẩm có thuộc tính `SoLuong` nằm trên mối quan hệ nhiều-nhiều (N-M) `Mua`. Khi thực hiện chuyển đổi sang lược đồ quan hệ, thuộc tính `SoLuong` sẽ được đặt ở bảng nào?
A. Nằm ở bảng `KhachHang`.
B. Nằm ở bảng `SanPham`.
C. Nằm ở bảng trung gian `Mua` (hoặc `ChiTietMuaHang`) được tạo mới.
D. Bị loại bỏ hoàn toàn do không thuộc thực thể nào.
Đáp án: C
Giải thích: Thuộc tính của mối quan hệ nhiều-nhiều (N-M) bắt buộc phải nằm trong bảng trung gian được tạo ra khi chuyển đổi mối quan hệ đó.

Câu 114. Một công ty phân bổ xe công vụ cho nhân viên. Một nhân viên được giao tối đa 1 xe, một xe chỉ giao cho tối đa 1 nhân viên. Biết rằng nghiệp vụ bắt buộc mọi chiếc xe của công ty đều phải có người chịu trách nhiệm quản lý (sự tham gia toàn bộ ở phía Xe), còn nhân viên có thể chưa được phân xe. Phương án mapping quan hệ 1-1 này tối ưu nhất là gì?
A. Đưa khóa chính `SoXe` của bảng `Xe` sang làm khóa ngoại ở bảng `NhanVien`.
B. Đưa khóa chính `MaNV` của bảng `NhanVien` sang làm khóa ngoại ở bảng `Xe`.
C. Tạo một bảng trung gian chứa khóa chính hai bên.
D. Đặt khóa ngoại chéo ở cả hai bên.
Đáp án: B
Giải thích: Xe tham gia toàn bộ (Total participation). Đặt khóa ngoại `MaNV` ở bảng `Xe` sẽ đảm bảo cột khóa ngoại này luôn được điền đầy đủ (không bị NULL), tối ưu lưu trữ.

Câu 115. Thực thể `KhachHang` có thuộc tính ngày sinh `dob` (stored) và thuộc tính dẫn xuất tuổi `age` (derived). Khi lập trình viên viết lệnh DDL SQL để tạo bảng dữ liệu `KhachHang` tương ứng trên hệ quản trị CSDL quan hệ, cột `age` nên được xử lý thế nào?
A. Tạo cột `age` có kiểu dữ liệu là `INT`.
B. Không định nghĩa cột `age` trong bảng dữ liệu để tránh dư thừa và lỗi dữ liệu tĩnh.
C. Đặt cột `age` làm khóa chính của bảng.
D. Định nghĩa cột `age` là khóa ngoại trỏ về `dob`.
Đáp án: B
Giải thích: Thuộc tính dẫn xuất không được lưu trữ vật lý trong bảng để tránh dư thừa và không đồng bộ dữ liệu. Ta loại bỏ nó khỏi lệnh tạo bảng.

Câu 116. Cho lược đồ quan hệ kết quả: `Khoa(MaKhoa, TenKhoa)` và `SinhVien(MaSV, HoTen, MaKhoa)` với `SinhVien.MaKhoa` là khóa ngoại trỏ đến `Khoa.MaKhoa`. Hãy cho biết mối quan hệ logic ban đầu giữa hai thực thể này trên sơ đồ ERD là gì?
A. Mối quan hệ Nhiều - Nhiều (N-M).
B. Mối quan hệ Một - Nhiều (1-N) hướng từ `Khoa` đến `SinhVien`.
C. Mối quan hệ Một - Một (1-1).
D. Mối quan hệ đệ quy.
Đáp án: B
Giải thích: Khóa ngoại trỏ về bảng cha được đặt ở bảng con phía N (Sinh viên) liên kết với bảng cha phía 1 (Khoa). Đây là kết quả của mapping mối quan hệ 1-N.

Câu 117. Thực thể `Sach(MaSach)` có thuộc tính đa trị `ChuDe` (một cuốn sách có thể thuộc nhiều chủ đề như tin học, toán học, ngoại ngữ). Khi chuyển đổi, bảng phụ `Sach_ChuDe` được tạo ra. Khóa chính của bảng phụ này là gì?
A. Chỉ gồm `MaSach`.
B. Chỉ gồm `ChuDe`.
C. Tổ hợp `{MaSach, ChuDe}`.
D. Tạo thuộc tính `ID_ChuDe` tự tăng.
Đáp án: C
Giải thích: Khóa chính của bảng phụ thuộc tính đa trị là tổ hợp khóa chính của thực thể gốc (`MaSach`) và chính thuộc tính đa trị đó (`ChuDe`).

Câu 118. Cho thực thể yếu `NguoiThan` phụ thuộc vào thực thể mạnh `NhanVien(MaNV)`. Khóa ngoại `MaNV` trong bảng `NguoiThan` được thiết lập ở chế độ `ON DELETE CASCADE`. Khi thực hiện lệnh: `DELETE FROM NhanVien WHERE MaNV = 'NV01'`, hệ thống sẽ xử lý thế nào với bảng `NguoiThan`?
A. Từ chối xóa nhân viên 'NV01' do có người thân liên kết.
B. Xóa nhân viên 'NV01' và tự động xóa toàn bộ người thân của nhân viên này trong bảng `NguoiThan`.
C. Xóa nhân viên 'NV01' và cập nhật cột `MaNV` của người thân thành `NULL`.
D. Chỉ xóa nhân viên 'NV01' và giữ nguyên các dòng người thân trong bảng `NguoiThan`.
Đáp án: B
Giải thích: Cơ chế `ON DELETE CASCADE` tự động xóa các dòng con liên quan khi dòng cha bị xóa, đảm bảo tính phụ thuộc tồn tại của thực thể yếu đối với thực thể mạnh chủ sở hữu.

Câu 119. Cho kịch bản: Mỗi phòng ban thuộc một chi nhánh công ty. Mỗi phòng ban chỉ thuộc về một chi nhánh duy nhất, và một chi nhánh có thể có nhiều phòng ban. Tên phòng ban chỉ là duy nhất trong nội bộ một chi nhánh (phòng ban là thực thể yếu phụ thuộc vào thực thể mạnh chi nhánh `ChiNhanh(MaCN)`). Xác định cấu trúc khóa chính của bảng `PhongBan` sau khi mapping.
A. Cột `TenPhong` đơn lẻ.
B. Cột `MaCN` đơn lẻ.
C. Tổ hợp `{MaCN, TenPhong}`.
D. Tạo mã phòng ban `MaPhong` tăng tự động làm khóa chính.
Đáp án: C
Giải thích: Vì `TenPhong` là khóa bộ phận (discriminator) của thực thể yếu, khóa chính của bảng `PhongBan` phải kết hợp khóa chính của chi nhánh chủ sở hữu (`MaCN`) và khóa bộ phận `{MaCN, TenPhong}`.

Câu 120. Một thư viện quản lý `Sach(MaSach)` và `TacGia(MaTG)`. Mối quan hệ là `VietSach` (N-M). Khi chuyển đổi sang lược đồ quan hệ, ta có bảng trung gian `Sach_TacGia`. Khóa ngoại của bảng trung gian này gồm những gì?
A. Chỉ gồm `MaSach` trỏ về bảng `Sach`.
B. Chỉ gồm `MaTG` trỏ về bảng `TacGia`.
C. Cả `MaSach` trỏ về bảng `Sach` và `MaTG` trỏ về bảng `TacGia`.
D. Không cần khóa ngoại.
Đáp án: C
Giải thích: Bảng trung gian chuyển đổi từ mối quan hệ N-M chứa các cột khóa chính của 2 bảng ban đầu làm các khóa ngoại trỏ về chúng để đảm bảo liên kết.

Câu 121. Một sơ đồ ERD có thực thể `DoiTac` có thuộc tính phức hợp `TenDoiTac(TenGiaoDich, TenPhapLy)` và thuộc tính đa trị `SoTaiKhoan`. Khi chuyển đổi sang lược đồ quan hệ phẳng, tổng số bảng thu được tối thiểu là bao nhiêu?
A. 1 bảng
B. 2 bảng
C. 3 bảng
D. 4 bảng
Đáp án: B
Giải thích:
- Thuộc tính phức hợp `TenDoiTac` được phân rã phẳng trực tiếp thành 2 cột (`TenGiaoDich`, `TenPhapLy`) trong bảng chính `DoiTac` (không tốn thêm bảng).
- Thuộc tính đa trị `SoTaiKhoan` bắt buộc phải tách ra một bảng riêng.
Do đó tổng cộng ta thu được 2 bảng.

Câu 122. Xét kịch bản: Một dự án phần mềm gồm nhiều tác vụ (`Task`). Mỗi tác vụ có thể yêu cầu các tác vụ khác hoàn thành trước (mối quan hệ đệ quy nhiều-nhiều N-M). Khi chuyển đổi sang lược đồ quan hệ, ta cần thiết lập bao nhiêu bảng để lưu trữ thông tin này?
A. 1 bảng duy nhất.
B. 2 bảng (bảng `Task` và bảng trung gian `Task_Dependency`).
C. 3 bảng.
D. Không cần bảng nào.
Đáp án: B
Giải thích: Cần 1 bảng để lưu thực thể `Task` và 1 bảng trung gian (ví dụ: `Task_Dependency`) để lưu trữ mối quan hệ Nhiều-Nhiều (N-M) đệ quy giữa các tác vụ.

Câu 123. Xét lược đồ quan hệ `DocGia(MaDG, HoTen)` và `PhieuMuon(MaPM, NgayMuon, MaDG)`. Khóa ngoại `MaDG` trong bảng `PhieuMuon` trỏ về `DocGia(MaDG)`. Hỏi mối quan hệ tương ứng trong sơ đồ ERD ban đầu là gì?
A. Mối quan hệ N-M giữa `DocGia` và `PhieuMuon`.
B. Mối quan hệ 1-N giữa `DocGia` (phía 1) và `PhieuMuon` (phía N).
C. Mối quan hệ 1-1 giữa `DocGia` và `PhieuMuon`.
D. Mối quan hệ đệ quy.
Đáp án: B
Giải thích: Cột khóa ngoại trỏ về bảng cha được đặt ở bảng con phía nhiều (N). Do đó đây là mối quan hệ 1-N từ độc giả sang phiếu mượn (một độc giả có nhiều phiếu mượn, một phiếu mượn chỉ thuộc về một độc giả).

Câu 124. Một rạp chiếu phim lưu trữ thông tin về `Phim(MaPhim)` và `PhongChieu(MaPhong)`. Mối quan hệ là `LichChieu` (N-M) có thuộc tính liên kết là `NgayChieu` và `GioChieu` (tại một ngày và giờ cụ thể, một phòng chỉ chiếu một phim, và phim có thể chiếu ở nhiều phòng và nhiều khung giờ). Khi mapping, bảng trung gian `LichChieu` sẽ có khóa chính là gì?
A. Tổ hợp `{MaPhim, MaPhong}`.
B. Tổ hợp `{MaPhim, MaPhong, NgayChieu}`.
C. Tổ hợp `{MaPhong, NgayChieu, GioChieu}`.
D. Tổ hợp `{MaPhim, MaPhong, NgayChieu, GioChieu}`.
Đáp án: C
Giải thích: Khóa chính của bảng `LichChieu` phải định danh duy nhất cho thực tế chiếu phim. Tại một phòng chiếu (`MaPhong`) ở một ngày (`NgayChieu`) và giờ (`GioChieu`) cụ thể thì chỉ có tối đa một suất chiếu của một bộ phim. Do đó tổ hợp `{MaPhong, NgayChieu, GioChieu}` là đủ tối giản để làm khóa chính.

Câu 125. Thực thể yếu `PhongKham` phụ thuộc vào thực thể mạnh `BenhVien(MaBV)`. Khóa bộ phận của `PhongKham` là `SoPhong`. Sau khi mapping, bảng `PhongKham` được tạo ra. Vai trò của thuộc tính `SoPhong` trong bảng mới là gì?
A. Là khóa chính đơn lẻ của bảng `PhongKham`.
B. Là một phần của khóa chính phức hợp `{MaBV, SoPhong}` của bảng `PhongKham`.
C. Là khóa ngoại trỏ về `BenhVien`.
D. Là thuộc tính dẫn xuất.
Đáp án: B
Giải thích: Khóa bộ phận (Discriminator) kết hợp với khóa ngoại trỏ về chủ sở hữu để tạo thành khóa chính phức hợp của bảng thực thể yếu.

Câu 126. Sơ đồ ERD biểu diễn mối quan hệ 1-1 giữa `CongDan(SoCCCD)` và `HoChieu(SoHoChieu)`. Cả hai đều tham gia toàn bộ vào mối quan hệ. Nếu ta quyết định gộp hai thực thể này thành một bảng duy nhất `CongDan_HoChieu`, khóa chính của bảng gộp này là gì?
A. Tổ hợp `{SoCCCD, SoHoChieu}`.
B. Bắt buộc là `SoCCCD`.
C. Bắt buộc là `SoHoChieu`.
D. Có thể chọn một trong hai thuộc tính `SoCCCD` hoặc `SoHoChieu` làm khóa chính.
Đáp án: D
Giải thích: Vì mối quan hệ là 1-1 và cả hai bên đều duy nhất, khi gộp thành một bảng, cả `SoCCCD` và `SoHoChieu` đều thỏa mãn tính chất duy nhất và tối giản để làm khóa chính của bảng gộp.

Câu 127. Cho kịch bản: Mỗi tài khoản ngân hàng (`SoTK`) có nhiều giao dịch (`GiaoDich`). Mỗi giao dịch được định danh bằng một số thứ tự giao dịch tăng dần bắt đầu từ 1 cho từng tài khoản (giao dịch là thực thể yếu phụ thuộc vào thực thể mạnh tài khoản). Xác định khóa chính của bảng `GiaoDich` sau khi mapping.
A. Cột `SoGD` tự tăng toàn hệ thống.
B. Cột `SoTK` đơn lẻ.
C. Tổ hợp `{SoTK, SoTT}` (với SoTT là số thứ tự giao dịch).
D. Tổ hợp `{SoTK, NgayGiaoDich}`.
Đáp án: C
Giải thích: Tổ hợp của khóa chính bảng cha (`SoTK`) và khóa bộ phận (`SoTT` - số thứ tự giao dịch nội bộ tài khoản) cấu thành khóa chính cho thực thể yếu.

Câu 128. Bảng `LopHoc` có khóa chính là `MaLop`. Bảng `SinhVien` có khóa chính là `MaSV`, và có khóa ngoại `MaLop` trỏ về `LopHoc(MaLop)`. Hỏi hành động nào ở bảng con `SinhVien` sẽ bị hệ thống ngăn chặn nếu giá trị cập nhật không tồn tại trong bảng `LopHoc`?
A. Thực hiện xóa một sinh viên khỏi bảng `SinhVien`.
B. Cập nhật mã lớp của một sinh viên từ `'L01'` sang một mã lớp `'L99'` chưa có trong bảng `LopHoc`.
C. Cập nhật họ tên của một sinh viên.
D. Lọc danh sách sinh viên bằng lệnh SELECT.
Đáp án: B
Giải thích: Việc cập nhật cột khóa ngoại ở bảng con thành một giá trị không tồn tại ở bảng cha vi phạm trực tiếp ràng buộc toàn vẹn tham chiếu nên bị ngăn chặn.

Câu 129. Thực thể `XeMay` có thuộc tính đa trị `PhuTungDiKem`. Khi mapping sang lược đồ quan hệ, bảng phụ `XeMay_PhuTung` được tạo ra. Khóa ngoại của bảng này là `MaXe` trỏ về `XeMay(MaXe)`. Hỏi thuộc tính nào cấu thành khóa chính của bảng phụ này?
A. Chỉ gồm `MaXe` làm khóa chính.
B. Tổ hợp `{MaXe, PhuTungDiKem}`.
C. Chỉ gồm `PhuTungDiKem` làm khóa chính.
D. Hệ thống tự tạo khóa chính `MaPhuTung`.
Đáp án: B
Giải thích: Khóa chính của bảng phụ lưu trữ thuộc tính đa trị là tổ hợp khóa chính của thực thể gốc (`MaXe`) và chính thuộc tính đa trị đó (`PhuTungDiKem`).

Câu 130. Sơ đồ ERD có thực thể `NhanVien(MaNV)` và mối quan hệ đệ quy `QuanLy` (1-N, một nhân viên được quản lý trực tiếp bởi tối đa 1 người quản lý). Khi mapping, thuộc tính khóa ngoại `MaNguoiQL` được thêm vào bảng `NhanVien`. Dòng dữ liệu của nhân viên cấp cao nhất (Giám đốc - không có ai quản lý trực tiếp) sẽ có giá trị cột `MaNguoiQL` là gì?
A. Trỏ về chính mã nhân viên của Giám đốc.
B. Nhận giá trị `NULL`.
C. Nhận giá trị chuỗi rỗng.
D. Bị báo lỗi vi phạm ràng buộc khóa ngoại.
Đáp án: B
Giải thích: Đối với nhân viên không có người quản lý trực tiếp, cột khóa ngoại `MaNguoiQL` sẽ nhận giá trị NULL để thể hiện sự vắng mặt của liên kết, hoàn toàn hợp lệ.

---

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 131 ĐẾN 140

Câu 131. Những phát biểu nào sau đây đúng khi chuyển đổi thuộc tính đa trị của một thực thể sang lược đồ quan hệ phẳng (chọn nhiều đáp án)?
A. Phải tạo một bảng phụ riêng để lưu trữ thuộc tính đa trị đó.
B. Bảng phụ sẽ có khóa ngoại trỏ về khóa chính của bảng thực thể ban đầu.
C. Khóa chính của bảng phụ chỉ gồm duy nhất thuộc tính đa trị đó.
D. Khóa chính của bảng phụ là sự kết hợp của khóa ngoại và chính thuộc tính đa trị đó.
Đáp án: A, B, D
Giải thích:
- A đúng: bắt buộc tách bảng riêng để đảm bảo tính nguyên tố.
- B đúng: bảng phụ chứa khóa ngoại để liên kết lại bảng chính.
- D đúng: khóa chính bảng phụ là tổ hợp 2 cột.
- C sai vì thuộc tính đa trị của nhiều thực thể có thể trùng nhau (ví dụ: nhiều người cùng thích màu 'Đỏ'), nên một thuộc tính đa trị đơn lẻ không thể làm khóa chính của bảng phụ.

Câu 132. Cho thực thể yếu `Phong` phụ thuộc vào thực thể mạnh `KhachSan(MaKS)`. Khóa bộ phận của `Phong` là `SoPhong`. Những thuộc tính nào cấu thành nên khóa chính của bảng `Phong` sau khi mapping (chọn nhiều đáp án)?
A. `MaKS`
B. `SoPhong`
C. `SoTang`
D. `GiaPhong`
Đáp án: A, B
Giải thích: Khóa chính của bảng thực thể yếu gồm khóa chính của thực thể mạnh chủ sở hữu (`MaKS`) kết hợp với khóa bộ phận của chính nó (`SoPhong`). Tổ hợp `{MaKS, SoPhong}` làm khóa chính.

Câu 133. Cho mối quan hệ đệ quy 1-N `QuanLy` trên thực thể `NhanVien(MaNV)`. Những nhận định nào sau đây là đúng khi ánh xạ sang lược đồ quan hệ (chọn nhiều đáp án)?
A. Chỉ cần sử dụng duy nhất một bảng `NhanVien` để lưu trữ cả thông tin thực thể và mối quan hệ.
B. Cần thêm một cột khóa ngoại (ví dụ: `MaNguoiQL`) trỏ đến chính khóa chính `MaNV` trong cùng bảng.
C. Cột khóa ngoại biểu diễn đệ quy bắt buộc phải cấu hình cấm NULL (NOT NULL).
D. Cột khóa ngoại biểu diễn đệ quy phải cho phép nhận giá trị NULL để tránh lỗi bế tắc tham chiếu khi thêm nhân viên đầu tiên.
Đáp án: A, B, D
Giải thích:
- A và B đúng theo quy tắc mapping đệ quy 1-N.
- D đúng và C sai vì nếu cấm NULL, ta không thể chèn bản ghi đầu tiên vào bảng (do chưa có mã nhân viên nào trước đó để trỏ tới) và không thể biểu diễn nhân viên cấp cao nhất.

Câu 134. Mối quan hệ nhiều-nhiều (N-M) giữa `SinhVien(MaSV)` và `LopHocPhan(MaLHP)` có thuộc tính liên kết `Diem`. Những phát biểu nào sau đây là đúng về kết quả sau khi mapping (chọn nhiều đáp án)?
A. Tạo ra bảng trung gian gồm 3 thuộc tính: `MaSV`, `MaLHP` và `Diem`.
B. Khóa chính của bảng trung gian là tổ hợp `{MaSV, MaLHP}`.
C. Cột `MaSV` và `MaLHP` trong bảng trung gian là các khóa ngoại.
D. Thuộc tính `Diem` sẽ được đưa vào bảng `SinhVien`.
Đáp án: A, B, C
Giải thích:
- A, B, C phản ánh chính xác kết quả mapping quan hệ N-M.
- D sai vì `Diem` là thuộc tính của mối quan hệ, không thể đặt ở bảng `SinhVien` vì một sinh viên học nhiều lớp sẽ có nhiều điểm khác nhau (vi phạm nguyên tố).

Câu 135. Những phát biểu nào sau đây đúng về việc xử lý thuộc tính phức hợp và thuộc tính dẫn xuất khi chuyển đổi sang lược đồ quan hệ (chọn nhiều đáp án)?
A. Thuộc tính phức hợp được phân rã thành các cột con trực tiếp trong bảng chính.
B. Thuộc tính phức hợp cha bị loại bỏ khỏi lược đồ quan hệ.
C. Thuộc tính dẫn xuất được tạo một cột vật lý bình thường để tiện lưu trữ.
D. Thuộc tính dẫn xuất bị loại bỏ hoàn toàn khỏi lược đồ quan hệ vật lý.
Đáp án: A, B, D
Giải thích:
- A và B đúng: phân rã thuộc tính phức hợp.
- D đúng và C sai: thuộc tính dẫn xuất không lưu trữ vật lý để tránh dư thừa và không đồng bộ, thay vào đó tính toán động qua câu lệnh SELECT.

Câu 136. Cho kịch bản: `GiaoVien(MaGV)` và `LopHoc(MaLop)`. Mối quan hệ là `ChuNhiem` (1-1), trong đó một giáo viên chủ nhiệm tối đa 1 lớp, một lớp chỉ có tối đa 1 giáo viên chủ nhiệm. Giáo viên bắt buộc phải chủ nhiệm (Total participation ở phía GiaoVien), lớp học có thể chưa có giáo viên chủ nhiệm. Những phương án mapping nào sau đây là tối ưu bằng khóa ngoại (chọn nhiều đáp án)?
A. Đưa khóa chính `MaLop` làm khóa ngoại ở bảng `GiaoVien`.
B. Đưa khóa chính `MaGV` làm khóa ngoại ở bảng `LopHoc`.
C. Cách A tối ưu hơn cách B vì giúp cột khóa ngoại không bị nhận giá trị NULL.
D. Cách B tối ưu hơn cách A.
Đáp án: A, C
Giải thích: Giáo viên tham gia toàn bộ (Total). Đặt khóa ngoại `MaLop` bên bảng `GiaoVien` sẽ đảm bảo mọi giáo viên đều có mã lớp chủ nhiệm (không bị NULL). Cách này tối ưu hơn cách đặt ngược lại vì lớp học tham gia bộ phận (có lớp chưa có chủ nhiệm -> cột khóa ngoại chứa NULL).

Câu 137. Cho thực thể yếu `LichSuGiaoDich` phụ thuộc vào thực thể mạnh `TheTinDung(SoThe)`. Khóa bộ phận của `LichSuGiaoDich` là `ThoiGianGD`. Những phát biểu nào sau đây là đúng về kết quả chuyển đổi (chọn nhiều đáp án)?
A. Khóa chính của bảng `LichSuGiaoDich` là `{SoThe, ThoiGianGD}`.
B. Cột `SoThe` trong bảng `LichSuGiaoDich` là khóa ngoại trỏ đến bảng `TheTinDung`.
C. Bảng `LichSuGiaoDich` là bảng độc lập không có khóa ngoại nào.
D. Khóa chính của bảng `LichSuGiaoDich` chỉ gồm `ThoiGianGD`.
Đáp án: A, B
Giải thích:
- A đúng: Khóa chính của thực thể yếu gồm khóa của thực thể mạnh và khóa bộ phận.
- B đúng: `SoThe` làm khóa ngoại để liên kết bảng.
- C và D sai logic mapping thực thể yếu.

Câu 138. Khi mapping mối quan hệ đệ quy nhiều-nhiều (N-M) (ví dụ: các linh kiện cơ khí lắp ráp chéo lẫn nhau), bảng trung gian thu được sẽ có các đặc điểm nào (chọn nhiều đáp án)?
A. Chứa hai khóa ngoại cùng trỏ về khóa chính của bảng thực thể ban đầu.
B. Khóa chính của bảng trung gian là tổ hợp của cả hai cột khóa ngoại tự tham chiếu đó.
C. Bảng trung gian chỉ có duy nhất 1 khóa ngoại.
D. Cho phép lưu trữ mối liên kết nhiều-nhiều giữa các đối tượng trong cùng một bảng.
Đáp án: A, B, D
Giải thích:
- A, B, D đúng theo quy tắc mapping quan hệ đệ quy nhiều-nhiều.
- C sai vì bắt buộc phải có 2 khóa ngoại (một đại diện cho linh kiện cha, một đại diện cho linh kiện con tham gia lắp ráp) cùng trỏ về bảng linh kiện gốc.

Câu 139. Cho thực thể `NhanVien` có thuộc tính đa trị `BangCap` và thuộc tính phức hợp `HoTen(Ho, Ten)`. Sau khi chuyển đổi sang lược đồ quan hệ phẳng, hệ thống bảng sẽ gồm những gì (chọn nhiều đáp án)?
A. Bảng `NhanVien(MaNV, Ho, Ten)`.
B. Bảng `NhanVien_BangCap(MaNV, BangCap)`.
C. Bảng `HoTen(MaNV, Ho, Ten)`.
D. Khóa chính của bảng `NhanVien_BangCap` là `{MaNV, BangCap}`.
Đáp án: A, B, D
Giải thích:
- Phân rã `HoTen` đưa vào bảng chính (A đúng, C sai).
- Tách `BangCap` ra bảng phụ (B đúng).
- Khóa chính bảng phụ là tổ hợp (D đúng).

Câu 140. Những lỗi vi phạm ràng buộc toàn vẹn nào có thể xảy ra khi chèn dữ liệu trực tiếp vào một bảng trung gian được chuyển đổi từ mối quan hệ nhiều-nhiều (N-M) (chọn nhiều đáp án)?
A. Vi phạm ràng buộc khóa chính (nếu chèn cặp khóa ngoại đã tồn tại).
B. Vi phạm ràng buộc toàn vẹn tham chiếu (nếu chèn khóa ngoại không tồn tại ở bảng cha tương ứng).
C. Vi phạm ràng buộc thực thể (nếu chèn giá trị NULL vào một trong hai cột khóa ngoại tham gia khóa chính).
D. Vi phạm ràng buộc đệ quy.
Đáp án: A, B, C
Giải thích: Bảng trung gian có khóa chính là tổ hợp `{FK1, FK2}`, và 2 cột này đều trỏ về bảng cha. Do đó:
- Chèn trùng cặp `{FK1, FK2}` vi phạm ràng buộc khóa (A đúng).
- Chèn giá trị không có ở cha vi phạm ràng buộc tham chiếu (B đúng).
- Chèn NULL vào một cột cấu thành khóa chính vi phạm ràng buộc thực thể (C đúng).
- D không phải là ràng buộc toàn vẹn hệ thống.

---

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 141 ĐẾN 150

Câu 141. Thực thể yếu `NguoiPhuThuoc` phụ thuộc vào thực thể mạnh `NhanVien(MaNV)`. Khóa bộ phận của `NguoiPhuThuoc` là `HoTen`. Khi chuyển đổi sang lược đồ quan hệ, khóa chính của quan hệ `NguoiPhuThuoc` là sự kết hợp của `MaNV` và _____.
Đáp án: HoTen
Giải thích: Khóa chính thực thể yếu = Khóa chính thực thể mạnh chủ sở hữu + Khóa bộ phận của thực thể yếu.

Câu 142. Thực thể `MonHoc` có thuộc tính đa trị `TaiLieuThamKhao`. Khi mapping, ta phải tạo một bảng phụ riêng. Khóa chính của bảng phụ này là sự kết hợp của `MaMonHoc` và _____.
Đáp án: TaiLieuThamKhao
Giải thích: Khóa chính của bảng phụ thuộc tính đa trị là tổ hợp khóa chính của thực thể chính và chính thuộc tính đa trị đó.

Câu 143. Khi mapping mối quan hệ 1-N giữa `PhongBan` (1) và `NhanVien` (N), ta đưa khóa chính của bảng `PhongBan` vào làm _____ trong bảng `NhanVien`.
Đáp án: khóa ngoại
Giải thích: Khóa ngoại được thêm vào bảng con phía nhiều (N) trỏ đến khóa chính của bảng cha phía một (1).

Câu 144. Trong mối quan hệ đệ quy 1-N `GiamSat` trên thực thể `NhanVien(MaNV)`, thuộc tính khóa ngoại `MaNguoiGiamSat` được thêm vào cùng bảng `NhanVien` sẽ tham chiếu đến thuộc tính _____ của chính bảng đó.
Đáp án: MaNV
Giải thích: Mối quan hệ đệ quy tự tham chiếu trỏ về khóa chính của chính bảng chứa nó.

Câu 145. Khi mapping mối quan hệ nhiều-nhiều (N-M) giữa `TacGia` và `Sach`, ta phải tạo bảng trung gian `TacGia_Sach`. Khóa chính của bảng trung gian này là sự _____ của khóa chính hai thực thể tham gia.
Đáp án: kết hợp
Giải thích: Khóa chính của bảng trung gian nhiều-nhiều là sự kết hợp (tổ hợp) khóa chính của cả hai bảng cha.

Câu 146. Đối với thuộc tính phức hợp `HoTen` (Ho, Ten) của thực thể `NhanVien`, khi mapping sang lược đồ quan hệ, thuộc tính `HoTen` bị loại bỏ và ta chỉ đưa trực tiếp `Ho` và _____ vào bảng.
Đáp án: Ten
Giải thích: Phân rã thuộc tính phức hợp bằng cách loại bỏ thuộc tính cha và đưa tất cả các thuộc tính con vào làm các cột bình thường.

Câu 147. Khi chuyển đổi sơ đồ ERD sang lược đồ quan hệ, các thuộc tính _____ (như tuổi được tính từ ngày sinh) sẽ bị loại bỏ hoàn toàn để tránh dư thừa dữ liệu.
Đáp án: dẫn xuất
Giải thích: Thuộc tính dẫn xuất (Derived) bị loại bỏ khi mapping để tránh dư thừa và không đồng bộ dữ liệu.

Câu 148. Mối quan hệ xác định kết nối thực thể yếu với thực thể mạnh chủ sở hữu được ký hiệu bằng hình thoi nét _____ trong sơ đồ ERD.
Đáp án: kép
Giải thích: Quy ước vẽ hình thoi nét kép (double diamond) cho mối quan hệ xác định của thực thể yếu.

Câu 149. Một mối quan hệ đệ quy nhiều-nhiều (N-M) khi chuyển đổi sang lược đồ quan hệ sẽ bắt buộc phải tạo ra bảng _____ chứa hai khóa ngoại tự tham chiếu.
Đáp án: trung gian
Giải thích: Quan hệ đệ quy Nhiều-Nhiều bắt buộc phải tách ra bảng trung gian chứa 2 khóa ngoại tự tham chiếu về bảng chính.

Câu 150. Trong mối quan hệ 1-1, để tránh lãng phí khoảng trống do lưu trữ giá trị NULL ở khóa ngoại, ta nên đặt khóa ngoại ở bảng có sự tham gia _____.
Đáp án: toàn bộ
Giải thích: Đặt khóa ngoại ở bảng tham gia toàn bộ (Total participation) đảm bảo cột khóa ngoại luôn có giá trị, giảm thiểu giá trị NULL.

---

## ĐỢT 4: MỨC ĐỘ VẬN DỤNG CAO (CÂU 151 ĐẾN 200)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 151 ĐẾN 180

Câu 151. Phân tích ưu/nhược điểm trong thiết kế: Khi thực hiện mapping mối quan hệ 1-1 giữa `NhanVien(MaNV)` và `HoSoChiTiet(MaNV)`. Nếu ta quyết định gộp hai thực thể này thành một bảng duy nhất `NhanVien_HoSo` thay vì dùng khóa ngoại ở hai bảng riêng, quyết định này tối ưu nhất trong trường hợp nào?
A. Khi đa số nhân viên không có hồ sơ chi tiết (sự tham gia bộ phận ở cả hai phía).
B. Khi tất cả nhân viên đều bắt buộc phải có hồ sơ chi tiết (Total participation ở cả hai phía) và nhu cầu đọc đồng thời thông tin nhân viên cùng hồ sơ chi tiết là rất cao.
C. Khi hai thực thể có miền giá trị khóa chính khác nhau hoàn toàn.
D. Khi ta muốn loại bỏ các thuộc tính đa trị của hồ sơ chi tiết.
Đáp án: B
Giải thích: Việc gộp bảng 1-1 giúp tránh các phép JOIN đắt đỏ, tăng tốc độ truy vấn đọc thông tin tổng hợp. Điều này chỉ nên áp dụng khi có ràng buộc tham gia toàn bộ ở cả hai phía để tránh sinh ra quá nhiều ô nhận giá trị NULL cho thuộc tính không dùng tới.

Câu 152. Phân tích lỗi thiết kế: Trong cơ sở dữ liệu quan hệ phẳng, nếu lập trình viên lưu trữ thuộc tính đa trị `Số điện thoại` trực tiếp vào bảng `KhachHang` dưới dạng một chuỗi phân tách bằng dấu phẩy (ví dụ: '090123, 098765'), lỗi hệ thống nào sau đây có nguy cơ cao xảy ra nhất?
A. Làm tăng lượng số (cardinality) của quan hệ KhachHang một cách bất thường.
B. Không thể thiết lập chỉ mục Index tìm kiếm nhanh trên cột số điện thoại, làm giảm hiệu năng truy vấn nghiêm trọng và khó thực thi ràng buộc khóa ngoại từ bảng khác trỏ tới số điện thoại này.
C. Gây ra hiện tượng tự động xóa dữ liệu khách hàng khi thực hiện cập nhật.
D. Làm cho tất cả thuộc tính phức hợp khác bị biến thành NULL.
Đáp án: B
Giải thích: Lưu trữ danh sách giá trị vi phạm trực tiếp tính nguyên tố (Atomic) của mô hình quan hệ phẳng. Hệ quản trị CSDL không thể lập chỉ mục Index bình thường trên các phần tử con của chuỗi, buộc phải quét toàn bộ bảng (Table scan) với mệnh đề LIKE khi tìm kiếm, đồng thời không thể thực hiện toàn vẹn tham chiếu.

Câu 153. Xét mối quan hệ ternary (3 ngôi) mô tả việc: Một nhân viên (`NhanVien`) sử dụng một thiết bị (`ThietBi`) trong một dự án (`DuAn`) cụ thể. Nếu ta phân tách mối quan hệ này thành 3 mối quan hệ nhị phân độc lập gồm: `NhanVien - DuAn`, `DuAn - ThietBi` và `ThietBi - NhanVien` nhằm đơn giản hóa thiết kế, sự cố mất mát ngữ nghĩa nào sẽ xảy ra?
A. Làm mất khả năng xác định chính xác thiết bị nào được một nhân viên cụ thể sử dụng trong một dự án cụ thể.
B. Làm cho thực thể `ThietBi` biến thành thực thể yếu.
C. Khiến hệ thống không thể tạo khóa chính cho thực thể `NhanVien`.
D. Làm cho các thuộc tính đa trị tự động biến thành thuộc tính phức hợp.
Đáp án: A
Giải thích: Đây là lỗi thiết kế liên kết ảo (connection trap). Ba quan hệ nhị phân chỉ cho biết: Nhân viên A làm dự án X, thiết bị Y dùng trong dự án X, nhân viên A được cấp thiết bị Y. Nhưng không thể biết A có thực sự dùng thiết bị Y cho dự án X hay không (A có thể dùng thiết bị Z trong dự án X và thiết bị Y trong dự án khác). Mối quan hệ 3 ngôi bắt buộc phải giữ nguyên để bảo toàn thông tin phối hợp này.

Câu 154. Phân tích kịch bản: Mối quan hệ 1-1 giữa `CoQuan` và `XeCong`. Biết một cơ quan có thể không có xe công, và một xe công có thể chưa được phân bổ về cơ quan nào (sự tham gia bộ phận - Partial participation ở cả hai phía). Để mapping quan hệ này sang lược đồ quan hệ mà hoàn toàn không làm phát sinh giá trị NULL ở cột khóa ngoại của cả hai bảng, giải pháp tối ưu nhất là gì?
A. Đưa khóa chính `MaCQ` làm khóa ngoại ở bảng `XeCong`.
B. Đưa khóa chính `MaXe` làm khóa ngoại ở bảng `CoQuan`.
C. Tạo một bảng trung gian riêng `PhanBoXe(MaCQ, MaXe)` làm cầu nối liên kết, với khóa chính là `MaCQ` hoặc `MaXe`.
D. Bắt buộc phải gộp hai bảng thành một.
Đáp án: C
Giải thích: Do cả 2 bên đều tham gia bộ phận (Partial), nếu đặt khóa ngoại ở bảng nào thì bảng đó cũng sẽ chứa nhiều giá trị NULL ở những dòng không có liên kết. Việc tách ra bảng trung gian riêng chỉ lưu trữ các cặp thực thể thực sự liên kết sẽ triệt tiêu hoàn toàn giá trị NULL ở thuộc tính khóa ngoại của 2 bảng thực thể gốc.

Câu 155. Phân tích tác động dữ liệu: Thực thể yếu `NguoiPhuThuoc` phụ thuộc vào thực thể mạnh `NhanVien(MaNV)`. Khóa ngoại `MaNV` trong bảng `NguoiPhuThuoc` trỏ về `NhanVien(MaNV)`. Nếu ta thay đổi khóa chính `MaNV` của một nhân viên từ `'NV01'` sang `'NV99'` trong bảng `NhanVien`, điều gì xảy ra nếu hệ thống đang cấu hình hành vi `ON UPDATE RESTRICT`?
A. Hệ thống tự động cập nhật khóa ngoại bên `NguoiPhuThuoc` thành `'NV99'`.
B. Hệ thống từ chối cập nhật và báo lỗi vi phạm ràng buộc toàn vẹn tham chiếu do đang có người phụ thuộc tham chiếu tới mã `'NV01'`.
C. Hệ thống cập nhật thành công bên bảng cha và chuyển mã của người phụ thuộc thành `NULL`.
D. Bảng người phụ thuộc tự động bị xóa toàn bộ các dòng liên quan.
Đáp án: B
Giải thích: Chế độ `RESTRICT` (hoặc `NO ACTION`) cấm mọi thao tác sửa đổi khóa chính ở bảng cha nếu như đang có các dòng dữ liệu liên kết ở bảng con đang tham chiếu tới giá trị đó. Ta phải đổi hoặc xóa con trước, hoặc cấu hình `CASCADE`.

Câu 156. Khi quyết định tách thuộc tính đa trị `DiaChiEmail` của thực thể `KhachHang` sang một bảng phụ `KH_Email(MaKH, Email)`, trong tình huống thực tế nào quyết định này có thể ảnh hưởng tiêu cực đến hiệu năng hệ thống?
A. Khi số lượng địa chỉ email của mỗi khách hàng là rất lớn.
B. Khi hệ thống có tần suất thực hiện các câu truy vấn yêu cầu hiển thị đồng thời thông tin khách hàng và email của họ cực kỳ lớn, gây quá tải do phải thực hiện phép JOIN liên tục giữa 2 bảng lớn.
C. Khi tất cả khách hàng chỉ có tối đa 1 địa chỉ email.
D. Khi bảng `KhachHang` có nhiều thuộc tính dẫn xuất.
Đáp án: B
Giải thích: Mặc dù chuẩn hóa tách bảng là bắt buộc để tránh vi phạm nguyên tố, nhưng trong các hệ thống đòi hỏi hiệu năng cao, phép JOIN giữa 2 bảng lớn diễn ra liên tục sẽ làm nghẽn CPU. Nếu hầu hết khách hàng chỉ có 1 email, việc thiết kế tách bảng sẽ phản tác dụng về mặt hiệu năng.

Câu 157. Để tìm kiếm toàn bộ cây phả hệ cấp dưới (nhiều cấp) của một người quản lý trong bảng `NhanVien(MaNV, MaNguoiQL)` (mối quan hệ đệ quy 1-N). Kỹ thuật truy vấn SQL nào bắt buộc phải sử dụng để thực thi hiệu quả trên lược đồ quan hệ phẳng này?
A. Sử dụng phép JOIN thông thường giữa 2 bảng.
B. Sử dụng truy vấn đệ quy với biểu thức bảng phổ biến (Recursive CTE - Common Table Expression).
C. Sử dụng hàm gộp COUNT và GROUP BY.
D. Sử dụng mệnh đề WHERE kết hợp toán tử LIKE.
Đáp án: B
Giải thích: Phép JOIN thông thường chỉ có thể truy vấn được 1 cấp dưới trực tiếp. Để truy vấn sâu vô tận theo cấu trúc cây quản lý (cấp dưới của cấp dưới...), ta bắt buộc phải sử dụng Recursive CTE (biểu thức bảng đệ quy) được hỗ trợ trong SQL chuẩn.

Câu 158. Cho mối quan hệ một-nhiều (1-N) giữa `LopHoc` (1) và `SinhVien` (N). Nếu người thiết kế quyết định tạo một bảng trung gian riêng `Lop_SinhVien(MaLop, MaSV)` để lưu liên kết thay vì đặt khóa ngoại `MaLop` trực tiếp trong bảng `SinhVien`. Phân tích sai lầm của quyết định này.
A. Gây lỗi trùng khóa chính ở bảng `SinhVien`.
B. Làm phình to số lượng bảng không cần thiết và tốn thêm phép JOIN khi truy vấn thông tin sinh viên thuộc lớp nào, làm giảm hiệu năng chung của hệ thống.
C. Khiến thuộc tính `MaLop` không thể nhận giá trị NULL.
D. Vi phạm ràng buộc thực thể của bảng `LopHoc`.
Đáp án: B
Giải thích: Đối với quan hệ 1-N, mỗi dòng sinh viên chỉ liên kết với tối đa 1 lớp. Đặt khóa ngoại ngay trong bảng `SinhVien` là giải pháp tối ưu nhất. Việc tạo bảng riêng là dư thừa, gây lãng phí dung lượng lưu trữ khóa chính phức hợp và làm giảm tốc độ truy xuất do phải thực hiện phép JOIN 3 bảng thay vì 2 bảng.

Câu 159. Phân tích kịch bản y tế: Một bác sĩ điều trị nhiều bệnh nhân, một bệnh nhân có thể điều trị bởi nhiều bác sĩ. Mỗi đợt điều trị (cụ thể bởi 1 bác sĩ cho 1 bệnh nhân) sẽ phát sinh một đơn thuốc gồm danh sách các loại thuốc và liều lượng tương ứng. Hãy xác định cách thiết kế ERD tối ưu nhất để tránh mất mát thông tin.
A. Tạo mối quan hệ Nhiều-Nhiều (N-M) giữa `BacSi` và `BenhNhien`, đặt thuộc tính `DonThuoc` là thuộc tính đa trị của mối quan hệ này.
B. Biểu diễn `DotDieuTri` làm thực thể yếu (Weak Entity) phụ thuộc vào mối liên kết giữa `BacSi` và `BenhNhan`, sau đó kết nối `DotDieuTri` với thực thể `Thuoc` bằng một mối quan hệ N-M có thuộc tính `LieuLuong`.
C. Coi `Thuoc` là thuộc tính phức hợp của thực thể `BenhNhan`.
D. Gộp cả bác sĩ, bệnh nhân và thuốc vào một thực thể duy nhất.
Đáp án: B
Giải thích: Đơn thuốc phát sinh theo từng đợt điều trị cụ thể. Việc chuyển hóa `DotDieuTri` thành một thực thể yếu (hoặc thực thể liên kết) giúp định danh từng phiên khám chữa bệnh độc lập, từ đó thiết lập liên kết N-M với `Thuoc` để ghi nhận chi tiết loại thuốc và liều lượng tương ứng cho từng đợt, tránh dư thừa và lỗi dữ liệu.

Câu 160. Tại sao trong mô hình ER, các thuộc tính con của một thuộc tính phức hợp (Composite attribute) bắt buộc không được phép trùng tên với các thuộc tính thông thường khác trong cùng một tập thực thể?
A. Vì hệ quản trị CSDL cấm đặt tên thuộc tính trùng nhau trong sơ đồ ERD.
B. Vì khi chuyển đổi (mapping) sang lược đồ quan hệ, thuộc tính phức hợp cha bị loại bỏ, các thuộc tính con trực tiếp trở thành cột của bảng chính; nếu trùng tên sẽ gây ra lỗi xung đột đặt tên cột (trùng tên cột) trong bảng kết quả.
C. Vì thuộc tính con bắt buộc phải có kiểu dữ liệu ngày tháng.
D. Vì thuộc tính phức hợp con sẽ tự động biến thành khóa chính.
Đáp án: B
Giải thích: Quá trình làm phẳng thuộc tính phức hợp đưa trực tiếp các thuộc tính con vào quan hệ chính. Ví dụ nếu bảng đã có cột `City` đại diện cho chi nhánh, và thuộc tính phức hợp địa chỉ khách hàng cũng chứa cột con `City`, khi làm phẳng sẽ gây lỗi trùng tên cột `City` trong quan hệ `KhachHang`.

Câu 161. Xét mối quan hệ 1-1 giữa `NhanVien` (A) và `TheGiuXe` (B). Biết rằng nhân viên có thể có hoặc không có thẻ giữ xe (sự tham gia bộ phận - Partial ở phía NhanVien), nhưng mỗi chiếc thẻ giữ xe bắt buộc phải được gán cho một nhân viên cụ thể sở hữu (sự tham gia toàn bộ - Total ở phía TheGiuXe). Hãy xác định cách thiết kế khóa ngoại tối ưu nhất để tránh giá trị NULL.
A. Đặt khóa ngoại `SoThe` trong bảng `NhanVien`.
B. Đặt khóa ngoại `MaNV` trong bảng `TheGiuXe` và khai báo ràng buộc `NOT NULL` cho cột này.
C. Tạo bảng trung gian chứa khóa chính của cả hai.
D. Đặt khóa ngoại chéo ở cả hai bảng.
Đáp án: B
Giải thích: Vì `TheGiuXe` tham gia toàn bộ, mọi dòng thẻ gửi xe đều có chủ sở hữu. Đặt khóa ngoại `MaNV` bên bảng `TheGiuXe` kèm cấm NULL sẽ đảm bảo cột này được điền giá trị 100%, không bị lãng phí bộ nhớ lưu trữ giá trị NULL như khi đặt ngược lại.

Câu 162. Khi chuyển đổi một mối quan hệ ternary (3 ngôi) giữa 3 thực thể mạnh A, B, C sang lược đồ quan hệ, khóa chính của quan hệ liên kết trung gian thu được sẽ gồm những gì?
A. Chỉ gồm khóa chính của thực thể đóng vai trò nhiều nhất.
B. Sự kết hợp khóa chính của cả 3 thực thể A, B và C.
C. Tạo một khóa chính tự tăng hoàn toàn mới và bỏ các khóa của A, B, C.
D. Tổ hợp khóa chính của hai thực thể bất kỳ trong ba thực thể.
Đáp án: B
Giải thích: Mối quan hệ 3 ngôi kết nối đồng thời 3 thực thể. Để định danh duy nhất cho một dòng liên kết phối hợp 3 bên, khóa chính của quan hệ trung gian bắt buộc phải là sự kết hợp khóa chính của cả 3 thực thể tham gia.

Câu 163. Phân tích tính khả thi: Đối với thực thể yếu `NguoiPhuThuoc` phụ thuộc vào thực thể mạnh `NhanVien(MaNV)`. Khóa chính của bảng con `NguoiPhuThuoc` là `{MaNV, HoTen}`. Tại sao hệ quản trị CSDL lại từ chối nếu người dùng thiết lập hành vi khóa ngoại của cột `MaNV` là `ON DELETE SET NULL`?
A. Vì thực thể yếu không có thuộc tính khóa bộ phận.
B. Vì `MaNV` là một phần cấu thành nên khóa chính phức hợp của bảng `NguoiPhuThuoc`. Theo ràng buộc thực thể (Entity Integrity), khóa chính không được phép chứa giá trị NULL. Do đó hành vi `SET NULL` là không hợp lệ và bị cấm.
C. Vì hệ thống cấm xóa thực thể mạnh.
D. Vì `ON DELETE SET NULL` chỉ áp dụng cho mối quan hệ nhiều-nhiều.
Đáp án: B
Giải thích: Khóa chính của bảng thực thể yếu bắt buộc phải chứa khóa ngoại trỏ về chủ sở hữu. Nếu dòng cha bị xóa và hệ thống gán NULL cho cột khóa ngoại này, nó sẽ vi phạm trực tiếp ràng buộc thực thể (cấm NULL ở thuộc tính khóa chính). Do đó DBMS sẽ báo lỗi không hợp lệ khi khai báo.

Câu 164. Trong sơ đồ ERD, mối quan hệ nhiều-nhiều (N-M) giữa `SinhVien` và `LopHocPhan` có thuộc tính `DiemSo`. Nếu người thiết kế vô tình đặt thuộc tính `DiemSo` trực tiếp vào thực thể `SinhVien` làm thuộc tính đơn trị thông thường, lỗi nghiệp vụ nghiêm trọng nào sẽ xảy ra?
A. Sinh viên không thể đăng ký học môn học nào.
B. Một sinh viên chỉ có thể lưu trữ duy nhất một đầu điểm chung cho tất cả các môn học đã học, gây mất mát toàn bộ điểm số của các môn học khác.
C. Điểm số của sinh viên sẽ tự động bị chuyển thành tuổi.
D. Bảng lớp học phần sẽ bị xóa hoàn toàn.
Đáp án: B
Giải thích: Do `DiemSo` đặt ở thực thể `SinhVien` dưới dạng thuộc tính đơn trị, mỗi sinh viên chỉ có đúng 1 ô để lưu điểm. Khi sinh viên học nhiều lớp học phần khác nhau, điểm số của các lớp sau sẽ ghi đè và xóa mất điểm của lớp trước. Điểm số phải đặt trên mối quan hệ N-M để đi kèm với từng cặp sinh viên - lớp học phần cụ thể.

Câu 165. Phân tích ưu/nhược điểm: Khi mapping một cây thực thể yếu phân cấp sâu (ví dụ: `BinhChung` -> `TieuDoan` -> `DaiDoi` -> `TrungDoi`). Nếu ta sử dụng khóa chính tự nhiên phức hợp (Natural Key - khóa tích lũy từ cha xuống con), nhược điểm lớn nhất so với việc sử dụng khóa thay thế tự tăng (Surrogate Key - ví dụ: `MaTrungDoi` tự tăng độc lập) là gì?
A. Làm giảm tính nhất quán của dữ liệu.
B. Khóa chính của các bảng cấp dưới (như TrungDoi) sẽ phình to chứa quá nhiều thuộc tính kế thừa từ cha, làm tăng dung lượng lưu trữ khóa ngoại ở các bảng liên kết khác và làm phức tạp hóa các câu lệnh JOIN.
C. Không thể thực hiện hành vi xóa CASCADE.
D. Làm cho tất cả thuộc tính con biến thành thuộc tính dẫn xuất.
Đáp án: B
Giải thích: Sử dụng khóa tự nhiên phức hợp cho thực thể yếu phân cấp sâu sẽ khiến khóa chính bảng cháu chắt rất dài (gồm khóa của cụ + ông + cha + con). Điều này gây tốn dung lượng lưu trữ trên đĩa và RAM khi lập chỉ mục, đồng thời viết lệnh JOIN cực kỳ phức tạp. Khóa thay thế tự tăng (Surrogate Key) đơn giản hóa việc này bằng 1 cột duy nhất.

Câu 166. Cho kịch bản mối quan hệ đệ quy 1-1: Một nhân viên (`NhanVien`) kết hôn với tối đa một nhân viên khác trong công ty. Để đảm bảo tính nhất quán (không ai kết hôn với chính mình và một người chỉ kết hôn với tối đa một người), khi mapping sang bảng `NhanVien(MaNV, MaVoChong)`, ta cần thêm ràng buộc gì ở mức vật lý?
A. Ràng buộc `MaVoChong` phải là khóa ngoại và cấm NULL.
B. Ràng buộc CHECK `MaNV != MaVoChong` và ràng buộc UNIQUE trên cột `MaVoChong`.
C. Ràng buộc khóa chính phức hợp `{MaNV, MaVoChong}`.
D. Không cần ràng buộc nào bổ sung.
Đáp án: B
Giải thích: Ràng buộc UNIQUE trên `MaVoChong` đảm bảo mỗi nhân viên chỉ kết hôn với tối đa 1 người (liên kết 1-1). Ràng buộc CHECK `MaNV != MaVoChong` ngăn chặn việc một người tự kết hôn với chính mình.

Câu 167. Phân tích lỗi sơ đồ: Trong thiết kế ERD, nếu ta biểu diễn một thực thể yếu `NguoiPhuThuoc` nhưng lại kết nối nó với thực thể mạnh `NhanVien` bằng một mối quan hệ thường (Diamond nét đơn) thay vì mối quan hệ xác định (Identifying Relationship - Diamond nét kép). Lỗi logic nào sẽ xảy ra khi chuyển đổi sang quan hệ?
A. Thực thể `NguoiPhuThuoc` sẽ tự động có khóa chính đơn trị.
B. Bảng `NguoiPhuThuoc` tạo ra sẽ không chứa khóa chính của `NhanVien` làm một phần khóa chính của nó, dẫn đến việc các dòng người phụ thuộc trùng tên của các nhân viên khác nhau bị lỗi trùng khóa và không thể lưu trữ.
C. Hệ quản trị CSDL từ chối tạo bảng `NhanVien`.
D. Mối quan hệ biến thành nhiều-nhiều (N-M).
Đáp án: B
Giải thích: Nếu dùng liên kết thường, thực thể yếu sẽ bị coi như thực thể mạnh thông thường khi mapping. Khi đó, khóa chính của nó chỉ gồm khóa bộ phận (ví dụ: `TenNguoiPhuThuoc`). Khi hai nhân viên khác nhau cùng có người phụ thuộc tên là 'An', hệ thống sẽ báo lỗi trùng khóa chính và từ chối lưu bản ghi thứ hai. Mối quan hệ xác định là bắt buộc để tích lũy khóa của cha làm khóa chính phức hợp cho con.

Câu 168. Trong trường hợp nào việc phân tách một mối quan hệ ternary (3 ngôi) giữa A, B, C thành 3 mối quan hệ nhị phân (binary) `A-B`, `B-C` và `C-A` là hoàn toàn chính xác và không gây ra hiện tượng mất mát ràng buộc ngữ nghĩa (connection trap)?
A. Khi các thực thể A, B, C có số lượng bộ dữ liệu bằng nhau.
B. Khi các liên kết giữa các cặp thực thể trong thế giới thực có tính chất độc lập hoàn toàn với nhau (ví dụ: việc nhân viên A làm dự án X không hề quyết định hay giới hạn việc nhân viên A phải sử dụng thiết bị Y).
C. Khi cả 3 thực thể đều là thực thể yếu.
D. Hệ CSDL quan hệ phẳng cấm phân tách trong mọi trường hợp.
Đáp án: B
Giải thích: Nếu các liên kết nhị phân độc lập nhau (ví dụ: nhân viên thuộc phòng ban, phòng ban quản lý dự án, nhân viên sở hữu máy tính), việc biểu diễn bằng các quan hệ nhị phân độc lập là chính xác. Ta chỉ dùng quan hệ 3 ngôi khi có sự ràng buộc phối hợp chặt chẽ cả 3 thực thể cùng lúc.

Câu 169. Thực thể `HocSinh` có thuộc tính đa trị `SoThich`. Nếu một học sinh có thể có trung bình từ 10 đến 20 sở thích khác nhau. Tại sao việc thiết kế tách thuộc tính này sang bảng phụ `HS_SoThich(MaHS, SoThich)` lại tối ưu hơn việc tạo sẵn 20 cột cố định `SoThich1`, `SoThich2`... `SoThich20` trong bảng chính?
A. Giúp giảm số lượng khóa ngoại đệ quy.
B. Linh hoạt không giới hạn số lượng sở thích tối đa của học sinh, không lãng phí không gian lưu trữ giá trị NULL đối với học sinh chỉ có 1 hoặc 2 sở thích, và dễ dàng thực hiện các câu truy vấn thống kê, tìm kiếm theo sở thích.
C. Giúp hệ quản trị CSDL tự động gạch chân khóa chính.
D. Biến thuộc tính đa trị thành thuộc tính dẫn xuất.
Đáp án: B
Giải thích: Thiết kế 20 cột cố định là thiết kế tồi vì gây lãng phí bộ nhớ lưu trữ giá trị NULL (nếu học sinh chỉ có 1 sở thích thì 19 cột còn lại nhận NULL), giới hạn cứng nhắc số lượng sở thích (nếu học sinh thứ 21 có sở thích mới thì không lưu được), và viết câu lệnh tìm kiếm sở thích rất phức tạp (phải WHERE trên cả 20 cột). Tách bảng phụ giải quyết triệt để các nhược điểm này.

Câu 170. Cho mối quan hệ 1-N giữa `GiaoVien` (1) và `LopHoc` (N). Khóa ngoại `MaGV` trong bảng `LopHoc` trỏ đến `GiaoVien(MaGV)`. Nếu ta cấu hình hành vi khóa ngoại là `ON DELETE RESTRICT`. Phân tích phản ứng hệ thống khi người dùng thực hiện lệnh xóa một giáo viên đang chủ nhiệm 3 lớp học.
A. Hệ thống tự động xóa giáo viên và xóa luôn 3 lớp học tương ứng.
B. Hệ thống từ chối xóa giáo viên, báo lỗi vi phạm ràng buộc toàn vẹn tham chiếu và giữ nguyên toàn bộ dữ liệu ở cả hai bảng.
C. Hệ thống xóa giáo viên và cập nhật cột `MaGV` của 3 lớp học thành `NULL`.
D. Hệ thống chỉ xóa giáo viên và giữ nguyên 3 lớp học với khóa ngoại bị mất gốc.
Đáp án: B
Giải thích: Chế độ `RESTRICT` ngăn chặn thao tác xóa dòng cha nếu đang có dòng con tham chiếu. Do giáo viên này đang chủ nhiệm 3 lớp nên thao tác xóa bị từ chối và báo lỗi để bảo vệ tính nhất quán dữ liệu (không để lớp học bị mồ côi giáo viên).

Câu 171. Thực thể `KhachHang` có thuộc tính phức hợp `Ten` gồm `Ho`, `TenDem`, `TenRieng`. Khi chuyển đổi sang lược đồ quan hệ phẳng, ta thu được bảng `KhachHang(MaKH, Ho, TenDem, TenRieng)`. Phân tích tác động dữ liệu đối với khách hàng nước ngoài (ví dụ chỉ có tên riêng 'John'):
A. Hệ thống sẽ báo lỗi và từ chối chèn khách hàng này vào bảng.
B. Ta phải chèn giá trị `'John'` vào cả 3 cột.
C. Cột `Ho` và `TenDem` bắt buộc phải nhận giá trị `NULL` hoặc chuỗi rỗng. Điều này yêu cầu người thiết kế không được đặt ràng buộc `NOT NULL` cho các cột con này.
D. Bảng `KhachHang` tự động tách thành 3 bảng phụ.
Đáp án: C
Giải thích: Khi làm phẳng thuộc tính phức hợp, các cột con trở thành các cột độc lập. Nếu nghiệp vụ thực tế có trường hợp thiếu dữ liệu ở một số cột con (như họ hoặc tên đệm), ta phải thiết lập các cột đó cho phép nhận giá trị `NULL` (không khai báo `NOT NULL`) để đảm bảo hệ thống vận hành linh hoạt.

Câu 172. Thiết kế ERD quản lý phân phối: Một đại lý (`DaiLy`) cung cấp hàng cho nhiều cửa hàng (`CuaHang`), một cửa hàng có thể nhận hàng từ nhiều đại lý (quan hệ N-M). Ta cần theo dõi tổng doanh số giao hàng của từng đại lý cho từng cửa hàng theo từng tháng trong năm. Cách thiết kế thuộc tính liên kết trên mối quan hệ nào sau đây là chính xác nhất?
A. Thuộc tính `DoanhSo` đặt ở thực thể `DaiLy`.
B. Thuộc tính `DoanhSo`, `Thang`, `Nam` đặt trực tiếp trên mối quan hệ Nhiều-Nhiều `GiaoHang`. Khi mapping, bảng trung gian sẽ có khóa chính gồm `{MaDaiLy, MaCuaHang, Thang, Nam}`.
C. Thuộc tính `DoanhSo` đặt ở thực thể `CuaHang`.
D. Tạo thực thể yếu `DoanhSo` phụ thuộc vào `CuaHang`.
Đáp án: B
Giải thích: Doanh số giao hàng thay đổi theo từng tháng, từng năm và gắn với cặp đại lý - cửa hàng cụ thể. Do đó, các thuộc tính `DoanhSo`, `Thang`, `Nam` phải đặt trên mối quan hệ N-M. Khi chuyển đổi, để lưu trữ doanh số của nhiều tháng khác nhau cho cùng một cặp đại lý - cửa hàng, khóa chính của bảng trung gian bắt buộc phải chứa cả `{MaDaiLy, MaCuaHang, Thang, Nam}`.

Câu 173. Phân tích sự cố dữ liệu: Lập trình viên cố tình lưu trữ thuộc tính dẫn xuất `DiemTrungBinh` của sinh viên thành một cột vật lý trong bảng `SinhVien`. Khi sinh viên được cập nhật điểm số môn học trong bảng `KetQua`, nếu hệ thống không có Trigger hoặc thủ tục tự động cập nhật lại cột `DiemTrungBinh` này, sự cố nào sẽ xảy ra?
A. Bảng `SinhVien` tự động bị khóa, không cho phép truy cập.
B. Xảy ra hiện tượng mất nhất quán dữ liệu (Data Inconsistency), trong đó giá trị điểm trung bình lưu trữ bị sai lệch so với dữ liệu điểm thực tế của các môn học.
C. Khóa chính của bảng `SinhVien` bị mất hiệu lực định danh.
D. Cột điểm trung bình tự động chuyển thành ngày sinh.
Đáp án: B
Giải thích: Đây là lỗi kinh điển của việc lưu trữ thuộc tính dẫn xuất vật lý. Khi dữ liệu nguồn (điểm môn học) thay đổi mà thuộc tính dẫn xuất không được cập nhật đồng bộ, dữ liệu hiển thị sẽ bị sai lệch (mất nhất quán), gây hậu quả nghiêm trọng cho các báo cáo học tập.

Câu 174. Khi thiết kế mối quan hệ đệ quy nhiều-nhiều (N-M) biểu diễn cấu trúc "Thành phần sản phẩm" (một sản phẩm được lắp ráp từ nhiều linh kiện con, và một linh kiện có thể tham gia vào nhiều sản phẩm cha khác nhau). Hãy chỉ ra thuộc tính bắt buộc phải được khai báo trên mối quan hệ đệ quy này để đảm bảo đủ thông tin sản xuất.
A. Thuộc tính `MaLinhKien`
B. Thuộc tính `SoLuong` (để ghi nhận cần bao nhiêu linh kiện con cho một sản phẩm cha cụ thể).
C. Thuộc tính `TenSanPham`
D. Thuộc tính `GiaThanh`
Đáp án: B
Giải thích: Cấu trúc lắp ráp (Bill of Materials - BOM) yêu cầu biết rõ định lượng. Ví dụ: Để lắp ráp 1 chiếc 'Xe đạp' (cha) cần 2 chiếc 'Bánh xe' (con). Số lượng 2 này là thuộc tính của mối quan hệ lắp ráp đệ quy N-M, không thuộc riêng về xe đạp hay bánh xe.

Câu 175. Khách hàng có thể đăng ký nhiều địa chỉ giao hàng khác nhau. Mỗi địa chỉ gồm `SoNha`, `Duong`, `Quan`, `ThanhPho`. Địa chỉ này có thể trùng tên và cấu trúc giữa các khách hàng khác nhau. Phân tích lợi ích của việc thiết kế `DiaChiGiaoHang` làm thực thể yếu phụ thuộc vào thực thể mạnh `KhachHang` so với việc coi nó là một thuộc tính đa trị phức hợp thông thường.
A. Giúp hệ thống tự động gạch chân thuộc tính `ThanhPho`.
B. Cho phép dễ dàng quản lý thực thể địa chỉ như một thực thể độc lập, có thể thiết lập thêm các mối quan hệ khác (ví dụ: liên kết địa chỉ với đơn hàng) và thêm các thuộc tính mô tả chi tiết như `GhiChuGiaoHang` mà không làm phức tạp hóa bảng chính.
C. Giúp loại bỏ hoàn toàn các khóa ngoại đệ quy.
D. Giúp giảm số lượng bảng dữ liệu kết quả khi mapping.
Đáp án: B
Giải thích: Thực thể yếu (Weak Entity) mạnh hơn thuộc tính đa trị vì nó có thể tham gia vào các mối quan hệ khác trong sơ đồ (ví dụ: kết nối địa chỉ giao hàng cụ thể với một hóa đơn cụ thể) và dễ dàng mở rộng thêm nhiều thuộc tính con đi kèm mà không gây phình to bảng chính `KhachHang`.

Câu 176. Trong quá trình phân tích thiết kế sơ đồ ERD, nếu ta phát hiện thực thể A và thực thể B có mối quan hệ 1-1, và hầu hết các thuộc tính của B thực chất chỉ dùng để miêu tả chi tiết, bổ sung cho thực thể A. Quyết định thiết kế nào sau đây là tối ưu nhất?
A. Giữ nguyên 2 thực thể và tạo bảng trung gian.
B. Gộp toàn bộ thuộc tính của B vào trong thực thể A và xóa bỏ thực thể B để đơn giản hóa sơ đồ, giảm số lượng bảng và tăng hiệu năng truy vấn.
C. Chuyển thực thể A thành thực thể yếu của B.
D. Chuyển mối quan hệ 1-1 thành mối quan hệ đệ quy.
Đáp án: B
Giải thích: Nếu B chỉ là phần mở rộng thuộc tính của A và có quan hệ 1-1 chặt chẽ, việc tách làm 2 thực thể là không cần thiết (gây phân rã thái quá - over-normalization). Gộp B vào A giúp lược đồ quan hệ gọn gàng, tăng tốc độ truy vấn đọc mà không vi phạm các quy tắc thiết kế logic.

Câu 177. Phân tích tác động dữ liệu: Cho một chuỗi thực thể yếu phụ thuộc phân cấp sâu trong cơ sở dữ liệu quản lý quân sự: `BinhChung` (mạnh) -> `TieuDoan` (yếu) -> `DaiDoi` (yếu) -> `TrungDoi` (yếu). Các khóa ngoại được thiết lập ở chế độ xóa lan truyền `ON DELETE CASCADE`. Nếu ta thực hiện lệnh xóa một binh chủng (ví dụ: 'Binh chủng Pháo binh') khỏi bảng `BinhChung`, điều gì sẽ xảy ra?
A. Hệ thống từ chối xóa do có các tiểu đoàn liên kết.
B. Toàn bộ các tiểu đoàn, đại đội, trung đội trực thuộc binh chủng Pháo binh đó sẽ tự động bị xóa sạch khỏi các bảng tương ứng theo hiệu ứng thác nước (cascade effect).
C. Chỉ có tiểu đoàn bị xóa, còn các đại đội và trung đội được giữ lại và chuyển khóa ngoại thành NULL.
D. Chỉ bảng `BinhChung` bị ảnh hưởng, các bảng khác giữ nguyên.
Đáp án: B
Giải thích: Chế độ `ON DELETE CASCADE` thiết lập chuỗi phản ứng xóa lan truyền. Khi thực thể mạnh ở đỉnh chuỗi bị xóa, toàn bộ các thực thể yếu phụ thuộc trực tiếp và gián tiếp ở cấp dưới sẽ bị xóa theo để đảm bảo không có dòng dữ liệu nào bị mồ côi (không hợp lệ tham chiếu).

Câu 178. Trong mối quan hệ đệ quy 1-N (nhân viên quản lý nhân viên), bảng `NhanVien` có khóa ngoại `MaNguoiQL` trỏ về `NhanVien(MaNV)`. Khi thực hiện viết các câu lệnh chèn dữ liệu (INSERT) cho bảng này, thứ tự chèn nào sau đây sẽ bị hệ quản trị CSDL báo lỗi vi phạm khóa ngoại nếu cột `MaNguoiQL` được cấu hình cấm NULL (NOT NULL)?
A. Chèn người quản lý trước, chèn nhân viên cấp dưới sau.
B. Chèn nhân viên cấp dưới trước (với mã người quản lý cụ thể), chèn người quản lý sau.
C. Việc chèn không bao giờ bị lỗi khóa ngoại.
D. Không thể chèn bất kỳ dòng dữ liệu nào vào bảng trong cả hai trường hợp do bị lỗi tham chiếu vòng.
Đáp án: B
Giải thích: Nếu chèn cấp dưới trước, giá trị `MaNguoiQL` (mã của sếp) chưa tồn tại trong bảng `NhanVien` tại thời điểm chèn. Do đó, hệ thống sẽ báo lỗi vi phạm ràng buộc tham chiếu (khóa ngoại mất gốc) và từ chối lệnh chèn. Ta phải chèn sếp trước, hoặc để cột này nhận NULL tạm thời rồi chèn sếp sau và dùng UPDATE. Tuy nhiên đề bài giả định cột cấm NULL (NOT NULL) nên cách duy nhất là chèn sếp trước.

Câu 179. Phân tích nguyên tắc thiết kế: Tại sao trong mô hình ER, một thực thể yếu không bao giờ được phép tham gia vào một mối quan hệ xác định (Identifying Relationship) với một thực thể yếu khác mà không có bất kỳ thực thể mạnh nào ở đỉnh của chuỗi phụ thuộc?
A. Vì thực thể yếu có số lượng thuộc tính quá ít.
B. Vì chuỗi phụ thuộc định danh sẽ bị mất gốc (không thể tìm được khóa chính tối thượng từ một thực thể mạnh để kết hợp cấu thành khóa chính cho toàn bộ chuỗi), khiến các thực thể yếu ở cấp dưới không thể định danh duy nhất.
C. Vì hệ quản trị CSDL cấm tạo quá 2 bảng thực thể yếu.
D. Vì thực thể yếu bắt buộc phải liên kết với mối quan hệ đệ quy.
Đáp án: B
Giải thích: Bản chất khóa của thực thể yếu là khóa mượn tích lũy từ thực thể mạnh chủ sở hữu. Nếu một chuỗi thực thể yếu chỉ trỏ vào nhau mà không kết thúc bằng một thực thể mạnh, ta không thể xác định được thành phần khóa chính gốc, khiến toàn bộ các bảng cấp dưới không thể định danh dòng dữ liệu.

Câu 180. Thiết kế ERD quản lý dự án: Thực thể `NhanVien`, `DuAn`. Mỗi nhân viên tham gia tối đa 1 dự án tại một thời điểm, một dự án có nhiều nhân viên tham gia. Khi dự án kết thúc và bị xóa khỏi cơ sở dữ liệu, thông tin của các nhân viên tham gia dự án đó vẫn được giữ lại trong công ty để phân bổ sang việc khác. Hãy chọn cấu hình hành vi xóa khóa ngoại tối ưu nhất cho quan hệ này.
A. ON DELETE CASCADE
B. ON DELETE RESTRICT
C. ON DELETE SET NULL (hoặc để mặc định NO ACTION nếu thuộc tính cho phép NULL và ta tự cập nhật sau)
D. ON DELETE SET DEFAULT với giá trị mặc định là khóa chính của dự án khác.
Đáp án: C
Giải thích: Vì khi dự án bị xóa, nhân viên vẫn tồn tại và không bị xóa theo (loại trừ CASCADE) và việc xóa dự án không bị chặn lại (loại trừ RESTRICT). Do đó, hành vi tối ưu là đặt cột khóa ngoại `MaDuAn` của các nhân viên liên quan thành `NULL` (SET NULL) để thể hiện nhân viên này hiện đang rảnh rỗi, chưa thuộc dự án nào.

---

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 181 ĐẾN 190

Câu 181. Khi phân tích thiết kế hệ thống có mối quan hệ ternary (3 ngôi) kết nối A, B, C, những phát biểu nào sau đây phản ánh đúng hạn chế của việc phân tách nó thành các mối quan hệ nhị phân (binary) `A-B`, `B-C` và `C-A` (chọn nhiều đáp án)?
A. Gây ra hiện tượng liên kết ảo (Connection trap / Fan trap), làm sai lệch thông tin phối hợp thực tế giữa 3 đối tượng.
B. Không thể biểu diễn chính xác các thuộc tính phát sinh chung của cả 3 thực thể (ví dụ: số lượng giao dịch cụ thể).
C. Làm cho các khóa chính của 3 bảng ban đầu tự động bị gạch nét đứt.
D. Làm tăng độ phức tạp khi viết các câu lệnh truy vấn để tái cấu trúc thông tin phối hợp ban đầu.
Đáp án: A, B, D
Giải thích: Phân tách sai mối quan hệ 3 ngôi thành các quan hệ nhị phân độc lập sẽ dẫn đến lỗi liên kết ảo (A đúng), không lưu được thuộc tính chung của liên kết 3 bên (B đúng) và gây phức tạp khi truy vấn (D đúng).

Câu 182. Đối với mối quan hệ 1-1 giữa hai thực thể A và B, việc tạo một bảng trung gian riêng `Link_A_B` để lưu trữ liên kết thay vì sử dụng khóa ngoại trực tiếp trong bảng là phù hợp trong những trường hợp nào (chọn nhiều đáp án)?
A. Khi cả hai thực thể A và B đều tham gia bộ phận (Partial participation) vào mối quan hệ với tỉ lệ rất cao (hầu hết các thực thể đều không có liên kết), giúp tránh lãng phí bộ nhớ lưu NULL.
B. Khi ta muốn giữ nguyên cấu trúc vật lý của hai bảng A và B ban đầu mà không cần thêm cột khóa ngoại mới (ví dụ khi hai bảng này thuộc hai hệ thống khác nhau).
C. Khi mối quan hệ 1-1 dự kiến có thể mở rộng thành mối quan hệ 1-N hoặc N-M trong tương lai.
D. Khi thực thể A là thực thể yếu của B.
Đáp án: A, B, C
Giải thích:
- A đúng: tránh lãng phí lưu trữ NULL ở cột khóa ngoại khi liên kết rất thưa thớt.
- B đúng: đảm bảo tính độc lập cấu trúc bảng gốc.
- C đúng: bảng trung gian dễ dàng thay đổi cấu trúc khóa chính từ `{PK_A}` thành `{PK_A, PK_B}` để chuyển sang quan hệ 1-N hoặc N-M mà không cần sửa bảng chính.
- D sai vì thực thể yếu bắt buộc phải tích lũy khóa của chủ, không dùng bảng trung gian 1-1 độc lập.

Câu 183. Những phát biểu nào sau đây đúng khi phân tích tác hại của việc lưu trữ thuộc tính đa trị dưới dạng một chuỗi ký tự phân tách (ví dụ: lưu số điện thoại dạng '091,092') trong một cột duy nhất (chọn nhiều đáp án)?
A. Vi phạm quy tắc thuộc tính nguyên tố (Atomic) của mô hình quan hệ dạng phẳng.
B. Không thể áp dụng các ràng buộc kiểm tra dữ liệu đầu vào (CHECK constraints) một cách hiệu quả cho từng số điện thoại độc lập.
C. Phép tìm kiếm số điện thoại cụ thể bắt buộc phải quét toàn bộ bảng (Table scan) với toán tử `LIKE '%value%'`, gây quá tải hệ thống khi bảng có dữ liệu lớn.
D. Làm cho khóa chính của bảng chính bị vô hiệu hóa hoàn toàn.
Đáp án: A, B, C
Giải thích: Việc gộp chuỗi vi phạm tính nguyên tố (A đúng), cản trở việc thiết lập ràng buộc dữ liệu đầu vào chuẩn (B đúng) và phá hủy khả năng tối ưu hóa của chỉ mục Index dẫn đến quét toàn bảng chậm chạp (C đúng). Khóa chính bảng chính vẫn hoạt động bình thường trên cột định danh nên D sai.

Câu 184. Phân tích mối quan hệ đệ quy nhiều-nhiều (N-M) biểu diễn cấu trúc lắp ráp sản phẩm, những nhận định nào sau đây là chính xác về việc mapping sang lược đồ quan hệ phẳng (chọn nhiều đáp án)?
A. Phải tạo bảng trung gian (bảng liên kết đệ quy) riêng.
B. Bảng trung gian sẽ chứa 2 khóa ngoại cùng trỏ về khóa chính của bảng sản phẩm gốc.
C. Khóa chính của bảng trung gian là sự kết hợp của cả hai cột khóa ngoại đó.
D. Bảng trung gian chỉ cần chứa 1 cột khóa chính tự tăng đơn giản là đủ, không cần khóa ngoại nào.
Đáp án: A, B, C
Giải thích: Mapping quan hệ đệ quy N-M yêu cầu bảng trung gian (A đúng), chứa 2 khóa ngoại tự tham chiếu về bảng cha (B đúng), và khóa chính phức hợp gồm cả 2 khóa ngoại này để định danh duy nhất liên kết lắp ráp (C đúng). D sai hoàn toàn.

Câu 185. Những phát biểu nào sau đây đúng về tác động của hành vi khóa ngoại đối với thực thể yếu khi xóa hoặc cập nhật dòng dữ liệu của thực thể mạnh chủ sở hữu (chọn nhiều đáp án)?
A. Cấu hình `ON DELETE CASCADE` là bắt buộc hoặc khuyên dùng để tự động xóa thực thể yếu khi thực thể chủ bị xóa.
B. Cấu hình `ON DELETE SET NULL` thường bị hệ quản trị CSDL từ chối do vi phạm ràng buộc thực thể của khóa chính phức hợp bên bảng thực thể yếu.
C. Cấu hình `ON UPDATE CASCADE` giúp đồng bộ mã định danh mới của thực thể chủ xuống thực thể yếu một cách tự động.
D. Thực thể yếu không chịu bất kỳ tác động nào từ các thao tác cập nhật dữ liệu của thực thể mạnh.
Đáp án: A, B, C
Giải thích:
- A đúng: bảo toàn tính phụ thuộc sinh tồn.
- B đúng: khóa chính thực thể yếu cấm NULL nên cấm SET NULL.
- C đúng: đồng bộ mã định danh mới từ cha xuống con.
- D sai vì thực thể yếu phụ thuộc hoàn toàn vào thực thể mạnh chủ sở hữu.

Câu 186. Khi tối ưu hóa thiết kế sơ đồ ERD, những kỹ thuật nào sau đây giúp giảm thiểu số lượng bảng vật lý được tạo ra mà vẫn đảm bảo tính nhất quán dữ liệu ở mức chấp nhận được (chọn nhiều đáp án)?
A. Gộp các thực thể có mối quan hệ 1-1 chặt chẽ và sự tham gia toàn bộ (Total participation) ở cả 2 phía thành một bảng duy nhất.
B. Chuyển đổi các thuộc tính đa trị có số lượng giá trị rất giới hạn và cố định thành các cột đơn lập độc lập (ví dụ: `phone_1`, `phone_2` nếu nghiệp vụ cam kết chỉ lưu tối đa 2 số).
C. Chuyển đổi toàn bộ mối quan hệ nhiều-nhiều (N-M) thành mối quan hệ một-nhiều (1-N).
D. Loại bỏ các thuộc tính dẫn xuất ra khỏi thiết kế vật lý và thực hiện tính toán động qua câu lệnh truy vấn.
Đáp án: A, B, D
Giải thích:
- A đúng: gộp bảng 1-1 giảm bảng.
- B đúng: dùng cột cố định cho đa trị giới hạn giúp tránh tạo bảng phụ (tuy nhiên chỉ dùng khi số lượng giá trị cực kỳ ít và cố định).
- D đúng: bỏ thuộc tính dẫn xuất giảm cột thừa và bảng phụ.
- C sai vì ta không thể tùy tiện đổi bản chất quan hệ từ N-M sang 1-N được vì sẽ làm sai lệch hoàn toàn nghiệp vụ thực tế.

Câu 187. Những phát biểu nào sau đây đúng khi phân tích vai trò và cách xử lý thuộc tính phức hợp con trùng tên khi làm phẳng lược đồ quan hệ (chọn nhiều đáp án)?
A. Ta phải đổi tên các thuộc tính con để đảm bảo tính duy nhất của tên cột trong bảng kết quả.
B. Hệ quản trị CSDL sẽ tự động ghép tên thuộc tính phức hợp cha vào trước tên thuộc tính con để tránh trùng lặp (ví dụ: `DiaChi_City`).
C. Nếu không đổi tên, câu lệnh tạo bảng DDL SQL sẽ báo lỗi cú pháp do trùng tên cột.
D. Thuộc tính phức hợp cha vẫn được giữ lại làm một cột bình thường trong bảng.
Đáp án: A, C
Giải thích:
- A và C đúng: Hệ thống không tự động đổi tên cột cho ta (B sai) và cũng không giữ cột cha (D sai). Người thiết kế phải chủ động đặt tên cột con rõ ràng (ví dụ: `Home_City` và `Work_City`) để tránh lỗi trùng tên cột khi làm phẳng.

Câu 188. Cho kịch bản: `SinhVien(MaSV)` đăng ký `DeTai(MaDT)` tốt nghiệp. Mỗi sinh viên chỉ đăng ký tối đa 1 đề tài, mỗi đề tài chỉ giao cho tối đa 1 sinh viên. Đề tài bắt buộc phải có sinh viên thực hiện (sự tham gia toàn bộ - Total ở phía DeTai), sinh viên có thể chưa đăng ký đề tài. Những phương án mapping nào sau đây sẽ đảm bảo không phát sinh giá trị NULL ở cột khóa ngoại (chọn nhiều đáp án)?
A. Đưa khóa chính `MaSV` của bảng `SinhVien` làm khóa ngoại ở bảng `DeTai` và thiết lập cột này là `NOT NULL`.
B. Đưa khóa chính `MaDT` của bảng `DeTai` làm khóa ngoại ở bảng `SinhVien`.
C. Tạo một bảng trung gian riêng `DangKy(MaSV, MaDT)` với khóa chính là `MaSV` hoặc `MaDT`.
D. Gộp hai bảng thành một bảng duy nhất `SinhVien_DeTai`.
Đáp án: A, C
Giải thích:
- A đúng: Vì `DeTai` tham gia toàn bộ, mọi đề tài đều có sinh viên thực hiện. Đặt khóa ngoại `MaSV` bên bảng `DeTai` kèm cấm NULL sẽ triệt tiêu hoàn toàn NULL.
- B sai vì sinh viên tham gia bộ phận (có người chưa có đề tài -> khóa ngoại chứa NULL).
- C đúng: Bảng trung gian chỉ lưu các cặp thực sự liên kết nên không chứa dòng NULL nào ở khóa ngoại (tuy nhiên tốn thêm bảng).
- D sai vì gộp bảng sẽ làm cho các sinh viên chưa có đề tài có các cột đề tài nhận giá trị NULL.

Câu 189. Những vấn đề gì có thể xảy ra nếu ta thiết lập khóa ngoại đệ quy cấm NULL (`NOT NULL`) trong bảng `NhanVien(MaNV, MaNguoiQL)` (chọn nhiều đáp án)?
A. Lập trình viên không thể chèn bản ghi đầu tiên vào bảng (lỗi bế tắc dữ liệu do chưa có người quản lý nào tồn tại trước đó để trỏ tới).
B. Không thể biểu diễn được nhân viên cấp cao nhất (Giám đốc - người không có ai quản lý cấp trên).
C. Khóa chính `MaNV` bị vô hiệu hóa tính định danh.
D. Bảng `NhanVien` bắt buộc phải tự động phân rã thành 3 bảng phụ.
Đáp án: A, B
Giải thích: Khóa ngoại đệ quy bắt buộc phải cho phép nhận giá trị NULL để chèn được dòng đầu tiên của bảng (sếp lớn nhất) làm gốc tham chiếu cho các nhân viên cấp dưới chèn sau đó. Nếu đặt cấm NULL, hệ thống sẽ rơi vào vòng lặp bế tắc không thể chèn dòng nào. C và D sai logic.

Câu 190. Khi phân tích chuỗi phụ thuộc định danh của thực thể yếu phân cấp (ví dụ: `Tinh(MaTinh)` -> `Huyen(TenHuyen)` -> `Xa(TenXa)`). Những nhận định nào sau đây là đúng về cấu trúc khóa chính của bảng cuối cùng `Xa` (chọn nhiều đáp án)?
A. Khóa chính của bảng `Xa` sẽ gồm 3 thuộc tính: `{MaTinh, TenHuyen, TenXa}`.
B. Bảng `Xa` sẽ chứa khóa ngoại trỏ về bảng `Huyen` gồm 2 thuộc tính `{MaTinh, TenHuyen}`.
C. Khóa chính của bảng `Xa` chỉ cần duy nhất thuộc tính `TenXa` là đủ.
D. Cấu trúc khóa tích lũy này giúp đảm bảo định danh duy nhất xã đó trên phạm vi toàn quốc.
Đáp án: A, B, D
Giải thích:
- A đúng: khóa tích lũy từ đỉnh xuống đáy chuỗi.
- B đúng: khóa ngoại trỏ về cha `Huyen` gồm 2 thuộc tính cấu thành khóa chính của `Huyen`.
- D đúng: giúp phân biệt các xã trùng tên ở các huyện/tỉnh khác nhau.
- C sai vì tên xã có thể trùng nhau ở các địa phương khác nhau.

---

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 191 ĐẾN 200

Câu 191. Việc phân tách mối quan hệ ternary (3 ngôi) thành các mối quan hệ nhị phân độc lập có thể dẫn đến hiện tượng liên kết _____ (connection trap), làm mất mát ràng buộc phối hợp 3 bên.
Đáp án: ảo
Giải thích: Liên kết ảo (connection trap) là lỗi thiết kế xảy ra khi cố phân tách mối quan hệ nhiều ngôi thành các mối quan hệ nhị phân độc lập.

Câu 192. Trong mối quan hệ 1-1, khi cả hai thực thể đều tham gia bộ phận (Partial), phương án tạo _____ trung gian là tối ưu nhất để tránh giá trị NULL ở cột khóa ngoại.
Đáp án: bảng
Giải thích: Tạo bảng trung gian (bảng liên kết) giúp lưu trữ mối quan hệ 1-1 thưa thớt mà không làm phát sinh giá trị NULL ở hai bảng chính.

Câu 193. Khi thực hiện xóa dòng ở bảng cha, cấu hình hành vi `ON DELETE CASCADE` đối với thực thể yếu sẽ tự động _____ các dòng con liên quan để đảm bảo toàn vẹn.
Đáp án: xóa
Giải thích: Chế độ CASCADE sẽ xóa sạch các dòng con phụ thuộc tồn tại để tránh vi phạm toàn vẹn tham chiếu.

Câu 194. Sử dụng khóa thay thế tự tăng (Surrogate Key) giúp đơn giản hóa các liên kết khóa ngoại đệ quy, nhưng có thể làm mất đi tính toàn vẹn _____ của dữ liệu ở mức vật lý nếu không bổ sung ràng buộc duy nhất.
Đáp án: tự nhiên
Giải thích: Khóa thay thế mất đi sự ràng buộc nghiệp vụ tự nhiên, ta cần tạo chỉ mục UNIQUE bổ sung để kiểm soát trùng lặp dữ liệu thực tế.

Câu 195. Trong mối quan hệ đệ quy N-M, ta bắt buộc phải tạo bảng trung gian chứa _____ khóa ngoại tự tham chiếu trỏ về cùng bảng thực thể chính.
Đáp án: hai
Giải thích: Bảng trung gian phải chứa 2 cột khóa ngoại (một đại diện cho thực thể cha, một đại diện cho thực thể con) trỏ về cùng bảng cha.

Câu 196. Nếu lưu thuộc tính đa trị trực tiếp vào một ô dữ liệu, ta sẽ vi phạm quy tắc _____ của các thuộc tính trong mô hình quan hệ phẳng.
Đáp án: nguyên tố
Giải thích: Quy tắc thuộc tính nguyên tố (Atomic) yêu cầu mỗi ô chỉ chứa duy nhất một giá trị đơn, cấm lưu danh sách giá trị.

Câu 197. Khi làm phẳng thuộc tính phức hợp, thuộc tính phức hợp _____ bị loại bỏ và các thuộc tính con trực tiếp trở thành cột của bảng.
Đáp án: cha
Giải thích: Thuộc tính cha chỉ mang ý nghĩa gom nhóm logic trên ERD và sẽ bị loại bỏ hoàn toàn khi mapping vật lý.

Câu 198. Một thực thể yếu không bao giờ có thể tự tồn tại độc lập nếu thiếu thực thể mạnh _____ tương ứng.
Đáp án: chủ sở hữu
Giải thích: Thực thể yếu phụ thuộc hoàn toàn vào thực thể mạnh chủ sở hữu (Owner Entity) về mặt định danh và sinh tồn.

Câu 199. Để tìm kiếm phân cấp trong bảng tự tham chiếu biểu diễn mối quan hệ đệ quy 1-N, ta sử dụng truy vấn đệ quy với từ khóa _____ trong SQL.
Đáp án: CTE
Giải thích: Recursive CTE (Common Table Expression) là công cụ chuẩn trong SQL để truy vấn cấu trúc cây phân cấp đệ quy.

Câu 200. Thiết kế Top-down bằng sơ đồ ERD giúp người thiết kế nắm bắt toàn diện cấu trúc logic và các ràng buộc _____ của doanh nghiệp trước khi lập trình.
Đáp án: nghiệp vụ
Giải thích: Sơ đồ ERD ở mức khái niệm giúp mô tả trọn vẹn các thực thể, mối liên kết và quy tắc nghiệp vụ của thế giới thực.
