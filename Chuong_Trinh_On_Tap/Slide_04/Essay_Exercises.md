# BÀI TẬP TỰ LUẬN THỰC HÀNH CHUYÊN SÂU: NGÔN NGỮ SQL (PART 1)
*(Tài liệu dành cho Slide 04 - Structured Query Language)*

---

### BÀI 1: Định nghĩa lược đồ dữ liệu bằng ngôn ngữ DDL SQL (4.0 điểm)

**Đề bài:**
Xét một cơ sở dữ liệu quản lý giáo dục đại học đơn giản gồm 3 lược đồ quan hệ:
*   $\text{Khoa}(\text{MaKhoa}, \text{TenKhoa}, \text{NamThanhLap})$
*   $\text{MonHoc}(\text{MaMH}, \text{TenMH}, \text{SoTinChi}, \text{MaKhoa})$
*   $\text{SinhVien}(\text{MaSV}, \text{HoTen}, \text{NgaySinh}, \text{GioiTinh}, \text{MaKhoa}, \text{DTB})$

**Yêu cầu:**
Hãy viết các câu lệnh `CREATE TABLE` trong SQL (tuân thủ chuẩn SQL 92) để tạo lập 3 bảng trên với đầy đủ các ràng buộc toàn vẹn sau:
1.  **Ràng buộc khóa chính (PRIMARY KEY)**: 
    *   Khóa chính của bảng $\text{Khoa}$ là $\text{MaKhoa}$.
    *   Khóa chính của bảng $\text{MonHoc}$ là $\text{MaMH}$.
    *   Khóa chính của bảng $\text{SinhVien}$ là $\text{MaSV}$.
2.  **Ràng buộc khóa ngoại (FOREIGN KEY)**:
    *   Thuộc tính $\text{MaKhoa}$ trong bảng $\text{MonHoc}$ tham chiếu đến khóa chính của bảng $\text{Khoa}$. Khi cập nhật $\text{MaKhoa}$ ở bảng $\text{Khoa}$, sự thay đổi phải được **lan truyền (CASCADE)** sang bảng $\text{MonHoc}$. Khi xóa một khoa ở bảng $\text{Khoa}$, hành động này phải bị **ngăn chặn (RESTRICT)** nếu khoa đó đang có môn học liên kết.
    *   Thuộc tính $\text{MaKhoa}$ trong bảng $\text{SinhVien}$ tham chiếu đến khóa chính của bảng $\text{Khoa}$. Khi xóa một khoa ở bảng $\text{Khoa}$, thuộc tính $\text{MaKhoa}$ của các sinh viên thuộc khoa đó phải tự động chuyển thành **`NULL` (SET NULL)**.
3.  **Ràng buộc miền giá trị (CHECK / NOT NULL / DEFAULT)**:
    *   Các thuộc tính mã số ($\text{MaKhoa}$, $\text{MaMH}$, $\text{MaSV}$) và tên ($\text{TenKhoa}$, $\text{TenMH}$, $\text{HoTen}$) cùng ngày sinh ($\text{NgaySinh}$) tuyệt đối không được phép nhận giá trị `NULL`.
    *   Năm thành lập khoa ($\text{NamThanhLap}$) phải lớn hơn hoặc bằng năm 1956 (năm thành lập trường đại học đầu tiên). Nếu không nhập, giá trị mặc định là năm **2026**.
    *   Số tín chỉ ($\text{SoTinChi}$) phải là số nguyên nằm trong khoảng từ 1 đến 6. Giá trị mặc định là **3**.
    *   Giới tính ($\text{GioiTinh}$) chỉ nhận một trong hai giá trị ký tự `'M'` (Nam - Male) hoặc `'F'` (Nữ - Female).
    *   Điểm trung bình tích lũy ($\text{DTB}$) của sinh viên phải là số thực nằm trong khoảng từ 0.0 đến 10.0.

---

#### HƯỚNG DẪN GIẢI & BIỂU ĐIỂM CHI TIẾT

