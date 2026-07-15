# TÓM TẮT LÝ THUYẾT & SƠ ĐỒ TƯ DUY: LƯU TRỮ VÀ CHỈ MỤC (STORAGE & INDEXING)
*(Tài liệu ôn tập chi tiết dựa trên Slide 10)*

---

## I. Sơ đồ tư duy (Mindmap - Mermaid)

```mermaid
graph TD
    Root["Lưu trữ & Chỉ mục <br>(Storage & Indexing)"]

    Arch["1. Kiến trúc & MariaDB"]
    Storage["2. Cấu trúc lưu trữ vật lý"]
    PrimaryFile["3. Tổ chức file sơ cấp"]
    IndexBasic["4. Khái niệm chỉ mục"]
    IndexDS["5. Cấu trúc dữ liệu Index"]
    IndexClass["6. Phân loại chỉ mục"]
    SQLIndex["7. Lệnh CREATE INDEX"]

    %% Nhánh 1: Kiến trúc
    Root --> Arch
    Arch --> ANSI["Kiến trúc 3 lược đồ (ANSI-SPARC): <br>External, Conceptual, Internal Schemas"]
    Arch --> MariaDB["Lưu trữ MariaDB: <br>.frm (Định dạng bảng) <br>.ibd (Dữ liệu bảng)"]

    %% Nhánh 2: Lưu trữ vật lý
    Root --> Storage
    Storage --> RAMvsDisk["RAM (Volatile, đắt, ít) <br>vs Disk (Non-volatile, rẻ, nhiều)"]
    Storage --> BlockPage["Đơn vị truyền dữ liệu: Block / Page <br>(Kích thước thường 4KB - 8KB)"]
    Storage --> DiskIO["Disk I/O: <br>Yếu tố then chốt quyết định hiệu năng CSDL"]

    %% Nhánh 3: Tổ chức file sơ cấp
    Root --> PrimaryFile
    PrimaryFile --> HeapFile["Heap File (Unordered): <br>Ghi theo thứ tự chèn. <br>INSERT: Rất nhanh. SELECT: Chậm (tuyến tính)"]
    PrimaryFile --> SortedFile["Sorted File (Ordered): <br>Sắp xếp vật lý theo trường khóa. <br>SELECT: Rất nhanh (nhị phân). INSERT: Chậm"]
    PrimaryFile --> HashFile["Hash File: <br>Băm trường khóa tính địa chỉ block. <br>SELECT (Bằng): Rất nhanh. INSERT: Nhanh"]

    %% Nhánh 4: Khái niệm chỉ mục
    Root --> IndexBasic
    IndexBasic --> Auxiliary["Cấu trúc truy cập phụ trợ (Auxiliary structure)"]
    IndexBasic --> AltField["Cho phép tìm kiếm nhanh dựa trên trường thay thế (alternate fields)"]

    %% Nhánh 5: Cấu trúc dữ liệu
    Root --> IndexDS
    IndexDS --> BPlusTree["B+ Tree: Cây tự cân bằng, key-pointer sắp xếp, <br>nút chứa ít nhất 1/2 dung lượng, lá liên kết"]
    IndexDS --> HashIdx["Hash Index: Băm khóa tìm con trỏ, dynamic hash"]
    IndexDS --> Bitmap["Bitmap Index: Dùng bit chuỗi, tối ưu cột ít trị (gender)"]
    IndexDS --> SpatialIdx["Chỉ mục không gian: R-tree (hình học), <br>Quadtree (2D), Octree (3D)"]
    IndexDS --> RAMIdx["Chỉ mục trên RAM: T-tree, BST"]

    %% Nhánh 6: Phân loại chỉ mục
    Root --> IndexClass
    IndexClass --> SparseVsDense["Thưa (Sparse): 1 con trỏ/block dữ liệu <br>vs Dày (Dense): 1 con trỏ/record dữ liệu"]
    IndexClass --> ClusteredVsNon["Gom cụm (Clustered): Quyết định vị trí vật lý đĩa, tối đa 1/bảng <br>vs Không gom cụm (Non-clustered): Không ảnh hưởng vị trí đĩa, luôn dày"]

    %% Nhánh 7: Lệnh SQL
    Root --> SQLIndex
    SQLIndex --> CreateSyntax["CREATE [UNIQUE|FULLTEXT|SPATIAL] INDEX index_name <br>ON tbl_name(col_name,...) USING {BTREE | HASH}"]

    %% Định dạng phong cách
    style Root fill:#f9f,stroke:#333,stroke-width:4px
    style Arch fill:#bbf,stroke:#333,stroke-width:2px
    style Storage fill:#bfb,stroke:#333,stroke-width:2px
    style PrimaryFile fill:#ffb,stroke:#333,stroke-width:2px
    style IndexBasic fill:#fbf,stroke:#333,stroke-width:2px
    style IndexDS fill:#bff,stroke:#333,stroke-width:2px
    style IndexClass fill:#fbb,stroke:#333,stroke-width:2px
    style SQLIndex fill:#dfd,stroke:#333,stroke-width:2px
```

