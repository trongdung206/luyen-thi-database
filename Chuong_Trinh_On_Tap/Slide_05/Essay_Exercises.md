# Bài Tập Tự Luận Chuyên Sâu: SQL Nâng Cao, View và Phân Quyền

---

## BÀI TẬP 1: Truy vấn SQL phức tạp kết hợp gom nhóm, HAVING và truy vấn con lồng nhau (4.0 điểm)

### Đề bài
Dựa trên lược đồ cơ sở dữ liệu quan hệ quản lý học tập (Slide 5):
- **student**(_student\_id_, first\_name, last\_name, dob, gender, address, note, clazz\_id)
- **clazz**(_clazz\_id_, name, lecturer\_id, monitor\_id)
- **subject**(_subject\_id_, name, credit, percentage\_final\_exam)
- **enrollment**(_student\_id, subject\_id, semester_, midterm\_score, final\_score)
- **lecturer**(_lecturer\_id_, first\_name, last\_name, dob, gender, address, email)
- **teaching**(_subject\_id, lecturer\_id_)

Thực hiện viết các câu lệnh SQL cho các yêu cầu sau:
1. **(1.5 điểm)** Tìm thông tin các sinh viên (mã sinh viên, họ tên dưới dạng cột `fullname` kết hợp họ và tên, tên lớp học) có điểm trung bình kết thúc môn (`final_score`) cao nhất trong học kỳ `'20172'`.
2. **(1.5 điểm)** Lập danh sách các giảng viên (mã giảng viên, họ tên dưới dạng `fullname`) phụ trách giảng dạy nhiều môn học nhất trong học kỳ có dữ liệu phân công (không tính các giảng viên chưa từng dạy môn nào). Kết quả hiển thị thêm cột `total_subjects` thể hiện số môn giảng dạy của từng giảng viên đó.
3. **(1.0 điểm)** Viết câu lệnh SQL tìm các môn học (mã môn học, tên môn học, số tín chỉ) chưa từng được đăng ký học bởi bất kỳ sinh viên nào của lớp học có tên là `'CNTT1.01-K61'`.

---

### Lời giải chi tiết

#### Câu 1:
Để tìm sinh viên có điểm thi cuối kỳ trung bình cao nhất trong học kỳ `'20172'`, ta cần tính điểm trung bình của mỗi sinh viên trong học kỳ đó, sau đó so sánh với điểm trung bình lớn nhất của tất cả sinh viên trong học kỳ đó.
```sql
SELECT s.student_id, 
       s.last_name || ' ' || s.first_name AS fullname, 
       c.name AS class_name, 
       AVG(e.final_score) AS avg_final
FROM student s
JOIN clazz c ON s.clazz_id = c.clazz_id
JOIN enrollment e ON s.student_id = e.student_id
WHERE e.semester = '20172'
GROUP BY s.student_id, s.last_name, s.first_name, c.name
HAVING AVG(e.final_score) >= ALL (
    SELECT AVG(e2.final_score)
    FROM enrollment e2
    WHERE e2.semester = '20172'
    GROUP BY e2.student_id
);
```

---

#### Câu 2:
Để tìm giảng viên dạy nhiều môn nhất, ta cần đếm số môn giảng dạy của từng giảng viên thông qua bảng `teaching` (nối với bảng `lecturer` để lấy thông tin chi tiết), sau đó lọc ra giảng viên có số lượng môn dạy lớn hơn hoặc bằng tất cả số lượng môn của các giảng viên khác.
```sql
SELECT l.lecturer_id, 
       l.last_name || ' ' || l.first_name AS fullname, 
       COUNT(t.subject_id) AS total_subjects
FROM lecturer l
JOIN teaching t ON l.lecturer_id = t.lecturer_id
GROUP BY l.lecturer_id, l.last_name, l.first_name
HAVING COUNT(t.subject_id) >= ALL (
    SELECT COUNT(t2.subject_id)
    FROM teaching t2
    GROUP BY t2.lecturer_id
);
```

---

