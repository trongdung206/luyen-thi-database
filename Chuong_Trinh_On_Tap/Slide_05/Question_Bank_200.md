# Ngân hàng Câu hỏi Trắc nghiệm (Question Bank) - Slide 05: SQL (Part 2), View & Privileges

## ĐỢT 1: MỨC ĐỘ NHẬN BIẾT (CÂU 1 - 50)

---

### PHẦN 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 1 ĐẾN 30

Câu 1. Khái niệm truy vấn con (Subquery) trong SQL được định nghĩa là:
A. Một truy vấn chạy độc lập không liên quan đến cơ sở dữ liệu
B. Một câu lệnh SELECT-FROM-WHERE lồng bên trong một mệnh đề của một truy vấn khác
C. Một câu lệnh dùng để định nghĩa lược đồ quan hệ
D. Một câu lệnh cấp quyền người dùng
Đáp án: B
Giải thích: Subquery là một truy vấn con được lồng vào bên trong mệnh đề WHERE, FROM, HAVING,... của một truy vấn cha bên ngoài.

Câu 2. Khung nhìn ảo (Virtual View) trong SQL là:
A. Một bảng vật lý thực tế lưu trữ dữ liệu trên đĩa cứng
B. Một bảng ảo không lưu trữ dữ liệu thực tế, chỉ lưu trữ định nghĩa câu lệnh truy vấn
C. Một giao diện đồ họa cho người dùng xem dữ liệu
D. Một phân quyền người dùng
Đáp án: B
Giải thích: Virtual View (khung nhìn ảo) là một bảng ảo, dữ liệu của nó được tính toán động mỗi khi view được truy vấn, hệ thống chỉ lưu trữ định nghĩa truy vấn của View.

Câu 3. Khung nhìn vật lý hóa (Materialized View) là gì?
A. View không chứa các thuộc tính số
B. View mà kết quả của nó được tính toán trước và lưu trữ vật lý thực tế trên đĩa cứng
C. View chỉ tồn tại trong thời gian thực thi câu lệnh
D. View dùng để cấp quyền người dùng
Đáp án: B
Giải thích: Materialized View lưu kết quả truy vấn thực tế lên đĩa để tối ưu hóa tốc độ đọc dữ liệu, thay vì phải chạy lại truy vấn định nghĩa mỗi lần gọi.

Câu 4. Cú pháp cơ bản để tạo ra một khung nhìn (VIEW) trong SQL là:
A. `CREATE TABLE view_name AS SELECT ...`
B. `CREATE VIEW view_name AS SELECT ...`
C. `GRANT SELECT ON view_name TO ...`
D. `DEFINE VIEW view_name SELECT ...`
Đáp án: B
Giải thích: Cú pháp chuẩn SQL để định nghĩa view là `CREATE VIEW <tên_view> AS <câu_lệnh_select>;`.

Câu 5. Lệnh dùng để xóa một VIEW ra khỏi cơ sở dữ liệu là:
A. `DELETE VIEW view_name;`
B. `DROP VIEW view_name;`
C. `REMOVE VIEW view_name;`
D. `REVOKE VIEW view_name;`
Đáp án: B
Giải thích: Lệnh `DROP VIEW` dùng để xóa định nghĩa của view khỏi hệ thống CSDL (không ảnh hưởng đến dữ liệu các bảng gốc).

Câu 6. Phép toán kết nối nào tương đương với phép tích Descartes trong mệnh đề FROM của SQL?
A. INNER JOIN
B. NATURAL JOIN
C. CROSS JOIN
D. LEFT OUTER JOIN
Đáp án: C
Giải thích: `CROSS JOIN` tạo ra tích Descartes giữa hai quan hệ, ghép mỗi bộ của quan hệ này với toàn bộ bộ của quan hệ kia.

Câu 7. Phép kết nối NATURAL JOIN thực hiện kết nối hai bảng dựa trên điều kiện nào?
A. Dựa trên khóa chính của bảng trái
B. So sánh bằng trên tất cả các thuộc tính trùng tên của hai bảng
C. So sánh lớn hơn trên tất cả các thuộc tính số
D. Không cần bất kỳ điều kiện nào
Đáp án: B
Giải thích: Natural Join tự động thực hiện phép so sánh bằng trên tất cả các cột thuộc tính có cùng tên giữa hai bảng và loại bỏ cột trùng thừa trong kết quả.

Câu 8. Phép kết nối LEFT [OUTER] JOIN giữ lại toàn bộ các bộ từ:
A. Bảng bên phải trong mệnh đề JOIN
B. Bảng bên trái trong mệnh đề JOIN
C. Cả hai bảng tham gia kết nối
D. Chỉ những dòng thỏa mãn điều kiện kết nối
Đáp án: B
Giải thích: LEFT JOIN giữ lại toàn bộ các bộ từ quan hệ bên trái; những bộ của bảng trái không có bộ tương ứng ở bảng phải sẽ được điền NULL cho các cột của bảng phải.

Câu 9. Phép kết nối RIGHT [OUTER] JOIN giữ lại toàn bộ các bộ từ:
A. Bảng bên trái trong mệnh đề JOIN
B. Bảng bên phải trong mệnh đề JOIN
C. Cả hai bảng tham gia kết nối
D. Chỉ các bộ không trùng nhau
Đáp án: B
Giải thích: RIGHT JOIN giữ lại toàn bộ các bộ từ quan hệ bên phải; những bộ của bảng phải không khớp bảng trái sẽ được điền NULL cho các cột của bảng trái.

Câu 10. Phép kết nối FULL [OUTER] JOIN giữ lại toàn bộ các bộ từ:
A. Chỉ các bộ trùng khớp của hai bảng
B. Cả hai bảng tham gia kết nối (điền NULL cho các cột thiếu của cả hai phía nếu không khớp)
C. Chỉ bảng bên trái
D. Chỉ bảng bên phải
Đáp án: B
Giải thích: FULL OUTER JOIN kết hợp kết quả của cả LEFT JOIN và RIGHT JOIN, giữ lại toàn bộ dữ liệu từ cả hai bảng tham gia kết nối.

Câu 11. Từ khóa nào được dùng trong câu lệnh SELECT để loại bỏ các dòng kết quả trùng lặp?
A. UNIQUE
B. DISTINCT
C. ALL
D. GROUP BY
Đáp án: B
Giải thích: `DISTINCT` được đặt ngay sau `SELECT` để chỉ định hệ thống loại bỏ các dòng trùng lặp trong kết quả trả về.

Câu 12. Các toán tử tập hợp như UNION, INTERSECT, EXCEPT trong SQL mặc định sẽ:
A. Giữ nguyên toàn bộ các dòng trùng lặp
B. Tự động loại bỏ các dòng trùng lặp trong kết quả
C. Không thực hiện lọc dòng trùng
D. Gây lỗi cú pháp nếu kết quả chứa dòng trùng
Đáp án: B
Giải thích: Theo chuẩn SQL, các toán tử tập hợp UNION, INTERSECT, EXCEPT mặc định tự loại bỏ các bộ trùng lặp để đảm bảo tính chất tập hợp.

Câu 13. Để giữ lại các dòng trùng lặp khi thực hiện phép hội UNION giữa hai truy vấn, ta sử dụng từ khóa:
A. UNION DISTINCT
B. UNION ALL
C. UNION UNIQUE
D. UNION MULTIPLE
Đáp án: B
Giải thích: `UNION ALL` thực hiện hội hai kết quả truy vấn mà không loại bỏ các dòng dữ liệu trùng lặp.

Câu 14. Hàm gom nhóm nào trong SQL dùng để tính tổng giá trị của một cột thuộc tính số?
A. ADD
B. SUM
C. COUNT
D. TOTAL
Đáp án: B
Giải thích: Hàm `SUM` dùng để tính tổng giá trị của các bộ trong một cột số.

Câu 15. Hàm gom nhóm nào trong SQL dùng để tính giá trị trung bình của một cột thuộc tính số?
A. MEAN
B. AVG
C. MEDIAN
D. AVERAGE
Đáp án: B
Giải thích: Hàm `AVG` dùng để tính trung bình cộng (Average) của các giá trị trong một cột số.

Câu 16. Hàm gom nhóm nào trong SQL dùng để đếm số lượng dòng hoặc số lượng giá trị?
A. COUNT
B. SUM
C. LENGTH
D. NUMBER
Đáp án: A
Giải thích: Hàm `COUNT` dùng để đếm số lượng bản ghi hoặc số lượng giá trị không NULL trong cột.

Câu 17. Sự khác nhau giữa `COUNT(*)` và `COUNT(tên_cột)` là:
A. `COUNT(*)` nhanh hơn `COUNT(tên_cột)`
B. `COUNT(*)` đếm toàn bộ số dòng kể cả dòng chứa giá trị NULL, còn `COUNT(tên_cột)` bỏ qua các giá trị NULL ở cột đó
C. `COUNT(tên_cột)` đếm cả các giá trị NULL, `COUNT(*)` thì không
D. Không có sự khác biệt nào
Đáp án: B
Giải thích: `COUNT(*)` đếm tất cả các bộ (dòng) trong bảng hoặc nhóm; còn `COUNT(tên_cột)` chỉ đếm các dòng có giá trị khác NULL tại cột chỉ định.

Câu 18. Mệnh đề HAVING trong câu lệnh SQL được dùng để làm gì?
A. Đặt điều kiện lọc trên từng dòng dữ liệu trước khi gom nhóm
B. Đặt điều kiện lọc trên các nhóm dữ liệu sau khi thực hiện gom nhóm
C. Sắp xếp kết quả truy vấn
D. Định nghĩa bí danh cho bảng
Đáp án: B
Giải thích: HAVING dùng để lọc các nhóm được tạo ra bởi GROUP BY, thường chứa điều kiện liên quan đến hàm gom nhóm.

Câu 19. Mệnh đề WHERE trong câu lệnh SQL được dùng để:
A. Lọc các nhóm dữ liệu sau khi gom nhóm
B. Lọc từng dòng dữ liệu của các bảng nguồn trước khi thực hiện gom nhóm
C. Sắp xếp kết quả truy vấn
D. Khai báo các bảng tham gia truy vấn
Đáp án: B
Giải thích: WHERE lọc dữ liệu ở cấp độ từng dòng đơn lẻ trước khi dữ liệu được đưa vào gom nhóm và tính toán thống kê.

Câu 20. Mệnh đề dùng để phân nhóm các dòng dữ liệu trong SQL là:
A. ORDER BY
B. GROUP BY
C. SORT BY
D. HAVING
Đáp án: B
Giải thích: `GROUP BY` dùng để nhóm các dòng có cùng giá trị trên các cột được chỉ định để thực hiện các phép toán thống kê gom nhóm.

Câu 21. Mệnh đề dùng để sắp xếp kết quả trả về của một truy vấn SQL là:
A. SORT BY
B. ORDER BY
C. GROUP BY
D. ARRANGE BY
Đáp án: B
Giải thích: `ORDER BY` dùng để sắp xếp kết quả truy vấn theo thứ tự tăng dần hoặc giảm dần của một hoặc nhiều thuộc tính.

Câu 22. Từ khóa nào dùng để sắp xếp kết quả giảm dần trong mệnh đề ORDER BY?
A. ASC
B. DESC
C. DOWN
D. REDUCE
Đáp án: B
Giải thích: `DESC` (Descending) dùng để sắp xếp giảm dần. `ASC` (Ascending) dùng để sắp xếp tăng dần (đây là tùy chọn mặc định).

Câu 23. Quyền (Privilege) nào cho phép một người dùng có quyền thiết lập ràng buộc khóa ngoại tham chiếu đến một bảng của người dùng khác?
A. USAGE
B. REFERENCES
C. FOREIGN KEY
D. TRIGGER
Đáp án: B
Giải thích: Quyền `REFERENCES` cho phép tạo khóa ngoại tham chiếu đến bảng được chỉ định.

Câu 24. Cú pháp chuẩn để tạo tài khoản người dùng mới trong hệ quản trị Oracle hoặc MySQL là:
A. `CREATE USER username PASSWORD password;`
B. `CREATE USER username IDENTIFIED BY password;`
C. `ADD USER username IDENTIFIED BY password;`
D. `GRANT USER username WITH PASSWORD password;`
Đáp án: B
Giải thích: Cú pháp tạo user trong Oracle và MySQL là `CREATE USER <tên_user> IDENTIFIED BY <mật_khẩu>;`.

Câu 25. Lệnh dùng để cấp quyền truy cập các đối tượng cơ sở dữ liệu cho người dùng là:
A. REVOKE
B. GRANT
C. ALLOW
D. PERMIT
Đáp án: B
Giải thích: Lệnh `GRANT` dùng để cấp các quyền thao tác (DML, DDL) trên các đối tượng CSDL cho một hoặc nhiều người dùng.

Câu 26. Lệnh dùng để thu hồi quyền truy cập đối tượng cơ sở dữ liệu đã cấp là:
A. GRANT
B. REVOKE
C. DENY
D. CANCEL
Đáp án: B
Giải thích: Lệnh `REVOKE` dùng để thu hồi các quyền truy cập đã cấp từ người dùng.

Câu 27. Từ khóa nào đi kèm với lệnh GRANT để cho phép người dùng được cấp quyền có thể tiếp tục cấp quyền đó cho người dùng khác?
A. WITH ADMIN OPTION
B. WITH GRANT OPTION
C. WITH SHARE OPTION
D. CAN TRANSMIT
Đáp án: B
Giải thích: `WITH GRANT OPTION` cho phép người nhận quyền có thể cấp quyền đó cho bên thứ ba.

Câu 28. Từ khóa nào đi kèm with lệnh REVOKE để tự động thu hồi dây chuyền toàn bộ các quyền đã cấp gián tiếp thông qua quyền bị thu hồi?
A. RESTRICT
B. CASCADE
C. FORCE
D. ALL
Đáp án: B
Giải thích: `CASCADE` chỉ định hệ thống thu hồi dây chuyền các quyền phụ thuộc liên đới ở cấp dưới trên cây phân quyền.

Câu 29. Từ khóa nào đi kèm với lệnh REVOKE để ngăn chặn việc thực hiện thu hồi nếu quyền đó đã được truyền tiếp cho người dùng khác?
A. CASCADE
B. RESTRICT
C. PREVENT
D. CHECK
Đáp án: B
Giải thích: `RESTRICT` sẽ báo lỗi và dừng thực thi lệnh thu hồi nếu quyền bị thu hồi đã được người dùng đó cấp tiếp cho những người khác.

Câu 30. Hàm gom nhóm nào trong SQL dùng để tìm giá trị lớn nhất trong một cột dữ liệu?
A. MAX
B. MIN
C. SUM
D. TOP
Đáp án: A
Giải thích: Hàm `MAX` dùng để lấy ra giá trị lớn nhất (Maximum) trong cột dữ liệu được chỉ định.

---

### PHẦN 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 31 ĐẾN 40

Câu 31. Các hàm gom nhóm thống kê tiêu chuẩn được hỗ trợ trong SQL bao gồm:
A. SUM
B. AVG
C. MIN
D. COUNT
Đáp án: A, B, C, D
Giải thích: Cả 4 hàm SUM, AVG, MIN, COUNT cùng với MAX đều là các hàm gom nhóm tiêu chuẩn của SQL.

Câu 32. Những toán tử tập hợp nào sau đây mặc định tự động loại bỏ các bộ dữ liệu trùng lặp trong kết quả của SQL?
A. UNION
B. INTERSECT
C. EXCEPT
D. UNION ALL
Đáp án: A, B, C
Giải thích: UNION, INTERSECT, EXCEPT mặc định tự động loại bỏ dòng trùng. UNION ALL giữ nguyên dòng trùng nên D không chọn.

Câu 33. Các loại phép kết nối ngoài (Outer Join) được hỗ trợ tường minh trong mệnh đề FROM của SQL là:
A. LEFT OUTER JOIN
B. RIGHT OUTER JOIN
C. FULL OUTER JOIN
D. SEMI OUTER JOIN
Đáp án: A, B, C
Giải thích: SQL hỗ trợ ba dạng kết nối ngoài tiêu chuẩn là LEFT, RIGHT và FULL OUTER JOIN. Không có SEMI OUTER JOIN.

Câu 34. Những phát biểu nào sau đây đúng khi nói về khung nhìn ảo (Virtual View)?
A. Định nghĩa của View được lưu trữ trong từ điển dữ liệu (data dictionary) của hệ thống CSDL
B. Không chiếm dung lượng bộ nhớ thực tế để lưu các dòng dữ liệu
C. Có thể truy vấn dữ liệu từ View giống hệt như truy vấn một bảng vật lý thông thường
D. Không thể thực hiện cập nhật dữ liệu qua View trong bất kỳ trường hợp nào
Đáp án: A, B, C
Giải thích: Virtual View chỉ lưu trữ câu lệnh định nghĩa (A), không lưu trữ dữ liệu thực tế (B), truy vấn bình thường như bảng gốc (C). View vẫn có thể cập nhật được nếu thỏa mãn các điều kiện Updatable View nên D sai.

Câu 35. Các quyền nào sau đây là quyền thao tác dữ liệu (DML) trên bảng/view có thể cấp bằng lệnh GRANT?
A. SELECT
B. INSERT
C. UPDATE
D. DELETE
Đáp án: A, B, C, D
Giải thích: Cả 4 quyền SELECT (đọc), INSERT (chèn), UPDATE (sửa), DELETE (xóa) đều là quyền thao tác dữ liệu tiêu chuẩn trên bảng/view.

Câu 36. Để một VIEW ảo là View cập nhật được (Updatable View) trong SQL chuẩn, nó phải thỏa mãn những điều kiện nào sau đây?
A. Mệnh đề FROM của View chỉ được chứa duy nhất một bảng gốc
B. Mệnh đề SELECT không chứa từ khóa DISTINCT
C. View không được chứa mệnh đề GROUP BY hoặc HAVING
D. Mệnh đề SELECT phải chứa tất cả các thuộc tính của bảng gốc kể cả các thuộc tính cho phép NULL
Đáp án: A, B, C
Giải thích: Để cập nhật trực tiếp qua View, View chỉ được định nghĩa trên 1 bảng gốc (A), không chứa DISTINCT (B), không chứa GROUP BY/HAVING (C). SELECT của View không bắt buộc chứa tất cả thuộc tính, chỉ cần chứa đủ các thuộc tính NOT NULL không có DEFAULT là được, nên D sai.

Câu 37. Những từ khóa nào sau đây có thể đi kèm trong câu lệnh REVOKE để điều khiển hành vi thu hồi quyền?
A. CASCADE
B. RESTRICT
C. FORCE
D. ABORT
Đáp án: A, B
Giải thích: Chỉ có hai từ khóa điều khiển chuẩn được dùng trong REVOKE là CASCADE (thu hồi dây chuyền) và RESTRICT (ngăn chặn nếu đã truyền quyền).