---

## II. Tóm tắt lý thuyết chi tiết

### 1. Kiến trúc lưu trữ CSDL
*   **Kiến trúc 3 lược đồ (ANSI-SPARC Architecture):**
    *   *Conceptual Schema (Lược đồ khái niệm):* Mô tả cấu trúc logic của toàn bộ CSDL.
    *   *Internal Schema (Lược đồ trong):* Mô tả cấu trúc lưu trữ vật lý và các đường dẫn truy cập dữ liệu trên đĩa đệm.
    *   *External Schema / View (Lược đồ ngoài):* Mô tả giao diện người dùng và các chế độ xem dữ liệu của từng nhóm ứng dụng.
*   **Cách lưu trữ dữ liệu của MariaDB:**
    *   File `.frm` (format): Lưu trữ định nghĩa cấu trúc/định dạng của bảng (table format).
    *   File `.ibd` (InnoDB data): Lưu trữ dữ liệu thực tế và các chỉ mục của bảng (table data & indexes).

---

### 2. Tổng quan về lưu trữ vật lý (Physical Storage)
*   **Lý do CSDL cần lưu trữ chủ yếu trên đĩa từ (Magnetic Disks):**
    *   *Tính bền vững (Non-volatile):* Bộ nhớ RAM (main memory) sẽ mất dữ liệu khi mất điện (volatile), trong khi Disk lưu trữ bền vững lâu dài.
    *   *Dung lượng:* CSDL thực tế thường quá lớn, không thể nằm vừa toàn bộ trong RAM.
    *   *Chi phí:* Giá thành lưu trữ trên mỗi đơn vị dung lượng của đĩa rẻ hơn rất nhiều so với RAM.
*   **Đơn vị truyền tải dữ liệu:**
    *   Việc trao đổi dữ liệu giữa bộ nhớ RAM và đĩa từ được thực hiện theo từng đơn vị được gọi là **Block** hoặc **Page** (thông thường kích thước từ **4KB** đến **8KB**).
    *   **Disk I/O (Vào/Ra đĩa):** Thao tác đọc/ghi một block dữ liệu từ đĩa vào RAM. Chi phí Disk I/O là yếu tố quyết định hàng đầu ảnh hưởng đến hiệu năng vận hành của Hệ quản trị CSDL.

---

### 3. Các phương pháp tổ chức file sơ cấp (Primary File Organizations)
Quyết định cách các dòng dữ liệu (records) được sắp đặt vật lý trên đĩa:

#### 3.1. File vô tổ chức (Heap Files / Unordered Files)
*   Các bản ghi được chèn vào file theo thứ tự thời gian xuất hiện (bản ghi mới được ghi vào cuối file).
*   **INSERT:** Rất hiệu năng (chỉ việc ghi tiếp vào cuối file).
*   **SELECT / UPDATE:** Rất chậm, yêu cầu thực hiện tìm kiếm tuyến tính (linear search) quét từ đầu đến cuối file để tìm dòng thỏa mãn.
*   **DELETE:** Để lại khoảng trống (unused space) trên đĩa tại vị trí dòng bị xóa, yêu cầu định kỳ thực hiện reorganization (tổ chức lại đĩa) để dọn dẹp khoảng trống.

#### 3.2. File có thứ tự (Sorted Files / Ordered Files)
*   Các bản ghi được sắp xếp vật lý trên đĩa dựa trên giá trị của một thuộc tính cụ thể gọi là trường khóa sắp xếp (key field).
*   **SELECT:** Rất nhanh nhờ áp dụng thuật toán tìm kiếm nhị phân (binary search) trực tiếp trên đĩa.
*   **INSERT / DELETE / UPDATE:** Rất chậm và đắt đỏ, do phải sắp xếp lại và dịch chuyển các bản ghi vật lý trên đĩa để chèn dòng mới vào đúng vị trí thứ tự.

#### 3.3. File băm (Hash Files)
*   Sử dụng một hàm băm (hash function) áp dụng lên trường băm (hash field) của bản ghi để tính toán trực tiếp ra địa chỉ block đĩa lưu bản ghi đó.
*   **SELECT (Tìm kiếm bằng):** Cực kỳ nhanh khi tìm kiếm trên điều kiện bằng ($=$) đối với trường băm.
*   **Hạn chế:** Không hỗ trợ tốt cho các tìm kiếm khoảng (range search) hoặc tìm kiếm sắp xếp.

