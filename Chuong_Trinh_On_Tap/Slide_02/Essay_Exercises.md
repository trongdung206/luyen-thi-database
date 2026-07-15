# Bài Tập Tự Luận Chuyên Sâu - Slide 02: Relational Databases

---

## BÀI TẬP 1: Xác định các loại khóa (Superkey, Candidate Key, Primary Key, Alternate Key)

### 1. Đề bài
Một trường đại học quản lý các lớp học phần bằng lược đồ quan hệ `LopHocPhan` với tập hợp các thuộc tính sau:
`LopHocPhan(MaMonHoc, MaLopMon, HocKy, NamHoc, MaGiangVien, PhongHoc, CaHoc, SoLuongToiDa)`

Các quy tắc nghiệp vụ trong thực tế được thiết lập như sau:
1. Mỗi môn học (`MaMonHoc`) có thể mở nhiều lớp môn học (`MaLopMon`) khác nhau trong cùng một học kỳ của một năm học. Tuy nhiên, cặp `(MaMonHoc, MaLopMon)` là duy nhất trong một học kỳ của năm học đó.
2. Tại một thời điểm học cụ thể (xác định bởi `HocKy, NamHoc, CaHoc`), một phòng học (`PhongHoc`) chỉ được xếp lịch cho tối đa một lớp học phần.
3. Tại một thời điểm học cụ thể (xác định bởi `HocKy, NamHoc, CaHoc`), một giảng viên (`MaGiangVien`) chỉ được tham gia giảng dạy tối đa một lớp học phần.

**Yêu cầu:**
1. Hãy xác định tất cả các **Khóa ứng viên (Candidate Keys)** của lược đồ quan hệ trên dựa vào các quy tắc nghiệp vụ đã cho. Giải thích chi tiết tại sao các tập thuộc tính đó thỏa mãn định nghĩa khóa ứng viên (tính duy nhất và tính tối thiểu).
2. Giả sử người thiết kế lựa chọn khóa chính (**Primary Key**) là tập thuộc tính xác định ở quy tắc 1. Hãy chỉ ra ít nhất 3 **Siêu khóa (Superkeys)** không phải là khóa ứng viên và liệt kê các **Khóa thay thế (Alternate Keys)** tương ứng.
3. Trình bày lược đồ quan hệ `LopHocPhan` bằng ký pháp chuẩn (gạch chân khóa chính).

---

### 2. Lời giải chi tiết

#### Ý 1: Xác định các Khóa ứng viên (Candidate Keys - CK)
Để một tập thuộc tính $K$ là khóa ứng viên, nó phải thỏa mãn đồng thời hai điều kiện:
*   **Tính duy nhất (Uniqueness):** Giá trị của $K$ xác định duy nhất một dòng (tức là không thể có 2 lớp học phần trùng nhau về giá trị của $K$).
*   **Tính tối thiểu (Irreducibility/Minimality):** Không một tập con thực sự nào của $K$ có thể bảo toàn tính duy nhất.

Dựa vào 3 quy tắc nghiệp vụ:
*   **Từ quy tắc 1:** Cặp `(MaMonHoc, MaLopMon)` là duy nhất trong một học kỳ và năm học. Do đó, tập thuộc tính $CK_1 = \{\text{MaMonHoc, MaLopMon, HocKy, NamHoc}\}$ là một khóa ứng viên.
    *   *Kiểm tra tính tối thiểu:* Nếu bỏ bất kỳ thuộc tính nào (ví dụ bỏ `HocKy`), một môn học có cùng mã lớp môn có thể mở ở nhiều học kỳ khác nhau, dẫn đến không còn duy nhất. Do đó $CK_1$ tối thiểu.
*   **Từ quy tắc 2:** Phòng học kết hợp thời điểm học là duy nhất. Do đó, tập thuộc tính $CK_2 = \{\text{PhongHoc, CaHoc, HocKy, NamHoc}\}$ là một khóa ứng viên.
    *   *Kiểm tra tính tối thiểu:* Nếu bỏ `CaHoc` hoặc `PhongHoc`, một phòng có thể có nhiều ca học trong ngày hoặc một ca học có thể diễn ra ở nhiều phòng khác nhau, không còn duy nhất. Do đó $CK_2$ tối thiểu.