Câu 38. Phát biểu nào sau đây là đúng về cách các hàm gom nhóm xử lý giá trị NULL trong SQL?
A. Hàm SUM, AVG, MIN, MAX bỏ qua các giá trị NULL khi tính toán
B. Hàm COUNT(tên_cột) bỏ qua các giá trị NULL của cột đó
C. Hàm COUNT(*) đếm tất cả các dòng bất kể dòng đó có chứa giá trị NULL ở mọi thuộc tính hay không
D. Nếu một cột chỉ chứa toàn giá trị NULL, hàm SUM trên cột đó sẽ trả về kết quả là số 0
Đáp án: A, B, C
Giải thích: Các hàm gom nhóm đều bỏ qua NULL (A, B). COUNT(*) đếm mọi dòng (C). D sai vì nếu cột chỉ chứa toàn NULL thì kết quả SUM trả về sẽ là NULL chứ không phải 0.

Câu 39. Các tùy chọn sắp xếp nào có thể được chỉ định trong mệnh đề ORDER BY của SQL?
A. ASC (tăng dần)
B. DESC (giảm dần)
C. TOP (lên trên)
D. BOTTOM (xuống dưới)
Đáp án: A, B
Giải thích: Chỉ có hai tùy chọn sắp xếp thứ tự là ASC (tăng dần) và DESC (giảm dần).

Câu 40. Những toán tử nào sau đây được sử dụng để thực hiện so sánh tập hợp trong mệnh đề WHERE của SQL?
A. IN
B. ALL
C. ANY
D. NOT IN
Đáp án: A, B, C, D
Giải thích: Cả 4 toán tử IN, ALL, ANY (SOME), NOT IN đều dùng để thực hiện các phép so sánh tập hợp với truy vấn con.

---

### PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 41 ĐẾN 50

Câu 41. Khung nhìn ảo (Virtual View) trong SQL không thực sự lưu dữ liệu trên đĩa mà mỗi khi truy vấn, hệ thống sẽ thực thi câu lệnh _____ định nghĩa nó.
Đáp án: SELECT
Giải thích: View ảo thực chất chỉ là một câu lệnh SELECT được lưu trữ định nghĩa và chạy động mỗi khi được gọi.

Câu 42. Để loại bỏ một VIEW ra khỏi CSDL, ta sử dụng câu lệnh có từ khóa là _____.
Đáp án: DROP VIEW
Giải thích: Sử dụng lệnh DROP VIEW để xóa bỏ định nghĩa của View khỏi CSDL.

Câu 43. Kết nối tự nhiên NATURAL JOIN thực hiện kết nối hai quan hệ bằng cách so sánh bằng trên tất cả các thuộc tính trùng _____.
Đáp án: tên
Giải thích: NATURAL JOIN tự động so sánh bằng trên các thuộc tính có cùng tên của hai quan hệ.

Câu 44. Để sắp xếp các dòng kết quả theo thứ tự giảm dần trong mệnh đề ORDER BY, ta sử dụng từ khóa là _____.
Đáp án: DESC
Giải thích: DESC (Descending) là từ khóa sắp xếp giảm dần trong ORDER BY.

Câu 45. Từ khóa _____ được đặt trong SELECT dùng để loại bỏ các dòng dữ liệu trùng lặp khỏi kết quả truy vấn.
Đáp án: DISTINCT
Giải thích: DISTINCT dùng để triệt tiêu các bản ghi trùng lặp trong SELECT.

Câu 46. Quyền _____ cấp cho người dùng khả năng định nghĩa các trigger trên một quan hệ xác định.
Đáp án: TRIGGER
Giải thích: Quyền TRIGGER cho phép người dùng định nghĩa trigger trên đối tượng bảng tương ứng.

Câu 47. Khi thực hiện thu hồi quyền bằng lệnh REVOKE, từ khóa _____ dùng để thu hồi dây chuyền tất cả các quyền cấp dưới được sinh ra từ quyền bị thu hồi.
Đáp án: CASCADE
Giải thích: CASCADE chỉ định thu hồi liên đới dây chuyền trên cây phân quyền.

Câu 48. Mệnh đề HAVING đặt điều kiện lọc trên các nhóm và bắt buộc phải đi sau mệnh đề _____ trong SQL.
Đáp án: GROUP BY
Giải thích: HAVING lọc kết quả sau khi đã thực hiện gom nhóm bằng GROUP BY.

Câu 49. Khi lồng một truy vấn con (Subquery) trong mệnh đề FROM để đóng vai trò như một quan hệ tạm, ta bắt buộc phải đặt một _____ (alias) cho truy vấn con đó.
Đáp án: bí danh
Giải thích: Truy vấn con trong FROM đóng vai trò như một quan hệ, bắt buộc phải có bí danh (alias) để tham chiếu thuộc tính.

Câu 50. Toán tử _____ được sử dụng trong mệnh đề WHERE của truy vấn cha để kiểm tra xem tập kết quả trả về của truy vấn con có chứa bản ghi nào hay không.
Đáp án: EXISTS
Giải thích: Toán tử EXISTS (hoặc NOT EXISTS) kiểm tra xem kết quả của truy vấn con là rỗng hay có dữ liệu.

---
---

## ĐỢT 2: MỨC ĐỘ THÔNG HIỂU (CÂU 51 - 100)

---

### PHẦN 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 51 ĐẾN 80

Câu 51. Khi sử dụng mệnh đề GROUP BY trong câu lệnh SQL, quy tắc chọn thuộc tính hiển thị ở mệnh đề SELECT nào sau đây là bắt buộc?
A. Tất cả các thuộc tính của bảng nguồn đều được phép xuất hiện thoải mái trong SELECT
B. Bất kỳ thuộc tính nào xuất hiện trong SELECT mà không nằm trong hàm gom nhóm thì bắt buộc phải xuất hiện trong GROUP BY
C. Không được phép hiển thị các thuộc tính không gom nhóm
D. Mệnh đề SELECT chỉ được chứa duy nhất các hàm gom nhóm
Đáp án: B
Giải thích: Để tránh sự nhập nhằng dữ liệu trong kết quả, SQL bắt buộc mọi cột không nằm trong hàm gom nhóm ở SELECT phải được dùng để định nghĩa tiêu chí phân nhóm trong GROUP BY.

Câu 52. Sự khác biệt cơ bản về mặt chức năng giữa mệnh đề WHERE và HAVING trong SQL là:
A. WHERE dùng để sắp xếp dữ liệu, HAVING dùng để lọc dữ liệu
B. WHERE lọc các dòng dữ liệu đơn lẻ trước khi gom nhóm, còn HAVING lọc các nhóm dữ liệu sau khi gom nhóm
C. HAVING lọc các dòng dữ liệu trước, WHERE lọc các nhóm dữ liệu sau
D. WHERE chỉ dùng được cho thuộc tính số, HAVING dùng cho thuộc tính chuỗi
Đáp án: B
Giải thích: WHERE lọc ở cấp độ dòng độc lập trước khi GROUP BY gom nhóm. HAVING lọc ở cấp độ nhóm sau khi đã gom nhóm và thường chứa điều kiện logic trên kết quả của các hàm gom nhóm.

Câu 53. Cho câu lệnh SQL sau: `SELECT clazz_id, COUNT(*) FROM student GROUP BY clazz_id HAVING COUNT(*) > 5;`. Nếu ta chuyển điều kiện `COUNT(*) > 5` từ mệnh đề HAVING sang mệnh đề WHERE, điều gì xảy ra?
A. Câu lệnh vẫn thực thi bình thường và cho kết quả giống hệt
B. Hệ thống báo lỗi vì mệnh đề WHERE không chấp nhận các hàm gom nhóm trực tiếp
C. Câu lệnh chạy nhanh hơn do lọc sớm hơn
D. Kết quả trả về là một quan hệ rỗng
Đáp án: B
Giải thích: Hàm gom nhóm (như COUNT, SUM) tính toán trên tập hợp các dòng nên chỉ có thể dùng ở SELECT hoặc HAVING (sau khi đã gom nhóm), mệnh đề WHERE thực hiện trước khi gom nhóm nên không thể hiểu và xử lý trực tiếp hàm gom nhóm được.

Câu 54. Cơ chế hoạt động của truy vấn con liên kết (Correlated Subquery) trong SQL là:
A. Truy vấn con chạy độc lập một lần duy nhất, trả về một hằng số cho truy vấn ngoài
B. Truy vấn con tham chiếu đến các cột thuộc tính của bảng ở truy vấn ngoài, và phải thực thi lại ứng với mỗi dòng được duyệt bởi truy vấn ngoài
C. Truy vấn con chỉ chạy khi truy vấn ngoài bị lỗi
D. Truy vấn con tự động kết nối ngoài với truy vấn ngoài
Đáp án: B
Giải thích: Correlated subquery là truy vấn con phụ thuộc vào dòng hiện tại của truy vấn ngoài, do đó nó phải thực thi lặp lại cho mỗi dòng ứng viên của truy vấn cha để cho kết quả so khớp.

Câu 55. Trong trường hợp nào ta có thể chuyển đổi một điều kiện lọc từ mệnh đề HAVING sang mệnh đề WHERE mà không làm thay đổi kết quả truy vấn?
A. Khi điều kiện đó không chứa hàm gom nhóm và chỉ liên quan đến các thuộc tính gom nhóm trong GROUP BY
B. Khi điều kiện đó chứa hàm COUNT(*)
C. Không bao giờ chuyển đổi được
D. Khi điều kiện đó áp dụng trên thuộc tính khóa chính
Đáp án: A
Giải thích: Nếu điều kiện trong HAVING chỉ so sánh thuộc tính gom nhóm đơn thuần (ví dụ `HAVING clazz_id = 'CNTT1'`), ta hoàn toàn có thể đẩy nó lên WHERE để lọc sớm các dòng trước khi gom nhóm, giúp câu lệnh chạy tối ưu hơn.

Câu 56. Mối quan hệ về mặt logic giữa toán tử so sánh `= ANY` và toán tử `IN` đối với truy vấn con là:
A. `= ANY` rộng hơn `IN`
B. Chúng hoàn toàn tương đương nhau về mặt chức năng lọc
C. `IN` lọc nhanh hơn `= ANY`
D. `= ANY` có thể dùng cho giá trị NULL, còn `IN` thì không
Đáp án: B
Giải thích: Biểu thức `X = ANY (Subquery)` có nghĩa là X bằng ít nhất một phần tử trong kết quả, hoàn toàn trùng khớp với định nghĩa của toán tử `X IN (Subquery)`.

Câu 57. Biểu thức so sánh tập hợp `X > ALL (SELECT credit FROM subject)` sẽ trả về giá trị TRUE khi và chỉ khi:
A. X lớn hơn ít nhất một giá trị tín chỉ trong bảng subject
B. X lớn hơn giá trị tín chỉ lớn nhất (MAX) của bảng subject
C. X lớn hơn giá trị tín chỉ nhỏ nhất (MIN) của bảng subject
D. X bằng với một giá trị tín chỉ trong bảng subject
Đáp án: B
Giải thích: Toán tử `> ALL` yêu cầu X phải lớn hơn mọi phần tử trong tập kết quả, tức là X phải lớn hơn giá trị lớn nhất trong tập hợp đó.

Câu 58. Biểu thức so sánh tập hợp `X > ANY (SELECT credit FROM subject)` sẽ trả về giá trị TRUE khi và chỉ khi:
A. X lớn hơn giá trị tín chỉ nhỏ nhất (MIN) của bảng subject
B. X lớn hơn giá trị tín chỉ lớn nhất (MAX) của bảng subject
C. X lớn hơn mọi giá trị tín chỉ của bảng subject
D. X bằng trung bình cộng số tín chỉ
Đáp án: A
Giải thích: Toán tử `> ANY` chỉ yêu cầu X lớn hơn ít nhất một phần tử trong kết quả, tức là X lớn hơn giá trị nhỏ nhất của tập hợp là đủ điều kiện thỏa mãn.

Câu 59. So sánh cơ chế hoạt động của `EXISTS` và `IN` đối với truy vấn con lồng trong mệnh đề WHERE:
A. `IN` kiểm tra tập kết quả rỗng hay không, `EXISTS` so khớp giá trị
B. `EXISTS` kiểm tra xem truy vấn con có trả về dòng nào hay không (khác rỗng), còn `IN` so khớp giá trị của một thuộc tính cụ thể với danh sách các giá trị trả về từ truy vấn con
C. `EXISTS` chậm hơn `IN` trong mọi trường hợp
D. Chúng chỉ dùng được với các bảng vật lý khác nhau
Đáp án: B
Giải thích: `EXISTS` không quan tâm giá trị cụ thể mà chỉ quan tâm sự tồn tại của dòng dữ liệu trong tập kết quả (khác rỗng). Còn `IN` thực hiện so khớp bằng giữa giá trị thuộc tính ngoài với tập các giá trị trả về ở cột tương ứng trong truy vấn con.

Câu 60. Tại sao việc lạm dụng phép kết nối tự nhiên (NATURAL JOIN) được cảnh báo là nguy hiểm trong thiết kế truy vấn hệ thống thực tế?
A. Vì NATURAL JOIN chạy rất chậm
B. Vì nếu hai bảng ngẫu nhiên có các cột trùng tên nhưng mang ý nghĩa và kiểu dữ liệu khác nhau (ví dụ cột `note`, `name`), hệ thống vẫn tự động kết nối bằng trên các cột đó dẫn đến kết quả bị sai lệch hoặc rỗng
C. Vì NATURAL JOIN bắt buộc phải khai báo khóa ngoại
D. Vì NATURAL JOIN chỉ hoạt động trên các View
Đáp án: B
Giải thích: NATURAL JOIN tự động kết nối trên tất cả các cột trùng tên. Nếu các cột trùng tên này không phải khóa liên kết (ví dụ cả hai bảng cùng có cột mô tả tên là `note`), hệ thống sẽ thêm điều kiện bằng trên cột này, dẫn đến kết quả kết nối bị sai lệch.

Câu 61. Trong phép kết nối ngoài trái $R(A, B) \bowtie_{L} S(B, C)$, nếu một bộ $r$ trong $R$ không tìm thấy bất kỳ bộ tương thích nào trong $S$ dựa trên thuộc tính chung B, điều gì xảy ra với các thuộc tính của $S$ (thuộc tính C) trong dòng kết quả tương ứng?
A. Dòng $r$ bị loại bỏ hoàn toàn khỏi kết quả
B. Thuộc tính C được gán giá trị NULL
C. Thuộc tính C được gán giá trị mặc định là 0
D. Hệ thống báo lỗi và dừng thực thi
Đáp án: B
Giải thích: Left Outer Join giữ lại mọi dòng của bảng trái. Với dòng không khớp, các cột lấy từ bảng phải (bảng S) sẽ mang giá trị NULL để biểu diễn thông tin thiếu.

Câu 62. Điểm khác biệt về mặt kết quả dữ liệu giữa phép toán `UNION` và `UNION ALL` trong SQL là gì?
A. `UNION` giữ lại dòng trùng lặp, `UNION ALL` loại bỏ dòng trùng lặp
B. `UNION` tự động loại bỏ các bộ dữ liệu trùng lặp trong kết quả hội, còn `UNION ALL` đơn thuần nối hai tập kết quả lại và giữ nguyên mọi dòng trùng lặp
C. `UNION` chỉ áp dụng cho bảng số, `UNION ALL` áp dụng cho bảng chuỗi
D. Không có sự khác biệt nào
Đáp án: B
Giải thích: Phép toán hội tập hợp `UNION` thực hiện loại bỏ trùng lặp và sắp xếp để đảm bảo tính duy nhất của bộ dữ liệu, trong khi `UNION ALL` chỉ ghép các dòng của hai truy vấn mà không xử lý loại trùng, giúp thực thi nhanh hơn.

Câu 63. Một khung nhìn ảo (Virtual View) chắc chắn KHÔNG thể thực hiện thao tác xóa dữ liệu (`DELETE`) trực tiếp nếu định nghĩa của nó:
A. Có chứa mệnh đề WHERE
B. Được định nghĩa từ việc kết nối (JOIN) nhiều bảng gốc hoặc chứa GROUP BY, HAVING, DISTINCT
C. Có chứa thuộc tính khóa chính của bảng gốc
D. Chỉ chứa các sinh viên nữ
Đáp án: B
Giải thích: Theo các quy tắc cập nhật View, nếu View được tạo ra từ nhiều bảng hoặc chứa các phép gom nhóm (GROUP BY/HAVING), triệt tiêu trùng lặp (DISTINCT) thì hệ thống không thể ánh xạ duy nhất thao tác xóa dòng về một dòng vật lý cụ thể ở bảng gốc, do đó thao tác bị cấm.

Câu 64. Câu lệnh `REVOKE GRANT OPTION FOR SELECT ON student FROM tom CASCADE;` thực hiện hành động nào sau đây?
A. Thu hồi hoàn toàn quyền SELECT của Tom trên bảng student
B. Thu hồi quyền cấp quyền SELECT của Tom trên bảng student cho người khác, đồng thời thu hồi dây chuyền quyền SELECT của tất cả những ai được Tom cấp quyền này
C. Xóa tài khoản của Tom khỏi hệ thống CSDL
D. Cấp thêm quyền INSERT cho Tom
Đáp án: B
Giải thích: Cú pháp `REVOKE GRANT OPTION FOR ... CASCADE` chỉ thu hồi đặc quyền được đi cấp quyền (Grant Option) của Tom, đồng thời thu hồi dây chuyền quyền của những người nhận quyền gián tiếp từ Tom (do nguồn gốc quyền của họ không còn hiệu lực cấp tiếp). Bản thân Tom vẫn giữ lại quyền SELECT thông thường.

Câu 65. Giả sử người dùng `A` cấp quyền SELECT cho `B` kèm `WITH GRANT OPTION`, sau đó `B` cấp tiếp quyền SELECT cho `C`. Nếu `A` thực hiện câu lệnh: `REVOKE SELECT ON student FROM B RESTRICT;` thì điều gì xảy ra?
A. Quyền SELECT của B và C đều bị thu hồi thành công
B. Câu lệnh thất bại và báo lỗi vì từ khóa RESTRICT ngăn chặn thu hồi khi quyền đó đã được cấp tiếp cho người dùng khác (C)
C. Chỉ quyền của C bị thu hồi, B vẫn giữ quyền
D. Tài khoản của C bị khóa
Đáp án: B
Giải thích: Từ khóa `RESTRICT` yêu cầu phép thu hồi chỉ thành công khi quyền đó chưa được người bị thu hồi cấp tiếp cho bất kỳ ai khác. Vì B đã cấp cho C, nên lệnh thu hồi từ B kèm RESTRICT sẽ bị chặn đứng (báo lỗi).

Câu 66. Giả sử bảng `subject` có 7 dòng dữ liệu, trong đó có 2 dòng có giá trị cột `percentage_final_exam` mang giá trị NULL. Kết quả của câu lệnh `SELECT COUNT(percentage_final_exam) FROM subject;` là:
A. 7
B. 5
C. 2
D. 0
Đáp án: B
Giải thích: Hàm `COUNT(tên_cột)` bỏ qua các giá trị NULL, do đó nó chỉ đếm 5 dòng có giá trị khác NULL tại cột `percentage_final_exam`.

