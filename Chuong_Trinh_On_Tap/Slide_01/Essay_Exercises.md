# BÀI TẬP TỰ LUẬN CHUYÊN SÂU - SLIDE 01: INTRODUCTION TO DATABASES

---

### BÀI 1: SO SÁNH CHI TIẾT HỆ QUẢN LÝ TỆP TIN (FILE SYSTEM) VÀ HỆ QUẢN TRỊ CƠ SỞ DỮ LIỆU (DBMS)

#### 1. Đề bài
Trình bày sự khác biệt cốt lõi giữa hai phương pháp quản lý dữ liệu: Hệ thống quản lý tệp tin truyền thống (File Management System Approach) và Hệ quản trị cơ sở dữ liệu (Database Management System Approach). Phân tích kỹ 4 khía cạnh sau:
1.  **Tính dư thừa và nhất quán của dữ liệu (Data Redundancy and Consistency).**
2.  **Sự độc lập giữa chương trình và dữ liệu (Program-Data Independence).**
3.  **Khả năng chia sẻ và truy cập đồng thời (Data Sharing and Concurrency Control).**
4.  **Vấn đề bảo mật và phục hồi dữ liệu (Security, Backup and Recovery).**

Nêu một ví dụ thực tế minh họa sự chuyển đổi từ File System sang DBMS đem lại lợi ích gì cho tổ chức.

---

#### 2. Lời giải chi tiết
*   **Khái quát chung:**
    *   *Hệ quản lý tệp tin (File System Approach):* Là cách tiếp cận cũ, trong đó mỗi phòng ban hoặc chương trình ứng dụng tự quản lý và lưu trữ các tệp tin chứa dữ liệu riêng của mình trên đĩa.
    *   *Hệ quản trị cơ sở dữ liệu (Database Approach):* Là cách tiếp cận hiện đại, trong đó toàn bộ dữ liệu của tổ chức được lưu trữ tập trung trong một cơ sở dữ liệu duy nhất. DBMS là lớp phần mềm trung gian quản lý mọi thao tác định nghĩa, xây dựng, và thao tác trên dữ liệu đó.

*   **Phân tích 4 khía cạnh:**

