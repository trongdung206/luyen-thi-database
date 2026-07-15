# Bài Tập Tự Luận Chuyên Sâu - Slide 06: Constraints and Triggers

Tài liệu này chứa 3 bài tập tự luận thực hành chuyên sâu bám sát nội dung lý thuyết của Slide 06, đi kèm lời giải chi tiết và biểu điểm chấm nhằm giúp sinh viên làm chủ kỹ năng thiết kế ràng buộc toàn vẹn và lập trình Trigger trên các hệ quản trị CSDL.

---

## BÀI TẬP 1: Phân Tích So Sánh Chi Tiết Giữa Ràng Buộc PRIMARY KEY và UNIQUE

### Đề bài
Một công ty công nghệ xây dựng hệ thống Quản lý nhân sự và yêu cầu lưu trữ các thông tin sau đối với mỗi nhân viên trong bảng `NHAN_VIEN`:
*   `MaNV` (Mã nhân viên - dùng để quản lý nội bộ)
*   `SoCCCD` (Số Căn cước công dân)
*   `EmailCongTy` (Địa chỉ email do công ty cấp để làm việc)
*   `EmailCaNhan` (Địa chỉ email cá nhân của nhân viên)
*   `HoTen` (Họ và tên)
*   `MaPhong` (Mã phòng ban nơi nhân viên đang công tác)

1.  **Lựa chọn ràng buộc:** Hãy lựa chọn và giải thích việc áp dụng ràng buộc khóa thích hợp (`PRIMARY KEY`, `UNIQUE`, `NOT NULL`) cho từng thuộc tính nêu trên để đảm bảo tính đúng đắn và toàn vẹn của dữ liệu trong thế giới thực.
2.  **Phân tích so sánh:** Phân tích chi tiết 4 điểm khác biệt lớn nhất giữa ràng buộc `PRIMARY KEY` và `UNIQUE` dưới các góc độ: *Số lượng khai báo trên bảng*, *Sự chấp nhận giá trị rỗng (NULL)*, *Cấu trúc chỉ mục vật lý (Index) mặc định được tạo ra bởi DBMS*, và *Mục đích thiết kế*.
3.  **Tình huống giá trị NULL:** Chuẩn SQL quy định việc xử lý giá trị NULL trong thuộc tính khai báo `UNIQUE` như thế nào? Tại sao sự xuất hiện của nhiều giá trị NULL trong một cột `UNIQUE` có thể tạo ra sự đánh giá khác nhau giữa các hệ quản trị CSDL (ví dụ như SQL Server và Oracle)?

---

### Lời Giải Chi Tiết

#### Ý 1: Thiết kế ràng buộc thích hợp cho bảng `NHAN_VIEN` (3.0 điểm)

| Thuộc tính | Ràng buộc đề xuất | Giải thích chi tiết nghiệp vụ |
| :--- | :--- | :--- |
| `MaNV` | **PRIMARY KEY** | Là mã định danh duy nhất của nhân viên trong toàn hệ thống, bắt buộc phải có để quản lý và liên kết khóa ngoại. Không được rỗng, không được trùng. (0.5đ) |
| `SoCCCD` | **UNIQUE, NOT NULL** | Số CCCD là duy nhất đối với mỗi công dân, bắt buộc phải có khi ký hợp đồng lao động. Sử dụng UNIQUE để tránh trùng lặp thông tin và NOT NULL để bắt buộc khai báo. (0.5đ) |
| `EmailCongTy` | **UNIQUE, NOT NULL** | Mỗi nhân viên chỉ được cấp một hòm thư công việc riêng biệt. Bắt buộc phải có để trao đổi thông tin nội bộ. (0.5đ) |
| `EmailCaNhan` | **UNIQUE** | Địa chỉ email cá nhân là duy nhất đối với mỗi người. Tuy nhiên, có thể cho phép rỗng (NULL) trong trường hợp nhân viên mới chưa cung cấp kịp thời. (0.5đ) |
| `HoTen` | **NOT NULL** | Họ tên là thông tin định danh tối thiểu của con người, không được phép để rỗng. Tuy nhiên, không thể đặt UNIQUE vì nhiều người có thể trùng họ tên. (0.5đ) |
| `MaPhong` | *Khóa ngoại (FOREIGN KEY)* | Tham chiếu đến bảng phòng ban. Cho phép NULL nếu nhân viên mới tuyển dụng đang thử việc và chưa được phân bổ về phòng ban chính thức. (0.5đ) |