Câu 67. Giả sử trong cơ sở dữ liệu có lớp học mang mã `'20172202'` nhưng hiện tại lớp này chưa có sinh viên nào đăng ký học. Khi thực hiện câu lệnh: `SELECT clazz_id, COUNT(student_id) FROM student GROUP BY clazz_id;` thì lớp `'20172202'` sẽ:
A. Xuất hiện trong kết quả với số lượng đếm bằng 0
B. Hoàn toàn không xuất hiện trong kết quả truy vấn
C. Khiến câu lệnh bị lỗi
D. Xuất hiện trong kết quả với giá trị đếm là NULL
Đáp án: B
Giải thích: Bảng truy vấn là bảng `student`. Vì lớp học này không có sinh viên nào nên không tồn tại dòng dữ liệu nào của lớp này trong bảng `student` để tham gia vào quá trình gom nhóm. Do đó lớp này không xuất hiện trong kết quả.

Câu 68. Tại sao câu lệnh SQL sau đây bị báo lỗi khi thực thi: `SELECT clazz_id, first_name, COUNT(student_id) FROM student GROUP BY clazz_id;`?
A. Vì thiếu mệnh đề HAVING
B. Vì thuộc tính `first_name` xuất hiện ở SELECT nhưng không nằm trong GROUP BY và không được đặt trong hàm gom nhóm
C. Vì không thể dùng hàm COUNT với GROUP BY
D. Vì bảng student không có thuộc tính clazz_id
Đáp án: B
Giải thích: Khi gom nhóm theo `clazz_id`, mỗi nhóm có thể chứa nhiều sinh viên có `first_name` khác nhau. Việc SELECT trực tiếp cột `first_name` mà không có tiêu chí nhóm tương ứng sẽ khiến hệ thống không biết chọn tên của sinh viên nào để hiển thị, gây ra lỗi nhập nhằng cấu trúc dữ liệu.

Câu 69. Trong câu lệnh SQL, mệnh đề `ORDER BY 2 DESC, 1 ASC` có ý nghĩa là gì?
A. Sắp xếp kết quả giảm dần theo cột thứ 2, sau đó tăng dần theo cột thứ 1 trong danh sách SELECT
B. Sắp xếp tăng dần theo cột thứ 2, giảm dần theo cột thứ 1
C. Lấy ra 2 dòng đầu tiên của kết quả sắp xếp
D. Sắp xếp ngẫu nhiên dữ liệu
Đáp án: A
Giải thích: Số 2 và 1 đại diện cho vị trí thứ tự của các cột xuất hiện trong danh sách mệnh đề SELECT (tính từ trái qua phải). Câu lệnh thực hiện sắp xếp giảm dần theo cột thứ 2, nếu trùng giá trị thì sắp xếp tăng dần theo cột thứ 1.

Câu 70. Tác động của việc thêm mệnh đề `WITH CHECK OPTION` khi tạo VIEW ảo là gì?
A. Ngăn cản người dùng thực hiện truy vấn SELECT trên VIEW
B. Đảm bảo mọi câu lệnh chèn (INSERT) hoặc cập nhật (UPDATE) dữ liệu thông qua VIEW phải thỏa mãn điều kiện lọc của mệnh đề WHERE trong định nghĩa VIEW
C. Tăng tốc độ truy cập dữ liệu của VIEW
D. Mã hóa dữ liệu của VIEW để bảo mật
Đáp án: B
Giải thích: `WITH CHECK OPTION` là ràng buộc kiểm tra trên view, ngăn chặn các thao tác thay đổi dữ liệu qua view làm cho dòng dữ liệu đó không còn thuộc về phạm vi quản lý của view nữa (đảm bảo tính toàn vẹn dữ liệu qua view).

Câu 71. Giả sử ta có một VIEW ảo `v_student` được định nghĩa trên bảng gốc `student`. Nếu quản trị viên thực hiện câu lệnh xóa bảng gốc: `DROP TABLE student;` thì điều gì xảy ra với VIEW `v_student`?
A. VIEW `v_student` cũng tự động bị xóa khỏi hệ thống
B. VIEW `v_student` vẫn tồn tại định nghĩa trong từ điển dữ liệu nhưng rơi vào trạng thái không hợp lệ (Invalid), khi truy vấn qua VIEW sẽ báo lỗi do bảng gốc không còn tồn tại
C. VIEW `v_student` tự động chuyển đổi thành bảng vật lý lưu trữ dữ liệu cũ
D. Dữ liệu của bảng student được chuyển vào VIEW
Đáp án: B
Giải thích: Lệnh `DROP TABLE` bảng gốc không tự động xóa View định nghĩa trên nó (trừ khi dùng các công cụ đặc biệt). View vẫn tồn tại định nghĩa nhưng bị Invalid, mọi truy vấn qua View sau đó sẽ thất bại vì bảng gốc đã mất.

Câu 72. Trong quản trị quyền CSDL, quyền được cấp dạng `UPDATE(first_name) ON student TO tom;` cho phép người dùng Tom:
A. Cập nhật mọi cột của bảng student nếu dòng đó có tên là first_name
B. Chỉ được phép sửa đổi giá trị dữ liệu tại cột `first_name` trong bảng `student`, các cột khác không được phép sửa
C. Đổi tên cột first_name thành một tên khác
D. Xem thông tin của cột first_name
Đáp án: B
Giải thích: SQL hỗ trợ cấp quyền chi tiết trên từng cột thuộc tính cụ thể. Quyền `UPDATE(cột)` chỉ giới hạn quyền chỉnh sửa trên chính cột được liệt kê đó.

Câu 73. Hàm gom nhóm `AVG(percentage_final_exam)` hoạt động thế nào đối với các giá trị NULL xuất hiện trong cột thuộc tính này?
A. Coi giá trị NULL là số 0 và cộng vào tính trung bình bình thường
B. Bỏ qua hoàn toàn các dòng chứa giá trị NULL (không cộng vào tử số và không đếm vào mẫu số khi chia trung bình)
C. Trả về kết quả trung bình là NULL nếu có bất kỳ dòng nào chứa NULL
D. Nhân đôi các giá trị khác để bù vào giá trị NULL
Đáp án: B
Giải thích: Các hàm gom nhóm thống kê (trừ COUNT(*)) đều bỏ qua giá trị NULL khi xử lý, nghĩa là dòng chứa NULL không đóng góp vào phép cộng tổng và cũng không tính vào số lượng phần tử để chia trung bình.

Câu 74. Để tính số lượng các mức giá trị tín chỉ phân biệt (không tính trùng lặp) đang có trong bảng môn học `subject`, câu lệnh SQL nào sau đây là đúng?
A. `SELECT COUNT(credit) FROM subject;`
B. `SELECT COUNT(DISTINCT credit) FROM subject;`
C. `SELECT DISTINCT COUNT(credit) FROM subject;`
D. `SELECT COUNT(*) FROM (SELECT DISTINCT credit FROM subject);`
Đáp án: B
Giải thích: Đưa từ khóa `DISTINCT` vào bên trong hàm `COUNT(...)` giúp lọc danh sách các giá trị phân biệt trước khi thực hiện đếm số lượng.

Câu 75. Khi nào việc thực hiện phép tự kết nối (Self-join) là cần thiết trên một bảng dữ liệu?
A. Khi ta muốn kết nối bảng đó với một bảng danh mục khác
B. Khi ta cần so sánh hoặc thiết lập mối quan hệ giữa các bộ (dòng) dữ liệu khác nhau nằm trong cùng một bảng đó
C. Khi bảng đó không có khóa chính
D. Khi muốn xóa toàn bộ dữ liệu của bảng
Đáp án: B
Giải thích: Self-join được dùng khi ta cần đối chiếu thông tin giữa các dòng trong cùng một quan hệ (ví dụ: tìm nhân viên có lương cao hơn quản lý của họ, tìm môn học trùng tên nhưng khác tín chỉ).

Câu 76. Kết quả của phép kết nối ngoài đầy đủ `R FULL OUTER JOIN S ON R.id = S.id` bao gồm các dòng nào?
A. Chỉ các dòng có id trùng khớp giữa R và S
B. Các dòng khớp id của hai bên, kết hợp với các dòng của R không khớp S (điền NULL cột S), và các dòng của S không khớp R (điền NULL cột R)
C. Tất cả các dòng của R và S ghép chéo ngẫu nhiên
D. Chỉ các dòng không khớp id của cả hai bên
Đáp án: B
Giải thích: FULL OUTER JOIN bảo toàn thông tin của cả hai bảng. Nó trả về các dòng khớp nhau, các dòng dư của bảng trái điền NULL cột phải, và các dòng dư của bảng phải điền NULL cột trái.

Câu 77. Tại sao trong SQL chuẩn, ta bắt buộc phải đặt bí danh (Alias) cho các truy vấn con (Subquery) lồng trong mệnh đề FROM?
A. Để làm cho câu lệnh SQL chạy nhanh hơn
B. Để hệ thống CSDL có một tên quan hệ xác định nhằm tham chiếu và truy xuất các thuộc tính của bảng tạm đó ở các mệnh đề SELECT hoặc WHERE khác
C. Để mã hóa câu lệnh bảo mật
D. Để tránh việc trùng lặp khóa chính
Đáp án: B
Giải thích: Truy vấn con lồng trong FROM đóng vai trò như một quan hệ tạm thời. Để SELECT hoặc WHERE bên ngoài có thể gọi các cột của quan hệ tạm này, ta bắt buộc phải đặt bí danh làm tên đại diện cho nó.

Câu 78. Sự khác biệt chính về mặt lưu trữ vật lý giữa Materialized View và Virtual View là gì?
A. Materialized View lưu câu lệnh SELECT định nghĩa, Virtual View lưu dữ liệu thực tế
B. Materialized View thực sự lưu trữ dữ liệu kết quả trên đĩa cứng như một bảng vật lý, trong khi Virtual View chỉ lưu trữ định nghĩa câu lệnh truy vấn
C. Virtual View tốn dung lượng ổ đĩa hơn Materialized View
D. Không có sự khác biệt nào về lưu trữ
Đáp án: B
Giải thích: Virtual View chỉ là bảng ảo (không tốn đĩa lưu dữ liệu), còn Materialized View tính toán trước kết quả và lưu trữ vật lý trên đĩa để tăng tốc độ truy cập dữ liệu.

Câu 79. Phép toán tập hợp EXCEPT (hoặc MINUS trong Oracle) thực hiện hành động nào?
A. Lấy các dòng xuất hiện ở cả hai kết quả truy vấn
B. Trả về các dòng xuất hiện trong kết quả của truy vấn thứ nhất nhưng không xuất hiện trong kết quả của truy vấn thứ hai
C. Ghép toàn bộ dòng của hai bảng
D. Loại bỏ các dòng chứa giá trị NULL
Đáp án: B
Giải thích: Toán tử `EXCEPT` thực hiện phép hiệu tập hợp, loại bỏ khỏi kết quả truy vấn 1 những dòng trùng khớp với kết quả của truy vấn 2.

Câu 80. Khi thực hiện lệnh `REVOKE SELECT ON student FROM tom CASCADE;` từ quản trị viên DBA, biết rằng trước đó DBA cấp cho Tom kèm `WITH GRANT OPTION`, Tom đã cấp tiếp cho Jerry, Jerry cấp tiếp cho Anna. Hệ quả là:
A. Chỉ Tom bị thu hồi quyền, Jerry và Anna vẫn giữ quyền SELECT
B. Cả Tom, Jerry và Anna đều bị thu hồi quyền SELECT trên bảng student
C. Jerry bị thu hồi quyền, Tom và Anna không bị ảnh hưởng
D. Hệ thống báo lỗi và lệnh bị chặn đứng
Đáp án: B
Giải thích: Từ khóa `CASCADE` chỉ định thu hồi liên đới dây chuyền. Vì Jerry nhận quyền từ Tom, Anna nhận quyền từ Jerry, nên khi nguồn cấp của Tom bị thu hồi, toàn bộ nhánh cấp quyền gián tiếp phía dưới trên cây phân quyền đều bị thu hồi theo.

---

### PHẦN 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 81 ĐẾN 90

Câu 81. Những đặc điểm nào sau đây của định nghĩa VIEW khiến nó KHÔNG thể thực hiện thao tác cập nhật dữ liệu (`INSERT`, `UPDATE`, `DELETE`) trực tiếp?
A. Định nghĩa View chứa phép kết nối (JOIN) nhiều bảng gốc
B. Định nghĩa View chứa mệnh đề `GROUP BY` hoặc `HAVING`
C. Định nghĩa View chứa từ khóa loại trùng lặp `DISTINCT`
D. Mệnh đề SELECT của View chứa thuộc tính được tính toán từ các hàm số học
Đáp án: A, B, C, D
Giải thích: Cả 4 yếu tố trên đều vi phạm quy tắc ánh xạ 1-1 về dòng vật lý của Updatable View, khiến CSDL không thể xác định chính xác dòng nào ở bảng gốc cần cập nhật nên thao tác bị từ chối.

Câu 82. Trong câu lệnh SQL có sử dụng mệnh đề `GROUP BY`, những thuộc tính nào sau đây được phép xuất hiện hợp lệ trong mệnh đề SELECT?
A. Các thuộc tính xuất hiện trong danh sách của mệnh đề GROUP BY
B. Bất kỳ thuộc tính nào của bảng nguồn nếu nó được đặt bên trong các hàm gom nhóm (SUM, COUNT,...)
C. Tất cả các thuộc tính của bảng nguồn mà không cần điều kiện gì
D. Các thuộc tính không tham gia gom nhóm viết tự do
Đáp án: A, B
Giải thích: Khi gom nhóm, chỉ các thuộc tính phân nhóm (A) và các thuộc tính được tính toán qua hàm gom nhóm (B) mới được phép xuất hiện ở SELECT để đảm bảo cấu trúc dữ liệu không bị nhập nhằng.

Câu 83. Những phát biểu nào sau đây đúng về cơ chế hoạt động của toán tử `EXISTS` đối với truy vấn con?
A. EXISTS chỉ quan tâm tập kết quả của truy vấn con là rỗng hay không rỗng
B. EXISTS sẽ trả về TRUE nếu truy vấn con trả về ít nhất 1 dòng dữ liệu
C. EXISTS so khớp giá trị của một cột cụ thể
D. EXISTS thường được sử dụng hiệu quả kết hợp với truy vấn con liên kết (Correlated Subquery)
Đáp án: A, B, D
Giải thích: EXISTS kiểm tra sự tồn tại của dòng (A, B) chứ không so khớp giá trị cụ thể như IN (nên C sai). Nó thường dùng với truy vấn con liên kết để lọc dòng thỏa mãn ràng buộc (D).

Câu 84. Khi so sánh hai toán tử tập hợp `UNION` và `UNION ALL`, những nhận định nào sau đây là đúng?
A. `UNION` loại bỏ các dòng trùng lặp trong kết quả hội, còn `UNION ALL` giữ lại toàn bộ các dòng trùng lặp
B. `UNION ALL` thường thực thi nhanh hơn `UNION` vì hệ thống không phải tốn chi phí thực hiện thuật toán loại bỏ trùng lặp và sắp xếp
C. Cả hai toán tử đều yêu cầu hai quan hệ đầu vào phải tương thích tập hợp (cùng số cột, tương thích kiểu dữ liệu)
D. `UNION` giữ lại dòng trùng lặp, `UNION ALL` loại bỏ dòng trùng lặp
Đáp án: A, B, C
Giải thích: UNION loại trùng, UNION ALL giữ trùng (A đúng, D sai). UNION ALL thực thi nhanh hơn do không loại trùng (B đúng). Cả hai đều yêu cầu tương thích tập hợp (C đúng).

Câu 85. Những quyền nào sau đây được cấp ở cấp độ đối tượng dữ liệu cụ thể (bảng, view, thủ tục) trong hệ thống phân quyền SQL?
A. SELECT
B. INSERT
C. REFERENCES
D. EXECUTE
Đáp án: A, B, C, D
Giải thích: Cả 4 quyền trên đều thuộc danh mục quyền đối tượng (Object Privileges). SELECT, INSERT, REFERENCES áp dụng trên bảng/view; EXECUTE áp dụng trên thủ tục/hàm.

Câu 86. Việc sử dụng từ khóa `CASCADE` trong câu lệnh thu hồi quyền `REVOKE` giúp giải quyết vấn đề gì?
A. Tự động thu hồi dây chuyền các quyền phụ thuộc cấp dưới để tránh quyền mồ côi (orphaned privileges) trên cây phân quyền
B. Rút gọn câu lệnh thu hồi quyền
C. Xóa tài khoản người dùng cấp dưới
D. Đảm bảo tính nhất quán và an toàn bảo mật cho hệ thống phân quyền của cơ sở dữ liệu
Đáp án: A, B, D
Giải thích: CASCADE tự động làm sạch cây phân quyền cấp dưới khi nguồn cấp bị thu hồi, tránh tình trạng người dùng cấp dưới giữ quyền không hợp lệ (mồ côi nguồn cấp), đảm bảo bảo mật nhất quán (A, B, D đúng). Nó không xóa tài khoản người dùng nên C sai.

Câu 87. Những hàm gom nhóm nào sau đây mặc định sẽ bỏ qua (ignore) các giá trị NULL khi thực hiện tính toán thống kê trên cột?
A. SUM
B. AVG
C. MIN
D. MAX
Đáp án: A, B, C, D
Giải thích: Tất cả các hàm gom nhóm SUM, AVG, MIN, MAX và cả COUNT(tên_cột) đều bỏ qua giá trị NULL khi thực hiện tính toán.

Câu 88. Trong cú pháp SQL chuẩn, những mệnh đề nào sau đây chấp nhận sự xuất hiện của các câu lệnh truy vấn con (Subquery)?
A. Mệnh đề FROM
B. Mệnh đề WHERE
C. Mệnh đề HAVING
D. Mệnh đề SELECT
Đáp án: A, B, C, D
Giải thích: Truy vấn con có thể lồng trong FROM (như bảng tạm), WHERE/HAVING (phục vụ lọc điều kiện so sánh) hoặc SELECT (trả về giá trị vô hướng cho mỗi cột).

Câu 89. Những phép toán kết nối nào sau đây thuộc nhóm kết nối ngoài (Outer Join)?
A. LEFT JOIN
B. RIGHT JOIN
C. FULL JOIN
D. INNER JOIN
Đáp án: A, B, C
Giải thích: LEFT, RIGHT và FULL JOIN là các phép kết nối ngoài. INNER JOIN là phép kết nối trong thông thường.