| Khía cạnh | Hệ thống quản lý tệp tin (File System) | Hệ quản trị cơ sở dữ liệu (DBMS) |
| :--- | :--- | :--- |
| **1. Tính dư thừa và nhất quán của dữ liệu** | **Dư thừa dữ liệu không kiểm soát (Uncontrolled Redundancy):** Do các tệp tin được quản lý riêng rẽ, cùng một thông tin (ví dụ: Địa chỉ của Sinh viên) có thể xuất hiện ở cả tệp của phòng Đào tạo và phòng Tài vụ.<br>**Không nhất quán dữ liệu (Inconsistent Data):** Khi địa chỉ sinh viên thay đổi, nếu chỉ cập nhật ở tệp phòng Đào tạo mà quên cập nhật ở tệp phòng Tài vụ sẽ dẫn đến tình trạng hai tệp chứa thông tin mâu thuẫn nhau. | **Kiểm soát dư thừa dữ liệu (Controlled Redundancy):** Dữ liệu được lưu trữ tập trung, hạn chế tối đa việc trùng lặp thông tin.<br>**Nhất quán dữ liệu (Data Consistency):** Nhờ cơ chế lưu trữ tập trung và các ràng buộc toàn vẹn (Integrity Constraints), mọi thay đổi dữ liệu chỉ cần thực hiện tại một nơi duy nhất hoặc sẽ tự động lan truyền, đảm bảo không có mâu thuẫn dữ liệu trong hệ thống. |
| **2. Sự độc lập giữa chương trình và dữ liệu** | **Phụ thuộc dữ liệu (Data Dependence):** Cấu trúc lưu trữ vật lý và định nghĩa kiểu dữ liệu được khai báo trực tiếp (hard-coded) trong mã nguồn của chương trình ứng dụng. Nếu thay đổi cấu trúc tệp tin (ví dụ: tăng độ dài trường `ID` từ 8 ký tự lên 10 ký tự), toàn bộ các chương trình ứng dụng đọc tệp tin đó đều phải được sửa đổi cấu trúc code và biên dịch lại. | **Độc lập dữ liệu (Data Independence):** Cấu trúc dữ liệu (Schema) được mô tả độc lập và lưu trữ riêng biệt trong danh mục hệ thống (System Catalog / Metadata). Các chương trình ứng dụng chỉ truy cập dữ liệu thông qua mức khái niệm. Thay đổi cấu trúc vật lý hoặc cấu trúc logic trong CSDL không đòi hỏi phải chỉnh sửa hay viết lại mã nguồn ứng dụng. |
| **3. Khả năng chia sẻ và truy cập đồng thời** | **Hạn chế chia sẻ và đồng thời:** Rất khó chia sẻ dữ liệu giữa các ứng dụng viết bằng các ngôn ngữ khác nhau. Khi một chương trình đang thực hiện thao tác ghi trên một tệp tin, nó sẽ khóa toàn bộ tệp đó, ngăn cản các ứng dụng khác truy cập. Không có cơ chế kiểm soát đồng thời nên nếu hai người cùng sửa một tệp sẽ gây ra hiện tượng mất mát dữ liệu do ghi đè (Lost Update). | **Hỗ trợ chia sẻ và đồng thời tối đa:** DBMS cho phép nhiều người dùng và ứng dụng khác nhau truy cập đồng thời vào các phần khác nhau của cùng một cơ sở dữ liệu. DBMS tích hợp bộ điều khiển đồng thời (Concurrency Control) sử dụng các cơ chế khóa (locking) ở cấp độ hàng/bảng, đảm bảo các giao dịch diễn ra an toàn và dữ liệu không bị sai lệch. |
| **4. Bảo mật và phục hồi dữ liệu** | **Bảo mật và phục hồi yếu:** Quyền hạn bảo mật chỉ được quản lý ở cấp độ hệ điều hành (cho phép hoặc không cho phép đọc/ghi toàn bộ tệp tin). Không thể phân quyền chi tiết đến từng thuộc tính (cột) hoặc từng dòng dữ liệu. Nếu hệ thống gặp sự cố sập nguồn khi đang ghi file, tệp tin dễ bị lỗi cấu trúc (corrupted file) và rất khó khôi phục nếu không có bản sao lưu thủ công. | **Bảo mật và phục hồi mạnh mẽ:** Cung cấp cơ chế phân quyền bảo mật tinh vi (GRANT/REVOKE) đến từng bảng, từng cột hoặc từng khung nhìn (View) dữ liệu của từng tài khoản người dùng. DBMS sở hữu cơ chế sao lưu (Backup) và phục hồi tự động (Recovery) dựa trên nhật ký giao dịch (Transaction Log). Khi xảy ra sự cố đột ngột, DBMS có thể tự động rollback các giao dịch chưa hoàn thành và khôi phục trạng thái nhất quán gần nhất. |

*   **Ví dụ thực tế minh họa:**
    *   *Tình huống:* Một ngân hàng quản lý thông tin tài khoản của khách hàng bằng các tệp tin Excel/CSV (File System) được phân chia cho các chi nhánh khác nhau.
    *   *Rủi ro gặp phải:* Khi khách hàng A rút tiền tại cây ATM, hệ thống ATM ghi nhận giao dịch và cập nhật tệp tin giao dịch. Tuy nhiên, nếu tệp tin số dư tài khoản của chi nhánh chưa kịp đồng bộ hóa do nghẽn mạng, khách hàng A có thể ra quầy giao dịch rút tiếp số tiền đó (Mất nhất quán dữ liệu). Đồng thời, nếu hai giao dịch rút tiền diễn ra quá sát nhau tại hai nơi, lỗi ghi đè dữ liệu số dư có thể xảy ra khiến ngân hàng mất tiền.
    *   *Lợi ích khi chuyển sang DBMS:* Ngân hàng tích hợp dữ liệu vào một CSDL tập trung quản lý bởi DBMS (như Oracle hay SQL Server). Khi khách hàng thực hiện giao dịch, DBMS áp dụng cơ chế khóa tài khoản tạm thời trong thời gian xử lý giao dịch (Isolation). Mọi cập nhật số dư được thực hiện tức thời và đồng bộ trên toàn bộ hệ thống. Nếu có sự cố mất điện giữa chừng, hệ thống tự động hoàn tác (Rollback) số tiền về tài khoản, đảm bảo không thất thoát tiền của khách hàng hay ngân hàng.

---