*   **Từ quy tắc 3:** Giảng viên kết hợp thời điểm học là duy nhất. Do đó, tập thuộc tính $CK_3 = \{\text{MaGiangVien, CaHoc, HocKy, NamHoc}\}$ là một khóa ứng viên.
    *   *Kiểm tra tính tối thiểu:* Tương tự, một giảng viên dạy nhiều ca hoặc một ca có nhiều giảng viên dạy nếu thiếu thuộc tính tương ứng. Do đó $CK_3$ tối thiểu.

**Kết luận:** Quan hệ có 3 khóa ứng viên là:
*   $CK_1 = \{\text{MaMonHoc, MaLopMon, HocKy, NamHoc}\}$
*   $CK_2 = \{\text{PhongHoc, CaHoc, HocKy, NamHoc}\}$
*   $CK_3 = \{\text{MaGiangVien, CaHoc, HocKy, NamHoc}\}$

#### Ý 2: Xác định Primary Key, Superkeys và Alternate Keys
*   **Khóa chính (Primary Key - PK):** Theo yêu cầu đề bài, chọn khóa chính là $CK_1 = \{\text{MaMonHoc, MaLopMon, HocKy, NamHoc}\}$.
*   **Siêu khóa (Superkeys - SK) không phải là khóa ứng viên:**
    Siêu khóa là tập cha của bất kỳ khóa ứng viên nào. Chúng ta có thể lấy khóa chính $PK$ và thêm bất kỳ thuộc tính nào ngoài $PK$ (như `MaGiangVien`, `PhongHoc`, `CaHoc`, `SoLuongToiDa`).
    Ví dụ 3 siêu khóa không tối thiểu:
    *   $SK_1 = \{\text{MaMonHoc, MaLopMon, HocKy, NamHoc, MaGiangVien}\}$
    *   $SK_2 = \{\text{MaMonHoc, MaLopMon, HocKy, NamHoc, PhongHoc, CaHoc}\}$
    *   $SK_3 = \{\text{MaMonHoc, MaLopMon, HocKy, NamHoc, SoLuongToiDa}\}$
*   **Khóa thay thế (Alternate Keys - AK):**
    Là các khóa ứng viên không được chọn làm khóa chính.
    *   $AK_1 = \{\text{PhongHoc, CaHoc, HocKy, NamHoc}\}$
    *   $AK_2 = \{\text{MaGiangVien, CaHoc, HocKy, NamHoc}\}$

#### Ý 3: Ký pháp chuẩn của lược đồ quan hệ
Quy ước: Gạch chân các thuộc tính thuộc khóa chính.
`LopHocPhan(`<u>MaMonHoc</u>, <u>MaLopMon</u>, <u>HocKy</u>, <u>NamHoc</u>, `MaGiangVien, PhongHoc, CaHoc, SoLuongToiDa)`

---

### 3. Biểu điểm chấm (Tổng: 10 điểm)
*   **Câu 1 (5.0 điểm):**
    *   Xác định đúng và giải thích đầy đủ $CK_1$ (1.5 điểm).
    *   Xác định đúng và giải thích đầy đủ $CK_2$ (1.5 điểm).
    *   Xác định đúng và giải thích đầy đủ $CK_3$ (1.5 điểm).
    *   Nêu được định nghĩa tóm tắt về tính duy nhất và tính tối thiểu (0.5 điểm).
*   **Câu 2 (3.0 điểm):**
    *   Chỉ ra đúng ít nhất 3 siêu khóa không tối thiểu (1.5 điểm - mỗi siêu khóa đúng được 0.5 điểm).
    *   Xác định chính xác 2 khóa thay thế $AK_1, AK_2$ (1.5 điểm).
*   **Câu 3 (2.0 điểm):**
    *   Trình bày đúng lược đồ quan hệ và gạch chân đầy đủ các thuộc tính của khóa chính (2.0 điểm). Nếu gạch thiếu hoặc gạch dư thuộc tính trừ 0.5 điểm/thuộc tính.

---
---

## BÀI TẬP 2: Thiết kế và Kiểm tra Ràng buộc Toàn vẹn Thực thể và Tham chiếu

### 1. Đề bài
Xem xét hai lược đồ quan hệ quản lý dự án của một công ty:
*   `PhongBan(MaPhong, TenPhong, MaTruongPhong, NganSach)`
*   `NhanVien(MaNV, HoDem, Ten, ChucVu, Luong, MaPhong)`

