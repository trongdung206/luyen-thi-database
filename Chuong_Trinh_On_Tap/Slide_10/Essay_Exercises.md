# BÀI TẬP TỰ LUẬN THỰC HÀNH CHUYÊN SÂU: LƯU TRỮ VÀ CHỈ MỤC (STORAGE & INDEXING)
*(Tài liệu dành cho Slide 10 - Tổ chức lưu trữ và Chỉ mục)*

---

### BÀI 1: Tính toán chi phí Disk I/O cho các phương pháp tổ chức file (4.0 điểm)

**Đề bài:**
Cho bảng dữ liệu nhân sự `NhanVien` gồm $R = 20,000$ bản ghi (records). Kích thước của mỗi bản ghi là cố định $r = 200$ bytes. Kích thước của một block đĩa là $B = 4096$ bytes (4KB). Giả sử dữ liệu được lưu trữ không phân mảnh (unspanned organization - nghĩa là một bản ghi bắt buộc phải nằm trọn vẹn trong một block đĩa, không được phép cắt đôi nằm ở hai block khác nhau).

**Yêu cầu:**
1.  Tính hệ số xếp block (Blocking Factor - $Bfr$) tức số lượng bản ghi tối đa có thể xếp vào một block đĩa, và số lượng block đĩa tối thiểu cần thiết để lưu trữ toàn bộ bảng `NhanVien` (kí hiệu là $b$). (1.0 điểm)
2.  Giả sử bảng `NhanVien` được tổ chức dưới dạng **Heap File (Unordered)**. Tính số lượng block đĩa phải truy cập (Disk I/O) để tìm kiếm một nhân viên theo mã nhân viên `MaNV` (giả sử `MaNV` là duy nhất) trong các trường hợp: tốt nhất, xấu nhất và trung bình. (1.0 điểm)
3.  Giả sử bảng `NhanVien` được tổ chức dưới dạng **Sorted File (Ordered)** sắp xếp vật lý theo cột `MaNV`. Tính số lượng block đĩa tối đa phải truy cập (Disk I/O) để tìm kiếm một nhân viên theo `MaNV` bằng thuật toán tìm kiếm nhị phân (binary search). So sánh hiệu năng Disk I/O thu được với trường hợp Heap File. (1.5 điểm)
4.  Nếu ta chèn (INSERT) thêm một nhân viên mới vào bảng, hãy phân tích và tính số lượng Disk I/O cần thiết trong hai trường hợp tổ chức file: Heap File và Sorted File. (0.5 điểm)

---

#### HƯỚNG DẪN GIẢI & BIỂU ĐIỂM CHI TIẾT

**1. Tính Blocking Factor ($Bfr$) và số lượng block dữ liệu ($b$):**
*   **Hệ số xếp block ($Bfr$):**
    Vì sử dụng cấu trúc lưu trữ không phân mảnh (unspanned), số bản ghi tối đa trong 1 block là phần nguyên của phép chia kích thước block cho kích thước bản ghi:
    $$Bfr = \lfloor B / r \rfloor = \lfloor 4096 / 200 \rfloor = \lfloor 20.48 \rfloor = 20 \text{ (bản ghi/block)}$$
*   **Số lượng block cần thiết ($b$):**
    Số block tối thiểu để chứa $R = 20,000$ bản ghi là:
    $$b = \lceil R / Bfr \rceil = \lceil 20,000 / 20 \rceil = 1,000 \text{ (blocks)}$$
*   *Biểu điểm:* Tính đúng $Bfr$ có công thức (0.5 điểm); Tính đúng $b$ có công thức (0.5 điểm).

**2. Tính chi phí Disk I/O trên Heap File:**
Do Heap File không sắp xếp, ta phải dùng thuật toán tìm kiếm tuyến tính (quét tuần tự từng block từ đầu đến cuối):
*   **Trường hợp tốt nhất (Best case):** Bản ghi cần tìm nằm ngay ở block đầu tiên của file $\rightarrow$ Cần **1 Disk I/O**.
*   **Trường hợp xấu nhất (Worst case):** Bản ghi cần tìm nằm ở block cuối cùng (hoặc không tồn tại trong bảng) $\rightarrow$ Cần quét qua tất cả các block $\rightarrow$ Cần **1,000 Disk I/Os**.
*   **Trường hợp trung bình (Average case):** Giả sử bản ghi chắc chắn tồn tại và phân bố đều, số block trung bình cần đọc để tìm thấy là:
    $$\text{Average I/O} = b / 2 = 1,000 / 2 = \mathbf{500 \text{ Disk I/Os}}$$