#### 3. Biểu điểm chấm (Scoring Rubric)
*   **Phần khái quát chung:** Đạt **1.0 điểm** nếu định nghĩa đúng và nêu bật được bản chất của hai phương pháp quản lý dữ liệu.
*   **Phân tích 4 khía cạnh:** Đạt tối đa **6.0 điểm** (mỗi khía cạnh phân tích đúng, đủ ý được **1.5 điểm**).
*   **Ví dụ minh họa thực tế:** Đạt tối đa **2.0 điểm** (nêu được ví dụ cụ thể, chỉ rõ rủi ro của File System và cách DBMS khắc phục triệt để).
*   **Trình bày khoa học:** Đạt **1.0 điểm** nếu trình bày sạch sẽ, mạch lạc, lập luận logic, thuật ngữ chuyên ngành chính xác.
*   **Tổng điểm tối đa: 10 điểm.**

---

### BÀI 2: PHÂN TÍCH KIẾN TRÚC 3 LỚP ANSI-SPARC VÀ VAI TRÒ CỦA ÁNH XẠ (MAPPING)

#### 1. Đề bài
Kiến trúc 3 lớp ANSI-SPARC (3-tier Schema Architecture) là nền tảng cốt lõi giúp hệ quản trị cơ sở dữ liệu đạt được tính độc lập dữ liệu.
1.  Hãy mô tả chi tiết chức năng của 3 lớp lược đồ trong kiến trúc này: Lớp Ngoài (External), Lớp Khái niệm (Conceptual), và Lớp Trong (Internal).
2.  Giải thích vai trò của hai bộ ánh xạ (Mapping): Ánh xạ Ngoài/Khái niệm (External/Conceptual Mapping) và Ánh xạ Khái niệm/Trong (Conceptual/Internal Mapping).
3.  Làm rõ sự khác biệt giữa tính Độc lập dữ liệu logic (Logical Data Independence) và tính Độc lập dữ liệu vật lý (Physical Data Independence). Với mỗi loại độc lập dữ liệu, hãy đưa ra một tình huống thực tế làm ví dụ minh họa.

---

#### 2. Lời giải chi tiết
*   **1. Chức năng của 3 lớp lược đồ trong kiến trúc ANSI-SPARC:**
    *   **Lớp Ngoài (External Level):**
        *   Chứa các **Lược đồ ngoài (External Schemas)** hay **Khung nhìn (Views)** của người dùng.
        *   Đây là lớp gần gũi nhất với người dùng cuối và ứng dụng. Nó chỉ hiển thị phần dữ liệu cần thiết cho một nhóm người dùng cụ thể và che giấu các phần dữ liệu không liên quan khác của CSDL để đảm bảo tính tiện lợi và bảo mật.
    *   **Lớp Khái niệm (Conceptual Level):**
        *   Chứa **Lược đồ khái niệm (Conceptual Schema)** mô tả toàn bộ cấu trúc logic của cơ sở dữ liệu.
        *   Lớp này định nghĩa tất cả các thực thể (entities), các thuộc tính (attributes), mối quan hệ (relationships), và các ràng buộc toàn vẹn dữ liệu (integrity constraints). Nó hoàn toàn độc lập với phần cứng và cách thức lưu trữ vật lý. Đây là sản phẩm thiết kế của các Database Designer.
    *   **Lớp Trong (Internal Level):**
        *   Chứa **Lược đồ trong (Internal Schema)** mô tả cấu trúc lưu trữ vật lý chi tiết của cơ sở dữ liệu trên các thiết bị nhớ phụ (như đĩa cứng).
        *   Nó định nghĩa các định dạng bản ghi, cách tổ chức tệp tin (tuần tự, băm, chỉ mục), các đường dẫn truy cập dữ liệu (access paths), việc nén và mã hóa dữ liệu.

*   **2. Vai trò của hai bộ ánh xạ (Mapping):**
    *   **Ánh xạ Ngoài/Khái niệm (External/Conceptual Mapping):**
        *   Nhiệm vụ: Liên kết trực tiếp giữa các lược đồ ngoài (Views) và lược đồ khái niệm.
        *   Cơ chế hoạt động: Khi người dùng thực hiện một câu truy vấn trên Lược đồ ngoài, DBMS dựa vào ánh xạ này để chuyển đổi câu truy vấn đó thành câu truy vấn trên Lược đồ khái niệm tương ứng.
    *   **Ánh xạ Khái niệm/Trong (Conceptual/Internal Mapping):**
        *   Nhiệm vụ: Liên kết giữa lược đồ khái niệm và lược đồ trong vật lý.
        *   Cơ chế hoạt động: Khi có yêu cầu truy xuất dữ liệu ở mức khái niệm, DBMS sử dụng ánh xạ này để định vị chính xác vị trí vật lý của bản ghi trên ổ đĩa, cách lấy dữ liệu qua chỉ mục nào, và định dạng tệp tin tương ứng để đọc/ghi dữ liệu.