Câu 90. Sự khác biệt về mặt cấu trúc cú pháp giữa mệnh đề `WHERE` và `HAVING` trong truy vấn SQL là gì?
A. WHERE không chấp nhận các hàm gom nhóm trực tiếp, còn HAVING chấp nhận các hàm gom nhóm
B. WHERE lọc dòng trước khi gom nhóm, HAVING lọc nhóm sau khi gom nhóm
C. WHERE chỉ đi kèm SELECT, HAVING chỉ đi kèm INSERT
D. WHERE lọc trên từng bộ dữ liệu riêng lẻ, HAVING lọc trên các nhóm bộ dữ liệu
Đáp án: A, B, D
Giải thích: WHERE lọc dòng trước và không dùng hàm gom nhóm (A, B). HAVING lọc nhóm và dùng hàm gom nhóm (D). C sai vì HAVING vẫn đi kèm SELECT khi truy vấn.

---

### PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 91 ĐẾN 100

Câu 91. Mệnh đề WHERE trong câu lệnh SQL không được phép chứa các hàm _____ trực tiếp để lọc dữ liệu.
Đáp án: gom nhóm
Giải thích: Các hàm gom nhóm (như SUM, AVG,...) tính toán tập hợp chỉ được dùng ở SELECT hoặc HAVING, không được dùng ở WHERE.

Câu 92. Trong truy vấn có GROUP BY, tất cả các thuộc tính ở danh sách SELECT mà không nằm trong hàm gom nhóm bắt buộc phải được khai báo trong mệnh đề _____.
Đáp án: GROUP BY
Giải thích: Đây là quy tắc cú pháp bắt buộc để tránh sự nhập nhằng dữ liệu khi gom nhóm.

Câu 93. Khác với UNION thực hiện hội loại bỏ trùng lặp, toán tử _____ ALL giúp giữ lại toàn bộ các bộ trùng lặp khi hội kết quả của hai câu lệnh SELECT.
Đáp án: UNION
Giải thích: UNION ALL thực hiện ghép kết quả mà không loại bỏ trùng lặp.

Câu 94. VIEW ảo thực chất chỉ là một câu lệnh SELECT được lưu định nghĩa trong hệ thống, do đó nó được xem là một quan hệ _____.
Đáp án: ảo
Giải thích: VIEW ảo không lưu trữ dữ liệu thực tế nên được gọi là quan hệ ảo.

Câu 95. Khi thu hồi quyền bằng câu lệnh REVOKE kèm từ khóa _____, hệ thống sẽ báo lỗi và ngăn chặn thực hiện nếu quyền đó đã được truyền tiếp cho người dùng khác.
Đáp án: RESTRICT
Giải thích: RESTRICT ngăn cản thu hồi quyền nếu tồn tại nhánh cấp quyền phụ thuộc phía dưới.

Câu 96. Kết nối ngoài đầy đủ (FULL OUTER JOIN) trả về kết quả là sự kết hợp dữ liệu giữa Left Outer Join và _____ Outer Join của hai quan hệ.
Đáp án: Right
Giải thích: FULL JOIN giữ lại toàn bộ các bộ không khớp từ cả hai bảng trái và phải.

Câu 97. Để sắp xếp kết quả tăng dần theo một thuộc tính trong mệnh đề ORDER BY, ta sử dụng từ khóa mặc định là _____.
Đáp án: ASC
Giải thích: ASC (Ascending) là từ khóa sắp xếp tăng dần trong ORDER BY.

Câu 98. Trong phép tự kết nối (Self-join), ta bắt buộc phải khai báo các _____ (bí danh) khác nhau cho cùng một bảng gốc trong mệnh đề FROM.
Đáp án: bí danh
Giải thích: Đặt bí danh (alias) khác nhau để hệ thống phân biệt được hai phiên bản của cùng một bảng khi tham chiếu thuộc tính.

Câu 99. Hàm gom nhóm `COUNT(*)` đếm số lượng dòng trong một bảng, bao gồm cả các dòng chứa giá trị _____.
Đáp án: NULL
Giải thích: COUNT(*) đếm toàn bộ số dòng dữ liệu bất kể dòng đó có chứa NULL hay không.

Câu 100. Mệnh đề HAVING đặt điều kiện lọc trên các _____ dữ liệu sau khi đã gom nhóm.
Đáp án: nhóm
Giải thích: HAVING lọc các nhóm bộ dữ liệu được tạo ra bởi GROUP BY.

---
---

## ĐỢT 3: MỨC ĐỘ VẬN DỤNG (CÂU 101 - 150)

---

### PHẦN 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 101 ĐẾN 130

Câu 101. Viết câu lệnh SQL tìm mã lớp (`clazz_id`) có sĩ số sinh viên nữ lớn hơn hoặc bằng 2.
A. `SELECT clazz_id, COUNT(student_id) FROM student WHERE gender = 'F' GROUP BY clazz_id HAVING COUNT(student_id) >= 2;`
B. `SELECT clazz_id, COUNT(student_id) FROM student GROUP BY clazz_id HAVING gender = 'F' AND COUNT(student_id) >= 2;`
C. `SELECT clazz_id FROM student WHERE gender = 'F' AND COUNT(student_id) >= 2 GROUP BY clazz_id;`
D. `SELECT clazz_id, COUNT(student_id) FROM student WHERE gender = 'F' AND COUNT(student_id) >= 2 GROUP BY clazz_id;`
Đáp án: A
Giải thích: Phép lọc dòng sinh viên nữ được thực hiện trước ở WHERE (`gender = 'F'`), sau đó gom nhóm theo `clazz_id`, và cuối cùng lọc các nhóm có số lượng $\ge 2$ ở HAVING (`COUNT(student_id) >= 2`). Các phương án khác viết sai cú pháp hoặc sai logic vị trí hàm gom nhóm.

Câu 102. Viết câu lệnh SQL tìm tên các môn học (`name` trong bảng `subject`) được giảng dạy bởi ít nhất 2 giảng viên khác nhau.
A. `SELECT name FROM subject sj JOIN teaching t ON sj.subject_id = t.subject_id GROUP BY sj.subject_id, name HAVING COUNT(t.lecturer_id) >= 2;`
B. `SELECT name FROM subject sj JOIN teaching t ON sj.subject_id = t.subject_id GROUP BY sj.subject_id, name HAVING COUNT(DISTINCT t.lecturer_id) >= 2;`
C. `SELECT name FROM subject sj, teaching t WHERE sj.subject_id = t.subject_id AND COUNT(t.lecturer_id) >= 2 GROUP BY name;`
D. `SELECT DISTINCT name FROM subject WHERE subject_id IN (SELECT subject_id FROM teaching GROUP BY subject_id HAVING COUNT(lecturer_id) >= 2);`
Đáp án: B
Giải thích: Để tìm môn được dạy bởi ít nhất 2 giảng viên khác nhau, ta kết nối bảng `subject` và `teaching`, gom nhóm theo môn học và dùng `COUNT(DISTINCT lecturer_id) >= 2` trong HAVING để đếm số giảng viên phân biệt (loại trừ trường hợp một giảng viên được phân công trùng lặp nhiều lần).

Câu 103. Cho hai quan hệ $R(a, b, c)$ và $S(a, c, d)$ có dữ liệu như ví dụ trong slide:
- $R = \{(1, An, 5), (2, Binh, 5), (3, Cuong, 7)\}$
- $S = \{(1, 5, X), (1, 7, Y), (2, 5, Z), (4, 1, Z)\}$
Khi thực hiện câu lệnh: `SELECT * FROM R NATURAL LEFT OUTER JOIN S;`, quan hệ kết quả thu được sẽ có bao nhiêu dòng?
A. 2 dòng
B. 3 dòng
C. 4 dòng
D. 5 dòng
Đáp án: B
Giải thích: Thuộc tính chung là a và c.
- Dòng (1, An, 5) của R có (a, c) = (1, 5) khớp với dòng (1, 5, X) của S $\to$ có bộ (1, 5, An, X).
- Dòng (2, Binh, 5) của R có (a, c) = (2, 5) khớp với dòng (2, 5, Z) của S $\to$ có bộ (2, 5, Binh, Z).
- Dòng (3, Cuong, 7) của R có (a, c) = (3, 7) không khớp dòng nào của S, giữ lại và điền NULL cho d $\to$ bộ (3, 7, Cuong, NULL).
Tổng cộng kết quả có đúng 3 dòng.

Câu 104. Cho hai quan hệ R và S có dữ liệu như ở Câu 103. Kết quả của câu lệnh: `SELECT * FROM R FULL OUTER JOIN S ON (R.a = S.a);` có bao nhiêu dòng?
A. 3 dòng
B. 4 dòng
C. 5 dòng
D. 6 dòng
Đáp án: C
Giải thích: Kết nối ngoài đầy đủ dựa trên `R.a = S.a`.
- R.a = 1 khớp với hai dòng S.a = 1 $\to$ tạo ra 2 dòng kết quả.
- R.a = 2 khớp với một dòng S.a = 2 $\to$ tạo ra 1 dòng kết quả.
- R.a = 3 không khớp dòng nào của S $\to$ giữ lại 1 dòng điền NULL cho cột S.
- S.a = 4 không khớp dòng nào của R $\to$ giữ lại 1 dòng điền NULL cho cột R.
Tổng cộng số dòng là: $2 + 1 + 1 + 1 = 5$ dòng.

Câu 105. Viết câu lệnh SQL cấp quyền SELECT và UPDATE (chỉ trên cột `address`) của bảng `student` cho người dùng `tom` đồng thời cho phép người dùng này có thể cấp tiếp hai quyền này cho người dùng khác.
A. `GRANT SELECT, UPDATE ON student TO tom WITH GRANT OPTION;`
B. `GRANT SELECT, UPDATE(address) ON student TO tom WITH GRANT OPTION;`
C. `GRANT SELECT, UPDATE(address) ON student TO tom WITH ADMIN OPTION;`
D. `GRANT SELECT, UPDATE ON student(address) TO tom WITH GRANT OPTION;`
Đáp án: B
Giải thích: Cú pháp cấp quyền trên cột cụ thể là `UPDATE(tên_cột)`. Để cấp quyền chuyển tiếp trên đối tượng CSDL, ta dùng `WITH GRANT OPTION`.

Câu 106. Viết câu lệnh thu hồi quyền INSERT trên bảng môn học `subject` từ người dùng `jerry`, yêu cầu tự động thu hồi dây chuyền toàn bộ các quyền phụ thuộc ở cấp dưới.
A. `REVOKE INSERT ON subject FROM jerry RESTRICT;`
B. `REVOKE INSERT ON subject FROM jerry CASCADE;`
C. `DELETE INSERT ON subject FROM jerry CASCADE;`
D. `REVOKE INSERT ON subject FROM jerry;`
Đáp án: B
Giải thích: Sử dụng lệnh `REVOKE ... FROM ... CASCADE` để thu hồi quyền kèm theo lan truyền thu hồi dây chuyền cấp dưới.

Câu 107. Viết câu lệnh SQL tìm mã giảng viên (`lecturer_id`) chủ nhiệm lớp học nhưng chưa từng được phân công giảng dạy môn học nào.
A. `SELECT lecturer_id FROM clazz EXCEPT SELECT lecturer_id FROM teaching;`
B. `SELECT DISTINCT lecturer_id FROM clazz WHERE lecturer_id NOT IN (SELECT lecturer_id FROM teaching);`
C. `SELECT c.lecturer_id FROM clazz c LEFT JOIN teaching t ON c.lecturer_id = t.lecturer_id WHERE t.subject_id IS NULL;`
D. Cả A, B, C đều đúng và tương đương
Đáp án: D
Giải thích: Cả 3 câu lệnh trên đều biểu diễn chính xác yêu cầu bằng các cách viết khác nhau (phép hiệu EXCEPT ở A, truy vấn con NOT IN ở B, và phép Left Join lọc NULL ở C).

Câu 108. Cho câu lệnh SQL sau:
```sql
SELECT student_id, AVG(final_score) 
FROM enrollment 
GROUP BY student_id 
HAVING AVG(final_score) > 8;
```
Ý nghĩa thực tế của kết quả câu lệnh này là gì?
A. Tìm các sinh viên có điểm thi cuối kỳ của mọi môn học đều lớn hơn 8
B. Tìm các sinh viên có điểm thi cuối kỳ trung bình của các môn đã đăng ký học lớn hơn 8
C. Đếm số môn học có điểm lớn hơn 8 của từng sinh viên
D. Tính điểm thi trung bình học kỳ của toàn bộ sinh viên
Đáp án: B
Giải thích: Mệnh đề `AVG(final_score)` tính trung bình điểm thi cuối kỳ của mỗi sinh viên (sau khi GROUP BY theo `student_id`), và `HAVING ... > 8` lọc ra những sinh viên có điểm trung bình này lớn hơn 8.

Câu 109. Cho bảng `enrollment(student_id, subject_id, semester, midterm_score, final_score)`. Ta muốn tìm mã sinh viên và số lượng môn học họ đã đăng ký trong học kỳ `'20172'`, chỉ lấy những sinh viên đăng ký từ 3 môn trở lên. Câu lệnh SQL nào đúng?
A. `SELECT student_id, COUNT(subject_id) FROM enrollment WHERE semester = '20172' GROUP BY student_id HAVING COUNT(subject_id) >= 3;`
B. `SELECT student_id, COUNT(subject_id) FROM enrollment GROUP BY student_id HAVING semester = '20172' AND COUNT(subject_id) >= 3;`
C. `SELECT student_id, COUNT(subject_id) FROM enrollment WHERE semester = '20172' AND COUNT(subject_id) >= 3 GROUP BY student_id;`
D. `SELECT student_id, COUNT(subject_id) FROM enrollment GROUP BY student_id, semester HAVING semester = '20172' AND COUNT(subject_id) >= 3;`
Đáp án: A
Giải thích: Lọc học kỳ thực hiện ở WHERE (`semester = '20172'`), gom nhóm theo `student_id`, đếm số môn và lọc điều kiện $\ge 3$ ở HAVING.

Câu 110. Viết câu lệnh SQL định nghĩa một View ảo mang tên `high_score_students` chứa mã sinh viên, mã môn học và điểm thi cuối kỳ lớn hơn hoặc bằng 9 của học kỳ `'20172'`.
A. `CREATE TABLE high_score_students AS SELECT student_id, subject_id, final_score FROM enrollment WHERE final_score >= 9 AND semester = '20172';`
B. `CREATE VIEW high_score_students AS SELECT student_id, subject_id, final_score FROM enrollment WHERE final_score >= 9 AND semester = '20172';`
C. `CREATE MATERIALIZED VIEW high_score_students AS SELECT student_id, subject_id, final_score FROM enrollment WHERE final_score >= 9;`
D. `DEFINE VIEW high_score_students AS SELECT student_id, subject_id, final_score FROM enrollment WHERE final_score >= 9 AND semester = '20172';`
Đáp án: B
Giải thích: Khung nhìn ảo được tạo bằng `CREATE VIEW ... AS SELECT ...`.

Câu 111. Câu lệnh nào dưới đây dùng để thu hồi quyền cấp quyền (Grant Option) đối với quyền SELECT trên bảng `lecturer` từ người dùng `jerry` mà không thu hồi quyền SELECT gốc của người này (yêu cầu thu hồi dây chuyền)?
A. `REVOKE SELECT ON lecturer FROM jerry CASCADE;`
B. `REVOKE GRANT OPTION FOR SELECT ON lecturer FROM jerry CASCADE;`
C. `REVOKE GRANT FOR SELECT ON lecturer FROM jerry RESTRICT;`
D. `REVOKE GRANT OPTION ON lecturer FROM jerry;`
Đáp án: B
Giải thích: Cú pháp chuẩn để thu hồi quyền cấp quyền là `REVOKE GRANT OPTION FOR <quyền> ON <đối_tượng> FROM <user> [CASCADE|RESTRICT];`.

Câu 112. Cho hai quan hệ $R(A, B) = \{(1, 10), (2, 20)\}$ và $S(B, C) = \{(10, 100), (30, 300)\}$. Kết quả của câu lệnh: `SELECT R.A, S.C FROM R CROSS JOIN S;` có bao nhiêu dòng?
A. 1 dòng
B. 2 dòng
C. 3 dòng
D. 4 dòng
Đáp án: D
Giải thích: Phép CROSS JOIN tạo ra tích Descartes kết hợp tất cả các bộ của hai bảng. Số lượng dòng bằng $2 \times 2 = 4$ dòng.

Câu 113. Viết câu lệnh SQL tìm các môn học có số tín chỉ (`credit`) lớn hơn số tín chỉ của toàn bộ các môn học thuộc chuyên ngành CNTT (mã môn học bắt đầu bằng 'IT').
A. `SELECT * FROM subject WHERE credit > ANY (SELECT credit FROM subject WHERE subject_id LIKE 'IT%');`
B. `SELECT * FROM subject WHERE credit > ALL (SELECT credit FROM subject WHERE subject_id LIKE 'IT%');`
C. `SELECT * FROM subject WHERE credit >= ALL (SELECT credit FROM subject WHERE subject_id LIKE 'IT%');`
D. `SELECT * FROM subject WHERE credit > (SELECT MAX(credit) FROM subject);`
Đáp án: B
Giải thích: Yêu cầu lớn hơn toàn bộ tương đương toán tử `> ALL` áp dụng trên tập tín chỉ của các môn học có mã bắt đầu bằng 'IT'.

Câu 114. Viết câu lệnh tìm thông tin giảng viên dạy môn học 'Cơ sở dữ liệu' bằng cách sử dụng truy vấn con trong mệnh đề FROM làm bảng tạm.
A. `SELECT l.* FROM lecturer l, (SELECT lecturer_id FROM teaching t JOIN subject sj ON t.subject_id = sj.subject_id WHERE sj.name = 'Cơ sở dữ liệu') temp WHERE l.lecturer_id = temp.lecturer_id;`
B. `SELECT l.* FROM lecturer l WHERE l.lecturer_id IN (SELECT lecturer_id FROM teaching t JOIN subject sj ON t.subject_id = sj.subject_id WHERE sj.name = 'Cơ sở dữ liệu');`
C. `SELECT l.* FROM lecturer l WHERE EXISTS (SELECT * FROM teaching t JOIN subject sj ON t.subject_id = sj.subject_id WHERE sj.name = 'Cơ sở dữ liệu' AND t.lecturer_id = l.lecturer_id);`
D. Cả A, B, C đều đúng và tương đương
Đáp án: D
Giải thích: Cả 3 câu lệnh đều cho kết quả chính xác và tương đương. Trong đó phương án A sử dụng truy vấn con lồng trong mệnh đề FROM làm bảng tạm kèm bí danh `temp` theo đúng yêu cầu đề bài.