Hãy thực hiện các công việc sau:
1.  **Thiết kế ràng buộc toàn vẹn thực thể (Entity Integrity Constraint):** Xác định khóa chính cho cả hai bảng và biểu diễn ràng buộc toàn vẹn thực thể dưới dạng toán học hoặc ngôn ngữ tự nhiên đặc tả rõ ràng điều kiện ràng buộc.
2.  **Thiết kế ràng buộc toàn vẹn tham chiếu (Referential Integrity Constraint):** Xác định (các) khóa ngoại của hệ thống. Biểu diễn ràng buộc này bằng ký pháp toán học dựa trên phép chiếu (projection).
3.  **Tình huống kiểm tra:** Khi tuyển dụng một nhân viên mới nhưng chưa phân bổ vào phòng ban nào, hệ thống có cho phép chèn bộ dữ liệu của nhân viên này vào bảng `NhanVien` hay không? Điều kiện nào của thuộc tính khóa ngoại quyết định việc này? Giải thích chi tiết.

---

### 2. Lời giải chi tiết

#### Ý 1: Thiết kế ràng buộc toàn vẹn thực thể
*   **Khóa chính (PK):**
    *   Bảng `PhongBan`: Chọn `MaPhong` làm khóa chính.
    *   Bảng `NhanVien`: Chọn `MaNV` làm khóa chính.
*   **Ràng buộc toàn vẹn thực thể:**
    *   *Nguyên lý:* Các thuộc tính khóa chính của một quan hệ không được phép chứa giá trị rỗng (`NULL`).
    *   *Đặc tả:*
        *   Đối với mọi bộ $t \in PhongBan$, giá trị của thuộc tính $t[\text{MaPhong}] \neq \text{NULL}$.
        *   Đối với mọi bộ $u \in NhanVien$, giá trị của thuộc tính $u[\text{MaNV}] \neq \text{NULL}$.
        *   Đồng thời, giá trị khóa chính của các bộ khác nhau trong cùng một bảng phải phân biệt (Ví dụ với mọi bộ $t_1, t_2 \in PhongBan$ nếu $t_1 \neq t_2$ thì $t_1[\text{MaPhong}] \neq t_2[\text{MaPhong}]$).

#### Ý 2: Thiết kế ràng buộc toàn vẹn tham chiếu
*   **Khóa ngoại (FK):**
    *   Thuộc tính `MaPhong` trong quan hệ `NhanVien` là khóa ngoại trỏ đến khóa chính `MaPhong` của quan hệ `PhongBan`.
*   **Biểu diễn ràng buộc bằng ký pháp toán học:**
    Gọi $r(NhanVien)$ và $s(PhongBan)$ lần lượt là trạng thái hiện tại của hai quan hệ. Ràng buộc toàn vẹn tham chiếu phát biểu rằng mọi giá trị phòng ban tồn tại trong danh sách nhân viên bắt buộc phải tồn tại trong danh sách phòng ban hiện có:
    $$\pi_{\text{MaPhong}}(r(NhanVien)) - \{\text{NULL}\} \subseteq \pi_{\text{MaPhong}}(s(PhongBan))$$
    *(Trong đó $\pi$ là phép chiếu lấy giá trị cột MaPhong).*

#### Ý 3: Phân tích tình huống chèn dữ liệu nhân viên chưa có phòng ban
*   **Trả lời:** Hệ thống **CÓ THỂ** hoặc **KHÔNG THỂ** cho phép chèn bộ dữ liệu này tùy thuộc vào việc thuộc tính khóa ngoại `MaPhong` trong bảng `NhanVien` có được cấu hình ràng buộc `NOT NULL` hay không.
*   **Giải thích:**
    *   Theo lý thuyết mô hình quan hệ, khóa ngoại được phép nhận giá trị `NULL` nếu việc tham chiếu là không bắt buộc. Khi nhân viên chưa được phân phòng ban, giá trị $u[\text{MaPhong}]$ của nhân viên đó sẽ được đặt là `NULL`.
    *   Nếu trong thiết kế cơ sở dữ liệu vật lý (SQL Schema), thuộc tính `MaPhong` được định nghĩa là `MaPhong VARCHAR(10) NULL` (cho phép NULL), việc INSERT bản ghi này hoàn toàn hợp lệ và không vi phạm ràng buộc toàn vẹn tham chiếu (vì giá trị NULL được chấp nhận và không cần đối chiếu sang bảng `PhongBan`).
    *   Nếu nghiệp vụ công ty yêu cầu mọi nhân viên khi vào làm bắt buộc phải thuộc một phòng ban cụ thể, thuộc tính này sẽ được định nghĩa là `MaPhong VARCHAR(10) NOT NULL`. Khi đó, việc INSERT nhân viên có `MaPhong` là NULL hoặc trống sẽ bị DBMS ngăn chặn ngay lập tức do vi phạm ràng buộc miền/cột (Domain/Column Constraint).