*   *Biểu điểm:* Tính đúng Disk I/O tốt nhất, xấu nhất (0.5 điểm); tính đúng Disk I/O trung bình kèm giải thích (0.5 điểm).

**3. Tính chi phí Disk I/O trên Sorted File và So sánh:**
Do Sorted File được sắp xếp theo cột tìm kiếm `MaNV`, ta áp dụng tìm kiếm nhị phân trên các block đĩa:
*   **Chi phí Disk I/O tối đa (Worst case):**
    $$\text{Max I/O} = \lceil \log_2(b) \rceil = \lceil \log_2(1,000) \rceil \approx \lceil 9.96 \rceil = \mathbf{10 \text{ Disk I/Os}}$$
*   **So sánh hiệu năng:**
    *   Với Heap File (trung bình cần 500 I/Os, tối đa cần 1000 I/Os), Sorted File (chỉ cần tối đa 10 I/Os) đem lại hiệu năng vượt trội.
    *   Tốc độ tìm kiếm tăng lên khoảng 50 lần so với trung bình và 100 lần so với trường hợp xấu nhất của Heap File. Điều này là do tìm kiếm nhị phân thu hẹp phạm vi tìm kiếm đi một nửa sau mỗi lần đọc block.
*   *Biểu điểm:* Tính đúng Disk I/O tối đa bằng công thức logarit (1.0 điểm); đưa ra nhận xét so sánh định lượng rõ ràng (0.5 điểm).

**4. Phân tích chi phí khi chèn (INSERT) bản ghi mới:**
*   **Với Heap File:** Bản ghi mới luôn được chèn vào cuối file. Ta chỉ cần đọc block cuối cùng vào RAM, thêm bản ghi, và ghi ngược lại block đó xuống đĩa $\rightarrow$ Tốn khoảng **2 Disk I/Os** (rất nhanh).
*   **Với Sorted File:** Để giữ đúng thứ tự vật lý, ta phải tìm đúng vị trí chèn (bằng tìm kiếm nhị phân), sau đó phải dịch chuyển vật lý tất cả các bản ghi phía sau vị trí chèn sang các block tiếp theo. Trong trường hợp trung bình, việc dịch chuyển này yêu cầu đọc và ghi lại khoảng một nửa số lượng block của file $\rightarrow$ Tốn khoảng **$b$ Disk I/Os** (1,000 Disk I/Os, cực kỳ chậm và tốn kém).
*   *Biểu điểm:* Phân tích đúng chi phí chèn của Heap File (0.25 điểm) và Sorted File (0.25 điểm).

---

### BÀI 2: Cấu trúc và Hoạt động tìm kiếm trên cây chỉ mục B+ Tree (3.0 điểm)

**Đề bài:**
Xét một cấu trúc chỉ mục cây B+ Tree có bậc (degree) là $p = 4$. Điều này có nghĩa là mỗi nút trung gian (Internal Node) có thể chứa tối đa 3 khóa và 4 con trỏ con. Mỗi nút trung gian (trừ nút gốc) phải lấp đầy ít nhất một nửa, tức là chứa tối thiểu $\lceil p/2 \rceil = 2$ con trỏ con và $\lceil p/2 \rceil - 1 = 1$ khóa. Các nút lá (Leaf Nodes) chứa các cặp `[khóa, con_trỏ_bản_ghi]` và có con trỏ lá kế tiếp để liên kết tuần tự.

**Yêu cầu:**
1.  Vẽ một cây B+ Tree mẫu hợp lệ bậc $p = 4$ lưu trữ tập hợp các khóa sau: $5, 10, 15, 20, 25, 30, 35$. Hãy ghi chú rõ các thành phần: Nút gốc (Root Node), Nút trung gian (Internal Node), Nút lá (Leaf Node) và các con trỏ. (1.0 điểm)
2.  Hãy mô tả chi tiết các bước truy cập (đường đi qua các nút trên cây) để tìm kiếm bản ghi dữ liệu có khóa $K = 25$. Tính số lượng Disk I/O cần thiết để tìm thấy con trỏ trỏ đến bản ghi của khóa này (giả sử mỗi nút trên cây B+ Tree chiếm đúng 1 block đĩa và cây chưa được nạp sẵn vào RAM). (1.0 điểm)
3.  Giải thích tại sao cấu trúc B+ Tree lại có ưu thế vượt trội hơn cấu trúc cây B-Tree thông thường đối với các truy vấn tìm kiếm khoảng (range queries - ví dụ: tìm các khóa có giá trị từ 15 đến 30). (1.0 điểm)

