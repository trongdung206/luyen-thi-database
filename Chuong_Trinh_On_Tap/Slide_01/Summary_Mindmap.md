# TÓM TẮT LÝ THUYẾT & SƠ ĐỒ TƯ DUY - SLIDE 01: INTRODUCTION TO DATABASES

---

## I. TÓM TẮT KIẾN THỨC CỐT LÕI

### 1. Khái niệm Cơ bản (Basic Concepts)

*   **Dữ liệu (Data):**
    *   *Định nghĩa chung:* Là chuỗi các ký tự, số, hoặc ký hiệu được gán ý nghĩa thông qua một hoặc nhiều hoạt động diễn giải cụ thể.
    *   *Trong kinh doanh:* Là thông tin ở dạng thô hoặc chưa được sắp xếp (chữ cái, chữ số, ký hiệu) thể hiện, đại diện cho các điều kiện, ý tưởng hoặc đối tượng. Dữ liệu là vô hạn và hiện diện khắp nơi.
    *   *Ví dụ:* Dữ liệu của một sinh viên bao gồm: ID, Họ tên, Tuổi, Giới tính, Địa chỉ.
*   **Cơ sở dữ liệu (Database - DB):**
    *   *Định nghĩa:* Là một tập hợp các dữ liệu có liên quan logic với nhau, được chia sẻ và thiết kế nhằm đáp ứng nhu cầu thông tin của một tổ chức.
    *   *Đặc trưng của Database:*
        *   **Tính nhất quán logic (Logically coherent):** Dữ liệu có sự gắn kết về mặt logic.
        *   **Không mâu thuẫn nội bộ (Internally consistent):** Dữ liệu đồng nhất, không xảy ra xung đột.
        *   **Mục đích cụ thể (Specific purpose):** Được xây dựng để giải quyết một bài toán hay mục tiêu cụ thể.
        *   **Phản ánh thế giới thực (Representation of the real world):** Biểu diễn các đối tượng thực tế dưới dạng **Thực thể (Entities)** (ví dụ: Sinh viên, Môn học) và **Mối quan hệ (Relationships)** giữa chúng (ví dụ: "Tâm đăng ký học môn C++").
*   **Hệ quản trị cơ sở dữ liệu (Database Management System - DBMS):**
    *   *Định nghĩa:* Là phần mềm tạo điều kiện thuận lợi cho việc khai báo (creation) và bảo trì (maintenance) cơ sở dữ liệu. Cung cấp cho người dùng và lập trình viên một phương thức hệ thống để tạo, truy xuất, cập nhật và quản lý dữ liệu.
    *   *3 Chức năng cốt lõi:*
        1.  **Định nghĩa dữ liệu (Defining):** Xác định kiểu dữ liệu, cấu trúc và các ràng buộc.
        2.  **Xây dựng cơ sở dữ liệu (Constructing):** Lưu trữ dữ liệu trên thiết bị vật lý và nhập dữ liệu ban đầu.
        3.  **Thao tác dữ liệu (Manipulating):** Thực hiện truy vấn (querying), cập nhật dữ liệu (updating) và kết xuất báo cáo (reporting).

### 2. Sự khác biệt giữa Mô hình dữ liệu, Lược đồ và Thực thể dữ liệu (Model vs. Schema vs. Instance)

Đây là ba cấp độ trừu tượng hóa dữ liệu từ khái quát đến chi tiết:

| Khái niệm | Định nghĩa | Ví dụ minh họa |
| :--- | :--- | :--- |
| **Mô hình dữ liệu<br>(Data Model)** | Tập hợp các khái niệm dùng để mô tả cấu trúc của CSDL (kiểu dữ liệu, mối quan hệ, ràng buộc và ngữ nghĩa). Đây là công cụ trừu tượng hóa dữ liệu. | Khái niệm kiểu bản ghi (`record`):<br>`type <tên_kiểu> = record` <br> `<tên_trường>: <kiểu_dữ_liệu>;` <br>`end;` |
| **Lược đồ CSDL<br>(Database Schema)** | Cấu trúc dữ liệu cụ thể, mô tả toàn bộ các đặc trưng của thế giới thực được người dùng quan tâm. Lược đồ ít khi thay đổi và được lưu trong Hệ thống danh mục (**Catalog / Meta-data**). | Lược đồ bảng Sinh viên:<br>`type student = record`<br>`  ID: string;`<br>`  fullName: string;`<br>`  Birthday: date;`<br>`  Address: string;`<br>`  Class: string;`<br>`end;` |
| **Thực thể dữ liệu / Trạng thái CSDL<br>(Instance / State)** | Dữ liệu thực tế được điền vào lược đồ tại một thời điểm cụ thể. Thay đổi liên tục khi có thao tác thêm, xóa, sửa. | Một bản ghi sinh viên cụ thể:<br>`("Stud001", "Nguyen", 01/04/1983, "1 Dai Co Viet", "1F VN K50")` |