---

### 3. Biểu điểm chấm (Tổng: 10 điểm)
*   **Câu 1 (3.5 điểm):**
    *   Xác định đúng khóa chính của cả 2 bảng (1.0 điểm).
    *   Phát biểu đúng nội dung ràng buộc toàn vẹn thực thể (không NULL và duy nhất) (1.5 điểm).
    *   Đặc tả ký hiệu hoặc mô tả chính xác điều kiện (1.0 điểm).
*   **Câu 2 (3.5 điểm):**
    *   Xác định chính xác thuộc tính khóa ngoại và bảng được tham chiếu tương ứng (1.5 điểm).
    *   Biểu diễn chính xác bằng ký pháp toán học hoặc giải thích logic tham chiếu tập hợp tương đương (2.0 điểm).
*   **Câu 3 (3.0 điểm):**
    *   Trả lời đúng hai trường hợp phụ thuộc vào tùy chọn cho phép `NULL` (1.0 điểm).
    *   Giải thích chặt chẽ mối liên hệ giữa giá trị `NULL` ở khóa ngoại và ràng buộc toàn vẹn tham chiếu (2.0 điểm).

---
---

## BÀI TẬP 3: Phân tích Tác động của Thao tác Dữ liệu vi phạm Ràng buộc Khóa Ngoại

### 1. Đề bài
Cho cơ sở dữ liệu quản lý bán hàng gồm hai quan hệ:
*   `KhachHang(`<u>MaKH</u>, `TenKH, SoDienThoai, ThanhPho)`
*   `DonHang(`<u>MaDH</u>, `NgayDat, TongTien, `*MaKH*`)`
Trong đó, thuộc tính `MaKH` trong bảng `DonHang` là khóa ngoại tham chiếu đến khóa chính `MaKH` của bảng `KhachHang`.

Hãy phân tích cách xử lý của Hệ quản trị cơ sở dữ liệu (DBMS) đối với các hành vi sửa đổi dữ liệu sau đây để đảm bảo ràng buộc toàn vẹn tham chiếu không bị vi phạm:

1.  **Thao tác INSERT:** Người dùng thực hiện lệnh thêm một bộ dữ liệu mới vào bảng `DonHang` với giá trị khóa ngoại `MaKH = 'KH999'`. Biết rằng trong bảng `KhachHang` chưa có khách hàng nào có mã này. Lệnh này có thực hiện được không? DBMS sẽ làm gì?
2.  **Thao tác DELETE:** Người dùng muốn xóa bản ghi của một khách hàng có mã `MaKH = 'KH001'` khỏi bảng `KhachHang`. Biết rằng khách hàng này hiện tại đang có 3 đơn hàng được lưu trong bảng `DonHang`. Hãy phân tích 4 chiến lược giải quyết vi phạm ràng buộc tham chiếu của DBMS bao gồm: **RESTRICT (NO ACTION)**, **CASCADE**, **SET NULL**, và **SET DEFAULT** (giả sử giá trị mặc định của `MaKH` trong `DonHang` được cấu hình là `'KH000'`).
3.  **Thao tác UPDATE:** Người dùng muốn cập nhật mã khách hàng `MaKH` từ `'KH002'` thành `'KH888'` trong bảng `KhachHang`. Khách hàng này cũng đang có các đơn hàng liên quan trong bảng `DonHang`. Phân tích sự thay đổi dữ liệu của bảng `DonHang` khi DBMS sử dụng chiến lược **CASCADE** và **RESTRICT**.

---

### 2. Lời giải chi tiết

#### Ý 1: Thao tác INSERT vào bảng DonHang (bảng chứa khóa ngoại)
*   **Phân tích:** Lệnh thêm mới đơn hàng có `MaKH = 'KH999'` **KHÔNG** thực hiện được.
*   **Giải thích hành vi của DBMS:** 
    Khi có lệnh chèn (hoặc cập nhật) dữ liệu vào quan hệ chứa khóa ngoại (`DonHang`), DBMS sẽ quét cột khóa chính (`MaKH`) của quan hệ được tham chiếu (`KhachHang`) để kiểm tra sự tồn tại của giá trị `'KH999'`.
    Do `'KH999'` chưa tồn tại trong bảng `KhachHang`, DBMS sẽ từ chối thực hiện lệnh INSERT, báo lỗi vi phạm ràng buộc toàn vẹn tham chiếu (Referential Integrity Constraint Violation) và khôi phục trạng thái (rollback) giao dịch.