**1. Viết câu lệnh tạo bảng Khoa (1.0 điểm):**
```sql
CREATE TABLE khoa (
    ma_khoa VARCHAR(10) NOT NULL,
    ten_khoa VARCHAR(50) NOT NULL,
    nam_thanh_lap INT DEFAULT 2026,
    CONSTRAINT khoa_pk PRIMARY KEY (ma_khoa),
    CONSTRAINT khoa_chk_nam CHECK (nam_thanh_lap >= 1956)
);
```
*   *Biểu điểm:* Khai báo kiểu dữ liệu và NOT NULL hợp lý (0.25 điểm); Thiết lập khóa chính PK (0.25 điểm); Khai báo DEFAULT đúng (0.25 điểm); Khai báo CHECK đúng năm (0.25 điểm).

**2. Viết câu lệnh tạo bảng MonHoc (1.5 điểm):**
```sql
CREATE TABLE mon_hoc (
    ma_mh VARCHAR(10) NOT NULL,
    ten_mh VARCHAR(100) NOT NULL,
    so_tin_chi INT DEFAULT 3,
    ma_khoa VARCHAR(10) NOT NULL,
    CONSTRAINT mon_hoc_pk PRIMARY KEY (ma_mh),
    CONSTRAINT mon_hoc_chk_tin_chi CHECK (so_tin_chi BETWEEN 1 AND 6),
    CONSTRAINT mon_hoc_fk_khoa FOREIGN KEY (ma_khoa) 
        REFERENCES khoa(ma_khoa) 
        ON UPDATE CASCADE 
        ON DELETE RESTRICT
);
```
*   *Biểu điểm:* Khai báo kiểu dữ liệu, NOT NULL và DEFAULT hợp lý (0.25 điểm); Thiết lập khóa chính PK (0.25 điểm); Khai báo CHECK tín chỉ đúng (0.25 điểm); Thiết lập FK đúng bảng cha kèm tùy chọn `ON UPDATE CASCADE` (0.25 điểm) và `ON DELETE RESTRICT` (0.5 điểm).

**3. Viết câu lệnh tạo bảng SinhVien (1.5 điểm):**
```sql
CREATE TABLE sinh_vien (
    ma_sv VARCHAR(10) NOT NULL,
    ho_ten VARCHAR(50) NOT NULL,
    ngay_sinh DATE NOT NULL,
    gioi_tinh CHAR(1),
    ma_khoa VARCHAR(10),
    dtb DECIMAL(3,1),
    CONSTRAINT sinh_vien_pk PRIMARY KEY (ma_sv),
    CONSTRAINT sinh_vien_chk_gender CHECK (gioi_tinh IN ('M', 'F')),
    CONSTRAINT sinh_vien_chk_dtb CHECK (dtb >= 0.0 AND dtb <= 10.0),
    CONSTRAINT sinh_vien_fk_khoa FOREIGN KEY (ma_khoa) 
        REFERENCES khoa(ma_khoa) 
        ON DELETE SET NULL
);
```
*   *Lưu ý:* `ma_khoa` ở bảng `sinh_vien` không được phép khai báo `NOT NULL` vì nó cần nhận giá trị `NULL` khi khoa tương ứng bị xóa (theo chế độ `ON DELETE SET NULL`).
*   *Biểu điểm:* Khai báo đúng các kiểu dữ liệu và NOT NULL (0.25 điểm); Thiết lập khóa chính PK (0.25 điểm); Khai báo các CHECK giới tính và DTB đúng (0.5 điểm); Thiết lập FK trỏ đến bảng `khoa` đúng kèm tùy chọn `ON DELETE SET NULL` (0.5 điểm).

---

### BÀI 2: Điều chỉnh lược đồ quan hệ bằng ALTER TABLE và DROP TABLE (3.0 điểm)