---

### 3. Các cách tiếp cận quản lý dữ liệu (Data Management Approaches)

#### A. Tiếp cận bằng hệ thống quản lý tệp tin (File management system approach)
*   **Nguyên lý:** Mỗi ứng dụng hoặc phòng ban tự quản lý các tệp tin dữ liệu riêng biệt để phục vụ chức năng riêng của mình (ví dụ: Phòng Đào tạo giữ tệp Sinh viên, Phòng Tài vụ giữ tệp Học phí riêng).
*   **Hạn chế cực kỳ nghiêm trọng:**
    *   *Dư thừa dữ liệu không kiểm soát (Uncontrolled redundancy):* Cùng một thông tin sinh viên được lưu ở nhiều nơi, lãng phí bộ nhớ.
    *   *Không nhất quán dữ liệu (Inconsistent data):* Khi cập nhật địa chỉ sinh viên ở tệp này nhưng quên cập nhật ở tệp kia.
    *   *Thiếu linh hoạt (Inflexibility):* Rất khó thay đổi cấu trúc dữ liệu mà không viết lại chương trình.
    *   *Chia sẻ dữ liệu hạn chế (Limited data sharing):* Các ứng dụng khó truy cập chéo dữ liệu của nhau.
    *   *Khó áp đặt tiêu chuẩn (Poor enforcement of standards):* Mỗi chương trình lưu dữ liệu theo định dạng tự chọn.
    *   *Năng suất lập trình thấp (Low programmer productivity):* Lập trình viên phải tự xử lý việc đọc ghi file chi tiết.
    *   *Chi phí bảo trì chương trình và dữ liệu quá mức (Excessive program & data maintenance).*

#### B. Tiếp cận bằng hệ quản trị cơ sở dữ liệu (Database approach)
*   **Nguyên lý:** Toàn bộ dữ liệu được tích hợp tập trung vào một Cơ sở dữ liệu duy nhất và quản lý thông qua DBMS. Mô tả cấu trúc dữ liệu (Metadata) được tách riêng và lưu trữ trong **Catalog** (Hệ thống danh mục).
*   **Đặc điểm nổi bật:**
    *   **Tự mô tả (Self-describing):** Catalog lưu trữ mô tả của CSDL giúp DBMS có thể hoạt động với các CSDL khác nhau mà không cần sửa code của hệ thống.
    *   **Trừu tượng hóa dữ liệu (Data Abstraction):** Che giấu chi tiết lưu trữ vật lý, cung cấp cho người dùng cái nhìn khái niệm (conceptual view).
    *   **Hỗ trợ nhiều khung nhìn (Multiple views):** Mỗi đối tượng người dùng chỉ thấy phần dữ liệu họ cần.
    *   **Chia sẻ dữ liệu và truy cập đồng thời (Concurrent access):** Nhiều người dùng/ứng dụng truy cập đồng thời mà không xung đột.
    *   **Tính bền vững (Persistence):** Lưu trữ dữ liệu an toàn trên bộ nhớ ngoài (secondary storage).
    *   **Khả năng truy xuất hiệu quả (Retrieval & Performance):** Hỗ trợ ngôn ngữ truy vấn khai báo (SQL) và tối ưu hóa xử lý lượng dữ liệu lớn.
*   **Ưu điểm:**
    *   *Kiểm soát dư thừa dữ liệu (Controlled redundancy)* và đảm bảo ràng buộc toàn vẹn.
    *   *Độc lập dữ liệu (Data independence)* giúp giảm chi phí bảo trì.
    *   *An toàn và bảo mật (Security & Privacy).*
    *   *Sao lưu và phục hồi (Backup & Recovery).*
    *   *Dễ dàng phát triển ứng dụng mới.*

---

### 4. Kiến trúc 3 lớp ANSI-SPARC (3-tier Schema Model)

Nhằm mục đích đạt được **Tính độc lập dữ liệu (Data Independence)**, kiến trúc chia CSDL thành 3 mức lược đồ:

1.  **Lớp Ngoài (External Level / View Level):**
    *   Chứa các **Lược đồ ngoài (External Schemas)** hay **Khung nhìn (External Views)**.
    *   Mô tả phần dữ liệu mà một nhóm người dùng cụ thể quan tâm và ẩn đi phần còn lại.
2.  **Lớp Khái niệm (Conceptual Level):**
    *   Chứa **Lược đồ khái niệm (Conceptual Schema)**.
    *   Mô tả cấu trúc của *toàn bộ* cơ sở dữ liệu (các thực thể, kiểu dữ liệu, mối quan hệ, ràng buộc ngữ nghĩa).
    *   Ẩn đi các chi tiết lưu trữ vật lý. Do các Database Designer thiết kế.
3.  **Lớp Trong (Internal Level / Physical Level):**
    *   Chứa **Lược đồ trong (Internal Schema / Physical Schema)**.
    *   Mô tả cấu trúc lưu trữ vật lý của cơ sở dữ liệu: cách tổ chức tệp tin, chỉ mục (indexes), đường dẫn truy cập (access paths) trên đĩa cứng.

#### Cơ chế Ánh xạ (Mapping) và Tính độc lập dữ liệu (Data Independence):
Giữa các lớp có các bộ ánh xạ do DBMS quản lý:
*   **Ánh xạ Ngoài/Khái niệm (External/Conceptual Mapping):**
    *   Liên kết các khung nhìn của người dùng với lược đồ khái niệm chung.
    *   **Tính độc lập dữ liệu logic (Logical Data Independence):** Khả năng thay đổi lược đồ khái niệm (ví dụ: thêm một thuộc tính mới, thêm bảng mới) mà không cần thay đổi lược đồ ngoài hoặc viết lại các chương trình ứng dụng hiện tại. Chỉ cần thay đổi bộ ánh xạ tương ứng.
*   **Ánh xạ Khái niệm/Trong (Conceptual/Internal Mapping):**
    *   Liên kết lược đồ khái niệm với lược đồ lưu trữ vật lý vật lý.
    *   **Tính độc lập dữ liệu vật lý (Physical Data Independence):** Khả năng thay đổi lược đồ trong (ví dụ: thay đổi cấu trúc file, tạo thêm chỉ mục Index để tăng tốc, di chuyển file sang đĩa khác) mà không cần thay đổi lược đồ khái niệm hay lược đồ ngoài (và do đó không ảnh hưởng tới ứng dụng).

---

### 5. Môi trường CSDL và Các nhóm người dùng (Database Environment & Users)

*   **Môi trường CSDL (Database Environment):** Gồm 5 thành phần phối hợp:
    1.  *Phần cứng (Hardware):* Máy chủ, thiết bị lưu trữ, thiết bị mạng.
    2.  *Phần mềm (Software):* Hệ điều hành, DBMS, phần mềm ứng dụng.
    3.  *Dữ liệu (Data):* Bản thân dữ liệu người dùng và Metadata.
    4.  *Người dùng (Users):* Các tác nhân tương tác với hệ thống.
    5.  *Quy trình/Tài liệu hướng dẫn (Procedures/Manuals):* Các quy tắc vận hành, sao lưu, phục hồi.

*   **Các nhóm người dùng CSDL:**
    1.  **Quản trị viên CSDL (Database Administrator - DBA):**
        *   Cấp quyền truy cập (authorize access).
        *   Điều phối và giám sát việc sử dụng CSDL.
        *   Mua sắm tài nguyên phần cứng, phần mềm, kiểm soát việc sử dụng và tối ưu hiệu năng vận hành.
    2.  **Nhà thiết kế CSDL (Database Designer):**
        *   Xác định nội dung dữ liệu cần lưu trữ, cấu trúc bảng, các ràng buộc và các giao dịch.
        *   Trao đổi với người dùng cuối (end-users) để hiểu rõ nhu cầu của họ trước khi thiết kế.
    3.  **Người dùng cuối (End-users):** Chia làm 3 loại chính:
        *   *Casual end-users:* Người dùng thỉnh thoảng truy cập, mỗi lần truy cập có thể yêu cầu thông tin khác nhau, sử dụng ngôn ngữ truy vấn phức tạp.
        *   *Naive / Parametric users:* Người dùng thường xuyên, chỉ thực hiện các chức năng định sẵn qua ứng dụng (ví dụ: nhân viên ngân hàng rút tiền, nhân viên bán vé máy bay).
        *   *Sophisticated end-users:* Người dùng chuyên sâu (kỹ sư, nhà phân tích dữ liệu, lập trình viên) tự xây dựng các ứng dụng hoặc viết câu lệnh truy vấn phức tạp để phân tích hệ thống.

