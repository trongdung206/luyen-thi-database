# TÓM TẮT LÝ THUYẾT & SƠ ĐỒ TƯ DUY: MÔ HÌNH THỰC THỂ - LIÊN KẾT (ER MODEL)
*(Tài liệu ôn tập chi tiết dựa trên Slide 07)*

---

## I. Sơ đồ tư duy (Mindmap - Mermaid)

```mermaid
graph TD
    Root["Mô hình Thực thể - Liên kết <br>(Entity Relationship Model - ER)"]

    Approaches["1. Tiếp cận thiết kế CSDL"]
    Components["2. Các thành phần chính ERD"]
    Attributes["3. Các loại thuộc tính"]
    Relationships["4. Các loại mối quan hệ"]
    MappingRules["5. Quy tắc chuyển đổi (Mapping)"]

    %% Nhánh 1: Tiếp cận thiết kế
    Root --> Approaches
    Approaches --> TopDown["Top-down (Mô hình ER): <br>Đi từ ý tưởng thực tế vẽ ERD -> Lược đồ quan hệ"]
    Approaches --> BottomUp["Bottom-up (Phụ thuộc hàm & Chuẩn hóa): <br>Đi từ các thuộc tính -> Chuẩn hóa bảng"]

    %% Nhánh 2: Thành phần chính
    Root --> Components
    Components --> EntitySet["Tập thực thể (Entity Set - Hình chữ nhật)"]
    EntitySet --> StrongEntity["Thực thể mạnh (Strong Entity): <br>Có thuộc tính khóa riêng"]
    EntitySet --> WeakEntity["Thực thể yếu (Weak Entity - Hình chữ nhật kép): <br>Không có khóa riêng, phụ thuộc thực thể chủ (owner)"]
    Components --> RelationLink["Mối quan hệ (Relationship - Hình thoi)"]
    Components --> AttrOval["Thuộc tính (Attribute - Hình oval)"]

    %% Nhánh 3: Các loại thuộc tính
    Root --> Attributes
    Attributes --> Simple["Đơn / Nguyên tố (Simple/Atomic): <br>Không thể chia nhỏ"]
    Attributes --> Composite["Phức hợp (Composite): <br>Có thể chia nhỏ thành các thuộc tính con"]
    Attributes --> SingleVal["Đơn trị (Single-valued): <br>Chỉ nhận 1 giá trị duy nhất cho mỗi thực thể"]
    Attributes --> MultiVal["Đa trị (Multi-valued - Oval kép): <br>Có thể nhận nhiều giá trị cùng lúc"]
    Attributes --> Stored["Lưu trữ (Stored): <br>Giá trị gốc lưu trong CSDL"]
    Attributes --> Derived["Dẫn xuất (Derived - Oval đứt nét): <br>Tính toán được từ thuộc tính lưu trữ"]
    Attributes --> KeyAttr["Thuộc tính khóa (Key Attribute - Gạch chân): <br>Định danh duy nhất thực thể"]

    %% Nhánh 4: Các loại mối quan hệ
    Root --> Relationships
    Relationships --> R11["Quan hệ 1-1 (1-1 Relationship)"]
    Relationships --> R1N["Quan hệ 1-N (1-N Relationship)"]
    Relationships --> RNM["Quan hệ N-M (N-M Relationship)"]
    Relationships --> Recursive["Mối quan hệ đệ quy (Recursive): <br>Thực thể liên kết với chính nó"]

    %% Nhánh 5: Quy tắc chuyển đổi
    Root --> MappingRules
    MappingRules --> MapStrong["Thực thể mạnh: <br>Thành quan hệ mới, PK giữ nguyên"]
    MappingRules --> MapWeak["Thực thể yếu: <br>Thành quan hệ mới, PK = PK của chủ + discriminator"]
    MappingRules --> Map11["Quan hệ 1-1: <br>Dùng khóa ngoại ở một bên hoặc tạo bảng trung gian"]
    MappingRules --> Map1N["Quan hệ 1-N: <br>Đưa PK bên 1 vào làm FK ở bên N"]
    MappingRules --> MapNM["Quan hệ N-M: <br>Bắt buộc tạo bảng trung gian chứa FK của cả 2 bên"]
    MappingRules --> MapMulti["Thuộc tính đa trị: <br>Tạo bảng riêng gồm thuộc tính đó + PK của thực thể chính"]

    %% Định dạng phong cách trực quan
    style Root fill:#f9f,stroke:#333,stroke-width:4px
    style Approaches fill:#bbf,stroke:#333,stroke-width:2px
    style Components fill:#bfb,stroke:#333,stroke-width:2px
    style Attributes fill:#ffb,stroke:#333,stroke-width:2px
    style Relationships fill:#fbf,stroke:#333,stroke-width:2px
    style MappingRules fill:#bff,stroke:#333,stroke-width:2px
```