**Đề bài:**
Giả sử 3 bảng dữ liệu ở Bài 1 đã được tạo lập thành công. Bây giờ, do thay đổi yêu cầu nghiệp vụ quản lý, người quản trị cơ sở dữ liệu cần thực hiện các điều chỉnh cấu trúc sau:
1.  **Yêu cầu 1**: Thêm cột số điện thoại liên lạc ($\text{SoDienThoai}$) có kiểu chuỗi ký tự tối đa 15 ký tự vào bảng $\text{SinhVien}$. Cột này bắt buộc phải có dữ liệu (không được NULL) và mặc định là `'Chua dang ky'`. (0.75 điểm)
2.  **Yêu cầu 2**: Thay đổi chiều dài tối đa của cột tên môn học ($\text{TenMH}$) trong bảng $\text{MonHoc}$ từ độ dài cũ lên tối đa 150 ký tự để lưu được các tên môn học dài. (0.75 điểm)
3.  **Yêu cầu 3**: Thêm một ràng buộc kiểm tra mới có tên là `chk_dtb_dieukien` vào bảng $\text{SinhVien}$ để đảm bảo quy định: "Nếu sinh viên có điểm trung bình tích lũy $\text{DTB}$ từ 9.0 trở lên thì ngày sinh $\text{NgaySinh}$ của sinh viên đó phải từ năm 2000 trở đi (tức là $\text{NgaySinh} \ge \text{'2000-01-01'}$) để đảm bảo tính hợp lý của tuổi tác". (0.75 điểm)
4.  **Yêu cầu 4**: Hãy viết câu lệnh SQL để xóa bảng $\text{Khoa}$ khỏi hệ thống CSDL. Phân tích chi tiết sự khác biệt về kết quả và điều kiện thực thi giữa lệnh xóa thường: `DROP TABLE khoa;` và lệnh xóa có cascade: `DROP TABLE khoa CASCADE;` trong bối cảnh các bảng $\text{MonHoc}$ và $\text{SinhVien}$ đang tham chiếu tới nó. (0.75 điểm)

---

#### HƯỚNG DẪN GIẢI & BIỂU ĐIỂM CHI TIẾT

**1. Yêu cầu 1: Thêm cột SoDienThoai vào bảng SinhVien (0.75 điểm):**
```sql
ALTER TABLE sinh_vien 
ADD COLUMN so_dien_thoai VARCHAR(15) NOT NULL DEFAULT 'Chua dang ky';
```
*   *Biểu điểm:* Viết đúng câu lệnh `ALTER TABLE` và `ADD COLUMN` cùng kiểu dữ liệu, ràng buộc NOT NULL và DEFAULT (0.75 điểm).

**2. Yêu cầu 2: Thay đổi độ dài cột TenMH trong bảng MonHoc (0.75 điểm):**
*   Trong chuẩn SQL 92 hoặc tùy hệ DBMS thực tế, cú pháp có thể viết dưới dạng `ALTER COLUMN` hoặc `CHANGE COLUMN` hoặc `MODIFY`. Dựa vào Slide 4 (dòng 264: `ALTER TABLE <table_name> CHANGE COLUMN <column_name> <datatype>;`), ta viết:
```sql
ALTER TABLE mon_hoc 
CHANGE COLUMN ten_mh VARCHAR(150);
```
*   *Lưu ý:* Nếu chạy trên hệ DBMS như PostgreSQL có thể dùng `ALTER TABLE mon_hoc ALTER COLUMN ten_mh TYPE VARCHAR(150);`. Tuy nhiên, ta chấp nhận cú pháp theo slide nguồn.
*   *Biểu điểm:* Viết đúng cấu trúc lệnh sửa đổi cột theo slide (0.75 điểm).

**3. Yêu cầu 3: Thêm ràng buộc check phức tạp chk_dtb_dieukien (0.75 điểm):**
*   Quy tắc logic: "Nếu DTB >= 9.0 thì NgaySinh >= '2000-01-01'".
*   Biểu diễn logic: $P \rightarrow Q \equiv \neg P \vee Q$ (tức là: $\text{DTB} < 9.0 \text{ OR } \text{NgaySinh} \ge \text{'2000-01-01'}$).
```sql
ALTER TABLE sinh_vien 
ADD CONSTRAINT chk_dtb_dieukien CHECK (dtb < 9.0 OR ngay_sinh >= '2000-01-01');
```
*   *Biểu điểm:* Khai báo đúng `ALTER TABLE... ADD CONSTRAINT... CHECK` (0.25 điểm); Chuyển đổi mệnh đề điều kiện logic chính xác dưới dạng biểu thức SQL (0.5 điểm).

**4. Yêu cầu 4: Phân tích lệnh DROP TABLE khoa (0.75 điểm):**
*   **Câu lệnh:**
    *   Lệnh 1: `DROP TABLE khoa RESTRICT;` (hoặc `DROP TABLE khoa;` vì RESTRICT là mặc định).
    *   Lệnh 2: `DROP TABLE khoa CASCADE;`