#### Câu 3:
Để tìm môn học chưa từng được đăng ký bởi sinh viên của lớp `'CNTT1.01-K61'`, ta dùng truy vấn con để lấy danh sách các môn đã được đăng ký bởi sinh viên lớp này, sau đó lọc ra môn học không nằm trong danh sách này bằng toán tử `NOT IN` (hoặc `NOT EXISTS`).
```sql
SELECT sj.subject_id, sj.name, sj.credit
FROM subject sj
WHERE sj.subject_id NOT IN (
    SELECT DISTINCT e.subject_id
    FROM enrollment e
    JOIN student s ON e.student_id = s.student_id
    JOIN clazz c ON s.clazz_id = c.clazz_id
    WHERE c.name = 'CNTT1.01-K61'
);
```

---

### Biểu điểm chấm bài 1
- **Câu 1: 1.5 điểm**
  - Thực hiện đúng các phép nối JOIN giữa 3 bảng: 0.25 điểm.
  - Viết đúng mệnh đề GROUP BY cho các thuộc tính không gom nhóm: 0.25 điểm.
  - Lọc chính xác học kỳ `'20172'`: 0.25 điểm.
  - Thiết lập đúng truy vấn con để tìm điểm trung bình tối đa dùng `ALL` hoặc `MAX`: 0.5 điểm.
  - Chiếu hiển thị đúng định dạng và cột yêu cầu: 0.25 điểm.
- **Câu 2: 1.5 điểm**
  - Nối đúng bảng `lecturer` và `teaching`: 0.25 điểm.
  - Sử dụng hàm gom nhóm `COUNT(subject_id)` và gom nhóm theo giảng viên chính xác: 0.5 điểm.
  - Viết đúng điều kiện `HAVING ... >= ALL (...)` để lấy giảng viên dạy nhiều nhất: 0.5 điểm.
  - Hiển thị đúng các thuộc tính yêu cầu: 0.25 điểm.
- **Câu 3: 1.0 điểm**
  - Viết đúng truy vấn con xác định các môn học lớp `'CNTT1.01-K61'` đã đăng ký: 0.5 điểm.
  - Sử dụng chính xác toán tử `NOT IN` hoặc `NOT EXISTS` để loại bỏ các môn đó và chiếu kết quả: 0.5 điểm.

---

## BÀI TẬP 2: Thiết kế VIEW và Thao tác Cập nhật dữ liệu qua VIEW (3.0 điểm)

### Đề bài
1. **(1.0 điểm)** Định nghĩa một Virtual View có tên là `female_cntt1_students` để hiển thị danh sách các sinh viên nữ thuộc lớp học có tên là `'CNTT1.01-K61'`. View cần hiển thị các thuộc tính: `student_id`, `first_name`, `last_name`, `dob`, và `address`.
2. **(1.0 điểm)** Phân tích lý thuyết: Khung nhìn `female_cntt1_students` trên có phải là một **View cập nhật được (Updatable View)** hay không? Giải thích chi tiết dựa trên các quy tắc cập nhật View của SQL chuẩn.
3. **(1.0 điểm)** Giả sử người dùng thực hiện câu lệnh INSERT sau thông qua View:
   ```sql
   INSERT INTO female_cntt1_students (student_id, first_name, last_name, dob, address)
   VALUES ('20160505', 'Hương', 'Lê', '1998-10-20', 'Hà Nội');
   ```
   Hãy cho biết hệ thống CSDL sẽ biên dịch câu lệnh này thành câu lệnh tương ứng trên bảng gốc `student` như thế nào? Điều gì sẽ xảy ra với giá trị của thuộc tính `gender` và `clazz_id` trong dòng mới được chèn vào bảng gốc đó? Làm thế nào để khắc phục vấn đề này để đảm bảo dòng dữ liệu chèn vào thỏa mãn điều kiện định nghĩa của View?

---

### Lời giải chi tiết

#### Câu 1:
Định nghĩa View `female_cntt1_students`:
```sql
CREATE VIEW female_cntt1_students AS
SELECT s.student_id, s.first_name, s.last_name, s.dob, s.address
FROM student s
JOIN clazz c ON s.clazz_id = c.clazz_id
WHERE s.gender = 'F' AND c.name = 'CNTT1.01-K61';
```
*(Lưu ý: Nếu muốn View hoàn toàn độc lập và dễ cập nhật hơn, ta có thể viết View không chứa phép kết nối JOIN bằng cách sử dụng trực tiếp clazz_id của lớp học đó nếu biết trước mã lớp, nhưng ở đây đề bài yêu cầu theo tên lớp học).*