#### Ý 2: Phân tích 4 điểm khác biệt lớn nhất giữa PRIMARY KEY và UNIQUE (4.0 điểm - mỗi ý đúng 1.0 điểm)

1.  **Số lượng khai báo trên bảng:**
    *   *PRIMARY KEY:* Một bảng chỉ có thể có **tối đa một** khóa chính.
    *   *UNIQUE:* Một bảng có thể có **nhiều** ràng buộc khóa duy nhất trên các cột khác nhau (như Email, CCCD, Số điện thoại...).
2.  **Chấp nhận giá trị NULL:**
    *   *PRIMARY KEY:* Tuyệt đối không chấp nhận giá trị NULL. DBMS tự động thực thi ràng buộc `NOT NULL` cho tất cả các cột tham gia vào khóa chính.
    *   *UNIQUE:* Cho phép chứa giá trị NULL (nếu không khai báo kèm ràng buộc `NOT NULL`).
3.  **Chỉ mục vật lý (Index) mặc định:**
    *   *PRIMARY KEY:* Khi định nghĩa khóa chính, DBMS mặc định tạo ra một **Clustered Index** (Chỉ mục cụm). Chỉ mục này quyết định thứ tự lưu trữ vật lý của các bản ghi trên đĩa cứng (mỗi bảng chỉ có duy nhất 1 clustered index).
    *   *UNIQUE:* DBMS mặc định tạo ra một **Non-Clustered Index** (Chỉ mục không cụm). Chỉ mục này không thay đổi thứ tự sắp xếp vật lý của dữ liệu trên đĩa cứng mà chỉ tạo cấu trúc cây tìm kiếm phụ trợ.
4.  **Mục đích thiết kế:**
    *   *PRIMARY KEY:* Dùng để định danh thực thể (Entity Integrity), làm cơ sở kết nối giữa các bảng thông qua khóa ngoại.
    *   *UNIQUE:* Dùng để ngăn chặn sự trùng lặp dữ liệu trên các thuộc tính phụ không phải là khóa chính nhưng có tính chất duy nhất trong thế giới thực.

#### Ý 3: Phân tích cách xử lý giá trị NULL trong ràng buộc UNIQUE (3.0 điểm)

*   **Chuẩn SQL (SQL Standard) (1.0 điểm):** Theo chuẩn SQL, giá trị `NULL` đại diện cho một thông tin "chưa biết" (unknown). Vì hai giá trị chưa biết không thể khẳng định là bằng nhau ($NULL \neq NULL$), chuẩn SQL quy định: **Cho phép tồn tại nhiều dòng có giá trị NULL trên cột được khai báo UNIQUE**. Ràng buộc UNIQUE chỉ kiểm tra tính duy nhất đối với các giá trị khác NULL.
*   **Sự khác biệt thực thi giữa các DBMS (2.0 điểm):**
    *   *Hệ quản trị Oracle / PostgreSQL (1.0đ):* Tuân thủ đúng chuẩn SQL. Cột khai báo UNIQUE (không có NOT NULL) cho phép người dùng chèn vô số dòng mang giá trị NULL mà không báo lỗi.
    *   *Hệ quản trị SQL Server (Microsoft) (1.0đ):* Mặc định thực thi ràng buộc UNIQUE nghiêm ngặt hơn: **Chỉ cho phép duy nhất một giá trị NULL** trong cột UNIQUE. Nếu chèn dòng thứ hai mang giá trị NULL, SQL Server sẽ báo lỗi vi phạm ràng buộc trùng lặp (Duplicate key). Để đạt được hành vi chuẩn như Oracle trong SQL Server, lập trình viên phải tạo một *Filtered Index* dạng: `CREATE UNIQUE INDEX idx_name ON table(column) WHERE column IS NOT NULL;`.

