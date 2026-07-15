# BÀI TẬP TỰ LUẬN THỰC HÀNH CHUYÊN SÂU: MÔ HÌNH ER & CHUYỂN ĐỔI MAPPING
*(Tài liệu dành cho Slide 07 - Sơ đồ Thực thể - Liên kết)*

---

### BÀI 1: Thiết kế sơ đồ ERD chi tiết cho hệ thống quản lý (4.0 điểm)

**Đề bài:**
Hãy thiết kế sơ đồ thực thể - liên kết (ERD) cho hệ thống quản lý bán hàng của một chuỗi cửa hàng với các yêu cầu nghiệp vụ như sau:
1.  **Khách hàng:** Hệ thống lưu trữ thông tin về từng khách hàng bao gồm: mã khách hàng (duy nhất), họ và tên, ngày sinh, tuổi và các số điện thoại liên lạc. Biết rằng họ và tên khách hàng cần được tách nhỏ thành họ và tên đệm riêng, tên riêng. Một khách hàng có thể cung cấp nhiều số điện thoại liên hệ. Tuổi của khách hàng không lưu trữ trực tiếp mà được tính toán tự động từ ngày sinh.
2.  **Sản phẩm:** Mỗi sản phẩm có một mã sản phẩm duy nhất, tên sản phẩm và đơn giá bán hiện tại.
3.  **Hóa đơn:** Khi khách hàng mua hàng, một hóa đơn sẽ được lập. Mỗi hóa đơn được định danh bằng một số hóa đơn duy nhất, ngày lập hóa đơn và tổng tiền hóa đơn. Một khách hàng có thể mua nhiều lần và nhận nhiều hóa đơn khác nhau, nhưng mỗi hóa đơn chỉ thuộc về đúng một khách hàng duy nhất.
4.  **Chi tiết mua hàng:** Một hóa đơn có thể mua nhiều sản phẩm khác nhau và một sản phẩm có thể xuất hiện trong nhiều hóa đơn của các khách hàng khác nhau. Với mỗi sản phẩm trong một hóa đơn cụ thể, hệ thống cần ghi lại số lượng mua và thành tiền tương ứng của sản phẩm đó.
5.  **Người phụ thuộc:** Để thực hiện các chương trình tri ân gia đình, hệ thống cho phép lưu thông tin về người phụ thuộc của khách hàng (như vợ/chồng, con cái). Thông tin gồm: tên người phụ thuộc và mối quan hệ với khách hàng. Người phụ thuộc không tự tồn tại độc lập mà phải gắn liền với một khách hàng cụ thể. Nếu khách hàng bị xóa khỏi hệ thống, thông tin người phụ thuộc của họ cũng bị xóa theo. Tên người phụ thuộc chỉ là duy nhất đối với cùng một khách hàng (hai khách hàng khác nhau có thể có người phụ thuộc trùng tên).

**Yêu cầu:**
1.  Xác định các Tập thực thể (mạnh/yếu), các Thuộc tính (đơn, phức hợp, đa trị, dẫn xuất, khóa) và các Mối quan hệ (kèm bản số 1-1, 1-N, N-M) xuất hiện trong mô tả trên. (1.5 điểm)
2.  Vẽ sơ đồ ERD hoàn chỉnh biểu diễn bài toán bằng ngôn ngữ văn bản mô tả cấu trúc thực thể hoặc vẽ bằng ký hiệu chuẩn ERD. (2.5 điểm)

---

#### HƯỚNG DẪN GIẢI & BIỂU ĐIỂM CHI TIẾT

**1. Xác định các thành phần hệ thống:**
*   **Các tập thực thể mạnh (Strong Entity Sets):**
    *   `KhachHang` (Khóa chính: `MaKH`)
    *   `SanPham` (Khóa chính: `MaSP`)
    *   `HoaDon` (Khóa chính: `SoHD`)
*   **Tập thực thể yếu (Weak Entity Set):**
    *   `NguoiPhuThuoc` (Không có khóa chính riêng, phụ thuộc vào thực thể mạnh `KhachHang`. Thuộc tính khóa bộ phận/discriminator là `TenNguoiPhuThuoc`).
*   **Các loại thuộc tính:**
    *   `KhachHang`:
        *   `MaKH`: Thuộc tính khóa chính (gạch chân).
        *   `HoTen`: Thuộc tính phức hợp (Composite), gồm 2 thuộc tính con là `HoDem` và `Ten`.
        *   `SoDienThoai`: Thuộc tính đa trị (Multivalued - oval kép).
        *   `NgaySinh`: Thuộc tính đơn.
        *   `Tuoi`: Thuộc tính dẫn xuất (Derived - oval đứt nét) được tính từ `NgaySinh`.
    *   `SanPham`: `MaSP` (khóa chính), `TenSP`, `DonGia` (thuộc tính đơn).
    *   `HoaDon`: `SoHD` (khóa chính), `NgayLap`, `TongTien` (thuộc tính đơn).
    *   `NguoiPhuThuoc`: `TenNguoiPhuThuoc` (khóa bộ phận - gạch nét đứt), `MoiQuanHe` (thuộc tính đơn).