---

## II. Tóm tắt lý thuyết chi tiết

### 1. Hai cách tiếp cận thiết kế Cơ sở dữ liệu (Database Designing)
*   **Thiết kế từ trên xuống (Top-down approach):** Sử dụng **Mô hình Thực thể - Liên kết (Entity Relationship - ER)**. Ta phân tích thế giới thực, xác định thực thể, mối liên kết, vẽ sơ đồ ERD, sau đó chuyển đổi sang lược đồ quan hệ (Relational Schema).
*   **Thiết kế từ dưới lên (Bottom-up approach):** Sử dụng lý thuyết **Phụ thuộc hàm (Functional Dependencies)** và các dạng chuẩn để **Chuẩn hóa dữ liệu (Normalization)** từ một tập thuộc tính lớn ban đầu.

---

### 2. Các thành phần cơ bản của Mô hình ER (Entity Relationship Model)
Được biểu diễn trực quan qua sơ đồ ERD (Entity Relationship Diagram) gồm 3 phần tử chính:
*   **Tập thực thể (Entity Set):** Tập hợp các đối tượng tương tự nhau trong thế giới thực.
    *   *Ký hiệu:* Hình chữ nhật.
*   **Thuộc tính (Attribute):** Các đặc trưng, thuộc tính thông tin của tập thực thể.
    *   *Ký hiệu:* Hình oval.
*   **Mối quan hệ (Relationship):** Liên kết logic giữa hai hoặc nhiều tập thực thể.
    *   *Ký hiệu:* Hình thoi.

---

### 3. Thực thể mạnh (Strong Entity) vs Thực thể yếu (Weak Entity)
*   **Thực thể mạnh (Strong Entity):**
    *   Tự tồn tại độc lập mà không phụ thuộc vào thực thể khác.
    *   Có thuộc tính khóa riêng để định danh duy nhất (Primary Key).
    *   *Ký hiệu:* Hình chữ nhật nét đơn.
*   **Thực thể yếu (Weak Entity):**
    *   Không có thuộc tính khóa riêng của mình.
    *   Không thể định danh duy nhất nếu không kết hợp với thực thể chủ sở hữu (Owner Entity).
    *   *Ký hiệu:* Hình chữ nhật nét kép (Double rectangle).
    *   Mối quan hệ liên kết thực thể yếu với thực thể mạnh chủ sở hữu được ký hiệu bằng hình thoi nét kép (Identifying Relationship).

---

### 4. Các loại thuộc tính (Types of Attributes)
*   **Thuộc tính đơn / nguyên tố (Simple / Atomic Attribute):** Không thể chia nhỏ hơn. Ví dụ: `gender`, `credit`.
*   **Thuộc tính phức hợp (Composite Attribute):** Có thể chia nhỏ thành các thuộc tính con có nghĩa độc lập. Ví dụ: `full_name` chia nhỏ thành `first_name` và `last_name`; `address` chia nhỏ thành `street`, `city`, `state`.
*   **Thuộc tính đơn trị (Single-valued Attribute):** Chỉ nhận duy nhất một giá trị đối với một thực thể cụ thể. Ví dụ: `student_id`, `dob`.
*   **Thuộc tính đa trị (Multi-valued Attribute):** Có thể nhận một tập hợp nhiều giá trị cho cùng một thực thể. Ví dụ: Một môn học có nhiều giảng viên giảng dạy (`lecturer`); Một nhân viên có nhiều số điện thoại.
    *   *Ký hiệu:* Hình oval nét kép (Double oval).
*   **Thuộc tính lưu trữ (Stored Attribute):** Giá trị được lưu trực tiếp. Ví dụ: Ngày sinh (`dob`).
*   **Thuộc tính dẫn xuất (Derived Attribute):** Giá trị được tính toán từ các thuộc tính khác. Ví dụ: Tuổi (`age`) được tính từ ngày sinh (`dob`) và ngày hiện tại.
    *   *Ký hiệu:* Hình oval nét đứt (Dashed oval).
*   **Thuộc tính khóa (Key Attribute):** Thuộc tính dùng để định danh duy nhất thực thể.
    *   *Ký hiệu:* Tên thuộc tính được **gạch chân** (underlined) bên trong hình oval.

---