---

### Biểu Điểm Chấm
*   **Câu 1 (3.0 điểm):** Đưa ra giải pháp ràng buộc chính xác và giải thích thuyết phục cho mỗi trường dữ liệu (mỗi trường 0.5đ).
*   **Câu 2 (4.0 điểm):** Trình bày rõ ràng và phân tích sâu sắc 4 điểm khác biệt (mỗi điểm khác biệt được 1.0đ).
*   **Câu 3 (3.0 điểm):**
    *   Nêu đúng bản chất NULL theo chuẩn SQL: **1.0 điểm**.
    *   Nêu đúng cách xử lý của Oracle/PostgreSQL: **1.0 điểm**.
    *   Nêu đúng cách xử lý và giải pháp thay thế trong SQL Server: **1.0 điểm**.

---

## BÀI TẬP 2: Thiết Kế Assertion và Trigger Giải Quyết Vấn Đề Đồng Bộ Sĩ Số Lớp Học

### Đề bài
Cho lược đồ cơ sở dữ liệu quản lý đào tạo đơn giản sau:
*   `clazz` (`clazz_id` CHAR(8) NOT NULL PRIMARY KEY, `name` VARCHAR(20), `number_students` INT DEFAULT 0)
*   `student` (`student_id` CHAR(8) NOT NULL PRIMARY KEY, `first_name` VARCHAR(20), `last_name` VARCHAR(20), `clazz_id` CHAR(8))

1.  **Thiết kế Assertion:** Hãy viết một câu lệnh SQL chuẩn để định nghĩa một khẳng định (Assertion) có tên `numberStdInClass` nhằm đảm bảo giá trị của thuộc tính `number_students` lưu ở bảng `clazz` luôn khớp với số lượng sinh viên thực tế thuộc lớp đó trong bảng `student`.
2.  **Đánh giá hiệu năng:** Hãy giải thích cơ chế hoạt động của Assertion trên khi có các thao tác sửa đổi dữ liệu. Tại sao các DBMS hiện đại thường không hỗ trợ Assertion mà khuyên lập trình viên sử dụng giải pháp thay thế?
3.  **Thiết kế Trigger:** Hãy viết một Trigger hoàn chỉnh bằng cú pháp PL/SQL (Oracle) hoặc PL/pgSQL (PostgreSQL) trên bảng `student` để tự động cập nhật (tăng/giảm/chuyển lớp) sĩ số lớp học `number_students` ở bảng `clazz` mỗi khi xảy ra các sự kiện:
    *   *Sự kiện A:* Thêm một sinh viên mới vào lớp.
    *   *Sự kiện B:* Xóa một sinh viên khỏi lớp.
    *   *Sự kiện C:* Chuyển một sinh viên từ lớp này sang lớp khác.

---

### Lời Giải Chi Tiết

#### Ý 1: Viết câu lệnh CREATE ASSERTION (3.0 điểm)
Để đảm bảo sĩ số lưu trữ bằng số lượng sinh viên thực tế, ta sử dụng biểu thức điều kiện khẳng định rằng không tồn tại bất kỳ lớp nào có sĩ số khác với số lượng đếm thực tế từ bảng sinh viên.

*Cú pháp SQL Chuẩn:*
```sql
CREATE ASSERTION numberStdInClass CHECK (
    NOT EXISTS (
        SELECT 1 
        FROM clazz c
        WHERE c.number_students <> (
            SELECT COUNT(*) 
            FROM student s 
            WHERE s.clazz_id = c.clazz_id
        )
    )
);
```