---

### 4. Chỉ mục cơ sở dữ liệu (Database Index)
*   Là một cấu trúc dữ liệu phụ trợ (auxiliary access structure) được lưu trữ riêng biệt, giúp tăng tốc độ tìm kiếm các dòng dữ liệu dựa trên các thuộc tính khác (alternate fields) ngoài khóa sắp xếp sơ cấp.
*   Chỉ mục chứa các cặp giá trị `[khóa_chỉ_mục, con_trỏ]` để trỏ trực tiếp đến vị trí vật lý của dòng dữ liệu trên đĩa.

---

### 5. Các cấu trúc dữ liệu chỉ mục phổ biến
*   **B+ Tree Index:** Cấu trúc dạng cây tự cân bằng (self-balancing tree). 
    *   Các khóa được sắp xếp theo thứ tự.
    *   Mọi nút phải được lấp đầy ít nhất một nửa công suất (at least half full).
    *   Đường đi tìm kiếm từ gốc (root) đến lá (leaf) có độ dài bằng nhau. Các nút lá được liên kết với nhau để duyệt tuần tự nhanh.
*   **Hash Index:** Sử dụng bảng băm để tìm nhanh vị trí. Dynamic Hash Index hỗ trợ tăng giảm số bucket linh hoạt khi dữ liệu thay đổi.
*   **Bitmap Index:** Sử dụng các chuỗi bit (0 và 1). Rất hiệu quả cho các thuộc tính có miền giá trị ít (low cardinality - ví dụ: Giới tính, Trạng thái kích hoạt).
*   **R-tree:** Cấu trúc chỉ mục dành cho dữ liệu không gian, hình học (điểm, đường, vùng đa giác).
*   **Quadtree:** Phân chia đệ quy mặt phẳng 2D thành 4 góc phần tư để quản lý tọa độ.
*   **Octree:** Phiên bản 3D của Quadtree, quản lý không gian 3 chiều.
*   **Main Memory Indexes (Chỉ mục RAM):** Sử dụng các cấu trúc như T-tree, cây tìm kiếm nhị phân (BST) tối ưu cho việc truy xuất trong bộ nhớ trong.

---

### 6. Phân loại chỉ mục (Index Classification)

#### 6.1. Sparse Index (Chỉ mục thưa) vs Dense Index (Chỉ mục dày)
*   **Chỉ mục thưa (Sparse Index):**
    *   Mỗi page/block dữ liệu trên đĩa chỉ có tối đa một con trỏ trong chỉ mục trỏ tới (thường trỏ tới dòng đầu tiên của page).
    *   Số lượng phần tử chỉ mục ít hơn số bản ghi rất nhiều, tiết kiệm dung lượng lưu trữ chỉ mục.
    *   Đòi hỏi dữ liệu gốc phải được sắp xếp vật lý theo trường khóa đó.
*   **Chỉ mục dày (Dense Index):**
    *   Mỗi bản ghi trong bảng đều có một phần tử chỉ mục tương ứng trỏ tới.
    *   Số lượng phần tử chỉ mục bằng số bản ghi dữ liệu. Không yêu cầu dữ liệu gốc phải sắp xếp.

#### 6.2. Clustered Index (Chỉ mục gom cụm) vs Non-clustered Index (Chỉ mục không gom cụm)
*   **Clustered Index (Chỉ mục gom cụm):**
    *   Là chỉ mục quyết định thứ tự sắp xếp vật lý của các dòng dữ liệu trên đĩa cứng.
    *   Chỉ có tối đa **một** clustered index duy nhất cho mỗi bảng.
    *   Có thể cấu hình ở dạng thưa (sparse) hoặc dày (dense).
*   **Non-clustered Index (Chỉ mục không gom cụm / Secondary Index):**
    *   Không thay đổi thứ tự sắp xếp vật lý của các bản ghi trên đĩa.
    *   Có thể tạo **nhiều** chỉ mục không gom cụm trên một bảng để phục vụ nhiều mục đích tìm kiếm cột khác nhau.
    *   Bắt buộc luôn là chỉ mục dày (dense index).

---

### 7. Định nghĩa chỉ mục trong SQL (CREATE INDEX)
Cú pháp cơ bản của lệnh tạo chỉ mục:
```sql
CREATE [UNIQUE | FULLTEXT | SPATIAL] INDEX index_name
ON tbl_name (col_name, ...)
USING {BTREE | HASH};
```
*   `UNIQUE`: Đảm bảo các giá trị trong cột được lập chỉ mục không trùng lặp.
*   `USING BTREE` hoặc `USING HASH`: Chỉ định cấu trúc dữ liệu của chỉ mục được sử dụng (BTREE là mặc định).