*   **3. Độc lập dữ liệu logic (Logical) vs. Độc lập dữ liệu vật lý (Physical):**

| Khái niệm | Định nghĩa | Tình huống thực tế minh họa |
| :--- | :--- | :--- |
| **Độc lập dữ liệu logic<br>(Logical Data Independence)** | Khả năng thay đổi Lược đồ khái niệm (Conceptual Schema) mà không làm thay đổi các Lược đồ ngoài (External Schemas) hoặc đòi hỏi phải viết lại các chương trình ứng dụng hiện tại. | *Tình huống:* Hệ thống quản lý nhân sự cần bổ sung thông tin `SoCănCước` và `NgayCap` vào thực thể `NhanVien`. Hoặc tách thực thể `NhanVien` thành `NhanVienVanPhong` và `NhanVienSanXuat`. Hệ thống thay đổi lược đồ khái niệm bằng cách thêm cột hoặc phân tách bảng. Tuy nhiên, ứng dụng tính lương hàng tháng của nhân viên chỉ quan tâm đến các cột `MaNV`, `LuongCoBan`, `PhuCap` thì vẫn hoạt động bình thường nhờ sửa đổi bộ **Ánh xạ Ngoài/Khái niệm** để giữ nguyên cấu trúc khung nhìn lương của ứng dụng đó. |
| **Độc lập dữ liệu vật lý<br>(Physical Data Independence)** | Khả năng thay đổi Lược đồ trong (Internal Schema) mà không cần thay đổi Lược đồ khái niệm (Conceptual Schema) hay các Lược đồ ngoài và ứng dụng. | *Tình huống:* Số lượng bản ghi trong bảng `GiaoDich` tăng lên hàng triệu dòng khiến câu lệnh tìm kiếm theo mã giao dịch bị chậm. DBA quyết định tạo thêm một chỉ mục B-Tree (Index) trên thuộc tính `MaGiaoDich` ở mức vật lý, hoặc chuyển định dạng lưu trữ file từ ổ HDD sang ổ SSD tốc độ cao. Cấu trúc logic của bảng `GiaoDich` ở mức khái niệm và mã nguồn SQL của ứng dụng không hề thay đổi. Nhờ bộ **Ánh xạ Khái niệm/Trong**, ứng dụng chạy nhanh hơn mà lập trình viên không cần sửa đổi bất kỳ dòng code nào. |

---

#### 3. Biểu điểm chấm (Scoring Rubric)
*   **Phân tích chức năng 3 lớp lược đồ:** Đạt tối đa **3.0 điểm** (mỗi lớp trình bày chính xác bản chất được **1.0 điểm**).
*   **Giải thích vai trò của 2 bộ ánh xạ:** Đạt tối đa **2.0 điểm** (mỗi bộ ánh xạ giải thích đúng được **1.0 điểm**).
*   **Phân biệt độc lập dữ liệu Logic và Vật lý:** Đạt tối đa **4.0 điểm** (mỗi loại độc lập dữ liệu định nghĩa đúng được **1.0 điểm**, đưa ra ví dụ thực tế chuẩn xác và phân tích sâu được **1.0 điểm**).
*   **Trình bày khoa học:** Đạt **1.0 điểm** nếu các khái niệm được liên kết logic, cấu trúc câu trả lời rõ ràng.
*   **Tổng điểm tối đa: 10 điểm.**

---

### BÀI 3: THIẾT KẾ PHÂN QUYỀN NGƯỜI DÙNG VÀ QUY TRÌNH QUẢN TRỊ CỦA DBA CHO MỘT HỆ THỐNG THỰC TẾ

#### 1. Đề bài
Đóng vai trò là một Kiến trúc sư Hệ thống để thiết kế cơ chế phân quyền người dùng và quy trình quản trị dữ liệu cho một **Hệ thống Quản lý Thư viện Trường Đại học**. Hệ thống này cần phục vụ các đối tượng: Độc giả (Sinh viên/Giảng viên), Thủ thư (Librarian), Ban giám hiệu (Casual View), và Quản trị viên cơ sở dữ liệu (DBA).
1.  Hãy phân tích nhu cầu dữ liệu và xác định các nhóm người dùng trên thuộc loại nào (Casual end-users, Naive/Parametric users, hay Sophisticated end-users) dựa trên lý thuyết Slide 1.
2.  Thiết kế chi tiết ma trận phân quyền (Read/Write/Update/Delete - CRUD) mà từng nhóm người dùng được phép thao tác trên các thực thể dữ liệu sau: `SinhVien` (Thông tin sinh viên), `Sach` (Danh mục sách), `PhieuMuon` (Nhật ký mượn trả sách), và `BaoCaoDoanhThu` (Thống kê tiền phạt trễ hạn).
3.  Xây dựng quy trình quản trị 4 bước của DBA nhằm đảm bảo tính an toàn dữ liệu và tối ưu hiệu suất khi hệ thống gặp tình huống số lượng độc giả truy cập tăng đột biến trong kỳ thi.