### 5. Các loại mối quan hệ (Types of Relationships)
Bản số mối quan hệ (Cardinality Ratio) xác định số lượng thực thể của bên này liên kết với bên kia:
*   **Quan hệ 1 - 1 (One-to-One):** Một thực thể bên A liên kết tối đa với một thực thể bên B, và ngược lại. Ví dụ: Cửa hàng (`shop`) và quản lý (`manager`).
*   **Quan hệ 1 - N (One-to-Many):** Một thực thể bên A liên kết với nhiều thực thể bên B, nhưng một thực thể bên B chỉ liên kết với tối đa một thực thể bên A. Ví dụ: Lớp học (`class`) và sinh viên (`student`).
*   **Quan hệ N - M (Many-to-Many):** Một thực thể bên A liên kết với nhiều thực thể bên B, và ngược lại. Ví dụ: Sinh viên (`student`) và môn học (`course`).
*   **Mối quan hệ đệ quy (Recursive Relationship):** Một thực thể liên kết với chính các thực thể trong cùng tập thực thể của nó. Khi đó, các dòng nối sẽ mang các vai trò (roles) khác nhau. Ví dụ: Môn học (`subject`) có mối quan hệ điều kiện môn tiên quyết (`condition`) nối ngược lại chính nó.

---

### 6. Quy trình thiết kế ERD (How to create an ERD)
*   **Bước 1: Xác định tất cả các tập thực thể.** Thường tìm thông qua các danh từ, khái niệm trong bài toán thực tế.
*   **Bước 2: Xác định các mối quan hệ giữa các tập thực thể.** Thường tìm thông qua các động từ. Xác định loại quan hệ (1-1, 1-N, N-M) và bậc của mối quan hệ.
*   **Bước 3: Xác định các thuộc tính cho thực thể và mối quan hệ.** Xác định thuộc tính khóa.

---

### 7. Quy tắc chuyển đổi (Mapping) từ ERD sang Lược đồ quan hệ

| Sơ đồ thực tế ERD | Quy tắc chuyển đổi sang Lược đồ quan hệ (Relational Schema) |
| :--- | :--- |
| **Tập thực thể mạnh** | *   Tạo một quan hệ mới gồm các thuộc tính đơn.<br>*   Khóa chính ($PK$) của thực thể là khóa chính của quan hệ.<br>*   *Với thuộc tính phức hợp:* Bỏ thuộc tính phức hợp cha, chỉ đưa các thuộc tính con trực tiếp vào bảng. |
| **Tập thực thể yếu** | *   Tạo một quan hệ mới gồm các thuộc tính đơn của thực thể yếu.<br>*   Đưa khóa chính của thực thể mạnh chủ sở hữu vào bảng con dưới dạng khóa ngoại ($FK$).<br>*   *Khóa chính ($PK$):* Là sự kết hợp của $FK$ trỏ đến chủ sở hữu + Khóa bộ phận (Discriminator/Partial Key) của thực thể yếu. |
| **Mối quan hệ 1 - 1** | *   **Cách 1:** Tạo quan hệ riêng chứa khóa chính của hai bên.<br>*   **Cách 2 (Khuyên dùng):** Đưa khóa chính của một bên làm khóa ngoại ở bên còn lại. Ưu tiên đặt khóa ngoại ở bên có sự tham gia toàn bộ (Total participation) để giảm thiểu giá trị `NULL`. |
| **Mối quan hệ 1 - N** | *   **Cách 1:** Tạo bảng riêng chứa khóa chính của hai bên.<br>*   **Cách 2 (Khuyên dùng):** Đưa khóa chính bên phía 1 vào làm khóa ngoại ở bảng phía N. |
| **Mối quan hệ N - M** | *   **Bắt buộc** tạo một quan hệ mới (bảng trung gian).<br>*   Thuộc tính của quan hệ mới gồm khóa chính của hai thực thể tham gia (đóng vai trò khóa ngoại trỏ về 2 bảng ban đầu) + các thuộc tính đi kèm mối quan hệ (nếu có).<br>*   *Khóa chính ($PK$):* Là sự kết hợp khóa chính của cả hai thực thể. |
| **Thuộc tính đa trị $A$** | *   Tạo một quan hệ mới riêng biệt cho thuộc tính đa trị.<br>*   Thuộc tính của quan hệ mới gồm: Giá trị thuộc tính đa trị $A$ + Khóa chính $K$ của thực thể chứa nó (đóng vai trò khóa ngoại).<br>*   *Khóa chính ($PK$):* Là sự kết hợp của $\{K, A\}$. |