*   **Các mối quan hệ (Relationships):**
    *   `Mua`: Liên kết giữa `KhachHang` (1) và `HoaDon` (N). (Một khách hàng mua nhiều hóa đơn, một hóa đơn thuộc về 1 khách hàng).
    *   `ChiTietHD`: Liên kết giữa `HoaDon` (N) và `SanPham` (M). Có các thuộc tính mô tả trên mối quan hệ là `SoLuong` và `ThanhTien`.
    *   `CoNguoiPhuThuoc` (Mối quan hệ xác định - Identifying Relationship): Liên kết thực thể mạnh `KhachHang` (1) và thực thể yếu `NguoiPhuThuoc` (N).
*   *Biểu điểm:* Xác định đúng các thực thể và loại thực thể (0.5 điểm); Phân loại chính xác các thuộc tính đặc biệt như phức hợp, đa trị, dẫn xuất, khóa (0.5 điểm); Xác định đúng các mối quan hệ kèm bản số (0.5 điểm).

**2. Bản mô tả trực quan sơ đồ ERD:**
Trong sơ đồ ERD vẽ theo chuẩn Chen:
*   **Thực thể mạnh** vẽ bằng hình chữ nhật đơn: `KhachHang`, `HoaDon`, `SanPham`.
*   **Thực thể yếu** vẽ bằng hình chữ nhật kép: `NguoiPhuThuoc`.
*   **Mối quan hệ thường** vẽ bằng hình thoi đơn: `Mua` (nối `KhachHang` - `HoaDon` tỉ lệ 1:N), `ChiTietHD` (nối `HoaDon` - `SanPham` tỉ lệ N:M).
*   **Mối quan hệ xác định** vẽ bằng hình thoi kép: `CoNguoiPhuThuoc` (nối `KhachHang` - `NguoiPhuThuoc` tỉ lệ 1:N).
*   **Các thuộc tính** vẽ bằng hình oval kết nối vào thực thể tương ứng:
    *   `MaKH` (gạch chân nét liền), `SoHD` (gạch chân nét liền), `MaSP` (gạch chân nét liền).
    *   `HoTen` là oval nối với `KhachHang`, từ `HoTen` vẽ 2 đường nối ra 2 oval con là `HoDem` và `Ten`.
    *   `SoDienThoai` vẽ bằng hình oval nét kép nối vào `KhachHang`.
    *   `Tuoi` vẽ bằng hình oval nét đứt nối vào `KhachHang`.
    *   `TenNguoiPhuThuoc` vẽ bằng hình oval có tên được gạch dưới bằng nét đứt (Partial key) nối vào `NguoiPhuThuoc`.
    *   Các thuộc tính `SoLuong` và `ThanhTien` vẽ bằng hình oval nối trực tiếp vào hình thoi `ChiTietHD`.
*   *Biểu điểm:* Thể hiện đúng các hình vẽ đại diện thực thể, liên kết (1.0 điểm); Thể hiện đúng các ký hiệu thuộc tính đặc biệt (nét kép, nét đứt, gạch chân) (1.0 điểm); Điền đúng bản số (1-1, 1-N, N-M) trên các đường liên kết (0.5 điểm).

---

### BÀI 2: Chuyển đổi sơ đồ ERD sang Lược đồ quan hệ (3.0 điểm)

**Đề bài:**
Hãy áp dụng các quy tắc chuyển đổi (mapping) chi tiết từ sơ đồ thực thể - liên kết (ERD) để chuyển toàn bộ cấu trúc sơ đồ ERD đã thiết kế ở **Bài 1** sang **Lược đồ quan hệ (Relational Schema)**.

**Yêu cầu:**
1.  Viết danh sách các lược đồ quan hệ thu được. Chỉ rõ thuộc tính khóa chính (gạch chân nét liền) và các thuộc tính khóa ngoại (in nghiêng) của từng quan hệ. (2.0 điểm)
2.  Giải thích chi tiết các bước xử lý đối với: thuộc tính phức hợp, thuộc tính dẫn xuất, thuộc tính đa trị và thực thể yếu trong quá trình chuyển đổi. (1.0 điểm)

---

#### HƯỚNG DẪN GIẢI & BIỂU ĐIỂM CHI TIẾT

**1. Kết quả chuyển đổi Lược đồ quan hệ:**
Áp dụng các bước chuyển đổi, ta thu được hệ thống các bảng (quan hệ) sau:

1.  **Bảng Khách hàng:**
    $$\text{KhachHang}(\underline{\text{MaKH}}, \text{HoDem}, \text{Ten}, \text{NgaySinh})$$
2.  **Bảng Số điện thoại khách hàng (Xử lý thuộc tính đa trị):**
    $$\text{KH\_SoDienThoai}(\underline{\text{MaKH}}, \underline{\text{SoDienThoai}})$$
    *   *Ràng buộc:* $\text{MaKH}$ là khóa ngoại tham chiếu đến $\text{KhachHang}(\text{MaKH})$.
3.  **Bảng Sản phẩm:**
    $$\text{SanPham}(\underline{\text{MaSP}}, \text{TenSP}, \text{DonGia})$$
4.  **Bảng Hóa đơn (Chuyển đổi thực thể mạnh và mối quan hệ 1-N):**
    $$\text{HoaDon}(\underline{\text{SoHD}}, \text{NgayLap}, \text{TongTien}, \textit{MaKH})$$
    *   *Ràng buộc:* $\text{MaKH}$ là khóa ngoại tham chiếu đến $\text{KhachHang}(\text{MaKH})$.
5.  **Bảng Chi tiết hóa đơn (Chuyển đổi mối quan hệ N-M):**
    $$\text{ChiTietHoaDon}(\underline{\text{SoHD}}, \underline{\text{MaSP}}, \text{SoLuong}, \text{ThanhTien})$$
    *   *Ràng buộc:* 
        *   $\text{SoHD}$ là khóa ngoại tham chiếu đến $\text{HoaDon}(\text{SoHD})$.
        *   $\text{MaSP}$ là khóa ngoại tham chiếu đến $\text{SanPham}(\text{MaSP})$.
6.  **Bảng Người phụ thuộc (Chuyển đổi thực thể yếu):**
    $$\text{NguoiPhuThuoc}(\underline{\text{MaKH}}, \underline{\text{TenNguoiPhuThuoc}}, \text{MoiQuanHe})$$
    *   *Ràng buộc:* $\text{MaKH}$ là khóa ngoại tham chiếu đến $\text{KhachHang}(\text{MaKH})$. Khi xóa khách hàng, dòng người phụ thuộc liên quan cũng tự động bị xóa (`ON DELETE CASCADE`).

*   *Biểu điểm:* Viết đúng cấu trúc mỗi bảng và khóa chính (0.25 điểm x 6 = 1.5 điểm); Chỉ ra chính xác các khóa ngoại trỏ về đâu (0.5 điểm).

**2. Giải thích chi tiết các bước xử lý đặc biệt:**
*   **Thuộc tính phức hợp (`HoTen`):** Khi chuyển đổi, ta loại bỏ thuộc tính cha `HoTen`, thay vào đó đưa các thuộc tính con trực tiếp là `HoDem` và `Ten` vào bảng `KhachHang` làm các thuộc tính thông thường.
*   **Thuộc tính dẫn xuất (`Tuoi`):** Ta hoàn toàn loại bỏ thuộc tính dẫn xuất khỏi lược đồ quan hệ vật lý để tránh dư thừa dữ liệu. Thuộc tính này sẽ được tính toán động thông qua các câu lệnh truy vấn (SELECT) khi ứng dụng chạy.
*   **Thuộc tính đa trị (`SoDienThoai`):** Ta không được phép lưu trữ một danh sách số điện thoại trong một ô dữ liệu (vi phạm ràng buộc miền giá trị nguyên tố). Vì thế, ta phải lập một bảng riêng `KH_SoDienThoai` gồm khóa chính của bảng chủ (`MaKH`) và thuộc tính đa trị đó (`SoDienThoai`). Khóa chính của bảng này là tổ hợp của cả hai thuộc tính.
*   **Thực thể yếu (`NguoiPhuThuoc`):** Ta tạo một bảng riêng cho thực thể yếu. Vì nó không có khóa định danh riêng, ta phải đưa khóa chính của thực thể mạnh chủ sở hữu (`MaKH`) vào làm khóa ngoại. Khóa chính của bảng này được cấu thành từ khóa ngoại đó phối hợp với thuộc tính khóa bộ phận (`TenNguoiPhuThuoc`).
*   *Biểu điểm:* Giải thích đúng và thuyết phục từng trường hợp trong 4 trường hợp đặc biệt (0.25 điểm mỗi trường hợp).

---

### BÀI 3: Thiết kế và chuyển đổi mối quan hệ đệ quy (3.0 điểm)