---

#### 2. Lời giải chi tiết
*   **1. Phân loại nhóm người dùng hệ thống:**
    *   *Sinh viên/Giảng viên (Độc giả):* Thuộc nhóm **Naive/Parametric users**. Họ chỉ tương tác với hệ thống thông qua các giao diện ứng dụng (OPAC) được lập trình sẵn để tra cứu sách, xem lịch sử mượn trả và gửi yêu cầu mượn sách. Các thao tác của họ rất khuôn mẫu và lặp đi lặp lại.
    *   *Thủ thư (Librarian):* Thuộc nhóm **Naive/Parametric users nâng cao**. Họ sử dụng các form chức năng có sẵn trên phần mềm để quản lý thông tin sách, duyệt phiếu mượn/trả, cập nhật trạng thái sách và thu tiền phạt. Họ thao tác thường xuyên nhưng không tự viết câu lệnh truy vấn trực tiếp vào CSDL.
    *   *Ban giám hiệu (Casual view):* Thuộc nhóm **Casual end-users**. Họ thỉnh thoảng truy cập hệ thống để xem các báo cáo tổng hợp, thống kê đầu sách được mượn nhiều nhất, doanh thu phạt trễ hạn để đưa ra quyết định mua sách hoặc điều chỉnh chính sách thư viện. Mỗi lần truy cập, họ có thể yêu cầu những thông tin khác nhau.
    *   *Quản trị viên CSDL (DBA):* Thuộc nhóm quản trị viên hệ thống chuyên sâu. Họ nắm toàn quyền kiểm soát DBMS, chịu trách nhiệm cấu hình hệ thống, cấp quyền truy cập cho thủ thư và các phòng ban, theo dõi hiệu năng và tiến hành sao lưu, phục hồi dữ liệu.

*   **2. Thiết kế ma trận phân quyền chi tiết (CRUD Matrix):**

| Nhóm người dùng | Thực thể `SinhVien` | Thực thể `Sach` | Thực thể `PhieuMuon` | Thực thể `BaoCaoDoanhThu` |
| :--- | :--- | :--- | :--- | :--- |
| **Độc giả** | - **Read**: Chỉ xem thông tin tài khoản cá nhân của chính mình.<br>- **Update**: Thay đổi thông tin liên lạc (số điện thoại, email) cá nhân. | - **Read**: Xem danh mục sách, vị trí kệ sách và số lượng sách hiện có sẵn trong kho. | - **Create (Insert)**: Gửi yêu cầu đăng ký mượn sách trực tuyến.<br>- **Read**: Xem lịch sử mượn trả của cá nhân. | - **No Access**: Hoàn toàn không được phép truy cập. |
| **Thủ thư** | - **Read**: Xem thông tin toàn bộ sinh viên.<br>- **Update**: Kích hoạt/khóa thẻ sinh viên dựa trên vi phạm. | - **Create/Read/Update/Delete (CRUD)**: Toàn quyền thêm mới sách, sửa thông tin sách, cập nhật số lượng hoặc xóa sách bị mất. | - **Create/Read/Update (CRU)**: Tạo phiếu mượn khi sinh viên đến quầy, cập nhật ngày trả sách, ghi nhận trạng thái sách lúc trả. | - **Read**: Được xem danh sách tiền phạt của từng sinh viên để thu tiền. |
| **Ban giám hiệu**| - **Read**: Xem số lượng thống kê sinh viên đăng ký thẻ (không xem chi tiết thông tin cá nhân cụ thể của từng người). | - **Read**: Xem thống kê số đầu sách hiện có, phân tích thể loại sách được quan tâm. | - **Read**: Xem thống kê số lượt mượn trả theo tuần/tháng/năm để đánh giá hiệu quả thư viện. | - **Read**: Toàn quyền xem và xuất các báo cáo doanh thu tiền phạt trễ hạn phục vụ tài chính. |
| **DBA** | - **CRUD**: Có toàn quyền trên hệ thống, tuy nhiên các thao tác dữ liệu thực tế chỉ được thực hiện khi có yêu cầu xử lý lỗi hệ thống cụ thể. | - **CRUD**: Toàn quyền cấu hình cấu trúc bảng và quản lý. | - **CRUD**: Toàn quyền kiểm soát và tối ưu dữ liệu. | - **CRUD**: Toàn quyền cấu hình và đảm bảo an toàn dữ liệu. |