#### Ý 2: Thao tác DELETE từ bảng KhachHang (bảng được tham chiếu)
Khi xóa khách hàng có đơn hàng liên kết, DBMS sẽ xử lý theo 4 chiến lược cấu hình sẵn như sau:
*   **Chiến lược RESTRICT (hoặc NO ACTION):**
    *   *Hành vi:* DBMS sẽ kiểm tra bảng `DonHang` và thấy vẫn còn 3 đơn hàng của `'KH001'`. DBMS lập tức ngăn chặn lệnh xóa bảng `KhachHang`, báo lỗi và không cho phép xóa khách hàng này cho đến khi các đơn hàng liên quan bị xóa hoặc chuyển sang khách hàng khác trước.
*   **Chiến lược CASCADE (Xóa bắc cầu):**
    *   *Hành vi:* Lệnh xóa khách hàng `'KH001'` được chấp nhận. Đồng thời, DBMS tự động tìm kiếm và xóa bỏ toàn bộ 3 đơn hàng có chứa `MaKH = 'KH001'` trong bảng `DonHang`.
*   **Chiến lược SET NULL:**
    *   *Hành vi:* Khách hàng `'KH001'` bị xóa khỏi bảng `KhachHang`. Ở bảng `DonHang`, 3 đơn hàng liên quan không bị xóa, nhưng giá trị thuộc tính khóa ngoại `MaKH` của 3 đơn hàng này sẽ tự động cập nhật thành `NULL`.
*   **Chiến lược SET DEFAULT:**
    *   *Hành vi:* Khách hàng `'KH001'` bị xóa khỏi bảng `KhachHang`. Ở bảng `DonHang`, giá trị thuộc tính khóa ngoại `MaKH` của 3 đơn hàng liên quan tự động cập nhật về giá trị mặc định đã khai báo trước là `'KH000'` (với điều kiện `'KH000'` đã tồn tại sẵn trong bảng `KhachHang`).

#### Ý 3: Thao tác UPDATE mã khách hàng trong bảng KhachHang
*   **Chiến lược CASCADE (Cập nhật bắc cầu):**
    *   *Hành vi:* Khi `MaKH` trong bảng `KhachHang` đổi từ `'KH002'` sang `'KH888'`, DBMS tự động dò tìm tất cả các đơn hàng trong bảng `DonHang` có `MaKH = 'KH002'` và cập nhật giá trị khóa ngoại của chúng thành `'KH888'`. Tính toàn vẹn được bảo toàn và dữ liệu được cập nhật đồng bộ.
*   **Chiến lược RESTRICT (Ngăn chặn):**
    *   *Hành vi:* DBMS kiểm tra và thấy có các đơn hàng liên kết với `'KH002'`. Hệ thống từ chối cho phép thay đổi mã khách hàng ở bảng `KhachHang`, báo lỗi vi phạm ràng buộc khóa ngoại cho đến khi không còn đơn hàng nào liên kết với `'KH002'`.

---

### 3. Biểu điểm chấm (Tổng: 10 điểm)
*   **Câu 1 (2.0 điểm):**
    *   Kết luận đúng việc không chèn được dữ liệu và báo lỗi (1.0 điểm).
    *   Giải thích cơ chế quét đối chiếu dữ liệu của DBMS (1.0 điểm).
*   **Câu 2 (5.0 điểm):**
    *   Giải thích chính xác cơ chế của RESTRICT/NO ACTION (1.25 điểm).
    *   Giải thích chính xác cơ chế của CASCADE (1.25 điểm).
    *   Giải thích chính xác cơ chế của SET NULL (1.25 điểm).
    *   Giải thích chính xác cơ chế của SET DEFAULT kèm điều kiện trị mặc định phải tồn tại (1.25 điểm).
*   **Câu 3 (3.0 điểm):**
    *   Phân tích đúng tác động cập nhật đồng bộ của CASCADE (1.5 điểm).
    *   Phân tích đúng tác động từ chối của RESTRICT (1.5 điểm).