Câu 115. Viết câu lệnh SQL lấy ra thông tin giảng viên (mã giảng viên) và số lớp học họ làm chủ nhiệm (yêu cầu hiển thị cả giảng viên không chủ nhiệm lớp nào với số lượng bằng 0).
A. `SELECT l.lecturer_id, COUNT(c.clazz_id) FROM lecturer l JOIN clazz c ON l.lecturer_id = c.lecturer_id GROUP BY l.lecturer_id;`
B. `SELECT l.lecturer_id, COUNT(c.clazz_id) FROM lecturer l LEFT JOIN clazz c ON l.lecturer_id = c.lecturer_id GROUP BY l.lecturer_id;`
C. `SELECT l.lecturer_id, COUNT(*) FROM lecturer l LEFT JOIN clazz c ON l.lecturer_id = c.lecturer_id GROUP BY l.lecturer_id;`
D. `SELECT c.lecturer_id, COUNT(c.clazz_id) FROM clazz c RIGHT JOIN lecturer l ON c.lecturer_id = l.lecturer_id GROUP BY c.lecturer_id;`
Đáp án: B
Giải thích: Phải sử dụng LEFT JOIN từ `lecturer` sang `clazz` và đếm `COUNT(c.clazz_id)` để đảm bảo giảng viên không chủ nhiệm lớp nào thì `clazz_id` mang giá trị NULL và được hàm COUNT đếm ra kết quả bằng 0. Nếu dùng COUNT(*) ở C, các dòng không chủ nhiệm vẫn bị đếm là 1 dòng (chứa NULL) và trả về sĩ số bằng 1 (sai).

Câu 116. Cho bảng `student(student_id, first_name, last_name, clazz_id)`. Ta muốn tìm các sinh viên có họ và tên trùng với họ và tên của lớp trưởng lớp họ (monitor_id trong clazz). Biểu thức SQL nào đúng?
A. `SELECT s.student_id, s.last_name, s.first_name FROM student s JOIN clazz c ON s.clazz_id = c.clazz_id JOIN student m ON c.monitor_id = m.student_id WHERE s.first_name = m.first_name AND s.last_name = m.last_name;`
B. `SELECT s.student_id, s.last_name, s.first_name FROM student s, clazz c WHERE s.clazz_id = c.clazz_id AND s.first_name = c.name;`
C. `SELECT s.student_id FROM student s WHERE s.student_id IN (SELECT monitor_id FROM clazz);`
D. `SELECT s.student_id FROM student s JOIN clazz c ON s.clazz_id = c.clazz_id WHERE s.student_id = c.monitor_id;`
Đáp án: A
Giải thích: Ta cần nối bảng sinh viên hiện tại (`s`) với lớp học của họ (`c`) để xác định ai là lớp trưởng (`monitor_id`), sau đó nối tiếp với bảng sinh viên lần hai (`m`) để lấy thông tin họ tên lớp trưởng và so sánh trùng họ tên.

Câu 117. Trong phân quyền cơ sở dữ liệu, để cho phép người dùng `tom` có thể thiết lập các ràng buộc tham chiếu khóa ngoại từ bảng của họ đến bảng `subject` của hệ thống, quản trị viên cần cấp quyền nào?
A. `GRANT SELECT ON subject TO tom;`
B. `GRANT REFERENCES ON subject TO tom;`
C. `GRANT FOREIGN KEY ON subject TO tom;`
D. `GRANT UPDATE ON subject TO tom;`
Đáp án: B
Giải thích: Quyền `REFERENCES` là quyền đặc biệt cấp cho người dùng khác để họ có thể tham chiếu cột của bảng làm khóa ngoại trong các khai báo bảng của họ.

Câu 118. Để thu hồi quyền SELECT trên bảng `student` từ người dùng `jerry`, biết Jerry đã cấp tiếp quyền này cho `anna`, và ta muốn hệ thống tự động ngăn chặn (báo lỗi) không cho thực hiện nếu việc thu hồi này làm ảnh hưởng đến Anna, ta dùng lệnh nào?
A. `REVOKE SELECT ON student FROM jerry RESTRICT;`
B. `REVOKE SELECT ON student FROM jerry CASCADE;`
C. `REVOKE SELECT ON student FROM jerry;`
D. `REVOKE SELECT ON student FROM jerry FORCE;`
Đáp án: A
Giải thích: Từ khóa `RESTRICT` ngăn chặn thực thi câu lệnh thu hồi nếu quyền đó đã được cấp tiếp cho bên thứ ba.

Câu 119. Viết câu lệnh SQL tìm mã môn học có nhiều sinh viên đăng ký học nhất trong học kỳ `'20172'`.
A. `SELECT subject_id FROM enrollment WHERE semester = '20172' GROUP BY subject_id HAVING COUNT(student_id) >= ALL (SELECT COUNT(student_id) FROM enrollment WHERE semester = '20172' GROUP BY subject_id);`
B. `SELECT subject_id, MAX(COUNT(student_id)) FROM enrollment WHERE semester = '20172' GROUP BY subject_id;`
C. `SELECT subject_id FROM enrollment WHERE semester = '20172' AND COUNT(student_id) = MAX(COUNT(student_id)) GROUP BY subject_id;`
D. `SELECT subject_id FROM enrollment WHERE semester = '20172' GROUP BY subject_id HAVING COUNT(student_id) > ALL (SELECT COUNT(student_id) FROM enrollment WHERE semester = '20172' GROUP BY subject_id);`
Đáp án: A
Giải thích: Sử dụng mệnh đề `HAVING COUNT(student_id) >= ALL (...)` so sánh số lượng sinh viên đăng ký của mỗi môn với danh sách số lượng đăng ký của toàn bộ các môn học trong cùng kỳ học đó.

Câu 120. Lập danh sách các sinh viên nữ thuộc lớp `'CNTT1.01-K61'` và sắp xếp kết quả tăng dần theo tên (`first_name`), nếu trùng tên thì giảm dần theo ngày sinh (`dob`).
A. `SELECT s.* FROM student s JOIN clazz c ON s.clazz_id = c.clazz_id WHERE s.gender = 'F' AND c.name = 'CNTT1.01-K61' ORDER BY s.first_name ASC, s.dob DESC;`
B. `SELECT s.* FROM student s JOIN clazz c ON s.clazz_id = c.clazz_id WHERE s.gender = 'F' AND c.name = 'CNTT1.01-K61' ORDER BY s.first_name DESC, s.dob ASC;`
C. `SELECT s.* FROM student s WHERE gender = 'F' ORDER BY first_name, dob;`
D. `SELECT s.* FROM student s JOIN clazz c ON s.clazz_id = c.clazz_id WHERE s.gender = 'F' AND c.name = 'CNTT1.01-K61' ORDER BY s.first_name, s.dob;`
Đáp án: A
Giải thích: Cú pháp sắp xếp `ORDER BY s.first_name ASC, s.dob DESC` sắp xếp tăng dần theo cột thứ nhất và giảm dần theo cột thứ hai.

Câu 121. Tìm các mã sinh viên đăng ký học ít nhất một môn học thuộc học kỳ `'20171'` nhưng không đăng ký môn học nào trong học kỳ `'20172'`.
A. `SELECT student_id FROM enrollment WHERE semester = '20171' EXCEPT SELECT student_id FROM enrollment WHERE semester = '20172';`
B. `SELECT student_id FROM enrollment WHERE semester = '20171' UNION SELECT student_id FROM enrollment WHERE semester = '20172';`
C. `SELECT student_id FROM enrollment WHERE semester = '20171' INTERSECT SELECT student_id FROM enrollment WHERE semester = '20172';`
D. `SELECT student_id FROM enrollment WHERE semester = '20171' AND semester <> '20172';`
Đáp án: A
Giải thích: Phép toán hiệu `EXCEPT` lấy tập sinh viên học kỳ 20171 trừ đi tập sinh viên học kỳ 20172.

Câu 122. Để tính điểm tổng kết môn học của sinh viên trong bảng `enrollment` biết điểm tổng kết bằng 30% điểm giữa kỳ (`midterm_score`) cộng 70% điểm cuối kỳ (`final_score`), biểu thức SQL nào đúng?
A. `SELECT student_id, subject_id, midterm_score * 0.3 + final_score * 0.7 AS final_grade FROM enrollment;`
B. `SELECT student_id, subject_id, midterm_score + final_score / 2 AS final_grade FROM enrollment;`
C. `SELECT student_id, subject_id, SUM(midterm_score, final_score) FROM enrollment;`
D. `SELECT student_id, subject_id, AVG(midterm_score + final_score) FROM enrollment;`
Đáp án: A
Giải thích: Tính toán số học trực tiếp trên từng bộ dữ liệu: `midterm_score * 0.3 + final_score * 0.7`.

Câu 123. Để tìm các môn học có số tín chỉ bằng 3 hoặc 4 tín chỉ, ta dùng phép toán UNION:
A. `SELECT * FROM subject WHERE credit = 3 UNION SELECT * FROM subject WHERE credit = 4;`
B. `SELECT * FROM subject WHERE credit = 3 INTERSECT SELECT * FROM subject WHERE credit = 4;`
C. `SELECT * FROM subject WHERE credit = 3 EXCEPT SELECT * FROM subject WHERE credit = 4;`
D. `SELECT * FROM subject WHERE credit = 3 UNION ALL SELECT * FROM subject WHERE credit = 3;`
Đáp án: A
Giải thích: Phép hội `UNION` lấy các môn học có 3 tín chỉ gộp với các môn có 4 tín chỉ.

Câu 124. Lấy thông tin họ tên sinh viên và điểm thi cuối kỳ của họ cho môn học mang mã `'IT3090'` (sử dụng JOIN tường minh):
A. `SELECT s.last_name || ' ' || s.first_name, e.final_score FROM student s JOIN enrollment e ON s.student_id = e.student_id WHERE e.subject_id = 'IT3090';`
B. `SELECT s.last_name || ' ' || s.first_name, e.final_score FROM student s, enrollment e WHERE e.subject_id = 'IT3090';`
C. `SELECT s.last_name, e.final_score FROM student s NATURAL JOIN enrollment e WHERE e.subject_id = 'IT3090';`
D. `SELECT s.last_name || ' ' || s.first_name, e.final_score FROM student s CROSS JOIN enrollment e WHERE e.subject_id = 'IT3090';`
Đáp án: A
Giải thích: Nối bảng `student` và `enrollment` theo cú pháp JOIN tường minh `JOIN ... ON s.student_id = e.student_id`.

Câu 125. Cho hai quan hệ $R(A, B) = \{(1, 2), (3, 4)\}$ và $S(A, B) = \{(1, 2), (5, 6)\}$. Câu lệnh `SELECT * FROM R INTERSECT SELECT * FROM S;` trả về bao nhiêu bộ?
A. 1 bộ
B. 2 bộ
C. 3 bộ
D. 4 bộ
Đáp án: A
Giải thích: Phép giao `INTERSECT` chỉ trả về bộ trùng khớp duy nhất xuất hiện trong cả hai bảng là dòng `(1, 2)`.

Câu 126. Tìm sinh viên có điểm thi giữa kỳ lớn nhất môn học có mã `'IT1110'` trong học kỳ `'20171'`.
A. `SELECT student_id FROM enrollment WHERE subject_id = 'IT1110' AND semester = '20171' AND midterm_score >= ALL (SELECT midterm_score FROM enrollment WHERE subject_id = 'IT1110' AND semester = '20171');`
B. `SELECT student_id FROM enrollment WHERE midterm_score = MAX(midterm_score);`
C. `SELECT student_id FROM enrollment WHERE subject_id = 'IT1110' AND midterm_score > ALL (SELECT midterm_score FROM enrollment);`
D. `SELECT student_id, MAX(midterm_score) FROM enrollment WHERE subject_id = 'IT1110' GROUP BY student_id;`
Đáp án: A
Giải thích: Lọc môn học và kỳ học, so sánh điểm thi giữa kỳ lớn hơn hoặc bằng toàn bộ điểm thi giữa kỳ của các sinh viên khác học cùng môn học đó trong cùng học kỳ.

Câu 127. Câu lệnh SQL nào dùng để cấp mọi quyền hạn thao tác (SELECT, INSERT, UPDATE, DELETE, REFERENCES, TRIGGER) trên bảng `student` cho user `admin_school`?
A. `GRANT ALL ON student TO admin_school;`
B. `GRANT SELECT, INSERT, UPDATE ON student TO admin_school;`
C. `GRANT ALL PRIVILEGES ON student TO admin_school;`
D. Cả A và C đều đúng và tương đương
Đáp án: D
Giải thích: Trong chuẩn SQL, cả `GRANT ALL` và `GRANT ALL PRIVILEGES` đều dùng để cấp tất cả các quyền hạn đối tượng cho người dùng.

Câu 128. Viết lệnh tạo View ảo tên `v_lecturer_teaching` hiển thị họ tên giảng viên và số môn học họ giảng dạy.
A. `CREATE VIEW v_lecturer_teaching AS SELECT l.lecturer_id, l.last_name || ' ' || l.first_name AS fullname, COUNT(t.subject_id) AS total_subjects FROM lecturer l LEFT JOIN teaching t ON l.lecturer_id = t.lecturer_id GROUP BY l.lecturer_id, l.last_name, l.first_name;`
B. `CREATE VIEW v_lecturer_teaching AS SELECT l.lecturer_id, COUNT(t.subject_id) FROM lecturer l JOIN teaching t ON l.lecturer_id = t.lecturer_id GROUP BY l.lecturer_id;`
C. `CREATE VIEW v_lecturer_teaching AS SELECT l.lecturer_id, l.last_name, COUNT(t.subject_id) FROM lecturer l, teaching t WHERE l.lecturer_id = t.lecturer_id GROUP BY l.lecturer_id;`
D. `CREATE MATERIALIZED VIEW v_lecturer_teaching AS SELECT lecturer_id, COUNT(*) FROM teaching GROUP BY lecturer_id;`
Đáp án: A
Giải thích: View ảo hiển thị đầy đủ họ tên và đếm số môn dạy, sử dụng LEFT JOIN để không bỏ sót các giảng viên chưa phân công giảng dạy (số môn = 0).

Câu 129. Lệnh SQL nào tìm các sinh viên có ngày sinh sau ngày sinh của tất cả các sinh viên học lớp `'CNTT1.01-K61'`?
A. `SELECT * FROM student WHERE dob > ALL (SELECT s2.dob FROM student s2 JOIN clazz c ON s2.clazz_id = c.clazz_id WHERE c.name = 'CNTT1.01-K61');`
B. `SELECT * FROM student WHERE dob < ALL (SELECT s2.dob FROM student s2 JOIN clazz c ON s2.clazz_id = c.clazz_id WHERE c.name = 'CNTT1.01-K61');`
C. `SELECT * FROM student WHERE dob > ANY (SELECT s2.dob FROM student s2 JOIN clazz c ON s2.clazz_id = c.clazz_id WHERE c.name = 'CNTT1.01-K61');`
D. `SELECT * FROM student WHERE dob > (SELECT MIN(dob) FROM student);`
Đáp án: A
Giải thích: Ngày sinh sau nghĩa là dob lớn hơn (ngày sinh lớn hơn đại diện cho người trẻ hơn, sinh sau). So sánh sau tất cả tương ứng dùng toán tử `> ALL` kết quả ngày sinh lớp đó.

Câu 130. Cho hai quan hệ R và S có dữ liệu như ở Câu 103. Kết quả của câu lệnh: `SELECT * FROM R NATURAL JOIN S;` là quan hệ gồm bộ dữ liệu nào?
A. Dòng (1, 10, 100)
B. Dòng (1, 5, An, X) và dòng (2, 5, Binh, Z)
C. Dòng (1, An, 5, X) và dòng (2, Binh, 5, Z)
D. Quan hệ rỗng
Đáp án: B
Giải thích: NATURAL JOIN tìm các cặp trùng khớp trên toàn bộ thuộc tính chung (a và c). Chỉ có hai cặp (1, 5) và (2, 5) trùng khớp, kết quả trả về đúng hai bộ dữ liệu này.

---

### PHẦN 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 131 ĐẾN 140

Câu 131. Những câu lệnh SQL nào sau đây tìm mã các sinh viên đã đăng ký học môn 'IT3080' hoặc môn 'IT3090'?
A. `SELECT student_id FROM enrollment WHERE subject_id = 'IT3080' UNION SELECT student_id FROM enrollment WHERE subject_id = 'IT3090';`
B. `SELECT student_id FROM enrollment WHERE subject_id IN ('IT3080', 'IT3090');`
C. `SELECT DISTINCT student_id FROM enrollment WHERE subject_id = 'IT3080' OR subject_id = 'IT3090';`
D. `SELECT student_id FROM enrollment WHERE subject_id = 'IT3080' INTERSECT SELECT student_id FROM enrollment WHERE subject_id = 'IT3090';`
Đáp án: A, B, C
Giải thích: Điều kiện "hoặc" được biểu diễn bằng phép UNION giữa hai truy vấn (A), dùng toán tử IN (B) hoặc điều kiện OR ở WHERE (C). Phương án D thực hiện phép giao tìm sinh viên học cả hai môn.

Câu 132. Những câu lệnh SQL nào sau đây tìm mã sinh viên học cả hai môn 'IT3080' và 'IT3090'?
A. `SELECT student_id FROM enrollment WHERE subject_id = 'IT3080' INTERSECT SELECT student_id FROM enrollment WHERE subject_id = 'IT3090';`
B. `SELECT e1.student_id FROM enrollment e1 JOIN enrollment e2 ON e1.student_id = e2.student_id WHERE e1.subject_id = 'IT3080' AND e2.subject_id = 'IT3090';`
C. `SELECT student_id FROM enrollment WHERE subject_id = 'IT3080' AND subject_id = 'IT3090';`
D. `SELECT student_id FROM enrollment e WHERE subject_id = 'IT3080' AND EXISTS (SELECT * FROM enrollment WHERE student_id = e.student_id AND subject_id = 'IT3090');`
Đáp án: A, B, D
Giải thích: A dùng phép giao INTERSECT. B sử dụng tự kết nối. D sử dụng EXISTS kiểm tra tồn tại. C sai vì một dòng đăng ký chỉ có duy nhất 1 subject_id, điều kiện bằng AND trên cùng một dòng luôn rỗng.

Câu 133. Cho bảng R(a, b, c) và S(a, c, d) có dữ liệu như ví dụ trong slide (đã nêu ở Câu 103). Những phát biểu nào sau đây đúng?
A. Kết quả của `R NATURAL LEFT OUTER JOIN S` chứa đúng 3 dòng.
B. Kết quả của `R FULL OUTER JOIN S ON (R.a = S.a)` chứa đúng 5 dòng.
C. Kết quả của `R NATURAL RIGHT OUTER JOIN S` chứa đúng 4 dòng.
D. Kết quả của `R CROSS JOIN S` chứa đúng 12 dòng.
Đáp án: A, B, C, D
Giải thích: 
- A đúng (đã chứng minh ở Câu 103).
- B đúng (đã chứng minh ở Câu 104).
- C đúng (S có 4 dòng, khi Right Join tự nhiên có 2 dòng khớp R và 2 dòng không khớp R được giữ lại $\to$ tổng cộng 4 dòng).
- D đúng (CROSS JOIN = tích Descartes: $3 \times 4 = 12$ dòng).