---

#### HƯỚNG DẪN GIẢI & BIỂU ĐIỂM CHI TIẾT

**1. Vẽ cây B+ Tree mẫu bậc $p = 4$:**
*   Một cây B+ Tree 3 tầng hợp lệ chứa các khóa $5, 10, 15, 20, 25, 30, 35$ có thể được tổ chức như sau:
    *   **Nút gốc (Tầng 1):** Chứa 1 khóa $[20]$ và 2 con trỏ con ($P_1, P_2$).
        *   Con trỏ $P_1$ trỏ tới nút trung gian bên trái (chứa các khóa $< 20$).
        *   Con trỏ $P_2$ trỏ tới nút trung gian bên phải (chứa các khóa $\ge 20$).
    *   **Nút trung gian (Tầng 2):**
        *   Nút con bên trái: Chứa các khóa $[10]$ và 2 con trỏ trỏ xuống các nút lá.
        *   Nút con bên phải: Chứa các khóa $[30]$ và 2 con trỏ trỏ xuống các nút lá.
    *   **Nút lá (Tầng 3):**
        *   Lá 1: Chứa các khóa $\{5, 10\}$. Con trỏ lá trỏ sang Lá 2.
        *   Lá 2: Chứa các khóa $\{15\}$. Con trỏ lá trỏ sang Lá 3.
        *   Lá 3: Chứa các khóa $\{20, 25\}$. Con trỏ lá trỏ sang Lá 4.
        *   Lá 4: Chứa các khóa $\{30, 35\}$.
*   *Sơ đồ biểu diễn dạng văn bản:*
```
                    [ 20 ]
                   /      \
             [ 10 ]        [ 30 ]
            /      \      /      \
         (5,10) -> (15) -> (20,25) -> (30,35)
```
*   *Biểu điểm:* Vẽ đúng cấu trúc cây B+ Tree phân chia nhánh hợp lệ theo bậc $p=4$, các lá liên kết tuần tự nhau (1.0 điểm).

**2. Các bước tìm kiếm khóa $K = 25$:**
*   **Bước 1:** Truy cập **Nút gốc** (Disk I/O lần 1). So sánh khóa cần tìm $K = 25$ với khóa trong gốc $[20]$. Vì $25 \ge 20$, ta đi theo con trỏ bên phải $P_2$ để xuống nút con tiếp theo ở tầng 2.
*   **Bước 2:** Truy cập **Nút trung gian** bên phải (Disk I/O lần 2). So sánh $K = 25$ với khóa $[30]$. Vì $25 < 30$, ta đi theo con trỏ bên trái của nút này để xuống nút lá ở tầng 3.
*   **Bước 3:** Truy cập **Nút lá** chứa các khóa $\{20, 25\}$ (Disk I/O lần 3). Tìm kiếm tuần tự trong nút lá này để thấy khóa $25$. Lấy con trỏ bản ghi đi kèm để trỏ tới dòng dữ liệu thực tế trên đĩa.
*   **Tính chi phí Disk I/O:** Ta phải đọc 3 nút của cây $\rightarrow$ Tốn **3 Disk I/Os** để tìm thấy con trỏ bản ghi. (Nếu tính thêm 1 Disk I/O để đọc dòng dữ liệu thực tế từ block đĩa chứa bản ghi thì tổng cộng là 4 Disk I/Os).
*   *Biểu điểm:* Mô tả đúng 3 bước duyệt cây (0.5 điểm); tính đúng số lượng Disk I/O là 3 cho chỉ mục và giải thích rõ ràng (0.5 điểm).