#### Ý 2: Phân tích cơ chế và hiệu năng của Assertion (3.0 điểm)
*   **Cơ chế hoạt động:** Về mặt lý thuyết, mỗi khi xảy ra bất kỳ thao tác sửa đổi dữ liệu nào (INSERT, UPDATE, DELETE) trên bảng `student` hoặc bảng `clazz`, DBMS bắt buộc phải kích hoạt và kiểm tra điều kiện của Assertion `numberStdInClass` để đảm bảo quy tắc không bị vi phạm. (1.0đ)
*   **Vấn đề hiệu năng:** 
    *   Để kiểm tra điều kiện `NOT EXISTS` kết hợp subquery `COUNT(*)`, DBMS phải thực hiện duyệt (scan) toàn bộ bảng `student` và thực hiện gom nhóm tính toán cho từng lớp học. 
    *   Khi bảng `student` có hàng triệu bản ghi, việc quét bảng liên tục sau mỗi giao dịch cập nhật nhỏ lẻ sẽ làm nghẽn hoàn toàn hệ thống đĩa cứng và CPU, khiến hiệu năng hệ thống giảm xuống mức không thể chấp nhận được. (1.0đ)
*   **Thực tế hỗ trợ:** Vì lý do hiệu năng nêu trên, việc thiết kế một bộ tối ưu hóa kiểm tra Assertion thông minh là cực kỳ khó khăn. Hầu hết các DBMS hiện nay (Oracle, SQL Server, MySQL) đều loại bỏ hoàn toàn tính năng Assertion để tránh gây sụt giảm hiệu năng hệ thống. (1.0đ)

#### Ý 3: Viết Trigger tự động cập nhật sĩ số (4.0 điểm)
Ta chọn viết Trigger cấp dòng (`FOR EACH ROW`) kích hoạt `AFTER` (sau khi thao tác ghi đĩa thành công) trên bảng `student`. 
*Lưu ý:* Cần giải quyết cả 3 sự kiện INSERT, UPDATE, DELETE bằng cách sử dụng các biến điều kiện kích hoạt.

*Cú pháp viết bằng PL/SQL (Oracle):*
```sql
CREATE OR REPLACE TRIGGER clazz_students_sync_tg
AFTER INSERT OR DELETE OR UPDATE OF clazz_id ON student
FOR EACH ROW
BEGIN
    -- Trường hợp 1: Thêm sinh viên mới (INSERT)
    IF INSERTING THEN
        IF :NEW.clazz_id IS NOT NULL THEN
            UPDATE clazz 
            SET number_students = number_students + 1
            WHERE clazz_id = :NEW.clazz_id;
        END IF;
    
    -- Trường hợp 2: Xóa sinh viên (DELETE)
    ELSIF DELETING THEN
        IF :OLD.clazz_id IS NOT NULL THEN
            UPDATE clazz 
            SET number_students = number_students - 1
            WHERE clazz_id = :OLD.clazz_id;
        END IF;
        
    -- Trường hợp 3: Chuyển lớp của sinh viên (UPDATE)
    ELSIF UPDATING THEN
        -- Giảm sĩ số lớp cũ (nếu trước đó sinh viên có lớp)
        IF :OLD.clazz_id IS NOT NULL THEN
            UPDATE clazz 
            SET number_students = number_students - 1
            WHERE clazz_id = :OLD.clazz_id;
        END IF;
        
        -- Tăng sĩ số lớp mới (nếu lớp mới không rỗng)
        IF :NEW.clazz_id IS NOT NULL THEN
            UPDATE clazz 
            SET number_students = number_students + 1
            WHERE clazz_id = :NEW.clazz_id;
        END IF;
    END IF;
END;
/
```

*Giải thích logic hoạt động:*
*   Sử dụng trigger `AFTER` để đảm bảo thông tin lớp của sinh viên đã được ghi nhận hợp lệ vào bảng `student` trước khi thực hiện cộng/trừ sĩ số.
*   Biến `:NEW` chứa dữ liệu mới chèn hoặc sau khi update. Biến `:OLD` chứa dữ liệu trước khi update hoặc bị xóa.
*   Khi chuyển lớp (UPDATE), ta thực hiện hai hành động đồng thời: trừ 1 ở lớp cũ (`:OLD.clazz_id`) và cộng 1 ở lớp mới (`:NEW.clazz_id`).