Câu 134. Những câu lệnh SQL nào sau đây tìm mã giảng viên chưa từng được phân công giảng dạy bất kỳ môn học nào?
A. `SELECT lecturer_id FROM lecturer EXCEPT SELECT lecturer_id FROM teaching;`
B. `SELECT lecturer_id FROM lecturer WHERE lecturer_id NOT IN (SELECT lecturer_id FROM teaching);`
C. `SELECT l.lecturer_id FROM lecturer l WHERE NOT EXISTS (SELECT * FROM teaching WHERE lecturer_id = l.lecturer_id);`
D. `SELECT l.lecturer_id FROM lecturer l LEFT JOIN teaching t ON l.lecturer_id = t.lecturer_id WHERE t.subject_id IS NULL;`
Đáp án: A, B, C, D
Giải thích: Cả 4 câu lệnh đều là các cách biểu diễn đúng cho truy vấn loại trừ (chưa từng dạy môn nào).

Câu 135. Những câu lệnh REVOKE nào sau đây thực hiện thành công nếu người dùng A muốn thu hồi quyền SELECT trên bảng student từ người dùng B (A đã cấp cho B, B đã cấp tiếp cho C), biết A muốn thu hồi dây chuyền và chấp nhận mất quyền của C?
A. `REVOKE SELECT ON student FROM B CASCADE;`
B. `REVOKE SELECT ON student FROM B RESTRICT;`
C. `REVOKE SELECT ON student FROM C;`
D. `REVOKE SELECT ON student FROM B;`
Đáp án: A, C
Giải thích: Lệnh A dùng CASCADE thu hồi thành công cả B và C. Lệnh C thu hồi riêng của C trước (thành công vì C là nút lá), sau đó mới thu hồi B. Lệnh B dùng RESTRICT bị lỗi do tồn tại C. Lệnh D tùy thuộc hệ quản trị mặc định là RESTRICT nên không chắc chắn thành công.

Câu 136. Những VIEW nào sau đây thỏa mãn điều kiện là một VIEW cập nhật được (Updatable View)?
A. `CREATE VIEW v1 AS SELECT student_id, first_name, last_name FROM student WHERE gender = 'F';`
B. `CREATE VIEW v2 AS SELECT DISTINCT clazz_id FROM student;`
C. `CREATE VIEW v3 AS SELECT student_id, subject_id, final_score FROM enrollment WHERE semester = '20172';`
D. `CREATE VIEW v4 AS SELECT clazz_id, COUNT(*) FROM student GROUP BY clazz_id;`
Đáp án: A, C
Giải thích: View v1 và v3 chỉ định nghĩa trên một bảng gốc, không chứa DISTINCT, không gom nhóm nên cập nhật được. View v2 chứa DISTINCT và v4 chứa GROUP BY nên không thể cập nhật trực tiếp.

Câu 137. Cho yêu cầu: "Tìm sinh viên có điểm thi cuối kỳ trung bình lớn hơn 8 trong học kỳ '20172'". Những mệnh đề nào sau đây bắt buộc phải xuất hiện trong câu lệnh SQL để giải quyết yêu cầu?
A. `GROUP BY student_id`
B. `HAVING AVG(final_score) > 8`
C. `WHERE semester = '20172'`
D. `ORDER BY student_id`
Đáp án: A, B, C
Giải thích: Đề bài yêu cầu tính điểm trung bình (cần GROUP BY theo sinh viên), lọc học kỳ (cần WHERE), lọc kết quả trung bình (cần HAVING). ORDER BY chỉ dùng để sắp xếp hiển thị, không bắt buộc.

Câu 138. Những phát biểu nào đúng về việc thực hiện phép hiệu `EXCEPT` giữa hai câu lệnh truy vấn?
A. Hai câu lệnh truy vấn phải có cùng số lượng thuộc tính ở SELECT
B. Các thuộc tính ở cùng vị trí cột của hai câu lệnh phải tương thích kiểu dữ liệu
C. Kết quả của phép EXCEPT mặc định loại bỏ các dòng trùng lặp
D. Phép toán EXCEPT có tính chất giao hoán
Đáp án: A, B, C
Giải thích: EXCEPT là phép toán tập hợp nên yêu cầu tương thích tập hợp (A, B) và tự loại trùng lặp (C). Phép hiệu EXCEPT không có tính giao hoán ($R - S \neq S - R$) nên D sai.

Câu 139. Những câu lệnh SQL nào đúng để cấp quyền SELECT cho người dùng `A` đồng thời cho phép `A` cấp tiếp quyền SELECT này cho người dùng `B`?
A. `GRANT SELECT ON student TO A WITH GRANT OPTION;`
B. `GRANT SELECT ON student TO A;`
C. `GRANT SELECT ON student TO A, B;`
D. `GRANT SELECT ON student TO A WITH ADMIN OPTION;`
Đáp án: A
Giải thích: Để A có quyền cấp quyền SELECT trên bảng cho B, ta phải cấp cho A kèm từ khóa `WITH GRANT OPTION`. Từ khóa `WITH ADMIN OPTION` chỉ dùng cho quyền hệ thống (System Privileges) trong Oracle.

Câu 140. Để tìm mã môn học và số lượng sinh viên học môn học đó trong học kỳ '20172', chỉ lấy các môn có ít nhất 10 sinh viên học, ta viết câu lệnh SQL nào?
A. `SELECT subject_id, COUNT(student_id) FROM enrollment WHERE semester = '20172' GROUP BY subject_id HAVING COUNT(student_id) >= 10;`
B. `SELECT subject_id, COUNT(student_id) FROM enrollment WHERE semester = '20172' GROUP BY subject_id HAVING COUNT(*) >= 10;`
C. `SELECT subject_id, COUNT(*) FROM enrollment WHERE semester = '20172' GROUP BY subject_id HAVING COUNT(student_id) >= 10;`
D. `SELECT subject_id, COUNT(student_id) FROM enrollment GROUP BY subject_id HAVING semester = '20172' AND COUNT(student_id) >= 10;`
Đáp án: A, B, C
Giải thích: Cả 3 câu lệnh A, B, C đều tương đương và đúng cú pháp. D sai vì semester không nằm trong GROUP BY nên không thể đặt điều kiện logic trực tiếp ở HAVING như vậy.

---

### PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 141 ĐẾN 150

Câu 141. Để cấp quyền thực thi thủ tục `calculate_gpa` cho user `lecturer_user`, ta dùng lệnh: `GRANT _____ ON calculate_gpa TO lecturer_user;`.
Đáp án: EXECUTE
Giải thích: Quyền `EXECUTE` dùng để cấp quyền chạy thủ tục hoặc hàm cho người dùng khác.

Câu 142. Kết quả của phép toán tập hợp `SELECT student_id FROM enrollment EXCEPT SELECT student_id FROM student;` luôn là một quan hệ _____.
Đáp án: rỗng
Giải thích: Do có ràng buộc khóa ngoại tham chiếu từ student_id trong enrollment đến student_id trong student, nên mọi sinh viên có trong enrollment chắc chắn phải tồn tại trong student. Phép trừ này luôn rỗng.

Câu 143. Cho dữ liệu bảng R và S như trong slide (đã nêu ở Câu 103). Số dòng kết quả của phép kết nối `R NATURAL LEFT OUTER JOIN S` là _____.
Đáp án: 3
Giải thích: Đã phân tích ở Câu 103, kết quả có đúng 3 dòng.

Câu 144. Cho bảng `student` gồm 5 dòng. Khi thực hiện câu lệnh: `SELECT COUNT(*) FROM student WHERE gender = 'F' OR gender = 'M';`. Giả sử 5 sinh viên đều có giới tính khác NULL, kết quả trả về là _____.
Đáp án: 5
Giải thích: Vì cả 5 dòng đều thỏa mãn điều kiện chọn lọc giới tính (không NULL), nên hàm COUNT(*) đếm ra tổng số dòng là 5.

Câu 145. Để thu hồi quyền UPDATE trên cột `address` của bảng student từ user `tom`, ta viết: `REVOKE UPDATE(_____) ON student FROM tom;`.
Đáp án: address
Giải thích: Cú pháp thu hồi quyền trên cột tương tự cấp quyền, chỉ rõ cột `address` trong ngoặc đơn.

Câu 146. Cho câu lệnh: `SELECT clazz_id, COUNT(student_id) FROM student GROUP BY clazz_id HAVING COUNT(student_id) > 10;`. Để tối ưu hóa tốc độ câu lệnh, ta có thể lọc trước các dòng sinh viên nữ bằng cách thêm mệnh đề `WHERE gender = 'F'` vào ngay trước mệnh đề _____.
Đáp án: GROUP BY
Giải thích: Mệnh đề WHERE đặt lọc điều kiện trước GROUP BY để giảm số bộ dữ liệu tham gia gom nhóm.

Câu 147. Khi tạo một Materialized View, kết quả truy vấn được lưu trữ thực tế trên đĩa đệm. Để cập nhật dữ liệu của View khi bảng gốc thay đổi, ta phải thực hiện câu lệnh _____ View.
Đáp án: REFRESH
Giải thích: Lệnh REFRESH dùng để đồng bộ và cập nhật lại dữ liệu cho Materialized View.

Câu 148. Cú pháp SQL dùng để đổi tên cột hiển thị của kết quả truy vấn là từ khóa _____.
Đáp án: AS
Giải thích: Từ khóa `AS` dùng để đặt bí danh (Alias) cho cột hoặc bảng.

Câu 149. Lệnh tạo View ảo có tên là `v_subject` chứa các môn học 3 tín chỉ: `CREATE VIEW v_subject AS SELECT * FROM subject WHERE credit = _____;`.
Đáp án: 3
Giải thích: Điền số 3 tín chỉ vào điều kiện lọc WHERE.

Câu 150. Kết quả của câu lệnh `SELECT student_id FROM enrollment WHERE subject_id = 'IT3090' INTERSECT SELECT student_id FROM enrollment WHERE subject_id = 'IT3080';` trả về danh sách các sinh viên đăng ký _____ hai môn học này.
Đáp án: cả
Giải thích: Phép giao INTERSECT trả về sinh viên đăng ký đồng thời cả hai môn học.

---
---

## ĐỢT 4: MỨC ĐỘ VẬN DỤNG CAO (CÂU 151 - 200)

---

### PHẦN 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 151 ĐẾN 180

Câu 151. Trong tối ưu hóa câu lệnh SQL, ta có câu lệnh lồng nhau chưa tối ưu sau: `SELECT * FROM student WHERE clazz_id IN (SELECT clazz_id FROM clazz WHERE name = 'CNTT1');`. Câu lệnh nào tương đương và tối ưu hơn bằng cách chuyển sang phép kết nối JOIN?
A. `SELECT s.* FROM student s JOIN clazz c ON s.clazz_id = c.clazz_id WHERE c.name = 'CNTT1';`
B. `SELECT s.* FROM student s CROSS JOIN clazz c WHERE c.name = 'CNTT1';`
C. `SELECT s.* FROM student s LEFT JOIN clazz c ON s.clazz_id = c.clazz_id WHERE c.name = 'CNTT1';`
D. `SELECT s.* FROM student s, clazz c WHERE s.first_name = c.name;`
Đáp án: A
Giải thích: Sử dụng phép kết nối trong INNER JOIN (A) thay thế cho truy vấn con `IN` giúp bộ tối ưu hóa truy vấn của DBMS (Query Optimizer) có thể thực hiện các thuật toán tìm kiếm chỉ mục (Index) hiệu quả hơn, tránh quét toàn bộ bảng phụ.

Câu 152. Cho câu lệnh lồng nhau sau: `SELECT l.* FROM lecturer l WHERE EXISTS (SELECT * FROM teaching t WHERE t.lecturer_id = l.lecturer_id AND t.subject_id = 'IT3090');`. Câu lệnh nào tương đương và tối ưu hơn?
A. `SELECT l.* FROM lecturer l JOIN teaching t ON l.lecturer_id = t.lecturer_id WHERE t.subject_id = 'IT3090';` (Sai vì nếu giảng viên dạy nhiều lớp của môn này sẽ bị trùng lặp dòng giảng viên)
B. `SELECT DISTINCT l.* FROM lecturer l JOIN teaching t ON l.lecturer_id = t.lecturer_id WHERE t.subject_id = 'IT3090';`
C. `SELECT l.* FROM lecturer l CROSS JOIN teaching t WHERE t.subject_id = 'IT3090';`
D. `SELECT l.* FROM lecturer l, teaching t WHERE t.subject_id = 'IT3090';`
Đáp án: B
Giải thích: Khi chuyển đổi `EXISTS` thành `JOIN`, ta phải thêm từ khóa `DISTINCT` (B) để đảm bảo loại bỏ các dòng thông tin giảng viên bị lặp lại trong trường hợp giảng viên đó được phân công dạy nhiều lớp/nhiều lần cho môn học 'IT3090'.

Câu 153. Giả sử cơ sở dữ liệu học vụ có 1 triệu bản ghi điểm số. Ta muốn tìm các môn học có điểm trung bình thi cuối kỳ lớn hơn điểm thi trung bình của toàn bộ trường. Câu lệnh SQL nào dưới đây tối ưu nhất về mặt thực thi?
A. `SELECT subject_id, AVG(final_score) FROM enrollment GROUP BY subject_id HAVING AVG(final_score) > (SELECT AVG(final_score) FROM enrollment);`
B. `SELECT subject_id, AVG(final_score) FROM enrollment e GROUP BY subject_id HAVING AVG(final_score) > (SELECT AVG(final_score) FROM enrollment WHERE subject_id = e.subject_id);`
C. `SELECT e.subject_id, AVG(e.final_score) FROM enrollment e, enrollment e2 GROUP BY e.subject_id HAVING AVG(e.final_score) > AVG(e2.final_score);`
D. `SELECT subject_id, AVG(final_score) FROM enrollment GROUP BY subject_id HAVING final_score > (SELECT AVG(final_score) FROM enrollment);`
Đáp án: A
Giải thích: Lệnh A sử dụng một truy vấn con không liên kết (uncorrelated subquery) để tính điểm trung bình toàn trường. Truy vấn con này chỉ cần thực thi đúng 1 lần duy nhất để ra một hằng số làm chuẩn so sánh. Lệnh B sử dụng truy vấn con liên kết khiến hệ thống phải tính lại điểm trung bình cho mỗi môn học, tốn cực kỳ nhiều tài nguyên.

Câu 154. Giải quyết bài toán chia quan hệ phức tạp bằng SQL: Tìm mã sinh viên (`student_id`) đăng ký học **tất cả** các môn học của khoa CNTT (mã môn học bắt đầu bằng 'IT'). Sử dụng hai lần phủ định `NOT EXISTS`:
A.
```sql
SELECT s.student_id 
FROM student s 
WHERE NOT EXISTS (
    SELECT * FROM subject sj 
    WHERE sj.subject_id LIKE 'IT%' 
    AND NOT EXISTS (
        SELECT * FROM enrollment e 
        WHERE e.student_id = s.student_id 
        AND e.subject_id = sj.subject_id
    )
);
```
B.
```sql
SELECT student_id 
FROM enrollment 
WHERE subject_id LIKE 'IT%' 
GROUP BY student_id 
HAVING COUNT(subject_id) = (SELECT COUNT(*) FROM subject);
```
C.
```sql
SELECT s.student_id 
FROM student s 
WHERE EXISTS (
    SELECT * FROM subject sj 
    WHERE sj.subject_id LIKE 'IT%' 
    AND EXISTS (
        SELECT * FROM enrollment e 
        WHERE e.student_id = s.student_id 
        AND e.subject_id = sj.subject_id
    )
);
```
D.
```sql
SELECT student_id 
FROM enrollment 
WHERE subject_id NOT IN (SELECT subject_id FROM subject WHERE subject_id NOT LIKE 'IT%');
```
Đáp án: A
Giải thích: Câu lệnh A thể hiện chính xác thuật toán phép chia quan hệ bằng hai lần lồng `NOT EXISTS`. Ý nghĩa: "Tìm sinh viên s sao cho không tồn tại môn học IT nào (sj) mà sinh viên s đó không đăng ký học (e)". Phương án B viết gần đúng nhưng bị sai logic ở subquery tính tổng số môn (phải là tổng số môn của riêng khoa IT chứ không phải tất cả các môn của trường).

Câu 155. Logic toán học của cấu trúc hai lần phủ định `NOT EXISTS` lồng nhau ở Câu 154 được giải thích là:
A. Tìm những sinh viên chưa học môn IT nào
B. Tìm những sinh viên học ít nhất một môn IT
C. Tìm những sinh viên sao cho không có bất kỳ một môn học IT nào mà sinh viên đó chưa từng đăng ký học
D. Tìm các môn học IT chưa có sinh viên nào học
Đáp án: C
Giải thích: Lượng từ "với mọi" ($\forall x, P(x)$) trong đại số quan hệ được chuyển đổi thành cấu trúc tương đương trong logic toán học là phủ định của tồn tại: $\neg \exists x, \neg P(x)$ (không tồn tại x sao cho không thỏa mãn P). Do đó cấu trúc hai lần NOT EXISTS tương ứng tìm sinh viên mà không có môn IT nào họ chưa học.

Câu 156. Xét một VIEW ảo lọc danh sách sinh viên nữ: `CREATE VIEW female_students AS SELECT * FROM student WHERE gender = 'F';` (không định nghĩa với CHECK OPTION). Nếu ta cập nhật giới tính của một sinh viên trong View này bằng lệnh: `UPDATE female_students SET gender = 'M' WHERE student_id = '20160003';` thì điều gì xảy ra?
A. CSDL báo lỗi không cho phép thực hiện do vi phạm điều kiện WHERE của View
B. Câu lệnh thực thi thành công, thay đổi gender của sinh viên đó thành 'M' ở bảng student gốc, và dòng sinh viên này lập tức biến mất khỏi kết quả hiển thị của View female_students
C. Giới tính của sinh viên đó được cập nhật thành 'M' nhưng dòng vẫn hiển thị trong View
D. VIEW bị xóa bỏ khỏi hệ thống
Đáp án: B
Giải thích: Vì View không có mệnh đề `WITH CHECK OPTION` nên hệ thống không kiểm tra tính thỏa mãn điều kiện định nghĩa View sau khi sửa. Giới tính ở bảng gốc được cập nhật thành 'M' thành công, khiến dòng đó không còn thỏa mãn điều kiện `gender = 'F'` nữa nên nó tự động ẩn đi khỏi View.

Câu 157. Để ngăn chặn hiện tượng cập nhật làm thay đổi hoặc biến mất dữ liệu ra khỏi phạm vi quản lý của View như ở Câu 156, ta phải thêm mệnh đề nào vào cuối câu lệnh định nghĩa VIEW?
A. `WITH CHECK OPTION`
B. `WITH READ ONLY`
C. `CASCADE`
D. `RESTRICT`
Đáp án: A
Giải thích: Mệnh đề `WITH CHECK OPTION` ràng buộc hệ thống kiểm tra và chặn đứng tất cả các câu lệnh INSERT/UPDATE qua View làm thay đổi dữ liệu khiến dòng đó không còn thỏa mãn mệnh đề WHERE của View.