**Đề bài:**
Trong một công ty phần mềm, các quy tắc quản lý nhân sự được mô tả như sau:
1.  **Nhân viên:** Mỗi nhân viên có một mã nhân viên duy nhất (`MaNV`), họ tên (`HoTen`) và chức vụ (`ChucVu`).
2.  **Mối quan hệ quản lý:** Một nhân viên có thể được giám sát và quản lý bởi một nhân viên khác đóng vai trò là "Người quản lý trực tiếp". Một nhân viên quản lý có thể trực tiếp giám sát nhiều nhân viên cấp dưới. Một số nhân viên cấp cao (như Giám đốc) không có ai quản lý trực tiếp (giá trị này nhận rỗng).

**Yêu cầu:**
1.  Hãy vẽ sơ đồ ERD biểu diễn thực thể và mối quan hệ đệ quy trên. Xác định rõ vai trò (Roles) của thực thể tham gia mối quan hệ. (1.5 điểm)
2.  Hãy thực hiện chuyển đổi sơ đồ ERD đệ quy này sang lược đồ quan hệ. Chỉ rõ khóa chính, khóa ngoại và giải thích cơ chế tham chiếu của khóa ngoại trong trường hợp đệ quy này. (1.5 điểm)

---

#### HƯỚNG DẪN GIẢI & BIỂU ĐIỂM CHI TIẾT

**1. Thiết kế sơ đồ ERD có quan hệ đệ quy:**
*   **Phân tích thành phần:**
    *   Tập thực thể duy nhất: `NhanVien` (Mạnh). Thuộc tính khóa chính: `MaNV`. Các thuộc tính khác: `HoTen`, `ChucVu`.
    *   Mối quan hệ đệ quy: `QuanLy` (Hình thoi).
*   **Vẽ sơ đồ đệ quy:**
    *   Vẽ hình chữ nhật đại diện cho thực thể `NhanVien`.
    *   Vẽ hình thoi đại diện cho mối quan hệ `QuanLy`.
    *   Vì đây là mối quan hệ đệ quy, ta vẽ **hai đường liên kết** khác nhau xuất phát từ hình thoi `QuanLy` và cả hai đều nối ngược trở lại hình chữ nhật `NhanVien`.
    *   Trên mỗi đường nối, ta cần ghi rõ vai trò (Roles) của thực thể khi tham gia liên kết:
        *   Đường nối thứ nhất ghi vai trò: **"Người quản lý"** (hoặc Supervisor) với bản số là **1** (hoặc dùng ký hiệu 1 ở đầu nối).
        *   Đường nối thứ hai ghi vai trò: **"Cấp dưới"** (hoặc Subordinate) với bản số là **N** (hoặc dùng ký hiệu N ở đầu nối).
    *   *Ý nghĩa:* Một người quản lý liên kết với N cấp dưới; một cấp dưới liên kết với tối đa 1 người quản lý.
*   *Biểu điểm:* Vẽ đúng thực thể và mối quan hệ đệ quy nối về chính nó (1.0 điểm); ghi rõ vai trò (Người quản lý / Cấp dưới) và điền đúng bản số 1 - N trên các đường nối (0.5 điểm).

**2. Chuyển đổi sang lược đồ quan hệ:**
*   **Kết quả chuyển đổi:**
    Ta chỉ cần tạo duy nhất một bảng (quan hệ) để biểu diễn thực thể và mối quan hệ đệ quy này:
    $$\text{NhanVien}(\underline{\text{MaNV}}, \text{HoTen}, \text{ChucVu}, \textit{MaNguoiQL})$$
*   **Xác định khóa:**
    *   **Khóa chính ($PK$):** `MaNV`
    *   **Khóa ngoại ($FK$):** `MaNguoiQL` tham chiếu đến chính khóa chính `MaNV` của quan hệ `NhanVien` ($\text{NhanVien}(\text{MaNguoiQL}) \longrightarrow \text{NhanVien}(\text{MaNV})$).
*   **Giải thích cơ chế hoạt động:**
    *   Bảng `NhanVien` tự tham chiếu đến chính nó (Self-referencing table).
    *   Cột `MaNguoiQL` sẽ lưu giá trị mã nhân viên của người quản lý trực tiếp. Do đó, giá trị trong cột `MaNguoiQL` bắt buộc phải là một mã nhân viên (`MaNV`) đã tồn tại trong bảng `NhanVien`.
    *   Đối với nhân viên cấp cao nhất (không có ai quản lý), thuộc tính `MaNguoiQL` sẽ nhận giá trị `NULL`. Điều này hoàn toàn hợp lệ với ràng buộc toàn vẹn tham chiếu.
*   *Biểu điểm:* Viết đúng cấu trúc lược đồ quan hệ và định dạng khóa chính, khóa ngoại (1.0 điểm); Giải thích rõ ràng cơ chế tự tham chiếu và việc xử lý giá trị NULL đối với cấp cao nhất (0.5 điểm).