---

## II. SƠ ĐỒ TƯ DUY MERMAID (MINDMAP)

```mermaid
graph TD
    %% Định dạng style chung
    classDef main fill:#1f77b4,stroke:#333,stroke-width:2px,color:#fff;
    classDef concept fill:#aec7e8,stroke:#333,stroke-width:1px,color:#000;
    classDef approach fill:#ffbb78,stroke:#333,stroke-width:1px,color:#000;
    classDef arch fill:#98df8a,stroke:#333,stroke-width:1px,color:#000;
    classDef user fill:#ff9896,stroke:#333,stroke-width:1px,color:#000;

    Root["Slide 01: Introduction to Databases"]:::main

    %% Nhánh 1: Basic Concepts
    Root --> Concepts["1. Khái niệm cơ bản"]:::concept
    Concepts --> Data["Dữ liệu (Data): Chuỗi ký tự biểu diễn thực tế"]
    Concepts --> DB["Cơ sở dữ liệu (Database): Tập hợp dữ liệu liên quan logic"]
    DB --> DB_Char["Đặc điểm: Nhất quán, có mục đích, biểu diễn thế giới thực (Entities & Relationships)"]
    Concepts --> DBMS["DBMS: Phần mềm định nghĩa, xây dựng, thao tác CSDL"]
    Concepts --> ModelSchema["Model vs. Schema vs. Instance"]
    ModelSchema --> DM["Data Model: Công cụ trừu tượng hóa (ví dụ: Kiểu bản ghi Record)"]
    ModelSchema --> DS["Schema: Mô tả cấu trúc (lưu trong Catalog/Metadata), ít thay đổi"]
    ModelSchema --> DI["Instance: Dữ liệu thực tế tại một thời điểm, thay đổi liên tục"]

    %% Nhánh 2: Data Management Approaches
    Root --> Approaches["2. Phương pháp quản lý dữ liệu"]:::approach
    Approaches --> FileApp["Hệ thống tệp tin (File System)"]
    FileApp --> FileLim["Hạn chế: Dư thừa dữ liệu, không nhất quán, phụ thuộc dữ liệu, bảo trì cao"]
    Approaches --> DBApp["Hệ quản trị CSDL (Database Approach)"]
    DBApp --> DBChar["Đặc tính: Tự mô tả (Self-describing), Độc lập dữ liệu, Chia sẻ & Đồng thời"]
    DBApp --> DBAdv["Ưu điểm: Kiểm soát dư thừa, Tích hợp dữ liệu, An toàn, Backup & Recovery"]

    %% Nhánh 3: ANSI-SPARC Architecture
    Root --> Architecture["3. Kiến trúc 3 lớp ANSI-SPARC"]:::arch
    Architecture --> ExtLevel["Lớp Ngoài (External Level): Các View của người dùng"]
    Architecture --> ConLevel["Lớp Khái niệm (Conceptual Level): Cấu trúc logic toàn bộ CSDL"]
    Architecture --> IntLevel["Lớp Trong (Internal Level): Cấu trúc lưu trữ vật lý & Index"]
    Architecture --> Mappings["Cơ chế Ánh xạ (Mapping)"]
    Mappings --> LogInd["Ánh xạ Ngoài/Khái niệm -> Độc lập dữ liệu logic (Logical Independence)"]
    Mappings --> PhyInd["Ánh xạ Khái niệm/Trong -> Độc lập dữ liệu vật lý (Physical Independence)"]

    %% Nhánh 4: Users & Environment
    Root --> UsersEnv["4. Môi trường & Người dùng"]:::user
    UsersEnv --> Env["Môi trường: Phần cứng, Phần mềm, Dữ liệu, Con người, Quy trình"]
    UsersEnv --> UserTypes["Các nhóm người dùng"]
    UserTypes --> DBA["DBA: Quản trị, cấp quyền, cấu hình phần cứng/phần mềm, tối ưu hiệu năng"]
    UserTypes --> Designer["Database Designer: Thiết kế cấu trúc logic, ràng buộc, giao dịch"]
    UserTypes --> EndUsers["End-users: Casual, Naive (Parametric), Sophisticated"]
```