Câu 158. Phân tích kịch bản phân quyền bảo mật: User A có quyền SELECT trên bảng student, A cấp quyền đó cho B kèm `WITH GRANT OPTION`, B cấp tiếp cho C. Nếu quản trị viên DBA thực hiện lệnh thu hồi quyền: `REVOKE SELECT ON student FROM A CASCADE;` nhưng trước đó B cũng đã được một User độc lập là X (cũng có GRANT OPTION) cấp quyền SELECT tương tự. Hệ quả đối với quyền SELECT của C là gì?
A. C bị mất quyền SELECT hoàn toàn do dây chuyền CASCADE từ A
B. Quyền SELECT của C vẫn được giữ lại bình thường
C. Cả B và C đều bị khóa tài khoản
D. Jerry phải cấp lại quyền cho C
Đáp án: B
Giải thích: Trong CSDL quan hệ, đồ thị phân quyền ghi nhận các đường truyền quyền. Mặc dù đường truyền quyền từ A $\to$ B bị cắt đứt do A bị thu hồi quyền, nhưng B vẫn duy trì được quyền SELECT từ nguồn cấp hợp lệ của X. Do đó, B vẫn giữ quyền và quyền B cấp cho C vẫn hợp lệ, C không bị thu hồi quyền SELECT.

Câu 159. Cho câu lệnh SQL sau:
```sql
SELECT * FROM subject 
WHERE credit > ANY (SELECT credit FROM subject WHERE percentage_final_exam IS NULL);
```
Giả sử hiện tại trong bảng môn học `subject` không có môn học nào có cột `percentage_final_exam` mang giá trị NULL (tức là truy vấn con trả về tập hợp rỗng). Kết quả của câu lệnh ngoài cùng là:
A. Trả về toàn bộ các môn học trong bảng
B. Trả về quan hệ rỗng (không có bộ nào thỏa mãn)
C. Báo lỗi cú pháp chia cho tập rỗng
D. Trả về các môn học có credit lớn hơn 0
Đáp án: B
Giải thích: So sánh so khớp `> ANY` yêu cầu giá trị ngoài phải lớn hơn ít nhất một giá trị trong kết quả của truy vấn con. Nếu truy vấn con trả về tập rỗng, điều kiện so sánh luôn là False/Unknown đối với mọi bộ, do đó kết quả câu lệnh ngoài cùng là rỗng.

Câu 160. Cho câu lệnh SQL sau:
```sql
SELECT * FROM subject 
WHERE credit > ALL (SELECT credit FROM subject WHERE percentage_final_exam IS NULL);
```
Giả sử hiện tại trong bảng môn học `subject` không có môn học nào có cột `percentage_final_exam` mang giá trị NULL (tức là truy vấn con trả về tập rỗng). Kết quả của câu lệnh ngoài cùng là:
A. Trả về quan hệ rỗng
B. Trả về toàn bộ các dòng môn học của bảng subject
C. Chỉ trả về môn học có số tín chỉ lớn nhất
D. Câu lệnh báo lỗi
Đáp án: B
Giải thích: So sánh so khớp `> ALL` yêu cầu giá trị ngoài phải lớn hơn mọi phần tử trong kết quả của truy vấn con. Theo định nghĩa logic toán học, một điều kiện so sánh $\forall x \in \emptyset, P(x)$ luôn luôn đúng với mọi đối tượng (vacuously true). Do đó điều kiện WHERE luôn là True với mọi bộ, câu lệnh ngoài cùng trả về toàn bộ các dòng của bảng `subject`.

Câu 161. Cho câu lệnh SQL sau:
```sql
SELECT * FROM student 
WHERE clazz_id NOT IN (SELECT clazz_id FROM clazz WHERE lecturer_id IS NULL);
```
Giả sử trong bảng lớp học `clazz` có 1 lớp học chưa được phân công giảng viên chủ nhiệm (cột `lecturer_id` là NULL) dẫn đến cột `clazz_id` của lớp học này mang giá trị NULL. Kết quả trả về của câu lệnh ngoài cùng sẽ là:
A. Danh sách các sinh viên thuộc lớp học đã có giảng viên chủ nhiệm
B. Quan hệ rỗng (không có dòng kết quả nào)
C. Báo lỗi hệ thống
D. Danh sách toàn bộ sinh viên của trường
Đáp án: B
Giải thích: Phép toán `NOT IN` tương đương với chuỗi điều kiện logic AND: `clazz_id <> id_1 AND clazz_id <> id_2 ... AND clazz_id <> NULL`. Trong cơ chế logic 3 trị của SQL, mọi phép so sánh bằng hoặc khác với NULL (như `clazz_id <> NULL`) đều trả về kết quả là Unknown. Mà phép AND giữa các giá trị chứa Unknown sẽ luôn trả về Unknown hoặc False. Do đó mệnh đề WHERE luôn không thỏa mãn với mọi dòng, dẫn đến kết quả trả về là một quan hệ rỗng.

Câu 162. Để giải quyết lỗi logic ở Câu 161 (mất toàn bộ kết quả của phép `NOT IN` khi tập hợp truy vấn con có chứa giá trị NULL), ta cần viết lại truy vấn con thế nào để an toàn và chính xác?
A. Loại bỏ các giá trị NULL khỏi truy vấn con bằng cách thêm điều kiện `WHERE clazz_id IS NOT NULL`
B. Sử dụng toán tử `NOT EXISTS` liên kết thay thế cho `NOT IN`
C. Chuyển sang sử dụng phép kết nối LEFT JOIN lọc NULL
D. Cả A, B, C đều đúng và là giải pháp khắc phục lỗi logic
Đáp án: D
Giải thích: Cả 3 giải pháp đều giúp loại trừ ảnh hưởng của giá trị NULL gây rỗng kết quả. Trong đó việc thêm `IS NOT NULL` (A) hoặc chuyển sang `NOT EXISTS` (B) là các cách viết phổ biến nhất để tránh bẫy NULL của `NOT IN`.

Câu 163. Phép kết nối ngoài đầy đủ `R FULL OUTER JOIN S ON R.id = S.id` có thể biểu diễn tương đương bằng biểu thức toán tử tập hợp nào sau đây trong SQL?
A. `(SELECT * FROM R LEFT JOIN S ON R.id = S.id) UNION (SELECT * FROM R RIGHT JOIN S ON R.id = S.id)`
B. `(SELECT * FROM R LEFT JOIN S ON R.id = S.id) INTERSECT (SELECT * FROM R RIGHT JOIN S ON R.id = S.id)`
C. `(SELECT * FROM R LEFT JOIN S ON R.id = S.id) UNION ALL (SELECT * FROM R RIGHT JOIN S ON R.id = S.id)`
D. `(SELECT * FROM R CROSS JOIN S) EXCEPT (SELECT * FROM R INNER JOIN S ON R.id = S.id)`
Đáp án: A
Giải thích: Phép hội `UNION` (loại bỏ trùng lặp) kết hợp toàn bộ các bộ từ Left Outer Join và Right Outer Join, cho kết quả tương đương hoàn toàn với Full Outer Join. Nếu dùng `UNION ALL` ở C sẽ bị nhân đôi các bộ trùng khớp ở giữa (bộ của phép Inner Join).

Câu 164. Cho câu lệnh SQL sử dụng truy vấn con trong mệnh đề FROM sau:
```sql
SELECT t.clazz_id, t.avg_score
FROM (SELECT clazz_id, AVG(midterm_score) AS avg_score 
      FROM student s JOIN enrollment e ON s.student_id = e.student_id 
      GROUP BY clazz_id) t
WHERE t.avg_score > 7;
```
Câu lệnh nào sau đây tương đương hoàn toàn nhưng viết tối giản không dùng truy vấn con lồng ở FROM?
A. `SELECT clazz_id, AVG(midterm_score) FROM student s JOIN enrollment e ON s.student_id = e.student_id WHERE AVG(midterm_score) > 7 GROUP BY clazz_id;`
B. `SELECT clazz_id, AVG(midterm_score) FROM student s JOIN enrollment e ON s.student_id = e.student_id GROUP BY clazz_id HAVING AVG(midterm_score) > 7;`
C. `SELECT clazz_id, AVG(midterm_score) FROM student s JOIN enrollment e ON s.student_id = e.student_id GROUP BY clazz_id HAVING midterm_score > 7;`
D. `SELECT clazz_id, avg_score FROM student s JOIN enrollment e ON s.student_id = e.student_id WHERE avg_score > 7 GROUP BY clazz_id;`
Đáp án: B
Giải thích: Điều kiện lọc giá trị điểm trung bình nhóm `t.avg_score > 7` ở câu lệnh ngoài cùng tương đương hoàn toàn với việc dùng mệnh đề `HAVING AVG(midterm_score) > 7` đi sau GROUP BY trong câu lệnh viết phẳng (B).

Câu 165. Cho VIEW ảo tên `class_monitor` định nghĩa bằng câu lệnh: `CREATE VIEW class_monitor AS SELECT clazz_id, monitor_id FROM clazz;`. Nếu thực hiện câu lệnh chèn: `INSERT INTO class_monitor (clazz_id, monitor_id) VALUES ('CNTT3', '20160005');` thông qua View, câu lệnh này sẽ:
A. Thất bại vì View không thể cập nhật trực tiếp
B. Thành công, dòng mới được chèn trực tiếp vào bảng gốc `clazz`
C. Thất bại vì monitor_id là khóa ngoại
D. Thành công nhưng dữ liệu chỉ được lưu trữ tạm thời trong RAM của View
Đáp án: B
Giải thích: View này định nghĩa trên duy nhất 1 bảng gốc `clazz`, SELECT chỉ chứa các cột thuộc tính đơn giản và không có DISTINCT, GROUP BY hay HAVING. Do đó đây là một Updatable View hợp lệ, câu lệnh INSERT thực thi thành công trên bảng gốc.

Câu 166. Trong cây phân quyền (Privilege Tree), giả sử người dùng `B` nhận quyền SELECT từ hai người dùng độc lập là `A` và `X`. Nếu `A` thực hiện câu lệnh `REVOKE SELECT ON student FROM B CASCADE;`, quyền SELECT của B trên bảng `student` sẽ:
A. Bị thu hồi ngay lập tức
B. Vẫn được giữ lại bình thường
C. Bị tạm khóa cho đến khi X cũng thu hồi quyền
D. Chuyển thành quyền chỉ đọc
Đáp án: B
Giải thích: Quyền của B trên đồ thị phân quyền vẫn có một đường liên kết hợp lệ xuất phát từ X (nguồn cấp độc lập). Do đó B vẫn duy trì được quyền SELECT hợp lệ từ nguồn X, quyền của B không bị mất đi.

Câu 167. Viết câu lệnh SQL tìm mã sinh viên chưa từng thi trượt môn học nào (thi trượt nghĩa là điểm thi cuối kỳ `final_score` nhỏ hơn 5).
A. `SELECT student_id FROM student WHERE student_id NOT IN (SELECT student_id FROM enrollment WHERE final_score < 5);`
B. `SELECT student_id FROM student WHERE student_id NOT IN (SELECT student_id FROM enrollment WHERE final_score <= 5);`
C. `SELECT student_id FROM student EXCEPT SELECT student_id FROM enrollment WHERE final_score < 5;` (Sai vì câu lệnh EXCEPT thứ hai thiếu thông tin student_id hợp lệ từ student, và EXCEPT thực hiện trên 2 tập không cùng cấu trúc nếu không chiếu đúng)
D. Cả A và C đều đúng (nếu C được viết đúng cấu trúc chiếu)
Đáp án: A
Giải thích: Truy vấn con tìm danh sách các sinh viên thi trượt môn học (`final_score < 5`). Lấy toàn bộ sinh viên từ bảng `student` loại trừ danh sách này bằng `NOT IN` sẽ ra các sinh viên chưa từng thi trượt.

Câu 168. So sánh kết quả của hai câu lệnh đếm dữ liệu sau trên cột `midterm_score` (có chứa giá trị NULL):
- Lệnh 1: `SELECT COUNT(midterm_score) FROM enrollment;`
- Lệnh 2: `SELECT SUM(CASE WHEN midterm_score IS NOT NULL THEN 1 ELSE 0 END) FROM enrollment;`
A. Lệnh 1 cho kết quả lớn hơn Lệnh 2
B. Lệnh 2 cho kết quả lớn hơn Lệnh 1
C. Hai câu lệnh luôn cho kết quả giống hệt nhau trên mọi trạng thái dữ liệu
D. Câu lệnh 2 bị lỗi cú pháp
Đáp án: C
Giải thích: Lệnh 1 đếm số dòng có `midterm_score` khác NULL. Lệnh 2 duyệt qua từng dòng, nếu cột này khác NULL thì cộng thêm 1, ngược lại cộng 0. Cả hai cơ chế hoạt động đều tương đương hoàn toàn và cho cùng một kết quả đếm.

Câu 169. Để tìm mã giảng viên dạy cả môn học 'IT3080' và môn 'IT3090' mà không sử dụng phép toán giao `INTERSECT`, ta dùng phép kết nối trong:
A. `SELECT t1.lecturer_id FROM teaching t1 JOIN teaching t2 ON t1.lecturer_id = t2.lecturer_id WHERE t1.subject_id = 'IT3080' AND t2.subject_id = 'IT3090';`
B. `SELECT t1.lecturer_id FROM teaching t1 CROSS JOIN teaching t2 WHERE t1.subject_id = 'IT3080' OR t2.subject_id = 'IT3090';`
C. `SELECT lecturer_id FROM teaching WHERE subject_id = 'IT3080' AND subject_id = 'IT3090';`
D. `SELECT t1.lecturer_id FROM teaching t1 LEFT JOIN teaching t2 ON t1.lecturer_id = t2.lecturer_id WHERE t1.subject_id = 'IT3080';`
Đáp án: A
Giải thích: Ta tự kết nối bảng `teaching` (tạo ra `t1` và `t2`) dựa trên cột chung `lecturer_id`, sau đó đặt điều kiện môn học của `t1` là 'IT3080' và của `t2` là 'IT3090' để tìm giảng viên dạy cả hai môn.

Câu 170. Cho câu lệnh lồng nhau sau: `SELECT * FROM subject WHERE subject_id IN (SELECT subject_id FROM enrollment WHERE midterm_score > 9);`. Câu lệnh nào sau đây tương đương nhưng tối ưu hơn?
A. `SELECT sj.* FROM subject sj JOIN enrollment e ON sj.subject_id = e.subject_id WHERE e.midterm_score > 9;` (Sai vì có thể gây lặp dòng môn học nếu môn đó có nhiều sinh viên đạt > 9)
B. `SELECT DISTINCT sj.* FROM subject sj JOIN enrollment e ON sj.subject_id = e.subject_id WHERE e.midterm_score > 9;`
C. `SELECT sj.* FROM subject sj CROSS JOIN enrollment e WHERE e.midterm_score > 9;`
D. `SELECT sj.* FROM subject sj, enrollment e WHERE sj.subject_id = e.subject_id AND e.midterm_score > 9;`
Đáp án: B
Giải thích: Khi chuyển đổi từ truy vấn con sang `JOIN`, ta phải thêm `DISTINCT` (B) để triệt tiêu các dòng môn học trùng lặp do kết quả phép kết nối trong tạo ra khi một môn có nhiều sinh viên điểm cao.

Câu 171. Khi thực hiện chèn dòng mới qua một VIEW ảo được định nghĩa chỉ chứa các cột: `SELECT student_id, first_name FROM student;`. Biết rằng trong bảng gốc `student`, thuộc tính `last_name` có ràng buộc `NOT NULL` và không được thiết lập giá trị mặc định (DEFAULT). Kết quả là:
A. Dòng mới được chèn thành công, cột last_name nhận giá trị NULL
B. Câu lệnh INSERT thất bại và báo lỗi vi phạm ràng buộc NOT NULL của cột last_name
C. Hệ thống tự động điền chuỗi rỗng vào cột last_name
D. VIEW tự động bị vô hiệu hóa
Đáp án: B
Giải thích: Vì View không cung cấp cột `last_name`, khi hệ thống biên dịch chèn dữ liệu vào bảng gốc `student`, cột này sẽ nhận giá trị NULL. Do cột gốc có ràng buộc `NOT NULL` nên hành động INSERT bị hệ thống ngăn chặn và báo lỗi.

Câu 172. Cho câu lệnh SQL tính điểm trung bình sau:
```sql
SELECT AVG(score) 
FROM (SELECT final_score AS score FROM enrollment 
      UNION ALL 
      SELECT midterm_score AS score FROM enrollment) temp;
```
Kết quả tính toán của câu lệnh này thể hiện điều gì?
A. Điểm trung bình của riêng điểm thi cuối kỳ của toàn bộ sinh viên
B. Điểm trung bình của tất cả các đầu điểm thi (bao gồm cả điểm giữa kỳ và điểm cuối kỳ gộp chung) của toàn bộ sinh viên, giữ nguyên mọi dòng trùng lặp
C. Điểm trung bình của các điểm số không trùng lặp
D. Điểm trung bình của sinh viên đạt điểm cao nhất
Đáp án: B
Giải thích: Phép `UNION ALL` thực hiện gộp toàn bộ cột điểm giữa kỳ và cuối kỳ thành một bảng tạm `temp(score)` mà không loại bỏ trùng lặp. Hàm `AVG(score)` ở ngoài tính điểm trung bình trên toàn bộ danh sách điểm gộp này.

Câu 173. VIEW ảo `v_male_student` hiển thị danh sách các sinh viên nam. Nếu ta chèn dòng mới có `gender = 'M'` qua View này, dòng mới xuất hiện trong View. Nếu chèn dòng có `gender = 'F'`, dòng mới bị ẩn khỏi View và nằm trong bảng gốc. Điều gì kiểm soát và ngăn chặn hành vi chèn dòng có `gender = 'F'` qua View này?
A. Ràng buộc khóa chính của bảng student
B. Ràng buộc `WITH CHECK OPTION` trong câu lệnh định nghĩa View
C. Cơ chế bảo mật GRANT/REVOKE
D. Ràng buộc NOT NULL
Đáp án: B
Giải thích: Ràng buộc `WITH CHECK OPTION` sẽ chặn đứng việc chèn hoặc sửa dữ liệu qua View mà kết quả sau chèn/sửa không thỏa mãn mệnh đề WHERE của View (ví dụ chèn gender = 'F' vào View chỉ quản lý gender = 'M').

Câu 174. Cho câu lệnh SQL sau:
```sql
SELECT * FROM student 
WHERE dob < ALL (SELECT dob FROM student WHERE gender = 'F');
```
Ý nghĩa thực tế của câu lệnh trên là gì?
A. Tìm các sinh viên lớn tuổi hơn tất cả các sinh viên nữ trong trường
B. Tìm các sinh viên nhỏ tuổi hơn tất cả các sinh viên nữ trong trường
C. Tìm sinh viên nữ lớn tuổi nhất trường
D. Tính tuổi trung bình của sinh viên nữ
Đáp án: A
Giải thích: dob đại diện cho ngày sinh. Ngày sinh nhỏ hơn (`dob <`) đại diện cho người sinh trước (tức là lớn tuổi hơn). Do đó, tìm sinh viên có ngày sinh nhỏ hơn ngày sinh của mọi sinh viên nữ tương ứng với việc tìm sinh viên lớn tuổi hơn toàn bộ các sinh viên nữ.