*   **Phân tích sự khác biệt:**
    *   Với `DROP TABLE khoa;` (mặc định RESTRICT): Hệ quản trị CSDL sẽ **từ chối xóa** bảng `khoa` và báo lỗi. Nguyên nhân là vì hiện tại bảng `mon_hoc` và bảng `sinh_vien` đang có các ràng buộc khóa ngoại tham chiếu đến cột khóa chính `ma_khoa` của bảng `khoa`.
    *   Với `DROP TABLE khoa CASCADE;`: Hệ quản trị CSDL sẽ **chấp nhận xóa** bảng `khoa`. Đồng thời, hệ thống sẽ **tự động xóa bỏ các ràng buộc khóa ngoại** phụ thuộc ở bảng con (`mon_hoc_fk_khoa` và `sinh_vien_fk_khoa`). Bảng `mon_hoc` và `sinh_vien` vẫn được giữ lại trong hệ thống nhưng các liên kết khóa ngoại trỏ đến `khoa` đã bị tiêu hủy hoàn toàn.
*   *Biểu điểm:* Viết đúng câu lệnh (0.25 điểm); Phân tích đúng cơ chế RESTRICT (0.25 điểm); Phân tích đúng cơ chế CASCADE (0.25 điểm).

---

### BÀI 3: Phân tích vi phạm ràng buộc khi thao tác dữ liệu DML (3.0 điểm)

**Đề bài:**
Giả sử cơ sở dữ liệu ở Bài 1 đang chứa trạng thái dữ liệu hiện thời như sau:

*   **Bảng `khoa`**:
    *   $\langle \text{"CNTT"}, \text{"Cong nghe thong tin"}, 1995 \rangle$
    *   $\langle \text{"VL"}, \text{"Vat ly"}, 1970 \rangle$

*   **Bảng `mon_hoc`**:
    *   $\langle \text{"CS101"}, \text{"Co so du lieu"}, 3, \text{"CNTT"} \rangle$

*   **Bảng `sinh_vien`**:
    *   $\langle \text{"SV01"}, \text{"Nguyen An"}, \text{"2005-08-15"}, \text{"M"}, \text{"CNTT"}, 8.5 \rangle$

Hãy phân tích chi tiết kết quả thực thi (thành công hay thất bại, báo lỗi cụ thể ở ràng buộc nào và sự thay đổi dữ liệu ra sao) khi thực hiện độc lập từng câu lệnh sau đây trên trạng thái dữ liệu gốc ban đầu:
1.  **Lệnh 1**: `INSERT INTO sinh_vien VALUES ('SV02', 'Tran B', '2006-03-10', 'F', 'HH', 7.5);` (0.6 điểm)
2.  **Lệnh 2**: `INSERT INTO mon_hoc VALUES ('CS101', 'An toan thong tin', 4, 'CNTT');` (0.6 điểm)
3.  **Lệnh 3**: `UPDATE sinh_vien SET gioi_tinh = 'X' WHERE ma_sv = 'SV01';` (0.6 điểm)
4.  **Lệnh 4**: `DELETE FROM khoa WHERE ma_khoa = 'CNTT';` (0.6 điểm)
5.  **Lệnh 5**: `UPDATE khoa SET ma_khoa = 'IT' WHERE ma_khoa = 'CNTT';` (0.6 điểm)

---

#### HƯỚNG DẪN GIẢI & BIỂU ĐIỂM CHI TIẾT

**1. Lệnh 1: Chèn sinh viên với mã khoa 'HH' (0.6 điểm)**
*   **Kết quả:** Thất bại. DBMS báo lỗi vi phạm ràng buộc toàn vẹn tham chiếu (Foreign Key Constraint `sinh_vien_fk_khoa`).
*   **Nguyên nhân:** Giá trị khóa ngoại `'HH'` được chèn vào bảng con `sinh_vien` không tồn tại trong danh sách khóa chính `ma_khoa` của bảng cha `khoa` (chỉ có `'CNTT'` và `'VL'`).
*   *Biểu điểm:* Khẳng định thất bại và chỉ ra đúng vi phạm ràng buộc khóa ngoại (0.6 điểm).

**2. Lệnh 2: Chèn môn học với mã 'CS101' (0.6 điểm)**
*   **Kết quả:** Thất bại. DBMS báo lỗi vi phạm ràng buộc khóa chính (Unique/Primary Key Constraint `mon_hoc_pk`).
*   **Nguyên nhân:** Mã môn học `'CS101'` đã tồn tại sẵn trong bảng `mon_hoc` ở bản ghi Cơ sở dữ liệu. Khóa chính không cho phép chèn trùng giá trị.
*   *Biểu điểm:* Khẳng định thất bại và chỉ ra đúng vi phạm ràng buộc khóa chính (0.6 điểm).