---

#### Câu 2: Phân tích tính chất Updatable View
Theo lý thuyết SQL chuẩn (SQL-92), View `female_cntt1_students` được định nghĩa ở trên chứa phép kết nối `JOIN` giữa hai bảng `student` và `clazz`. 
- **Đánh giá:** Theo quy tắc cập nhật View tiêu chuẩn, một View chứa phép kết nối **nhiều hơn một bảng** trong mệnh đề `FROM` (ở đây là `student` và `clazz`) sẽ **không được phép cập nhật trực tiếp** (Non-updatable View) thông qua các lệnh `INSERT` hoặc `DELETE` (một số DBMS hiện đại cho phép thực hiện `UPDATE` trên bảng khóa ngoại của View kết nối nhưng rất hạn chế).
- **Để View trở thành Updatable View thực sự:** Ta phải viết lại View chỉ tham chiếu tới duy nhất bảng `student`. Giả sử ta biết mã lớp học của lớp `'CNTT1.01-K61'` là `'20162101'`, ta định nghĩa View như sau:
  ```sql
  CREATE VIEW female_cntt1_students_updatable AS
  SELECT student_id, first_name, last_name, dob, address
  FROM student
  WHERE gender = 'F' AND clazz_id = '20162101';
  ```
  View này hoàn toàn thỏa mãn các điều kiện của một Updatable View vì:
  1. Chỉ tham chiếu đến 1 bảng gốc duy nhất (`student`).
  2. Không có `DISTINCT`, `GROUP BY`, `HAVING`.
  3. Mệnh đề `WHERE` không chứa truy vấn con.

---

#### Câu 3: Biên dịch câu lệnh INSERT qua View và Xử lý ràng buộc
Xét View được viết lại để cập nhật: `female_cntt1_students_updatable`.
- **Biên dịch của hệ thống:**
  Hệ thống CSDL sẽ dịch câu lệnh INSERT trên View thành câu lệnh trên bảng gốc `student` như sau:
  ```sql
  INSERT INTO student (student_id, first_name, last_name, dob, address, gender, clazz_id, note)
  VALUES ('20160505', 'Hương', 'Lê', '1998-10-20', 'Hà Nội', NULL, NULL, NULL);
  ```
- **Hệ quả đối với `gender` và `clazz_id`:**
  Do trong câu lệnh INSERT qua View không cung cấp giá trị cho `gender` và `clazz_id` (và hai thuộc tính này không nằm trong danh sách SELECT của View), hệ thống sẽ gán giá trị `NULL` cho chúng trong bảng gốc.
  - Điều này dẫn đến 2 vấn đề:
    1. Nếu thuộc tính `gender` hoặc `clazz_id` trong bảng gốc có ràng buộc `NOT NULL`, câu lệnh INSERT sẽ bị **lỗi ràng buộc** và thất bại.
    2. Dòng mới được chèn vào sẽ có `gender = NULL` và `clazz_id = NULL`. Điều này khiến dòng dữ liệu mới **biến mất khỏi View** ngay sau khi chèn (vì nó không thỏa mãn điều kiện `gender = 'F'` và `clazz_id = '20162101'` của View).
- **Giải pháp khắc phục:**
  1. **Thêm thuộc tính vào View:** Đưa `gender` và `clazz_id` vào danh sách `SELECT` của View để người dùng nhập dữ liệu trực tiếp khi INSERT.
  2. **Thiết lập giá trị mặc định (DEFAULT):** Đặt giá trị mặc định cho cột `gender` là `'F'` và `clazz_id` là `'20162101'` ở cấp độ bảng gốc.
  3. **Sử dụng WITH CHECK OPTION:** Thêm mệnh đề `WITH CHECK OPTION` vào cuối định nghĩa View:
     ```sql
     CREATE VIEW female_cntt1_students_updatable AS
     SELECT student_id, first_name, last_name, dob, address, gender, clazz_id
     FROM student
     WHERE gender = 'F' AND clazz_id = '20162101'
     WITH CHECK OPTION;
     ```
     Mệnh đề này đảm bảo rằng hệ thống sẽ chặn đứng bất kỳ câu lệnh chèn hoặc cập nhật nào thông qua View mà kết quả của nó không thỏa mãn điều kiện định nghĩa View (ví dụ: chèn một học sinh Nam hoặc chèn dòng mà gender bị NULL).