---

### Biểu Điểm Chấm
*   **Câu 1 (3.0 điểm):** Viết câu lệnh tạo Assertion đúng cú pháp chuẩn, logic đúng: **3.0 điểm** (sai logic trừ 1.0đ, sai cú pháp cơ bản trừ 1.0đ).
*   **Câu 2 (3.0 điểm):**
    *   Trình bày đúng cơ chế kiểm tra Assertion: **1.0 điểm**.
    *   Phân tích sâu sắc vấn đề nghẽn hiệu năng (Table scan/Count): **1.0 điểm**.
    *   Giải thích lý do các DBMS không hỗ trợ: **1.0 điểm**.
*   **Câu 3 (4.0 điểm):**
    *   Định nghĩa đúng sự kiện kích hoạt và cấp độ dòng (`FOR EACH ROW`): **1.0 điểm**.
    *   Xử lý đúng logic tăng sĩ số khi INSERT và giảm sĩ số khi DELETE: **1.0 điểm**.
    *   Xử lý đúng logic chuyển lớp khi UPDATE (trừ lớp cũ, cộng lớp mới): **1.5 điểm**.
    *   Cú pháp PL/SQL chính xác: **0.5 điểm**.

---

## BÀI TẬP 3: Thiết Kế Hệ Thống Trigger Kiểm Soát Nghiệp Vụ Điểm Số Học Tập

### Đề bài
Cho lược đồ CSDL quản lý học tập:
*   `student` (`student_id` CHAR(8) NOT NULL PRIMARY KEY, `first_name` VARCHAR(20), `last_name` VARCHAR(20))
*   `subject` (`subject_id` CHAR(8) NOT NULL PRIMARY KEY, `name` VARCHAR(50), `credit` INT)
*   `enrollment` (`student_id` CHAR(8) NOT NULL, `subject_id` CHAR(8) NOT NULL, `semester` VARCHAR(10) NOT NULL, `midterm_score` DECIMAL(3,1), `final_score` DECIMAL(3,1), CONSTRAINT `enrollment_pk` PRIMARY KEY (`student_id`, `subject_id`, `semester`))
*   `audit_enrollment_log` (`log_id` INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, `student_id` CHAR(8), `subject_id` CHAR(8), `old_midterm` DECIMAL(3,1), `new_midterm` DECIMAL(3,1), `old_final` DECIMAL(3,1), `new_final` DECIMAL(3,1), `change_date` TIMESTAMP, `changed_by` VARCHAR(50))

Hãy thiết kế và viết mã nguồn các trigger sau (sử dụng cú pháp Oracle PL/SQL hoặc PostgreSQL PL/pgSQL):

1.  **Trigger kiểm soát giá trị đầu vào (`check_score_limit`):** Viết trigger kích hoạt `BEFORE INSERT OR UPDATE` trên bảng `enrollment` để kiểm tra điều kiện: Điểm giữa kỳ (`midterm_score`) và điểm cuối kỳ (`final_score`) phải nằm trong khoảng từ `0.0` đến `10.0`. Nếu vi phạm, trigger phải tự động ngăn chặn thao tác ghi dữ liệu và đưa ra thông báo lỗi phù hợp. Giải thích tại sao trong trường hợp này ta nên sử dụng trigger thời điểm `BEFORE` thay vì `AFTER`.
2.  **Trigger ghi nhật ký kiểm toán (`log_score_changes`):** Viết trigger kích hoạt `AFTER UPDATE` trên bảng `enrollment` để tự động ghi lại lịch sử chỉnh sửa điểm thi vào bảng `audit_enrollment_log`. Trigger chỉ được phép ghi log khi điểm thực sự bị thay đổi (`midterm_score` hoặc `final_score` mới khác giá trị cũ) và tự động ghi nhận thời gian thực hiện cùng tên tài khoản người dùng đã sửa.
3.  **Trigger cập nhật qua khung nhìn (`update_enrollment_view`):** Tạo một View `v_student_grades` kết bảng `student`, `subject` và `enrollment` hiển thị: MSSV, Họ tên sinh viên, Tên môn học, Điểm giữa kỳ, Điểm cuối kỳ. Hãy viết một trigger sử dụng cơ chế `INSTEAD OF` trên View này để khi người dùng thực hiện cập nhật điểm số trực tiếp trên View, hệ thống tự động dịch chuyển thành câu lệnh UPDATE cập nhật điểm số xuống bảng dữ liệu gốc `enrollment`.