**3. Lệnh 3: Cập nhật giới tính thành 'X' (0.6 điểm)**
*   **Kết quả:** Thất bại. DBMS báo lỗi vi phạm ràng buộc kiểm tra (Check Constraint `sinh_vien_chk_gender`).
*   **Nguyên nhân:** Giới tính mới cập nhật là `'X'`, không thuộc tập giá trị hợp lệ được quy định trong mệnh đề `CHECK (gioi_tinh IN ('M', 'F'))`.
*   *Biểu điểm:* Khẳng định thất bại và chỉ ra đúng vi phạm ràng buộc CHECK giới tính (0.6 điểm).

**4. Lệnh 4: Xóa khoa 'CNTT' (0.6 điểm)**
*   **Kết quả:** Thất bại. DBMS báo lỗi vi phạm ràng buộc tham chiếu trên bảng `mon_hoc` và từ chối xóa dòng khoa `'CNTT'`.
*   **Nguyên nhân & Tác động chéo:**
    *   Khoa ngoại `mon_hoc.ma_khoa` cấu hình `ON DELETE RESTRICT`. Do môn học `CS101` thuộc khoa `CNTT` đang tồn tại, quy tắc RESTRICT chặn đứng thao tác xóa dòng khoa `CNTT`.
    *   Mặc dù khoa ngoại `sinh_vien.ma_khoa` cấu hình `ON DELETE SET NULL` (cho phép cập nhật NULL ở bảng con khi xóa cha), nhưng do bị chặn ở phía bảng `mon_hoc` trước, toàn bộ giao dịch xóa khoa `CNTT` ở bảng cha bị hủy bỏ. Dữ liệu các bảng giữ nguyên.
*   *Biểu điểm:* Khẳng định thất bại và phân tích chi tiết được tác động xung đột giữa RESTRICT ở bảng môn học và SET NULL ở bảng sinh viên dẫn đến giao dịch bị từ chối (0.6 điểm).

**5. Lệnh 5: Cập nhật mã khoa 'CNTT' thành 'IT' (0.6 điểm)**
*   **Kết quả:** Thành công. Dữ liệu thay đổi đồng bộ trên các bảng.
*   **Tác động cụ thể đến dữ liệu các bảng:**
    *   Bảng `khoa`: Bản ghi khoa CNTT đổi mã thành `'IT'` $\rightarrow$ $\langle \text{"IT"}, \text{"Cong nghe thong tin"}, 1995 \rangle$.
    *   Bảng `mon_hoc`: Do cấu hình `ON UPDATE CASCADE`, giá trị cột `ma_khoa` của môn học `CS101` tự động đổi từ `'CNTT'` sang `'IT'` $\rightarrow$ $\langle \text{"CS101"}, \text{"Co so du lieu"}, 3, \text{"IT"} \rangle$.
    *   Bảng `sinh_vien`: Khoa ngoại `sinh_vien.ma_khoa` mặc định không cấu hình ghi đè hành vi `ON UPDATE` (hoặc hệ DBMS mặc định áp dụng `ON UPDATE CASCADE` / `NO ACTION` tùy hệ thống). Tuy nhiên, trong SQL chuẩn, nếu không chỉ định hành vi `ON UPDATE` cụ thể cho khóa ngoại của bảng `sinh_vien`, hệ thống mặc định áp dụng `NO ACTION / RESTRICT` (chặn không cho đổi khóa chính bảng cha). 
    *   *Trường hợp A (nếu hệ thống mặc định chặn)*: Thao tác cập nhật bị từ chối báo lỗi vi phạm ở bảng con `sinh_vien`.
    *   *Trường hợp B (nếu hệ thống hỗ trợ cập nhật lan truyền)*: Bản ghi sinh viên `SV01` đổi mã khoa thành `'IT'`.
    *   *Lời khuyên cho sinh viên*: Trình bày cả hai hướng phân tích hành vi của hệ thống để đạt điểm tối đa.
*   *Biểu điểm:* Chỉ ra được sự thay đổi ở bảng cha và môn học do CASCADE (0.3 điểm); Chỉ ra được sự ảnh hưởng/xung đột của khóa ngoại bảng sinh viên khi không định nghĩa hành vi cập nhật (0.3 điểm).