---

### Biểu điểm chấm bài 2
- **Câu 1: 1.0 điểm**
  - Viết đúng cú pháp định nghĩa VIEW: 0.5 điểm.
  - Viết đúng câu lệnh SELECT lấy dữ liệu từ phép nối hoặc lọc chính xác theo yêu cầu: 0.5 điểm.
- **Câu 2: 1.0 điểm**
  - Chỉ ra đúng View ban đầu (chứa JOIN nhiều bảng) là không thể cập nhật trực tiếp: 0.5 điểm.
  - Trình bày rõ các quy tắc lý thuyết để một View có thể cập nhật được và viết lại View chuẩn xác: 0.5 điểm.
- **Câu 3: 1.0 điểm**
  - Viết đúng dạng câu lệnh thực tế được chèn vào bảng gốc `student` (điền NULL cho các thuộc tính thiếu): 0.5 điểm.
  - Phân tích đúng hệ quả mất dòng trong View hoặc lỗi ràng buộc NOT NULL, đưa ra giải pháp khắc phục chính xác (sử dụng `WITH CHECK OPTION` hoặc thiết lập giá trị mặc định): 0.5 điểm.

---

## BÀI TẬP 3: Quản trị Phân quyền và Cây Phân Quyền (3.0 điểm)

### Đề bài
Trong một hệ thống cơ sở dữ liệu học vụ, quản trị viên hệ thống (User `DBA`) quản lý bảng dữ liệu `student`. Quyền thao tác được phân bổ qua các bước sau:
- **Bước 1:** `DBA` cấp quyền `SELECT` và `INSERT` trên bảng `student` cho người dùng `A` kèm theo quyền chuyển tiếp (`WITH GRANT OPTION`).
- **Bước 2:** Người dùng `A` cấp quyền `SELECT` và `INSERT` trên bảng `student` cho người dùng `B` kèm theo `WITH GRANT OPTION`.
- **Bước 3:** Người dùng `B` cấp quyền `SELECT` và `INSERT` trên bảng `student` cho người dùng `C` (không có `WITH GRANT OPTION`).
- **Bước 4:** Người dùng `B` cấp quyền `SELECT` trên bảng `student` cho người dùng `D`.
- **Bước 5:** `DBA` thực hiện câu lệnh thu hồi quyền sau:
  ```sql
  REVOKE INSERT ON student FROM A CASCADE;
  ```

Yêu cầu:
1. **(1.0 điểm)** Vẽ sơ đồ cây phân quyền (Privilege Tree) biểu diễn quyền `INSERT` trên bảng `student` trước khi thực hiện lệnh thu hồi ở Bước 5.
2. **(1.0 điểm)** Phân tích tác động của lệnh `REVOKE ... CASCADE` ở Bước 5. Sau lệnh này, những người dùng nào (`A`, `B`, `C`, `D`) còn lại quyền gì (nêu rõ cả quyền `SELECT` và `INSERT`) trên bảng `student`?
3. **(1.0 điểm)** Sự khác nhau nếu `DBA` thực hiện lệnh thu hồi với từ khóa `RESTRICT` thay vì `CASCADE`:
   ```sql
   REVOKE INSERT ON student FROM A RESTRICT;
   ```
   Câu lệnh trên có thực thi thành công không? Tại sao?

---

### Lời giải chi tiết

#### Câu 1: Sơ đồ Cây phân quyền INSERT trước Bước 5
Mỗi nút trong cây phân quyền biểu diễn một cặp (Người dùng, người cấp quyền). Cây phân quyền cho quyền `INSERT` trước khi bị thu hồi:
```
           DBA (Nguồn gốc quyền)
            |
            | (cấp với GRANT OPTION)
            v
            A  (cấp bởi DBA)
            |
            | (cấp với GRANT OPTION)
            v
            B  (cấp bởi A)
            |
            | (cấp không có GRANT OPTION)
            v
            C  (cấp bởi B)
```
*(Lưu ý: User `D` chỉ được cấp quyền `SELECT` ở Bước 4 nên không xuất hiện trong cây phân quyền `INSERT` này).*