---

### Lời Giải Chi Tiết

#### Ý 1: Viết Trigger `check_score_limit` và giải thích thời điểm BEFORE (3.5 điểm)

*Cú pháp PL/SQL (Oracle):*
```sql
CREATE OR REPLACE TRIGGER check_score_limit_tg
BEFORE INSERT OR UPDATE ON enrollment
FOR EACH ROW
BEGIN
    -- Kiểm tra điểm giữa kỳ
    IF :NEW.midterm_score IS NOT NULL THEN
        IF :NEW.midterm_score < 0.0 OR :NEW.midterm_score > 10.0 THEN
            RAISE_APPLICATION_ERROR(-20001, 'Loi: Diem giua ky phai nam trong khoang tu 0.0 den 10.0');
        END IF;
    END IF;

    -- Kiểm tra điểm cuối kỳ
    IF :NEW.final_score IS NOT NULL THEN
        IF :NEW.final_score < 0.0 OR :NEW.final_score > 10.0 THEN
            RAISE_APPLICATION_ERROR(-20002, 'Loi: Diem cuoi ky phai nam trong khoang tu 0.0 den 10.0');
        END IF;
    END IF;
END;
/
```

*Giải thích lý do chọn thời điểm BEFORE (1.5 điểm):*
*   **Tiết kiệm tài nguyên (I/O đĩa):** Trigger thời điểm `BEFORE` được kích hoạt và kiểm tra điều kiện *trước khi* DBMS thực hiện ghi đè dữ liệu vật lý vào các block dữ liệu trên đĩa cứng. Nếu phát hiện điểm số không hợp lệ, giao dịch sẽ bị từ chối ngay lập tức mà không tốn công sức ghi đĩa và sau đó lại phải rollback dữ liệu như trigger `AFTER`. (0.75đ)
*   **Khả năng sửa đổi dữ liệu (Data modification):** Trigger `BEFORE` cho phép thay đổi trực tiếp giá trị của các trường trong bản ghi `:NEW` trước khi lưu xuống. (Ví dụ: nếu điểm nhập vào là 9.99, ta có thể tự động làm tròn thành 10.0 ngay trong trigger BEFORE, điều này không thể làm được trong trigger AFTER). (0.75đ)

#### Ý 2: Viết Trigger ghi nhật ký `log_score_changes` (3.5 điểm)
Trigger này chỉ ghi nhận nhật ký khi có sự thay đổi thực sự của điểm số. Ta chọn thời điểm `AFTER UPDATE` cấp dòng và sử dụng mệnh đề `WHEN` để lọc điều kiện hoặc sử dụng kiểm tra `IF` trong thân trigger.

*Cú pháp PL/SQL (Oracle):*
```sql
CREATE OR REPLACE TRIGGER log_score_changes_tg
AFTER UPDATE ON enrollment
FOR EACH ROW
WHEN (NEW.midterm_score <> OLD.midterm_score 
      OR NEW.final_score <> OLD.final_score 
      OR (OLD.midterm_score IS NULL AND NEW.midterm_score IS NOT NULL)
      OR (OLD.final_score IS NULL AND NEW.final_score IS NOT NULL))
BEGIN
    INSERT INTO audit_enrollment_log (
        student_id, 
        subject_id, 
        old_midterm, 
        new_midterm, 
        old_final, 
        new_final, 
        change_date, 
        changed_by
    ) VALUES (
        :OLD.student_id,
        :OLD.subject_id,
        :OLD.midterm_score,
        :NEW.midterm_score,
        :OLD.final_score,
        :NEW.final_score,
        SYSDATE,
        USER -- Biến hệ thống lấy tên tài khoản kết nối đang thực hiện update
    );
END;
/
```