*   **3. Quy trình quản trị 4 bước của DBA khi hệ thống bị quá tải trong kỳ thi:**
    *   **Bước 1: Giám sát và Xác định điểm nghẽn (Monitoring & Identification):**
        *   DBA sử dụng công cụ giám sát hiệu năng tích hợp của DBMS (ví dụ: SQL Server Profiler, Oracle Enterprise Manager) để theo dõi các thông số: Tỉ lệ sử dụng CPU, RAM, lưu lượng I/O của đĩa cứng và số lượng kết nối đồng thời (concurrent connections).
        *   Xác định các câu truy vấn tra cứu sách bị chậm (Slow Queries) do sinh viên thực hiện liên tục để ôn thi.
    *   **Bước 2: Tối ưu hóa mức Vật lý (Physical Tuning & Optimization):**
        *   Dựa trên nguyên lý *Độc lập dữ liệu vật lý*, DBA tiến hành tạo thêm các chỉ mục (Indexes - B-Tree hoặc Hash) trên các cột thường xuyên dùng để tìm kiếm như `TenSach`, `TacGia`, `TheLoai` trong bảng `Sach`.
        *   Việc tạo index này giúp DBMS tìm kiếm sách nhanh hơn gấp hàng trăm lần mà hoàn toàn không làm thay đổi cấu trúc bảng ở mức khái niệm cũng như không cần lập trình viên phải sửa đổi bất kỳ dòng code nào trong ứng dụng thư viện.
    *   **Bước 3: Điều phối tài nguyên và Phân tải (Resource Allocation & Load Balancing):**
        *   Cấu hình lại bộ nhớ đệm (buffer cache) của DBMS để giữ lại nhiều trang dữ liệu sách trên RAM hơn, giảm thiểu việc đọc đĩa cứng vật lý (I/O bottleneck).
        *   Nếu số lượng sinh viên tra cứu quá lớn, DBA cấu hình cơ chế Read-Replica (nhân bản dữ liệu). Các truy vấn đọc (tra cứu sách của sinh viên) được định tuyến sang máy chủ phụ (Read-only server), còn các giao dịch ghi (mượn/trả sách tại quầy của thủ thư) được ưu tiên xử lý trên máy chủ chính (Write server).
    *   **Bước 4: Thiết lập chế độ Sao lưu dự phòng cao điểm (High-frequency Backup & Recovery):**
        *   Trong giai đoạn cao điểm với hàng nghìn giao dịch mượn trả diễn ra liên tục, DBA thiết lập lịch trình sao lưu nhật ký giao dịch (Transaction Log Backup) tự động với tần suất cao (ví dụ: 30 phút một lần thay vì hàng ngày).
        *   Điều này đảm bảo nếu máy chủ gặp sự cố sập nguồn đột ngột do quá tải phần cứng, dữ liệu mượn trả của sinh viên chỉ bị mất mát tối đa là 30 phút gần nhất và hệ thống có thể phục hồi nhanh chóng mà không làm xáo trộn quy trình làm việc của thư viện.

---

#### 3. Biểu điểm chấm (Scoring Rubric)
*   **Phân tích nhóm người dùng:** Đạt tối đa **3.0 điểm** (phân loại đúng và lý giải sâu sắc dựa trên đặc thù hành vi của từng nhóm, mỗi nhóm được **0.75 điểm**).
*   **Thiết kế ma trận phân quyền:** Đạt tối đa **3.0 điểm** (thiết kế bảng logic, phân quyền CRUD an toàn, chặt chẽ, bảo vệ thông tin nhạy cảm của thư viện).
*   **Quy trình quản trị 4 bước của DBA:** Đạt tối đa **3.0 điểm** (đề xuất quy trình khoa học, có tính khả thi cao, áp dụng được lý thuyết về độc lập dữ liệu vật lý và các kỹ năng của DBA).
*   **Trình bày khoa học:** Đạt **1.0 điểm** nếu cấu trúc rõ ràng, sử dụng bảng ma trận dễ nhìn, ngôn từ chuẩn học thuật.
*   **Tổng điểm tối đa: 10 điểm.**