Câu 175. Cho câu lệnh SQL sau:
```sql
SELECT * FROM student 
WHERE dob > ANY (SELECT dob FROM student WHERE gender = 'F');
```
Ý nghĩa thực tế của câu lệnh trên là gì?
A. Tìm các sinh viên nhỏ tuổi hơn tất cả các sinh viên nữ
B. Tìm các sinh viên nhỏ tuổi hơn ít nhất một sinh viên nữ trong trường (tức là sinh sau sinh viên nữ lớn tuổi nhất)
C. Tìm sinh viên nữ trẻ tuổi nhất trường
D. Sắp xếp tuổi sinh viên nữ giảm dần
Đáp án: B
Giải thích: dob lớn hơn (`dob >`) đại diện cho người sinh sau (nhỏ tuổi hơn). Lớn hơn ít nhất một dòng (`> ANY`) tương ứng nhỏ tuổi hơn ít nhất một sinh viên nữ (sinh sau người sinh ra trước nhất).

Câu 176. DBA thực hiện câu lệnh thu hồi quyền SELECT trên bảng student từ người dùng A bằng từ khóa RESTRICT: `REVOKE SELECT ON student FROM A RESTRICT;` trong khi A đã cấp quyền SELECT này cho B. Điều gì xảy ra?
A. Quyền của A bị thu hồi, quyền của B được giữ lại
B. Quyền của cả A và B đều bị thu hồi thành công
C. Câu lệnh bị hệ thống từ chối thực thi (báo lỗi), quyền của cả A và B đều được giữ nguyên vẹn
D. Tài khoản của A bị xóa
Đáp án: C
Giải thích: RESTRICT ngăn chặn thu hồi quyền nếu quyền đó đã được truyền tiếp cấp dưới. Hệ thống sẽ báo lỗi và không làm thay đổi trạng thái quyền của bất kỳ ai.

Câu 177. Trong một số DBMS không tự động hỗ trợ chèn dữ liệu trực tiếp qua View phức hợp (như PostgreSQL), để có thể thực hiện câu lệnh INSERT thông qua View này, giải pháp kỹ thuật nào sau đây là phù hợp nhất?
A. Tạo một Trigger dạng `INSTEAD OF INSERT` trên View để tự định nghĩa logic phân bổ dữ liệu thủ công vào các bảng gốc
B. Định nghĩa View với CHECK OPTION
C. Thiết lập tất cả các cột của bảng gốc thành DEFAULT
D. Sử dụng lệnh GRANT ALL PRIVILEGES
Đáp án: A
Giải thích: Trigger loại `INSTEAD OF` cho phép thay thế hành động DML mặc định trên View bằng một khối lệnh tự định nghĩa để chèn dữ liệu vào các bảng gốc tương ứng một cách hợp lệ.

Câu 178. Cột `credit` của bảng môn học `subject` đang có dữ liệu các dòng lần lượt là: `{3, 3, 4, NULL, 4}`. Kết quả trả về của câu lệnh `SELECT COUNT(DISTINCT credit) FROM subject;` là:
A. 2
B. 3
C. 4
D. 5
Đáp án: A
Giải thích: Giá trị NULL bị bỏ qua khi đếm. Danh sách giá trị khác NULL là `{3, 3, 4, 4}`. Sau khi lọc DISTINCT lấy giá trị phân biệt ta được tập `{3, 4}` gồm đúng 2 phần tử. Kết quả đếm là 2.

Câu 179. Viết câu lệnh SQL tìm mã lớp (`clazz_id`) có điểm thi cuối kỳ trung bình của toàn bộ sinh viên thuộc lớp đó lớn hơn 8.
A. `SELECT s.clazz_id FROM student s JOIN enrollment e ON s.student_id = e.student_id GROUP BY s.clazz_id HAVING AVG(e.final_score) > 8;`
B. `SELECT s.clazz_id FROM student s JOIN enrollment e ON s.student_id = e.student_id WHERE e.final_score > 8 GROUP BY s.clazz_id;`
C. `SELECT clazz_id, AVG(final_score) FROM student GROUP BY clazz_id HAVING AVG(final_score) > 8;`
D. `SELECT clazz_id FROM student WHERE student_id IN (SELECT student_id FROM enrollment GROUP BY student_id HAVING AVG(final_score) > 8);`
Đáp án: A
Giải thích: Ta kết nối bảng `student` và bảng `enrollment` để liên kết thông tin lớp học (`clazz_id`) và điểm thi (`final_score`), gom nhóm theo `clazz_id` và lọc điều kiện trung bình lớn hơn 8 ở HAVING.

Câu 180. Cho câu lệnh SQL sau: `SELECT COUNT(DISTINCT subject_id) FROM enrollment;`. Kết quả trả về của câu lệnh cho biết điều gì?
A. Tổng số môn học hiện có trong hệ thống CSDL
B. Số lượng các môn học thực tế đã có ít nhất một sinh viên đăng ký học
C. Số lượng sinh viên đăng ký học môn Cơ sở dữ liệu
D. Số lượng các môn học chưa có sinh viên nào học
Đáp án: B
Giải thích: Bảng `enrollment` lưu trữ các dòng đăng ký học thực tế. Việc đếm các giá trị `subject_id` phân biệt trong bảng này cho biết số lượng môn học thực tế đã được đăng ký học bởi ít nhất một sinh viên.

---

### PHẦN 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 181 ĐẾN 190

Câu 181. Những câu lệnh SQL nào sau đây có thể được tối ưu hóa hiệu quả bằng cách chuyển đổi truy vấn con lồng ở WHERE thành kết nối JOIN tương đương?
A. `SELECT * FROM student WHERE clazz_id IN (SELECT clazz_id FROM clazz WHERE name = 'CNTT1');`
B. `SELECT * FROM student s WHERE EXISTS (SELECT * FROM enrollment WHERE student_id = s.student_id AND midterm_score > 9);`
C. `SELECT * FROM subject WHERE credit > (SELECT AVG(credit) FROM subject);`
D. `SELECT l.* FROM lecturer l WHERE lecturer_id IN (SELECT lecturer_id FROM teaching WHERE subject_id = 'IT3090');`
Đáp án: A, B, D
Giải thích: A, B, D đều có thể chuyển đổi thành kết nối JOIN tương đương (kèm theo DISTINCT nếu cần để tránh trùng lặp dòng). Phương án C chứa hàm gom nhóm AVG trên toàn bộ bảng nên bắt buộc phải dùng truy vấn con lồng để tính toán giá trị làm chuẩn so sánh, không thể chuyển thành JOIN thông thường.

Câu 182. Những phát biểu nào sau đây đúng về tác động của từ khóa `WITH CHECK OPTION` trên VIEW?
A. Ngăn cản việc UPDATE làm cho dòng dữ liệu không còn thỏa mãn điều kiện WHERE của View
B. Ngăn cản việc INSERT dòng mới có giá trị không thỏa mãn điều kiện lọc của View
C. Không có tác dụng đối với thao tác xóa dòng dữ liệu (DELETE) qua View
D. Giúp tăng tốc độ truy vấn của View đáng kể
Đáp án: A, B, C
Giải thích: WITH CHECK OPTION kiểm soát các thao tác ghi dữ liệu (INSERT, UPDATE) qua View để đảm bảo tính nhất quán (A, B đúng). Thao tác xóa dòng (DELETE) không tạo ra dòng mới vi phạm điều kiện nên không chịu ảnh hưởng của CHECK OPTION (C đúng). Nó không liên quan đến tốc độ đọc dữ liệu nên D sai.

Câu 183. Những phát biểu nào đúng khi phân tích đồ thị phân quyền và cơ chế CASCADE?
A. Khi thu hồi quyền từ người dùng gốc bằng CASCADE, tất cả các quyền được cấp trực tiếp hoặc gián tiếp ở cấp dưới từ nguồn này đều bị thu hồi dây chuyền
B. Nếu một nút người dùng nhận quyền từ hai nguồn độc lập, việc thu hồi quyền từ một nguồn sẽ không làm người dùng đó mất quyền nếu nguồn còn lại vẫn hiệu lực
C. CASCADE giúp dọn dẹp các quyền mồ côi không còn nguồn gốc DBA hợp lệ trên đồ thị phân quyền
D. Lệnh REVOKE CASCADE luôn tự động xóa các tài khoản người dùng bị ảnh hưởng khỏi hệ thống
Đáp án: A, B, C
Giải thích: A, B, C phản ánh đúng tính chất toán học của cây phân quyền và cơ chế CASCADE. CASCADE chỉ thu hồi các đặc quyền dữ liệu, hoàn toàn không xóa tài khoản người dùng nên D sai.

Câu 184. Để giải quyết bài toán chia quan hệ phức tạp: "Tìm sinh viên đăng ký học tất cả các môn học", những cách viết câu lệnh SQL nào dưới đây là đúng?
A. Sử dụng 2 lần phủ định NOT EXISTS lồng nhau
B. Sử dụng GROUP BY theo student_id và so sánh COUNT(subject_id) ở HAVING với tổng số môn học: `HAVING COUNT(DISTINCT subject_id) = (SELECT COUNT(*) FROM subject)`
C. Sử dụng phép giao INTERSECT
D. Sử dụng phép chia EXCEPT lồng nhau biểu diễn qua NOT EXISTS
Đáp án: A, B, D
Giải thích: Bài toán chia quan hệ có thể giải quyết bằng logic phủ định hai lần (A), so sánh số lượng đếm với tổng số lượng bảng chia (B), hoặc kết hợp EXCEPT lồng. Phép giao INTERSECT (C) chỉ tìm phần chung của hai truy vấn, không biểu diễn được điều kiện toàn thể "tất cả".

Câu 185. Những biểu thức so sánh nào sau đây sẽ trả về kết quả rỗng (không có bộ nào thỏa mãn) do ảnh hưởng của giá trị NULL trong tập hợp?
A. `SELECT * FROM subject WHERE credit IN (NULL);`
B. `SELECT * FROM subject WHERE credit NOT IN (3, 4, NULL);`
C. `SELECT * FROM subject WHERE credit = ANY (SELECT credit FROM subject WHERE credit IS NULL);`
D. `SELECT * FROM subject WHERE credit > ALL (SELECT credit FROM subject WHERE credit IS NULL);`
Đáp án: A, B, C, D
Giải thích: So sánh trực tiếp với NULL hoặc so sánh so khớp tập hợp chứa NULL/tập rỗng (đối với ALL, ANY) đều trả về Unknown hoặc False, dẫn đến mệnh đề WHERE luôn không thỏa mãn và trả về kết quả rỗng trong cả 4 trường hợp.

Câu 186. Những phát biểu nào sau đây đúng về cơ chế đồng bộ hóa dữ liệu của Materialized View?
A. Dữ liệu trong Materialized View không tự động cập nhật ngay lập tức khi bảng gốc thay đổi (ở chế độ mặc định)
B. Cần gọi câu lệnh REFRESH để đồng bộ dữ liệu
C. Có thể viết các Trigger trên bảng gốc để tự động cập nhật Materialized View khi có thay đổi dữ liệu
D. Materialized View hoạt động giống hệt Virtual View về mặt lưu trữ vật lý
Đáp án: A, B, C
Giải thích: Materialized View lưu dữ liệu thực tế (khác Virtual View nên D sai). Để cập nhật dữ liệu khi bảng gốc thay đổi ta cần gọi REFRESH (B) hoặc cấu hình đồng bộ tự động qua Trigger/Job tuần kỳ (A, C đúng).

Câu 187. Những điều kiện nào đảm bảo một View ảo định nghĩa từ phép kết nối JOIN vẫn có thể cập nhật được trong một số DBMS hiện đại (như Oracle/SQL Server)?
A. Câu lệnh cập nhật chỉ tác động trên các cột thuộc về duy nhất một bảng gốc trong phép kết nối
B. Bảng được cập nhật phải là bảng bảo toàn khóa (Key-preserved table - bảng mà khóa chính của nó vẫn là khóa chính của kết quả kết nối)
C. View không chứa mệnh đề DISTINCT hay GROUP BY
D. Phép kết nối phải là CROSS JOIN
Đáp án: A, B, C
Giải thích: Các DBMS hiện đại cho phép cập nhật View kết nối nếu lệnh DML chỉ tác động trên 1 bảng gốc tại một thời điểm (A), bảng đó phải là Key-preserved table (B) và View không chứa DISTINCT/GROUP BY (C). CROSS JOIN không bảo toàn khóa và ghép chéo nên không thỏa mãn (D sai).

Câu 188. Những kịch bản truy vấn thực tế nào sau đây cần sử dụng phép tự kết nối (Self-join) trên bảng `student`?
A. Tìm sinh viên có cùng ngày sinh với sinh viên khác cùng lớp
B. Tìm các cặp sinh viên trùng cả họ lẫn tên nhưng khác mã sinh viên
C. Tìm sinh viên lớn tuổi hơn sinh viên có mã số '20160001'
D. Lập danh sách sinh viên theo thứ tự ngày sinh giảm dần
Đáp án: A, B, C
Giải thích: A, B, C đều yêu cầu so sánh thông tin giữa các bản ghi khác nhau trong cùng bảng student (cần tự kết nối). D chỉ cần sắp xếp hiển thị bằng ORDER BY trên 1 bảng đơn, không cần Self-join.

Câu 189. Những cách viết nào sau đây biểu diễn tương đương cho phép kết nối ngoài đầy đủ (Full Outer Join) giữa hai bảng R và S?
A. `(SELECT * FROM R LEFT JOIN S ON R.id = S.id) UNION (SELECT * FROM R RIGHT JOIN S ON R.id = S.id)`
B. `(SELECT * FROM R LEFT JOIN S ON R.id = S.id) UNION ALL (SELECT * FROM S LEFT JOIN R ON S.id = R.id WHERE R.id IS NULL)`
C. `R CROSS JOIN S`
D. `R NATURAL JOIN S`
Đáp án: A, B
Giải thích: Phép hội UNION loại trùng của Left Join và Right Join tương đương Full Join (A đúng). Cách viết B lấy Left Join gộp với các dòng dư bên bảng S (đã lọc trùng) bằng UNION ALL cũng cho kết quả tương đương hoàn toàn (B đúng). C và D không tương đương.

Câu 190. Những phát biểu nào sau đây đúng về sự khác biệt giữa phép đếm `COUNT(midterm_score)` và `COUNT(*)`?
A. `COUNT(*)` đếm mọi dòng dữ liệu của nhóm bất kể giá trị của các cột
B. `COUNT(midterm_score)` chỉ đếm dòng có midterm_score mang giá trị khác NULL
C. `COUNT(midterm_score)` luôn cho kết quả nhỏ hơn hoặc bằng `COUNT(*)` trên cùng một bảng/nhóm dữ liệu
D. Chúng luôn cho kết quả giống nhau nếu cột midterm_score có ràng buộc NOT NULL
Đáp án: A, B, C, D
Giải thích: COUNT(*) đếm dòng chứa NULL (A), COUNT(cột) bỏ qua NULL (B), nên kết quả COUNT(cột) luôn $\le$ COUNT(*) (C). Nếu cột NOT NULL thì không có NULL, hai hàm đếm cho kết quả bằng nhau (D đúng).

---

### PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 191 ĐẾN 200

Câu 191. Trong bài toán chia quan hệ phức tạp của SQL, cấu trúc dùng hai lần phủ định lồng nhau để biểu diễn lượng từ "với mọi" sử dụng toán tử _____.
Đáp án: NOT EXISTS
Giải thích: Sử dụng NOT EXISTS lồng nhau là giải pháp tiêu chuẩn để biểu diễn lượng từ với mọi trong SQL.

Câu 192. View ảo định nghĩa từ 1 bảng gốc nhưng lọc theo điều kiện gender = 'F'. Nếu không khai báo mệnh đề `WITH _____ OPTION`, người dùng có thể cập nhật dòng dữ liệu của View thành gender = 'M', làm dòng đó biến mất khỏi View.
Đáp án: CHECK
Giải thích: Mệnh đề đầy đủ là `WITH CHECK OPTION`.

Câu 193. Khi so sánh `X NOT IN (SELECT credit FROM subject)`, nếu tập kết quả của truy vấn con chứa ít nhất một giá trị _____, kết quả trả về của truy vấn ngoài sẽ luôn là một tập rỗng.
Đáp án: NULL
Giải thích: Bất kỳ so sánh khác biệt nào với NULL đều trả về Unknown, làm rỗng toàn bộ phép toán NOT IN.

Câu 194. Phép so sánh `X > ALL (Subquery)` trên một tập hợp rỗng (subquery trả về rỗng) luôn trả về giá trị logic là _____.
Đáp án: TRUE
Giải thích: Theo logic toán học, điều kiện so sánh lớn hơn mọi phần tử trên tập rỗng luôn trả về True (chân lý hiển nhiên).

Câu 195. Phép so sánh `X > ANY (Subquery)` trên một tập hợp rỗng luôn trả về giá trị logic là _____.
Đáp án: FALSE
Giải thích: Điều kiện lớn hơn ít nhất một phần tử trên tập rỗng luôn trả về False (không tồn tại phần tử nào để so sánh).

Câu 196. Trong đồ thị phân quyền, nếu một người dùng nhận quyền SELECT từ hai nguồn độc lập, khi một nguồn thực hiện thu hồi quyền CASCADE, người dùng đó _____ giữ được quyền SELECT.
Đáp án: vẫn
Giải thích: CSDL tự động kiểm tra và duy trì quyền nếu vẫn còn đường đi liên kết hợp lệ từ DBA/nguồn cấp đến người dùng đó.

Câu 197. Để tối ưu hóa câu lệnh `SELECT * FROM student WHERE clazz_id IN (SELECT clazz_id FROM clazz);`, ta nên chuyển đổi nó sang phép kết nối _____ (Inner Join).
Đáp án: trong
Giải thích: Phép kết nối trong giúp câu lệnh thực thi tối ưu hơn so với dùng IN.

Câu 198. Một View được định nghĩa từ phép kết nối JOIN giữa hai bảng được gọi là View phức hợp. Để thực hiện các thao tác chèn, xóa qua View này, ta dùng Trigger dạng INSTEAD _____.
Đáp án: OF
Giải thích: Trigger đầy đủ là `INSTEAD OF`.

Câu 199. Hàm gom nhóm dùng để tính toán độ lệch chuẩn của một thuộc tính số trong SQL (như PostgreSQL) là _____.
Đáp án: stddev_pop
Giải thích: Hàm `stddev_pop` tính độ lệch chuẩn quần thể.

Câu 200. Để tìm giảng viên dạy nhiều môn nhất, ta dùng điều kiện trong mệnh đề HAVING: `COUNT(subject_id) >= ALL (SELECT COUNT(subject_id) FROM teaching GROUP BY _____);`.
Đáp án: lecturer_id
Giải thích: Thực hiện gom nhóm ở truy vấn con theo `lecturer_id` để đếm số môn dạy của từng giảng viên làm chuẩn so sánh.