---

#### Câu 2: Tác động của lệnh `REVOKE INSERT ... FROM A CASCADE`
- **Cơ chế CASCADE:** Lệnh thu hồi quyền với từ khóa `CASCADE` sẽ thu hồi quyền `INSERT` của `A`, đồng thời tự động thu hồi dây chuyền tất cả các quyền `INSERT` được cấp gián tiếp dựa trên quyền của `A`.
- **Phân tích chi tiết:**
  - `A` bị thu hồi quyền `INSERT`. Do đó, quyền `INSERT` mà `A` đã cấp cho `B` bị mất hiệu lực $\to$ `B` mất quyền `INSERT`.
  - Do `B` mất quyền `INSERT`, quyền `INSERT` mà `B` cấp cho `C` cũng bị mất hiệu lực $\to$ `C` mất quyền `INSERT`.
- **Kết quả quyền của các người dùng sau Bước 5:**
  - **Người dùng A:** Còn quyền `SELECT` (và có `WITH GRANT OPTION`), mất quyền `INSERT`.
  - **Người dùng B:** Còn quyền `SELECT` (và có `WITH GRANT OPTION`), mất quyền `INSERT`.
  - **Người dùng C:** Còn quyền `SELECT` (nhận từ B), mất quyền `INSERT`.
  - **Người dùng D:** Còn quyền `SELECT` (nhận từ B). Không bị ảnh hưởng vì D vốn không có quyền `INSERT` và quyền `SELECT` của B vẫn tồn tại.

---

#### Câu 3: So sánh với từ khóa `RESTRICT`
Lệnh thu hồi: `REVOKE INSERT ON student FROM A RESTRICT;`
- **Kết quả thực thi:** Câu lệnh này sẽ **thất bại (báo lỗi)** và CSDL sẽ không thực hiện bất kỳ thay đổi nào.
- **Giải thích nguyên nhân:**
  - Từ khóa `RESTRICT` hoạt động theo nguyên tắc: Chỉ cho phép thu hồi quyền của một người dùng nếu người dùng đó **chưa từng cấp tiếp** quyền đó cho bất kỳ ai khác.
  - Trong kịch bản này, người dùng `A` đã truyền tiếp quyền `INSERT` cho `B`, và `B` đã truyền tiếp cho `C`.
  - Do đó, việc thu hồi quyền từ `A` với `RESTRICT` sẽ vi phạm quy tắc ràng buộc truyền quyền, hệ thống bắt buộc phải dừng thực thi câu lệnh để bảo vệ tính nhất quán của cây phân quyền cấp dưới, yêu cầu DBA phải thu hồi quyền của `B` trước rồi mới thu hồi của `A`.

---

### Biểu điểm chấm bài 3
- **Câu 1: 1.0 điểm**
  - Vẽ đúng sơ đồ phân cấp từ `DBA` $\to$ `A` $\to$ `B` $\to$ `C` cho quyền `INSERT`: 0.75 điểm.
  - Loại trừ chính xác user `D` ra khỏi cây phân quyền `INSERT` này: 0.25 điểm.
- **Câu 2: 1.0 điểm**
  - Giải thích đúng cơ chế lan truyền thu hồi dây chuyền của `CASCADE`: 0.5 điểm.
  - Liệt kê chính xác trạng thái quyền còn lại của từng user `A`, `B`, `C`, `D` sau khi thu hồi: 0.5 điểm.
- **Câu 3: 1.0 điểm**
  - Khẳng định đúng câu lệnh dùng `RESTRICT` sẽ bị báo lỗi và thất bại: 0.5 điểm.
  - Giải thích rõ cơ chế hoạt động của `RESTRICT` ngăn chặn thu hồi khi quyền đã được chuyển giao tiếp tục cho cấp dưới: 0.5 điểm.