*Giải thích logic:*
*   Sử dụng mệnh đề `WHEN` để tối ưu hóa hiệu năng: Trigger chỉ kích hoạt khối lệnh `BEGIN...END` nếu điều kiện điểm thay đổi là đúng.
*   Sử dụng hàm hệ thống `SYSDATE` lấy thời gian hiện tại của máy chủ CSDL và `USER` lấy tên tài khoản thực hiện câu lệnh cập nhật, đảm bảo tính khách quan của lịch sử kiểm toán.

#### Ý 3: Viết Trigger `update_enrollment_view` sử dụng INSTEAD OF (3.0 điểm)

*Đầu tiên, tạo View v_student_grades:*
```sql
CREATE OR REPLACE VIEW v_student_grades AS
SELECT s.student_id, s.first_name || ' ' || s.last_name AS student_name,
       sub.name AS subject_name, e.subject_id, e.semester,
       e.midterm_score, e.final_score
FROM student s
JOIN enrollment e ON s.student_id = e.student_id
JOIN subject sub ON e.subject_id = sub.subject_id;
```

*Viết Trigger INSTEAD OF để cập nhật dữ liệu xuống bảng enrollment:*
```sql
CREATE OR REPLACE TRIGGER update_enrollment_view_tg
INSTEAD OF UPDATE ON v_student_grades
FOR EACH ROW
BEGIN
    -- View là kết hợp của nhiều bảng nên không thể update trực tiếp.
    -- Trigger INSTEAD OF sẽ thay thế câu lệnh update view bằng lệnh update bảng gốc enrollment.
    UPDATE enrollment
    SET midterm_score = :NEW.midterm_score,
        final_score = :NEW.final_score
    WHERE student_id = :OLD.student_id
      AND subject_id = :OLD.subject_id
      AND semester = :OLD.semester;
      
    -- Kiểm tra xem có bản ghi nào bị tác động không, nếu không thì báo lỗi
    IF SQL%NOTFOUND THEN
        RAISE_APPLICATION_ERROR(-20003, 'Loi: Khong tim thay ban ghi dang ky phu hop de cap nhat diem.');
    END IF;
END;
/
```

---

### Biểu Điểm Chấm
*   **Câu 1 (3.5 điểm):**
    *   Khai báo trigger `BEFORE INSERT OR UPDATE` chính xác: **1.0 điểm**.
    *   Viết đúng lô-gíc kiểm tra điều kiện điểm từ 0 đến 10 và phát lỗi: **1.0 điểm**.
    *   Giải thích đúng 2 ưu thế của trigger BEFORE (tiết kiệm I/O đĩa và khả năng sửa dữ liệu): **1.5 điểm** (mỗi ý giải thích đúng 0.75đ).
*   **Câu 2 (3.5 điểm):**
    *   Khai báo trigger `AFTER UPDATE` cấp dòng chính xác: **1.0 điểm**.
    *   Thiết lập đúng điều kiện lọc khi điểm thực sự thay đổi (bao gồm cả trường hợp từ NULL sang có điểm): **1.0 điểm**.
    *   Thực hiện câu lệnh INSERT ghi log chính xác, lấy đúng giá trị OLD/NEW, SYSDATE và USER: **1.5 điểm**.
*   **Câu 3 (3.0 điểm):**
    *   Viết đúng câu lệnh tạo View ngoài: **0.5 điểm**.
    *   Khai báo trigger `INSTEAD OF UPDATE` chính xác trên View: **1.0 điểm**.
    *   Thực hiện đúng lệnh UPDATE xuống bảng gốc `enrollment` dựa trên khóa chính tìm kiếm: **1.5 điểm**.