**3. Giải thích ưu thế vượt trội của B+ Tree so với B-Tree khi tìm khoảng:**
*   Trong **B-Tree**, các con trỏ bản ghi dữ liệu được phân bố ở tất cả các nút (cả nút gốc, nút trung gian và nút lá). Giữa các nút lá không có đường liên kết ngang. Do đó, để duyệt một khoảng giá trị (ví dụ từ 15 đến 30), hệ thống bắt buộc phải thực hiện duyệt cây lên xuống nhiều lần (backtracking), dẫn đến số lượng Disk I/O cực lớn và thuật toán phức tạp.
*   Trong **B+ Tree**, tất cả các con trỏ bản ghi dữ liệu chỉ nằm ở các nút lá. Điểm mấu chốt là các nút lá này được nối trực tiếp với nhau bằng một danh sách liên kết vòng một chiều (hoặc hai chiều) theo thứ tự tăng dần của khóa.
*   Vì vậy, để tìm khoảng từ 15 đến 30, B+ Tree chỉ cần thực hiện tìm khóa bắt đầu (15) bằng cách duyệt từ gốc xuống lá một lần duy nhất. Sau khi tìm thấy lá chứa khóa 15, hệ thống chỉ việc đi theo con trỏ liên kết ngang để duyệt tuần tự qua các lá tiếp theo cho đến khi gặp khóa vượt quá 30. Thao tác này cực kỳ nhanh và tốn rất ít Disk I/O.
*   *Biểu điểm:* Chỉ ra điểm khác biệt về cấu trúc nút lá liên kết ngang của B+ Tree so với B-Tree (0.5 điểm); Giải thích được cơ chế duyệt tuần tự trên lá không cần duyệt lại cây của B+ Tree (0.5 điểm).

---

### BÀI 3: Phân tích tối ưu hóa chỉ mục: Sparse vs Dense & Clustered vs Non-clustered (3.0 điểm)

**Đề bài:**
Một hệ thống quản lý giao dịch thương mại điện tử có bảng dữ liệu lớn `DonHang` gồm $R = 1,000,000$ bản ghi lưu trữ trên $50,000$ blocks đĩa. Bảng được sắp xếp vật lý trên đĩa theo cột ngày đặt hàng `NgayDatHang`. Mỗi phần tử chỉ mục (index entry) có kích thước cố định là $16$ bytes.

**Yêu cầu:**
1.  Hãy thiết kế hai phương án chỉ mục cho cột `NgayDatHang`: Phương án A sử dụng **Sparse Index (Chỉ mục thưa)** và Phương án B sử dụng **Dense Index (Chỉ mục dày)**. Hãy tính số lượng phần tử của chỉ mục và tổng kích thước lưu trữ chỉ mục (theo đơn vị MB) của mỗi phương án. (1.0 điểm)
2.  Giả sử ta thực hiện câu truy vấn tìm kiếm các đơn hàng được đặt trong một ngày cụ thể (ví dụ: ngày `'2026-06-17'`). Hãy phân tích số lượng Disk I/O tối đa cần thiết để tìm và đọc dữ liệu giữa hai phương án trên (giả định chỉ mục đã được nạp và tìm kiếm trực tiếp trên RAM, ta chỉ tính Disk I/O truy xuất các khối dữ liệu thực tế trên đĩa). (1.0 điểm)
3.  Giải thích tại sao bảng `DonHang` chỉ có thể có tối đa một **Clustered Index (Chỉ mục gom cụm)**, trong khi có thể tạo rất nhiều **Non-clustered Index (Chỉ mục không gom cụm)**. Nêu tác động tiêu cực của việc lạm dụng tạo quá nhiều chỉ mục không gom cụm đối với các câu lệnh ghi dữ liệu (`INSERT`, `DELETE`). (1.0 điểm)

---

#### HƯỚNG DẪN GIẢI & BIỂU ĐIỂM CHI TIẾT

**1. Tính số lượng phần tử và kích thước chỉ mục:**
*   **Phương án A (Sparse Index - Chỉ mục thưa):**
    *   Chỉ mục thưa chỉ chứa một phần tử cho mỗi block dữ liệu.
    *   Số lượng phần tử chỉ mục:
        $$N_A = b = 50,000 \text{ (phần tử)}$$
    *   Kích thước chỉ mục:
        $$\text{Size}_A = 50,000 \times 16 \text{ bytes} = 800,000 \text{ bytes} \approx \mathbf{0.76 \text{ MB}}$$
*   **Phương án B (Dense Index - Chỉ mục dày):**
    *   Chỉ mục dày chứa một phần tử cho mỗi bản ghi dữ liệu trong bảng.
    *   Số lượng phần tử chỉ mục:
        $$N_B = R = 1,000,000 \text{ (phần tử)}$$
    *   Kích thước chỉ mục:
        $$\text{Size}_B = 1,000,000 \times 16 \text{ bytes} = 16,000,000 \text{ bytes} \approx \mathbf{15.26 \text{ MB}}$$
*   *Nhận xét:* Chỉ mục thưa có kích thước nhỏ hơn chỉ mục dày khoảng 20 lần trong bài toán này, giúp tiết kiệm bộ nhớ RAM đáng kể khi nạp chỉ mục.
*   *Biểu điểm:* Tính đúng kích thước và số phần tử của chỉ mục thưa (0.5 điểm); Tính đúng kích thước và số phần tử của chỉ mục dày (0.5 điểm).

**2. Phân tích chi phí Disk I/O khi tìm kiếm theo ngày:**
*   **Với Phương án A (Sparse Index):**
    *   Chỉ mục thưa trỏ đến block chứa khóa. Sau khi tìm kiếm trên chỉ mục ở RAM, chỉ mục trả về con trỏ trỏ tới khối đĩa (block) bắt đầu của ngày `'2026-06-17'`.
    *   Hệ thống đọc block đĩa đó vào RAM, sau đó quét tuần tự trong block (và các block tiếp theo nếu ngày đó kéo dài sang nhiều block) để lấy các bản ghi.
    *   Nếu một ngày có ít đơn hàng và nằm gọn trong 1 hoặc 2 block đĩa $\rightarrow$ Chỉ cần **1 - 2 Disk I/Os** dữ liệu.
*   **Với Phương án B (Dense Index):**
    *   Chỉ mục dày chứa con trỏ trỏ thẳng tới từng bản ghi dữ liệu cụ thể.
    *   Nếu dữ liệu gốc đã được sắp xếp theo `NgayDatHang`, chỉ mục dày cũng trỏ đến các bản ghi nằm liên tiếp nhau trên đĩa $\rightarrow$ Số Disk I/O thực tế cũng tương đương chỉ mục thưa (khoảng **1 - 2 Disk I/Os**).
    *   Tuy nhiên, nếu chỉ mục dày được dựng trên một trường chưa sắp xếp (không gom cụm), các bản ghi có cùng ngày đặt hàng sẽ nằm rải rác ở nhiều block đĩa khác nhau $\rightarrow$ Mỗi bản ghi tìm thấy sẽ yêu cầu đọc 1 block riêng $\rightarrow$ Số lượng Disk I/O tăng vọt bằng đúng số bản ghi thỏa mãn điều kiện (ví dụ có 100 đơn hàng đặt trong ngày thì tốn tới **100 Disk I/Os**).
*   *Biểu điểm:* Phân tích đúng chi phí Disk I/O của chỉ mục thưa (0.5 điểm); Phân tích đúng chi phí của chỉ mục dày trong trường hợp dữ liệu đã sắp xếp hoặc chưa sắp xếp (0.5 điểm).

**3. So sánh Clustered vs Non-clustered Index và tác động của lạm dụng Index:**
*   **Số lượng chỉ mục Clustered vs Non-clustered:**
    *   **Clustered Index** quyết định trật tự sắp xếp vật lý của các dòng dữ liệu trực tiếp trên đĩa cứng. Vì dữ liệu trên đĩa chỉ có thể sắp xếp theo một thứ tự duy nhất tại một thời điểm (ví dụ: hoặc sắp theo ngày đặt hàng, hoặc sắp theo mã khách hàng, chứ không thể sắp xếp theo cả hai cùng lúc), nên **mỗi bảng chỉ có thể có tối đa một Clustered Index**.
    *   **Non-clustered Index** không thay đổi thứ tự vật lý của dữ liệu. Nó chỉ là một cấu trúc bảng phụ độc lập chứa khóa và con trỏ trỏ về bảng dữ liệu chính. Vì là cấu trúc độc lập lưu trữ riêng, ta có thể tạo **nhiều chỉ mục không gom cụm** trên nhiều cột khác nhau của bảng tùy ý.
*   **Tác động tiêu cực khi tạo quá nhiều chỉ mục không gom cụm:**
    *   *Làm chậm thao tác INSERT/DELETE:* Khi chèn hoặc xóa một bản ghi, hệ quản trị CSDL không chỉ ghi dữ liệu vào bảng chính mà còn phải cập nhật, sắp xếp lại tất cả các cây chỉ mục hiện có của bảng đó. Nếu bảng có 10 chỉ mục, một lệnh INSERT sẽ buộc hệ thống phải thực hiện 10 lần cập nhật chỉ mục tương ứng $\rightarrow$ Làm tăng đáng kể chi phí ghi đĩa, làm giảm hiệu năng ghi dữ liệu của hệ thống.
*   *Biểu điểm:* Giải thích đúng tại sao chỉ có 1 Clustered Index và có nhiều Non-clustered Index (0.5 điểm); nêu đúng tác động tiêu cực làm chậm thao tác ghi do phải cập nhật chỉ mục đồng thời (0.5 điểm).
