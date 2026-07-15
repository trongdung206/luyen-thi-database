# NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM CHI TIẾT (SLIDE 10: STORAGE & INDEXING)
## ĐỢT 1: MỨC ĐỘ NHẬN BIẾT (CÂU 1 ĐẾN 50)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 1 ĐẾN 30

Câu 1. Kiến trúc 3 lược đồ của hệ CSDL được đề xuất bởi tổ chuẩn nào?
A. ISO
B. W3C
C. ANSI-SPARC
D. IEEE
Đáp án: C
Giải thích: Mô hình kiến trúc 3 lược đồ (conceptual, internal, external schemas) được đề xuất bởi nhóm nghiên cứu ANSI-SPARC vào những năm 1970.

Câu 2. Trong hệ quản trị CSDL MariaDB, tập tin có phần mở rộng `.frm` được sử dụng để lưu trữ thông tin gì?
A. Dữ liệu thực tế của bảng.
B. Chỉ mục của bảng.
C. Định dạng/cấu trúc của bảng (table format).
D. Nhật ký giao dịch (transaction log).
Đáp án: C
Giải thích: Theo Slide 10, file `.frm` trong MariaDB lưu trữ định nghĩa định dạng/cấu trúc của bảng dữ liệu.

Câu 3. Trong hệ quản trị CSDL MariaDB, tập tin có phần mở rộng `.ibd` được sử dụng để lưu trữ thành phần nào?
A. Chỉ lưu trữ cấu trúc bảng.
B. Dữ liệu thực tế và chỉ mục của bảng (table data & indexes).
C. Các tài khoản phân quyền người dùng.
D. Các thủ tục lưu trữ (stored procedures).
Đáp án: B
Giải thích: File `.ibd` lưu trữ dữ liệu thực tế và các chỉ mục đi kèm của bảng dữ liệu trong cơ chế lưu trữ InnoDB của MariaDB.

Câu 4. Bộ nhớ trong (Main memory / RAM) thuộc loại lưu trữ nào sau đây?
A. Lưu trữ bền vững (Non-volatile storage)
B. Lưu trữ dễ bay hơi (Volatile storage)
C. Lưu trữ vật lý vĩnh viễn (Persistent storage)
D. Lưu trữ từ tính (Magnetic storage)
Đáp án: B
Giải thích: RAM là volatile storage (lưu trữ dễ bay hơi), nghĩa là dữ liệu sẽ bị mất hoàn toàn khi hệ thống mất điện hoặc khởi động lại.

Câu 5. Đĩa từ (Magnetic disks) được xếp vào loại thiết bị lưu trữ nào?
A. Volatile storage (Lưu trữ tạm thời)
B. Non-volatile / Persistent storage (Lưu trữ bền vững)
C. Virtual storage (Bộ nhớ ảo)
D. Main memory (Bộ nhớ chính)
Đáp án: B
Giải thích: Đĩa từ (Disk) là non-volatile storage, giúp lưu trữ dữ liệu bền vững và không bị mất đi khi mất điện.

Câu 6. Việc truyền dữ liệu giữa đĩa từ và bộ nhớ RAM được thực hiện theo từng đơn vị vật lý nào?
A. Bit
B. Byte
C. Bản ghi (Record)
D. Block (hoặc Page)
Đáp án: D
Giải thích: Việc truyền tải dữ liệu vật lý giữa đĩa đệm và RAM được thực hiện theo khối dữ liệu, gọi là Disk Block hoặc Page.

Câu 7. Kích thước thông thường của một block đĩa (disk block size) là bao nhiêu?
A. 1 byte - 8 bytes
B. 4KB - 8KB
C. 1MB - 2MB
D. 1GB - 2GB
Đáp án: B
Giải thích: Theo Slide 10, kích thước thông thường của một block đĩa là từ 4 Kilobytes đến 8 Kilobytes (4KB - 8KB).

Câu 8. Chi phí vật lý nào sau đây là yếu tố then chốt quyết định hiệu năng tối ưu hóa của cơ sở dữ liệu?
A. Tốc độ xung nhịp của CPU.
B. Chi phí Disk I/O (Read/Write block đĩa).
C. Dung lượng của bộ nhớ RAM.
D. Độ dài của tên bảng dữ liệu.
Đáp án: B
Giải thích: Thao tác đọc/ghi dữ liệu từ đĩa vào RAM (Disk I/O) chậm hơn hàng ngàn lần so với xử lý trên RAM, nên Disk I/O là chi phí quyết định hiệu năng CSDL.

Câu 9. "Heap file" là thuật ngữ dùng để chỉ loại tổ chức tập tin vật lý nào?
A. Tập tin chứa các bản ghi có thứ tự sắp xếp.
B. Tập tin chứa các bản ghi vô tổ chức / không sắp xếp (unordered records).
C. Tập tin chỉ chứa các con trỏ băm.
D. Tập tin chứa cấu trúc cây tự cân bằng.
Đáp án: B
Giải thích: Heap file là tập tin chứa các bản ghi không sắp xếp (Files of Unordered Records), các dòng được ghi tuần tự vào đĩa.

Câu 10. Trong Heap file, khi thực hiện câu lệnh INSERT, bản ghi mới sẽ được ghi vào vị trí nào?
A. Ghi đè vào dòng đầu tiên của file.
B. Ghi vào cuối tập tin (end of the file).
C. Ghi vào giữa tập tin một cách ngẫu nhiên.
D. Sắp xếp lại toàn bộ tập tin để chèn vào vị trí thích hợp.
Đáp án: B
Giải thích: INSERT trong Heap file rất nhanh vì dòng mới chỉ cần ghi nối tiếp vào cuối file.

Câu 11. Thuật toán tìm kiếm mặc định nào phải sử dụng để tìm một bản ghi trong Heap file?
A. Tìm kiếm nhị phân (Binary search)
B. Tìm kiếm tuyến tính / tuần tự (Linear search)
C. Tìm kiếm theo cây B+ Tree
D. Tìm kiếm băm (Hash search)
Đáp án: B
Giải thích: Do các bản ghi trong Heap file nằm vô tổ chức, ta bắt buộc phải quét tuần tự từ đầu đến cuối file (Linear search) để tìm bản ghi.

Câu 12. Thao tác cập nhật dữ liệu nào sau đây là rất hiệu quả (tốn ít Disk I/O nhất) trong Heap file?
A. SELECT
B. UPDATE
C. DELETE
D. INSERT
Đáp án: D
Giải thích: INSERT chỉ việc chèn vào cuối file nên cực kỳ nhanh và tốn ít I/O. SELECT/UPDATE/DELETE đều phải quét tuyến tính nên rất chậm.

Câu 13. Thao tác DELETE trong Heap file để lại vấn đề gì trên đĩa cứng?
A. Làm hỏng cấu trúc định dạng file .frm.
B. Để lại các khoảng trống không sử dụng (unused space) trong block đĩa.
C. Làm cho các dòng khác tự động sắp xếp lại.
D. Làm mất hoàn toàn chỉ mục.
Đáp án: B
Giải thích: DELETE trong Heap file chỉ đánh dấu xóa hoặc xóa dòng tạo ra khoảng trống không sử dụng (unused space), gây lãng phí đĩa.

Câu 14. Để giải quyết các khoảng trống đĩa sinh ra do DELETE trong Heap file, ta cần thực hiện hành động nào định kỳ?
A. Tạo lại cấu trúc chỉ mục.
B. Khởi động lại hệ quản trị CSDL.
C. Tổ chức lại tập tin định kỳ (periodic reorganization).
D. Thay đổi kích thước block đĩa.
Đáp án: C
Giải thích: Ta cần dọn dẹp khoảng trống và nén dữ liệu thông qua việc tổ chức lại file (reorganization) định kỳ.

Câu 15. "Ordered file" (hoặc Sorted file) là tập tin vật lý có đặc điểm gì?
A. Các bản ghi được lưu trữ không theo thứ tự nào.
B. Các bản ghi được sắp xếp vật lý trên đĩa dựa trên giá trị của một trường khóa (key field).
C. Tập tin chỉ lưu trữ các giá trị băm.
D. Các bản ghi được lưu hoàn toàn trên bộ nhớ RAM.
Đáp án: B
Giải thích: Ordered file sắp xếp vật lý các bản ghi trên đĩa theo thứ tự của trường khóa (key field).

Câu 16. Thuật toán tìm kiếm nào được áp dụng hiệu quả nhất để tìm một bản ghi theo trường khóa trong Sorted file?
A. Tìm kiếm tuần tự (Linear search)
B. Tìm kiếm nhị phân (Binary search)
C. Tìm kiếm ngẫu nhiên (Random search)
D. Tìm kiếm sâu (Depth-first search)
Đáp án: B
Giải thích: Vì file đã được sắp xếp, ta áp dụng thuật toán tìm kiếm nhị phân (Binary search) để tìm kiếm nhanh chóng trên đĩa.

Câu 17. Thao tác ghi dữ liệu nào sau đây là cực kỳ đắt đỏ (tốn nhiều Disk I/O) đối với Sorted file?
A. SELECT
B. INSERT
C. Đọc tuần tự
D. Tìm kiếm khoảng
Đáp án: B
Giải thích: INSERT vào Sorted file rất đắt vì phải tìm đúng vị trí sắp xếp, chèn vào và dịch chuyển vật lý tất cả các bản ghi phía sau trên đĩa.

Câu 18. Trong Hash file, địa chỉ block đĩa lưu trữ bản ghi được xác định bằng cách nào?
A. Tìm kiếm tuyến tính từ đầu file.
B. Duyệt qua cấu trúc cây tự cân bằng.
C. Áp dụng một hàm băm (hash function) lên giá trị của trường băm (hash field).
D. Đọc giá trị từ một bảng chỉ mục thưa.
Đáp án: C
Giải thích: Hash file áp dụng trực tiếp hàm băm lên trường băm của bản ghi để tính ra địa chỉ block chứa nó.

Câu 19. Tổ chức file kiểu Hash file hỗ trợ cực kỳ nhanh cho loại truy vấn nào trên trường băm?
A. Truy vấn tìm kiếm khoảng (Range query, ví dụ: > 10 và < 20).
B. Truy vấn so sánh bằng (Equality search, ví dụ: khóa = 'X').
C. Truy vấn sắp xếp dữ liệu (ORDER BY).
D. Truy vấn tìm kiếm mẫu (LIKE '%abc%').
Đáp án: B
Giải thích: Hàm băm tính toán trực tiếp ra địa chỉ block cho 1 giá trị cụ thể, nên cực kỳ tối ưu cho phép tìm kiếm bằng (=). Nó không hỗ trợ tìm kiếm khoảng hay sắp xếp.

Câu 20. Chỉ mục (Database Index) được định nghĩa là gì?
A. Là cấu trúc dữ liệu chính lưu dữ liệu của bảng.
B. Là cấu trúc truy cập phụ trợ (auxiliary access structure) giúp tăng tốc độ tìm kiếm bản ghi dựa trên trường thay thế.
C. Là một file định dạng cấu trúc bảng .frm.
D. Là vùng nhớ đệm RAM chứa các giao dịch.
Đáp án: B
Giải thích: Index là cấu trúc phụ trợ được tạo ra để cải thiện tốc độ tìm kiếm bản ghi dữ liệu dựa trên các cột được chỉ định (alternate fields).

Câu 21. Đặc điểm cấu trúc của chỉ mục B+ Tree là gì?
A. Cây nhị phân không cân bằng.
B. Cây tự cân bằng chứa các cặp khóa - con trỏ được sắp xếp (balanced tree).
C. Bảng băm động có số lượng bucket cố định.
D. Tập hợp các chuỗi bit nhị phân.
Đáp án: B
Giải thích: Cây B+ Tree là một cây tự cân bằng (self-balancing tree), trong đó các khóa được sắp xếp theo thứ tự để duyệt nhanh.

Câu 22. Trong cây B+ Tree, các khóa (keys) được tổ chức như thế nào?
A. Sắp xếp ngẫu nhiên.
B. Sắp xếp tăng dần/giảm dần theo giá trị khóa (sorted by value).
C. Không sắp xếp để tăng tốc độ chèn.
D. Băm ngẫu nhiên bằng hàm băm.
Đáp án: B
Giải thích: Các khóa trong cây B+ Tree luôn được sắp xếp theo thứ tự để hỗ trợ tìm kiếm nhị phân trên nút và duyệt khoảng.

Câu 23. Trong cây B+ Tree (trừ nút gốc), quy định về độ lấp đầy tối thiểu của các nút là gì?
A. Các nút phải chứa ít nhất 1 khóa.
B. Các nút phải lấp đầy ít nhất một nửa công suất (at least half full).
C. Các nút phải lấp đầy 100% trước khi tạo nút mới.
D. Các nút không có giới hạn độ lấp đầy.
Đáp án: B
Giải thích: Để tránh lãng phí đĩa và giữ cây cân bằng, các nút của cây B+ Tree phải chứa ít nhất một nửa số con trỏ/khóa tối đa cho phép.

Câu 24. Hoạt động tìm kiếm khóa trên cây B+ Tree được thực hiện bằng cách duyệt cây theo hướng nào?
A. Duyệt ngang giữa các nút lá.
B. Duyệt từ nút lá lên nút gốc.
C. Duyệt từ nút gốc xuống nút lá (traverse tree from root to leaf).
D. Duyệt ngẫu nhiên không qua gốc.
Đáp án: C
Giải thích: Phép tìm kiếm khóa bắt đầu từ nút gốc (root), đi qua các nút trung gian định hướng và kết thúc tại nút lá (leaf) chứa con trỏ bản ghi.

Câu 25. Cấu trúc chỉ mục nào sử dụng các chuỗi bit (0 và 1) để biểu diễn sự tồn tại của dữ liệu thuộc tính?
A. B+ Tree Index
B. Hash Index
C. Bitmap Index
D. R-tree
Đáp án: C
Giải thích: Bitmap Index sử dụng các mảng bit để đánh dấu, cực kỳ phù hợp cho cột có miền giá trị nhỏ.

Câu 26. "Sparse Index" (Chỉ mục thưa) là loại chỉ mục có đặc điểm gì?
A. Mỗi bản ghi dữ liệu đều có một con trỏ chỉ mục tương ứng.
B. Chỉ chứa tối đa một con trỏ cho mỗi block/page dữ liệu trên đĩa.
C. Không chứa bất kỳ con trỏ nào trỏ đến đĩa.
D. Chỉ sử dụng hàm băm để tìm dữ liệu.
Đáp án: B
Giải thích: Sparse index (chỉ mục thưa) chỉ lưu con trỏ trỏ đến đầu mỗi block đĩa (thường ít phần tử hơn số record rất nhiều).

Câu 27. "Dense Index" (Chỉ mục dày) là loại chỉ mục có đặc điểm gì?
A. Chỉ chứa 1 con trỏ cho toàn bộ bảng.
B. Mỗi bản ghi dữ liệu trong bảng đều có một phần tử chỉ mục tương ứng trỏ tới (one key per record).
C. Chỉ chứa con trỏ trỏ đến các nút trung gian của cây.
D. Không lưu trữ trên đĩa cứng mà chỉ nằm trong RAM.
Đáp án: B
Giải thích: Dense index (chỉ mục dày) chứa thông tin chỉ mục và con trỏ trỏ tới từng bản ghi dữ liệu riêng lẻ.

Câu 28. Loại chỉ mục nào trực tiếp quyết định thứ tự sắp xếp vật lý của các dòng dữ liệu trên đĩa cứng?
A. Non-clustered Index (Chỉ mục không gom cụm)
B. Clustered Index (Chỉ mục gom cụm)
C. Secondary Index (Chỉ mục phụ)
D. Hash Index (Chỉ mục băm)
Đáp án: B
Giải thích: Clustered Index (chỉ mục gom cụm) là chỉ mục điều khiển trật tự sắp đặt vật lý của các dòng dữ liệu trong bảng trên đĩa cứng.

Câu 29. Mỗi bảng dữ liệu trong CSDL quan hệ có thể có tối đa bao nhiêu Clustered Index?
A. 1
B. 2
C. 10
D. Không giới hạn
Đáp án: A
Giải thích: Vì dữ liệu vật lý trên đĩa chỉ có thể xếp theo một thứ tự duy nhất tại một thời điểm, nên mỗi bảng chỉ có thể có tối đa 1 Clustered Index.

Câu 30. Một bảng dữ liệu trong CSDL quan hệ có thể có bao nhiêu Non-clustered Index?
A. Chỉ có tối đa 1.
B. Không có chỉ mục nào.
C. Có thể có nhiều hơn một chỉ mục (multiple indexes).
D. Bằng đúng số lượng bản ghi của bảng.
Đáp án: C
Giải thích: Do chỉ mục không gom cụm là cấu trúc phụ trợ độc lập, ta có thể tạo nhiều chỉ mục không gom cụm trên các cột khác nhau của bảng tùy ý.

---

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 31 ĐẾN 40

Câu 31. Trong hệ quản trị CSDL MariaDB, những tập tin nào trực tiếp lưu trữ thông tin của một bảng dữ liệu (chọn nhiều đáp án)?
A. Tập tin `.frm`
B. Tập tin `.ibd`
C. Tập tin `.txt`
D. Tập tin `.doc`
Đáp án: A, B
Giải thích: MariaDB lưu cấu trúc bảng trong file `.frm` và dữ liệu/chỉ mục trong file `.ibd`.

Câu 32. Những ưu điểm vượt trội của đĩa từ (Magnetic disks) so với bộ nhớ RAM trong lưu trữ CSDL là gì (chọn nhiều đáp án)?
A. Lưu trữ bền vững, không mất dữ liệu khi mất điện (Non-volatile).
B. Tốc độ đọc/ghi dữ liệu nhanh hơn RAM.
C. Dung lượng lưu trữ lớn hơn rất nhiều.
D. Chi phí trên mỗi đơn vị lưu trữ rẻ hơn RAM nhiều lần.
Đáp án: A, C, D
Giải thích: Đĩa từ chậm hơn RAM rất nhiều (B sai). Các đặc điểm còn lại (A, C, D) chính là lý do đĩa từ làm thiết bị lưu trữ chính cho CSDL.

Câu 33. Khi bảng dữ liệu được tổ chức dưới dạng Heap File, những thao tác nào sau đây sẽ kém hiệu năng do phải quét tuyến tính (chọn nhiều đáp án)?
A. INSERT bản ghi mới.
B. SELECT tìm kiếm theo một điều kiện cụ thể.
C. UPDATE sửa đổi một bản ghi cụ thể.
D. Ghi bản ghi vào cuối file.
Đáp án: B, C
Giải thích:
- INSERT chỉ chèn cuối file nên rất nhanh (A, D sai).
- SELECT và UPDATE phải tìm kiếm bản ghi thỏa mãn nên buộc phải quét tuyến tính rất chậm (B, C đúng).

Câu 34. Những cấu trúc dữ liệu chỉ mục nào sau đây thường được sử dụng cho dữ liệu không gian, hình học (spatial data: điểm, đường, đa giác) (chọn nhiều đáp án)?
A. B+ Tree
B. R-tree
C. Quadtree
D. Octree
Đáp án: B, C, D
Giải thích: R-tree, Quadtree (2D) và Octree (3D) là các cấu trúc chỉ mục chuyên dụng dành cho dữ liệu không gian, địa lý. B+ Tree dùng cho dữ liệu thông thường.

Câu 35. Cây chỉ mục B+ Tree có những đặc điểm cấu trúc nào sau đây (chọn nhiều đáp án)?
A. Các khóa được sắp xếp theo giá trị (sorted by value).
B. Các nút (trừ nút gốc) phải được lấp đầy ít nhất một nửa công suất.
C. Các nút lá được liên kết tuần tự với nhau.
D. Dữ liệu bản ghi nằm ở tất cả các nút trên cây.
Đáp án: A, B, C
Giải thích: B+ Tree chỉ lưu con trỏ bản ghi ở các nút lá, các nút lá liên kết với nhau (C đúng, D sai). Khóa được sắp xếp (A đúng) và các nút lấp đầy ít nhất một nửa (B đúng).

Câu 36. Những nhận định nào sau đây là đúng về chỉ mục thưa (Sparse Index) (chọn nhiều đáp án)?
A. Số lượng phần tử chỉ mục ít hơn số lượng bản ghi của bảng.
B. Chỉ chứa tối đa một con trỏ trỏ đến mỗi page dữ liệu trên đĩa.
C. Bắt buộc yêu cầu dữ liệu của bảng gốc phải được sắp xếp vật lý theo cột khóa chỉ mục.
D. Mỗi bản ghi dữ liệu đều có một con trỏ chỉ mục tương ứng trỏ tới.
Đáp án: A, B, C
Giải thích: Sparse index chỉ trỏ đến block đầu (B đúng) nên số con trỏ ít hơn số record (A đúng), và bắt buộc dữ liệu gốc phải sắp xếp (C đúng). Câu D là đặc điểm của dense index.

Câu 37. Những nhận định nào sau đây là đúng về chỉ mục dày (Dense Index) (chọn nhiều đáp án)?
A. Mỗi bản ghi dữ liệu đều có một phần tử chỉ mục tương ứng.
B. Số lượng phần tử chỉ mục thường tương đương hoặc nhiều hơn số phần tử chỉ mục thưa.
C. Không yêu cầu dữ liệu của bảng gốc phải sắp xếp vật lý.
D. Tiết kiệm dung lượng lưu trữ hơn chỉ mục thưa.
Đáp án: A, B, C
Giải thích: Dense index có phần tử cho mỗi record (A đúng), số phần tử nhiều hơn thưa (B đúng), không yêu cầu dữ liệu gốc sắp xếp (C đúng). Nó tốn dung lượng hơn chỉ mục thưa (D sai).

Câu 38. Những phát biểu nào sau đây đúng khi so sánh Clustered Index và Non-clustered Index (chọn nhiều đáp án)?
A. Clustered Index kiểm soát vị trí sắp xếp vật lý của dữ liệu trên đĩa.
B. Bảng có thể có nhiều Clustered Index nhưng chỉ có tối đa 1 Non-clustered Index.
C. Non-clustered Index không ràng buộc cách tổ chức dữ liệu vật lý của bảng.
D. Non-clustered Index bắt buộc luôn luôn là chỉ mục dày (dense).
Đáp án: A, C, D
Giải thích:
- B sai vì ngược lại: có tối đa 1 Clustered Index và nhiều Non-clustered Index.
- A, C, D đều đúng theo định nghĩa lý thuyết về hai loại chỉ mục này.

Câu 39. Trong câu lệnh tạo chỉ mục SQL `CREATE INDEX`, những cấu trúc dữ liệu chỉ mục nào có thể được lựa chọn trong mệnh đề `USING` (chọn nhiều đáp án)?
A. BTREE
B. HASH
C. BINARY
D. LINEAR
Đáp án: A, B
Giải thích: Theo Slide 10, cú pháp chỉ định loại chỉ mục là `USING {BTREE | HASH}`.

Câu 40. Những tác động tiêu cực nào xảy ra đối với hệ thống CSDL khi người dùng lạm dụng tạo quá nhiều chỉ mục (Indexes) trên một bảng dữ liệu (chọn nhiều đáp án)?
A. Làm giảm tốc độ truy vấn đọc dữ liệu (SELECT).
B. Làm chậm đáng kể thao tác ghi dữ liệu (INSERT, DELETE, UPDATE) do hệ thống phải cập nhật đồng bộ tất cả các chỉ mục.
C. Gây tốn dung lượng đĩa và bộ nhớ RAM để lưu trữ các cây chỉ mục phụ.
D. Làm hỏng cấu trúc các tập tin định dạng bảng .frm.
Đáp án: B, C
Giải thích:
- Tạo nhiều chỉ mục giúp tăng tốc độ đọc SELECT (A sai).
- Tác hại là làm chậm các thao tác ghi dữ liệu DML (B đúng) và tốn không gian đĩa/RAM để lưu cây chỉ mục (C đúng). File .frm không bị ảnh hưởng (D sai).

---

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 41 ĐẾN 50

Câu 41. Trong hệ quản trị CSDL MariaDB, tập tin có phần mở rộng là _____ dùng để lưu trữ dữ liệu thực tế và chỉ mục của bảng.
Đáp án: .ibd
Giải thích: Tập tin `.ibd` là nơi chứa dữ liệu bảng và các chỉ mục trong InnoDB của MariaDB.

Câu 42. Đơn vị chuyển dữ liệu vật lý giữa RAM và đĩa từ được gọi là block đĩa hoặc _____.
Đáp án: page
Giải thích: Block hoặc Page là đơn vị trao đổi dữ liệu cơ bản giữa RAM và đĩa.

Câu 43. Trong tổ chức tập tin kiểu Heap file, các bản ghi mới chèn vào sẽ luôn được ghi vào _____ của tập tin.
Đáp án: cuối
Giải thích: Heap file ghi dữ liệu tuần tự tăng dần nên chèn mới sẽ ghi vào cuối file.

Câu 44. Thuật toán tìm kiếm nhị phân được áp dụng để tối ưu hóa tìm kiếm trên tập tin tổ chức kiểu _____ file.
Đáp án: ordered
Giải thích: Ordered file (hoặc Sorted file) sắp xếp vật lý dữ liệu nên hỗ trợ tìm kiếm nhị phân rất nhanh.

Câu 45. Một cấu trúc dữ liệu phụ trợ giúp cải thiện tốc độ của các thao tác truy xuất dữ liệu được gọi là _____ dữ liệu.
Đáp án: chỉ mục
Giải thích: Chỉ mục (Index) là cấu trúc phụ trợ tạo ra để tăng tốc tìm kiếm.

Câu 46. Cấu trúc chỉ mục dạng cây tự cân bằng phổ biến nhất trong hệ CSDL hiện nay là cây _____.
Đáp án: B+ Tree
Giải thích: B+ Tree là cấu trúc cây chỉ mục phổ biến nhất được dùng trong các DBMS thương mại.

Câu 47. Chỉ mục thưa (Sparse Index) chỉ chứa các con trỏ trỏ đến đầu các _____ dữ liệu trên đĩa chứ không trỏ đến từng bản ghi.
Đáp án: block
Giải thích: Chỉ mục thưa trỏ đến đầu block (hoặc page) dữ liệu trên đĩa.

Câu 48. Mỗi bảng dữ liệu chỉ có thể có tối đa một chỉ mục _____ (clustered index) vì dữ liệu vật lý chỉ xếp theo một thứ tự.
Đáp án: gom cụm
Giải thích: Chỉ mục gom cụm (Clustered index) quyết định thứ tự vật lý dữ liệu đĩa nên chỉ có tối đa 1.

Câu 49. Chỉ mục không gom cụm (Non-clustered Index) bắt buộc phải luôn luôn là chỉ mục _____ (dense index).
Đáp án: dày
Giải thích: Do không gom cụm, nó bắt buộc phải trỏ đến từng dòng dữ liệu riêng biệt.

Câu 50. Cú pháp SQL dùng để tạo một chỉ mục mới trên bảng bắt đầu bằng cụm từ _____.
Đáp án: CREATE INDEX
Giải thích: Câu lệnh DDL SQL tạo chỉ mục là `CREATE INDEX`.

---

## ĐỢT 2: MỨC ĐỘ THÔNG HIỂU (CÂU 51 ĐẾN 100)

---

### I. TRẮC NGHIỆM MỘT ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 51 ĐẾN 80

Câu 51. Tại sao tốc độ truy xuất của Disk I/O lại chậm hơn RAM hàng ngàn lần và đóng vai trò quyết định đến hiệu năng của hệ CSDL?
A. Vì dữ liệu lưu trong đĩa từ có kích thước lớn hơn dữ liệu lưu trong RAM.
B. Vì đĩa từ sử dụng đầu đọc cơ khí quay vật lý để định vị và đọc các cung từ đĩa cứng, có độ trễ vật lý cao hơn dòng điện bán dẫn trong RAM.
C. Vì hệ quản trị CSDL cấm RAM truy cập dữ liệu đĩa trực tiếp.
D. Vì block đĩa chỉ chứa được tối đa 1 bản ghi dữ liệu.
Đáp án: B
Giải thích: Tốc độ của đĩa từ bị giới hạn bởi chuyển động cơ học vật lý (tốc độ quay của đĩa, di chuyển đầu đọc), chậm hơn rất nhiều so với tốc độ điện tử bán dẫn của bộ nhớ RAM.

Câu 52. Nguyên lý tự cân bằng của chỉ mục cây B+ Tree (yêu cầu các nút phải lấp đầy ít nhất một nửa công suất) mang lại lợi ích gì?
A. Giúp giảm thiểu số lượng thuộc tính đa trị của bảng.
B. Đảm bảo chiều cao của cây luôn thấp và ổn định, tránh lãng phí dung lượng nút trống và bảo đảm số Disk I/O khi tìm kiếm là tối giản và đồng đều.
C. Tăng tốc độ thực thi lệnh CREATE INDEX lên gấp đôi.
D. Loại bỏ hoàn toàn sự xuất hiện của giá trị NULL trong bảng dữ liệu.
Đáp án: B
Giải thích: Việc duy trì độ lấp đầy tối thiểu ít nhất một nửa (at least half full) giúp cây B+ Tree luôn cân bằng, khống chế chiều cao cây ở mức rất thấp, giảm số lượng block đĩa phải đọc khi duyệt từ gốc xuống lá.

Câu 53. Trong cấu trúc dữ liệu B+ Tree, các nút lá được liên kết ngang tuần tự với nhau nhằm mục đích gì?
A. Để làm khóa ngoại cho các nút ở tầng trên.
B. Để tối ưu hóa các câu truy vấn tìm kiếm khoảng (range queries) và quét tuần tự dữ liệu mà không cần duyệt ngược lên các nút cha.
C. Để hệ thống tự động gạch chân khóa chính.
D. Để bảo vệ các khóa khỏi bị thay đổi dữ liệu.
Đáp án: B
Giải thích: Các nút lá có con trỏ nối tiếp nhau tạo thành danh sách liên kết. Khi cần quét một khoảng giá trị, hệ thống chỉ cần tìm khóa đầu ở lá, sau đó duyệt ngang liên tiếp mà không cần tốn Disk I/O đi ngược lên nút cha.

Câu 54. Điểm khác biệt bản chất trong cơ chế hoạt động của Sparse Index (Chỉ mục thưa) so với Dense Index (Chỉ mục dày) là gì?
A. Sparse Index trỏ đến từng bản ghi dữ liệu riêng lẻ, còn Dense Index chỉ trỏ đến block chứa bản ghi.
B. Sparse Index chỉ lưu con trỏ trỏ đến khối đĩa dữ liệu (thường là bản ghi đầu tiên của block), còn Dense Index lưu con trỏ trỏ đến từng bản ghi độc lập trên đĩa.
C. Sparse Index luôn có kích thước lớn hơn Dense Index.
D. Sparse Index không thể sử dụng cấu trúc B+ Tree.
Đáp án: B
Giải thích: Sparse index lưu 1 con trỏ/block đĩa (thưa), còn dense index lưu con trỏ cho tất cả bản ghi (dày). Do đó sparse index tiết kiệm dung lượng hơn.

Câu 55. Tại sao việc lập chỉ mục thưa (Sparse Index) bắt buộc yêu cầu dữ liệu của bảng gốc phải được sắp xếp vật lý theo cột khóa chỉ mục?
A. Để hệ quản trị CSDL tự động phân chia thuộc tính phức hợp.
B. Vì nếu dữ liệu không sắp xếp, con trỏ của chỉ mục thưa trỏ đến đầu block dữ liệu sẽ không có thông tin đại diện để biết block đó chứa những giá trị cụ thể nào trong phạm vi tìm kiếm.
C. Để tránh phải sử dụng các kiểu dữ liệu số nguyên.
D. Vì chỉ mục thưa bắt buộc phải là chỉ mục không gom cụm.
Đáp án: B
Giải thích: Chỉ mục thưa hoạt động dựa trên nguyên lý: giá trị khóa tại đầu block đại diện cho giá trị nhỏ nhất của block đó. Nếu dữ liệu phân bố ngẫu nhiên (không sắp xếp), việc tìm kiếm theo khối sẽ không thể thực hiện vì không xác định được ranh giới giá trị của khối đĩa.

Câu 56. Bản chất sự khác biệt giữa Clustered Index (Chỉ mục gom cụm) và Non-clustered Index (Chỉ mục không gom cụm) là gì?
A. Clustered Index lưu trữ dữ liệu hoàn toàn trên RAM, còn Non-clustered Index lưu trên đĩa.
B. Clustered Index quyết định và thay đổi trực tiếp trật tự sắp xếp vật lý của các dòng dữ liệu của bảng trên đĩa, còn Non-clustered Index là cấu trúc chỉ mục phụ độc lập không làm thay đổi vị trí dữ liệu gốc.
C. Bảng có thể có nhiều Clustered Index nhưng chỉ có duy nhất 1 Non-clustered Index.
D. Clustered Index bắt buộc luôn luôn phải là chỉ mục dày (dense index).
Đáp án: B
Giải thích: Clustered Index kiểm soát trật tự vật lý trên đĩa (A đúng). Non-clustered Index là cấu trúc phụ độc lập chứa con trỏ chỉ đường (C sai, D sai).

Câu 57. Tại sao ta chỉ có thể tạo duy nhất một Clustered Index trên một bảng dữ liệu?
A. Vì hệ quản trị CSDL không đủ bộ nhớ RAM để quản lý chỉ mục thứ hai.
B. Vì các dòng dữ liệu vật lý lưu trên đĩa từ chỉ có thể sắp xếp theo một thứ tự duy nhất tại một thời điểm.
C. Vì Clustered Index chỉ hỗ trợ kiểu dữ liệu chuỗi ký tự.
D. Để tránh lỗi đụng độ khóa ngoại đệ quy.
Đáp án: B
Giải thích: Thứ tự vật lý của các bản ghi trên đĩa là duy nhất (ví dụ: hoặc sắp theo ID, hoặc sắp theo tên). Do đó bảng chỉ có thể có duy nhất 1 chỉ mục quyết định thứ tự sắp xếp vật lý này.

Câu 58. Tại sao chỉ mục không gom cụm (Non-clustered Index) bắt buộc luôn luôn phải là chỉ mục dày (Dense Index)?
A. Vì nó có dung lượng lưu trữ nhỏ hơn chỉ mục thưa.
B. Vì thứ tự vật lý của các bản ghi trên đĩa không trùng khớp với thứ tự của các khóa chỉ mục, nên mỗi khóa chỉ mục bắt buộc phải có một con trỏ riêng biệt trỏ đến đúng bản ghi dữ liệu nằm rải rác của nó.
C. Để đảm bảo thuộc tính khóa không bị nhận giá trị NULL.
D. Vì Non-clustered Index chỉ sử dụng cấu trúc bảng băm.
Đáp án: B
Giải thích: Non-clustered Index không quyết định thứ tự vật lý đĩa. Dữ liệu đĩa nằm rải rác lộn xộn so với thứ tự khóa chỉ mục, nên mỗi khóa bắt buộc phải có con trỏ trực tiếp trỏ đến dòng của nó (Dense Index).

Câu 59. Trong tình huống nào ta nên ưu tiên chọn cấu trúc HASH Index thay vì BTREE Index khi tạo chỉ mục?
A. Khi cần thực hiện các truy vấn tìm kiếm khoảng giá trị (ví dụ: tìm giá từ 100 đến 200).
B. Khi hệ thống chỉ thực hiện các phép tìm kiếm bằng (=) trên cột chỉ mục và nghiệp vụ cam kết không bao giờ thực hiện so sánh lớn hơn/nhỏ hơn hoặc sắp xếp.
C. Khi cột dữ liệu có miền giá trị rất nhỏ (low cardinality).
D. Khi ta muốn tiết kiệm dung lượng đĩa tối đa.
Đáp án: B
Giải thích: Hash index cực kỳ nhanh cho phép so sánh bằng (=) với độ phức tạp trung bình O(1), nhưng không hỗ trợ tìm kiếm khoảng hoặc sắp xếp. Nếu chỉ tìm kiếm bằng, chọn HASH index là tối ưu nhất.

Câu 60. Tại sao chỉ mục kiểu HASH (Hash Index) lại không hỗ trợ tốt cho các truy vấn tìm kiếm khoảng (range queries)?
A. Vì kích thước của bảng băm quá lớn.
B. Vì hàm băm phân bố ngẫu nhiên các giá trị khóa vào các bucket đĩa khác nhau, làm mất đi hoàn toàn tính chất so sánh thứ tự tự nhiên của các khóa chỉ mục.
C. Vì Hash Index bắt buộc luôn là chỉ mục thưa.
D. Vì nó không cho phép lưu trữ giá trị số nguyên.
Đáp án: B
Giải thích: Hàm băm ánh xạ khóa thành địa chỉ ngẫu nhiên. Hai khóa liền kề (ví dụ: 10 và 11) có thể nằm ở hai bucket đĩa hoàn toàn cách xa nhau, do đó không thể duyệt tuần tự để lấy khoảng giá trị.

Câu 61. Tại sao chỉ mục kiểu BTREE (B+ Tree) lại được chọn làm cấu trúc chỉ mục mặc định phổ biến nhất trong các hệ quản trị CSDL quan hệ?
A. Vì nó chiếm ít bộ nhớ RAM hơn Hash Index.
B. Vì nó hỗ trợ linh hoạt, đa năng cho nhiều loại truy vấn bao gồm tìm kiếm bằng (=), tìm kiếm khoảng (range search), sắp xếp dữ liệu (ORDER BY) và các toán tử so sánh (> , <).
C. Vì nó tự động loại bỏ các giá trị trùng lặp.
D. Vì BTREE không bao giờ cần cập nhật khi chèn dữ liệu.
Đáp án: B
Giải thích: B+ Tree lưu trữ khóa có thứ tự nên đáp ứng hoàn hảo tất cả các dạng so sánh bằng, so sánh khoảng và sắp xếp dữ liệu. Đây là cấu trúc đa dụng nhất.

Câu 62. Bitmap Index hoạt động đạt hiệu quả cao nhất đối với những thuộc tính có đặc điểm nào?
A. Thuộc tính có kiểu dữ liệu là chuỗi ký tự rất dài.
B. Thuộc tính có miền giá trị nhỏ / độ chọn lọc thấp (low cardinality - như giới tính, trạng thái, quốc tịch).
C. Thuộc tính làm khóa chính của bảng.
D. Thuộc tính có giá trị thay đổi liên tục từng giây.
Đáp án: B
Giải thích: Bitmap index dùng chuỗi bit để biểu diễn, cực kỳ tối ưu cho các cột có rất ít giá trị khác nhau (low cardinality), giúp tìm kiếm nhanh bằng các phép toán logic AND/OR trên bit.

Câu 63. Tại sao Bitmap Index lại gây nghẽn hiệu năng nghiêm trọng đối với các bảng dữ liệu có tần suất cập nhật (INSERT/UPDATE/DELETE) rất cao?
A. Vì kích thước mảng bit sẽ bị phình to vượt quá dung lượng đĩa.
B. Vì khi cập nhật một dòng, hệ quản trị CSDL phải khóa toàn bộ khối mảng bit (bitmap block lock) của giá trị đó, ngăn chặn và gây chờ đợi cho các giao dịch cập nhật đồng thời khác.
C. Vì nó tự động xóa toàn bộ chỉ mục B+ Tree đi kèm.
D. Vì hệ thống phải chạy lại lệnh CREATE INDEX từ đầu.
Đáp án: B
Giải thích: Khóa Bitmap áp dụng cho một khối bit đại diện cho nhiều dòng. Cập nhật 1 dòng sẽ khóa cả khối dữ liệu lớn của các dòng khác, làm giảm khả năng xử lý đồng thời của hệ thống.

Câu 64. Chỉ mục cấu trúc dạng R-tree được thiết kế nhằm mục đích giải quyết bài toán nào?
A. Tìm kiếm các giá trị số nguyên lớn.
B. Lập chỉ mục và truy vấn hiệu quả cho dữ liệu không gian, hình học nhiều chiều (điểm, đường, vùng đa giác).
C. Tìm kiếm chuỗi ký tự trong văn bản dài.
D. Lập chỉ mục cho các bảng chỉ nằm trên RAM.
Đáp án: B
Giải thích: R-tree (Rectangle tree) nhóm các đối tượng không gian vào các hình hộp bao quanh, giúp tối ưu hóa tìm kiếm tọa độ địa lý, bản đồ.

Câu 65. Thuật ngữ "Blocking factor" (Bfr - Hệ số xếp block) trong thiết kế CSDL vật lý được định nghĩa là gì?
A. Tỉ lệ các block đĩa bị lỗi vật lý.
B. Số lượng bản ghi (records) tối đa hoặc trung bình có thể được lưu trữ trong một block đĩa đơn lẻ.
C. Số lượng chỉ mục tối đa có trên một bảng.
D. Thời gian trễ khi đọc một block dữ liệu từ đĩa.
Đáp án: B
Giải thích: Blocking factor (Bfr) là số lượng record xếp vừa vào trong một khối đĩa (block).

Câu 66. Khi kích thước bản ghi của bảng giảm đi (ví dụ do ta loại bỏ cột thừa), hệ số xếp block (Bfr) tăng lên. Điều này mang lại lợi ích gì cho hiệu năng?
A. Làm tăng dung lượng bộ nhớ RAM cần thiết.
B. Làm giảm tổng số lượng block đĩa cần thiết để lưu trữ bảng, từ đó làm giảm số lượng Disk I/O khi quét toàn bộ bảng dữ liệu.
C. Làm tăng chiều cao của cây chỉ mục B+ Tree.
D. Khiến hệ thống bắt buộc phải sử dụng Hash Index.
Đáp án: B
Giải thích: Bfr tăng nghĩa là 1 block chứa được nhiều bản ghi hơn. Tổng số block $b$ của bảng sẽ giảm đi, giúp việc đọc/quét bảng tốn ít Disk I/O hơn, tăng tốc độ truy vấn.

Câu 67. Việc sử dụng cấu trúc lưu trữ bản ghi không phân mảnh (Unspanned organization) mang lại lợi ích gì so với cấu trúc phân mảnh (Spanned)?
A. Cho phép lưu trữ bản ghi có kích thước lớn hơn kích thước block.
B. Mỗi bản ghi luôn nằm trọn vẹn trong một block đĩa, đảm bảo việc truy xuất một bản ghi chỉ tốn tối đa 1 Disk I/O, không bị tình trạng phải đọc 2 block để lấy 1 bản ghi bị cắt đôi.
C. Tiết kiệm 100% không gian trống của block đĩa.
D. Hệ thống tự động sắp xếp các bản ghi.
Đáp án: B
Giải thích: Unspanned cấm bản ghi nằm vắt qua 2 block. Do đó đọc 1 bản ghi chỉ cần đọc đúng block chứa nó, đảm bảo hiệu năng I/O tối ưu cho từng dòng độc lập.

Câu 68. Tại sao việc thực hiện nhiều thao tác xóa (DELETE) bản ghi trong Heap file lại đòi hỏi phải chạy tiến trình tổ chức lại tập tin (reorganization) định kỳ?
A. Để khôi phục lại các bản ghi đã xóa.
B. Để thu hồi và giải phóng các không gian trống bị lãng phí do bản ghi bị xóa tạo ra, dồn nén dữ liệu nhằm tiết kiệm đĩa và tăng hiệu năng quét tuần tự.
C. Để tự động chuyển đổi Heap file thành Sorted file.
D. Để đổi tên các tệp tin .frm và .ibd.
Đáp án: B
Giải thích: DELETE trong Heap file chỉ đánh dấu xóa chứ không dịch chuyển dữ liệu để lấp khoảng trống (vì dịch chuyển rất đắt). Reorganization định kỳ giúp dồn dữ liệu, loại bỏ khoảng trống thừa để tối ưu không gian đĩa.

Câu 69. Tại sao thao tác chèn (INSERT) một bản ghi mới vào Sorted File trong trường hợp trung bình lại tốn chi phí Disk I/O rất cao (khoảng $b/2$ block phải đọc và ghi)?
A. Vì thuật toán tìm kiếm nhị phân chạy rất chậm.
B. Vì để giữ đúng thứ tự sắp xếp vật lý trên đĩa, ta phải dịch chuyển vật lý trung bình một nửa số bản ghi phía sau vị trí chèn sang khối đĩa tiếp theo.
C. Vì hệ quản trị CSDL bắt buộc phải cập nhật toàn bộ Hash Index.
D. Vì Sorted File cấm ghi dữ liệu trực tiếp vào đĩa.
Đáp án: B
Giải thích: Do Sorted file sắp xếp vật lý dữ liệu đĩa, chèn dòng mới vào giữa yêu cầu dịch chuyển tất cả các dòng phía sau đĩa để nhường chỗ, tốn rất nhiều lượt Read/Write block đĩa.

Câu 70. Sự khác biệt cốt lõi trong việc lưu trữ con trỏ bản ghi giữa cây chỉ mục B-tree và B+ Tree là gì?
A. B-tree lưu con trỏ dữ liệu ở RAM, còn B+ Tree lưu ở đĩa.
B. B-tree lưu con trỏ dữ liệu ở tất cả các nút (gồm cả nút trung gian và gốc), còn B+ Tree chỉ lưu con trỏ dữ liệu duy nhất tại các nút lá.
C. B-tree chỉ dùng cho Heap file, còn B+ Tree dùng cho Sorted file.
D. B-tree bắt buộc phải là chỉ mục thưa, còn B+ Tree là chỉ mục dày.
Đáp án: B
Giải thích: B+ Tree tách biệt phần dẫn hướng (nút trung gian chỉ lưu khóa và con trỏ nút con) và phần dữ liệu (nút lá chứa khóa và con trỏ bản ghi). B-tree lưu con trỏ bản ghi ở mọi nút.

Câu 71. Tại sao việc lưu con trỏ bản ghi dữ liệu ở mọi nút (như cây B-tree) lại làm giảm hiệu năng chỉ mục so với cấu trúc cây B+ Tree?
A. Vì chiều cao của B-tree luôn thấp hơn B+ Tree.
B. Vì việc lưu thêm con trỏ bản ghi ở nút trung gian làm giảm số lượng khóa chỉ mục có thể xếp vừa trong 1 block đĩa, dẫn đến số đường rẽ nhánh (bậc) giảm và làm tăng chiều cao của cây chỉ mục.
C. Vì B-tree không hỗ trợ kiểu dữ liệu chuỗi ký tự.
D. Vì B-tree bắt buộc phải duyệt tuần tự các lá.
Đáp án: B
Giải thích: Kích thước block đĩa cố định. Lưu thêm con trỏ bản ghi ở nút trung gian sẽ tốn chỗ, làm giảm số lượng con trỏ nút con trong 1 block $\rightarrow$ cây phải phân nhiều tầng hơn (chiều cao tăng) $\rightarrow$ tốn nhiều Disk I/O hơn khi tìm kiếm.

Câu 72. Phương pháp băm động (Dynamic hashing) khắc phục nhược điểm nào của phương pháp băm tĩnh (Static hashing)?
A. Khắc phục việc không hỗ trợ tìm kiếm khoảng.
B. Cho phép tăng hoặc giảm số lượng bucket đĩa linh hoạt khi dung lượng dữ liệu thay đổi, hạn chế tối đa việc tràn bucket (overflow) và lãng phí đĩa.
C. Tự động chuyển đổi Hash index thành B+ Tree index.
D. Giúp lưu trữ dữ liệu hoàn toàn trên RAM.
Đáp án: B
Giải thích: Băm tĩnh có số bucket cố định, dễ bị tràn khi dữ liệu tăng quá nhanh hoặc lãng phí đĩa khi dữ liệu ít. Băm động cho phép phân tách hoặc gộp bucket linh hoạt theo dung lượng dữ liệu.

Câu 73. Ràng buộc toàn vẹn nào được tự động duy trì khi ta tạo một chỉ mục với từ khóa `UNIQUE` trong SQL (`CREATE UNIQUE INDEX`)?
A. Ràng buộc toàn vẹn tham chiếu.
B. Ràng buộc cấm trùng lặp giá trị (tính duy nhất của dữ liệu trên cột lập chỉ mục).
C. Ràng buộc thực thể (cấm NULL).
D. Ràng buộc miền giá trị của khóa ngoại.
Đáp án: B
Giải thích: UNIQUE INDEX bắt buộc các giá trị chèn vào cột đó phải duy nhất, nếu người dùng chèn trùng lặp hệ thống sẽ báo lỗi và từ chối.

Câu 74. Tại sao chỉ mục thưa (Sparse Index) lại giúp tối ưu hóa tài nguyên bộ nhớ RAM của hệ thống tốt hơn chỉ mục dày (Dense Index)?
A. Vì chỉ mục thưa không cần lưu trữ trên đĩa cứng.
B. Vì số lượng phần tử của chỉ mục thưa rất nhỏ (chỉ bằng số lượng block dữ liệu), giúp kích thước file chỉ mục cực kỳ nhỏ và dễ dàng nạp trọn vẹn vào RAM để tìm kiếm nhanh.
C. Vì chỉ mục thưa tự động loại bỏ các thuộc tính phức hợp.
D. Vì chỉ mục thưa chỉ hỗ trợ tìm kiếm bằng.
Đáp án: B
Giải thích: Chỉ mục thưa chỉ lưu 1 con trỏ/block dữ liệu $\rightarrow$ số phần tử chỉ mục ít hơn số dòng dữ liệu hàng chục, hàng trăm lần $\rightarrow$ dung lượng file chỉ mục rất bé, chiếm rất ít RAM khi chạy.

Câu 75. Khi thực hiện liên kết (JOIN) hai bảng dữ liệu lớn, việc thiết lập chỉ mục trên thuộc tính liên kết (JOIN column) mang lại lợi ích gì?
A. Làm giảm kích thước block đĩa của hai bảng.
B. Giúp hệ quản trị CSDL tìm kiếm nhanh chóng các bản ghi khớp nhau ở bảng được tham chiếu thông qua chỉ mục thay vì phải thực hiện phép quét toàn bộ bảng (Table scan) rất chậm.
C. Tự động xóa các dòng dữ liệu trùng lặp.
D. Chuyển đổi phép JOIN thành phép SELECT đơn giản.
Đáp án: B
Giải thích: Chỉ mục trên cột JOIN giúp thuật toán JOIN (như Index Nested Loop Join) duyệt tìm dòng khớp ở bảng kia cực nhanh thông qua cây chỉ mục, tránh quét toàn bảng đắt đỏ.

Câu 76. Tại sao chỉ mục gom cụm (Clustered Index) lại giúp các truy vấn tìm kiếm khoảng (range queries) trên cột đó đạt hiệu năng cực kỳ cao?
A. Vì Clustered Index luôn là chỉ mục thưa.
B. Vì dữ liệu vật lý đã được sắp xếp tuần tự liên tiếp nhau trên đĩa theo cột đó, khi tìm thấy bản ghi đầu tiên, hệ thống chỉ việc đọc liên tiếp các block dữ liệu tiếp theo để lấy phần còn lại.
C. Vì nó sử dụng bảng băm để phân bố dữ liệu.
D. Vì nó không tốn Disk I/O để đọc đĩa.
Đáp án: B
Giải thích: Do dữ liệu gốc sắp xếp vật lý trùng khớp thứ tự chỉ mục, các dòng trong khoảng cần tìm sẽ nằm kề nhau vật lý trên đĩa đệm. Hệ thống chỉ cần đọc tuần tự các block đĩa kế tiếp, tốn cực kỳ ít Disk I/O.

Câu 77. Tại sao việc tạo chỉ mục không gom cụm (Non-clustered Index) trên cột có miền giá trị hẹp (low cardinality - ví dụ cột `GioiTinh`) thường không mang lại hiệu quả tăng tốc truy vấn?
A. Vì hệ quản trị CSDL cấm tạo chỉ mục trên cột giới tính.
B. Vì độ chọn lọc quá thấp khiến câu truy vấn trả về một lượng dòng rất lớn (khoảng 50% bảng); việc quét chỉ mục rồi truy cập ngẫu nhiên từng dòng trên đĩa sẽ tốn chi phí Disk I/O nhiều hơn cả phép quét toàn bộ bảng dữ liệu.
C. Vì cột giới tính bắt buộc phải nhận giá trị NULL.
D. Vì Bitmap index không hỗ trợ cột giới tính.
Đáp án: B
Giải thích: Với cột độ chọn lọc thấp, số dòng thỏa mãn quá nhiều. Đi theo chỉ mục để đọc ngẫu nhiên từng block đĩa cho từng dòng sẽ gây quá tải Disk I/O. Hệ quản trị CSDL thường thông minh từ chối dùng chỉ mục này và chuyển sang quét toàn bảng (Sequential scan) để đạt tốc độ tốt hơn.

Câu 78. Thao tác cập nhật (UPDATE) giá trị của một cột được lập chỉ mục sẽ gây ra chi phí phụ thêm nào cho hệ thống?
A. Hệ thống phải tạo lại toàn bộ file định dạng cấu trúc .frm.
B. Hệ thống phải sửa đổi dòng dữ liệu trong bảng chính và đồng thời phải thực hiện tìm kiếm, cập nhật lại vị trí của khóa đó trong cây chỉ mục tương ứng.
C. Hệ thống bắt buộc phải khởi động lại toàn bộ chỉ mục.
D. Làm tăng lượng số của bảng lên gấp đôi.
Đáp án: B
Giải thích: UPDATE cột có index bắt buộc hệ thống phải ghi dữ liệu mới vào bảng và cập nhật lại cây chỉ mục để bảo đảm cấu trúc chỉ mục luôn khớp với dữ liệu thực tế (tốn thêm Disk I/O ghi đĩa).

Câu 79. Tại sao chỉ mục được thiết kế tối ưu riêng để lưu trữ hoàn toàn trên RAM (Main Memory Indexes) như T-tree lại không chứa con trỏ khối đĩa (disk page pointers)?
A. Vì RAM không hỗ trợ lưu trữ con trỏ.
B. Vì toàn bộ dữ liệu đã nằm thường trực trong bộ nhớ RAM, cấu trúc chỉ mục chỉ cần lưu trữ các con trỏ địa chỉ bộ nhớ trực tiếp (memory addresses) để truy xuất tức thời.
C. Vì chỉ mục RAM bắt buộc luôn là chỉ mục thưa.
D. Để tránh vi phạm ràng buộc toàn vẹn thực thể.
Đáp án: B
Giải thích: Trong môi trường CSDL trong bộ nhớ (In-memory database), dữ liệu không nằm trên đĩa nữa nên các con trỏ đĩa đệm (block pointers) được thay thế hoàn toàn bằng con trỏ bộ nhớ (memory pointers) để tối ưu hóa tốc độ.

Câu 80. Khi ta thực hiện câu lệnh xóa bỏ chỉ mục (`DROP INDEX`) trong cơ sở dữ liệu, dữ liệu thực tế của bảng sẽ bị ảnh hưởng như thế nào?
A. Toàn bộ dữ liệu thực tế của bảng bị xóa sạch.
B. Hoàn toàn không bị ảnh hưởng, dữ liệu thực tế của bảng vẫn giữ nguyên vẹn, chỉ có cấu trúc chỉ mục phụ trợ bị xóa bỏ để giải phóng không gian đĩa.
C. Bảng dữ liệu tự động bị chuyển sang kiểu Heap file.
D. Cột dữ liệu được lập chỉ mục trước đó sẽ bị xóa khỏi bảng.
Đáp án: B
Giải thích: Chỉ mục chỉ là cấu trúc phụ trợ độc lập giúp đọc nhanh. Xóa chỉ mục chỉ làm giảm tốc độ truy vấn đọc trên cột đó chứ không làm mất mát hay thay đổi dữ liệu gốc của bảng.

---

### II. TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 81 ĐẾN 90

Câu 81. Những nhận định nào sau đây là đúng về chi phí Disk I/O trong các hệ quản trị cơ sở dữ liệu (chọn nhiều đáp án)?
A. Thời gian đọc/ghi block đĩa lâu hơn xử lý dữ liệu trong RAM hàng ngàn lần.
B. Đơn vị truyền tải dữ liệu giữa RAM và đĩa đệm là các khối đĩa (Blocks/Pages).
C. Mục tiêu tối thiểu hóa Disk I/O là yếu tố cốt lõi để tối ưu hóa hiệu năng câu lệnh SQL.
D. Tăng kích thước bản ghi sẽ giúp giảm số lượng Disk I/O khi quét bảng.
Đáp án: A, B, C
Giải thích: Tăng kích thước bản ghi làm giảm hệ số xếp block (Bfr), nghĩa là bảng cần nhiều block đĩa hơn $\rightarrow$ tăng Disk I/O khi quét bảng (D sai). A, B, C đều đúng theo lý thuyết lưu trữ vật lý.

Câu 82. Tại sao cấu trúc dữ liệu cây B+ Tree lại thích hợp nhất cho việc thiết kế chỉ mục lưu trữ trên đĩa cứng (chọn nhiều đáp án)?
A. Cây tự cân bằng giúp chiều cao của cây luôn thấp và đồng đều, khống chế số lượng đọc block đĩa tối đa cho mọi khóa.
B. Bậc của cây lớn giúp chứa được rất nhiều khóa và con trỏ trong cùng một block đĩa, giảm số tầng của cây.
C. Các nút lá có liên kết ngang tuần tự giúp thực hiện tìm kiếm khoảng (range queries) cực kỳ nhanh.
D. Nó lưu trữ dữ liệu của bản ghi ở tất cả các nút để tiết kiệm số lượng nút lá.
Đáp án: A, B, C
Giải thích: B+ Tree chỉ lưu con trỏ dữ liệu ở lá để tối đa hóa số khóa dẫn hướng ở nút trung gian (D sai). A, B, C là các đặc điểm ưu việt giúp B+ Tree tối ưu cho lưu trữ đĩa cứng.

Câu 83. Những điểm khác biệt cốt lõi giữa cấu trúc chỉ mục HASH (bảng băm) và chỉ mục BTREE (cây B+ Tree) là gì (chọn nhiều đáp án)?
A. HASH index tối ưu cực cao cho phép so sánh bằng (=), trong khi BTREE hỗ trợ đa dạng cả so sánh bằng, so sánh khoảng và sắp xếp.
B. HASH index băm khóa ngẫu nhiên vào các bucket đĩa, còn BTREE sắp xếp các khóa chỉ mục theo thứ tự giá trị.
C. HASH index có thể tạo nhiều chỉ mục trên cùng một bảng, còn BTREE chỉ được tạo duy nhất một chỉ mục cho mỗi bảng.
D. HASH index không hỗ trợ tốt cho các câu lệnh tìm kiếm khoảng do làm mất tính thứ tự của khóa.
Đáp án: A, B, D
Giải thích: Cả 2 loại chỉ mục đều là cấu trúc phụ trợ không gom cụm nên ta có thể tạo nhiều chỉ mục băm hoặc cây trên cùng một bảng tùy ý (C sai). A, B, D phản ánh chính xác sự khác biệt.

Câu 84. Những nhận định nào sau đây đúng khi so sánh giữa chỉ mục thưa (Sparse Index) và chỉ mục dày (Dense Index) (chọn nhiều đáp án)?
A. Chỉ mục thưa chiếm ít không gian đĩa và bộ nhớ RAM để lưu trữ hơn chỉ mục dày.
B. Chỉ mục thưa bắt buộc yêu cầu các bản ghi dữ liệu gốc phải được sắp xếp vật lý theo cột khóa chỉ mục.
C. Chỉ mục dày có con trỏ trỏ trực tiếp đến từng bản ghi dữ liệu riêng lẻ trên đĩa.
D. Chỉ mục dày bắt buộc yêu cầu dữ liệu của bảng gốc phải được sắp xếp vật lý.
Đáp án: A, B, C
Giải thích: Dense index không yêu cầu dữ liệu gốc phải sắp xếp (D sai). Các câu A, B, C đều đúng với các đặc trưng của thưa và dày.

Câu 85. Những nhận định nào sau đây là đúng về chỉ mục gom cụm (Clustered Index) (chọn nhiều đáp án)?
A. Quyết định trật tự sắp xếp vật lý của các dòng dữ liệu của bảng trên đĩa cứng.
B. Mỗi bảng chỉ được phép có tối đa một chỉ mục gom cụm.
C. Chỉ mục gom cụm có thể thiết lập ở dạng chỉ mục thưa (sparse) hoặc chỉ mục dày (dense).
D. Bắt buộc luôn luôn phải là chỉ mục dày.
Đáp án: A, B, C
Giải thích: Do dữ liệu đã được sắp xếp vật lý theo khóa, ta có thể xây dựng chỉ mục thưa trên đó để tiết kiệm bộ nhớ (C đúng, D sai). A và B đúng theo định nghĩa Clustered Index.

Câu 86. Những cấu trúc chỉ mục nào sau đây được thiết kế phục vụ cho dữ liệu không gian, tọa độ địa lý hoặc phân chia mặt phẳng nhiều chiều (chọn nhiều đáp án)?
A. R-tree
B. Quadtree
C. Octree
D. T-tree
Đáp án: A, B, C
Giải thích: R-tree, Quadtree, Octree dùng cho dữ liệu không gian (A, B, C đúng). T-tree dùng cho chỉ mục RAM thông thường (D sai).

Câu 87. Những trường hợp nào sau đây KHÔNG nên tạo chỉ mục (Index) trên cột của bảng dữ liệu để tránh lãng phí tài nguyên hệ thống (chọn nhiều đáp án)?
A. Cột có miền giá trị rất nhỏ (độ chọn lọc thấp) như cột giới tính, trạng thái bật/tắt.
B. Cột khóa chính của bảng.
C. Bảng dữ liệu có kích thước quá nhỏ (chỉ nằm gọn trong 1 hoặc 2 block đĩa).
D. Bảng có tần suất thực hiện các câu lệnh ghi dữ liệu (INSERT/DELETE) rất cao nhưng hầu như không bao giờ được truy vấn đọc dữ liệu (SELECT).
Đáp án: A, C, D
Giải thích:
- Khóa chính luôn tự động được tạo chỉ mục gom cụm (B sai).
- Các trường hợp A (độ chọn lọc thấp), C (bảng quá nhỏ quét tuần tự nhanh hơn đọc chỉ mục), D (bảng ghi nhiều nhưng ít đọc -> tạo index chỉ làm chậm chèn dữ liệu) đều không nên tạo chỉ mục (A, C, D đúng).

Câu 88. Những nguyên nhân nào khiến thao tác chèn (INSERT) hoặc cập nhật (UPDATE) khóa trên Sorted File diễn ra cực kỳ chậm (chọn nhiều đáp án)?
A. Phải duy trì thứ tự sắp xếp vật lý cố định của dữ liệu trên đĩa cứng.
B. Phải dịch chuyển vật lý trung bình một nửa số bản ghi dữ liệu phía sau sang các khối đĩa tiếp theo để nhường chỗ cho dòng mới.
C. Thuật toán tìm kiếm nhị phân không thể áp dụng cho Sorted File.
D. Có thể gây ra việc ghi đè và ghi lại rất nhiều block đĩa dữ liệu.
Đáp án: A, B, D
Giải thích: Tìm kiếm nhị phân áp dụng cực tốt cho Sorted file (C sai). Nguyên nhân chậm chạp khi ghi dữ liệu chính là việc phải duy trì thứ tự sắp xếp vật lý đĩa (A đúng) dẫn đến phải dịch chuyển bản ghi (B đúng) và viết lại nhiều block đĩa (D đúng).

Câu 89. Những cấu trúc chỉ mục nào sau đây được thiết kế tối ưu riêng để lưu trữ và truy xuất hoàn toàn trong bộ nhớ trong (Main Memory Indexes) (chọn nhiều đáp án)?
A. T-tree
B. Cây tìm kiếm nhị phân (Binary search tree - BST)
C. R-tree
D. Quadtree
Đáp án: A, B
Giải thích: T-tree và BST là các cấu trúc chỉ mục bộ nhớ trong (RAM indexes - A, B đúng). R-tree và Quadtree dùng cho dữ liệu không gian (C, D sai).

Câu 90. Những phát biểu nào sau đây đúng khi mô tả về Bitmap Index (chọn nhiều đáp án)?
A. Sử dụng các chuỗi bit (0 và 1) để biểu diễn dữ liệu.
B. Rất hiệu quả cho các câu truy vấn kết hợp nhiều điều kiện logic AND, OR, NOT.
C. Gây ra hiện tượng khóa toàn bộ khối mảng bit khi cập nhật dòng, làm giảm hiệu năng xử lý đồng thời.
D. Phù hợp nhất cho các cột khóa chính có giá trị duy nhất.
Đáp án: A, B, C
Giải thích: Bitmap index không phù hợp cho khóa chính vì khóa chính có miền giá trị rất rộng (high cardinality), tạo bitmap sẽ cực kỳ tốn bảng bit (D sai). A, B, C phản ánh đúng đặc tính của Bitmap Index.

---

### III. ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 91 ĐẾN 100

Câu 91. Tốc độ truy xuất của đĩa từ chậm hơn RAM vì đĩa là thiết bị quay _____ để di chuyển đầu đọc vật lý đến đúng cung từ.
Đáp án: cơ khí
Giải thích: Chuyển động cơ học vật lý của đĩa từ là nguyên nhân chính gây trễ I/O dữ liệu.

Câu 92. Trong cây B+ Tree, các nút lá liên kết với nhau bằng danh sách liên kết giúp tăng tốc độ tìm kiếm _____ mà không cần duyệt lại cây.
Đáp án: khoảng
Giải thích: Danh sách liên kết ngang giữa các nút lá hỗ trợ duyệt khoảng (range search) cực kỳ tối ưu.

Câu 93. Khác với B+ Tree, chỉ mục kiểu _____ không hỗ trợ các toán tử so sánh lớn hơn hoặc nhỏ hơn vì nó phân bố ngẫu nhiên khóa vào các bucket.
Đáp án: HASH
Giải thích: HASH index chỉ dùng cho so sánh bằng (=) vì băm làm mất tính thứ tự tự nhiên của khóa.

Câu 94. Chỉ mục thưa bắt buộc yêu cầu dữ liệu gốc phải sắp xếp vì mỗi khối dữ liệu chỉ có tối đa một _____ trong chỉ mục trỏ tới.
Đáp án: con trỏ
Giải thích: Mỗi block dữ liệu chỉ có 1 con trỏ chỉ mục đại diện nên dữ liệu bắt buộc phải sắp xếp để phân vùng.

Câu 95. Do dữ liệu vật lý trên đĩa chỉ có thể sắp xếp theo một thứ tự duy nhất, mỗi bảng chỉ có tối đa một chỉ mục _____.
Đáp án: gom cụm
Giải thích: Clustered Index (Chỉ mục gom cụm) quyết định thứ tự vật lý đĩa nên chỉ có duy nhất 1.

Câu 96. Chỉ mục không gom cụm (Non-clustered Index) luôn luôn phải là chỉ mục _____ vì thứ tự vật lý đĩa không trùng khớp thứ tự khóa.
Đáp án: dày
Giải thích: Do không gom cụm, nó bắt buộc phải trỏ đến từng dòng dữ liệu riêng biệt $\rightarrow$ luôn là chỉ mục dày (dense).

Câu 97. Bitmap Index thích hợp cho các thuộc tính có miền giá trị nhỏ, hay còn gọi là có độ chọn lọc _____ (low cardinality).
Đáp án: thấp
Giải thích: Miền giá trị nhỏ (low cardinality) như giới tính, quốc tịch là môi trường hoạt động tốt nhất của Bitmap index.

Câu 98. Trong B+ Tree, chiều cao của cây luôn thấp vì mỗi nút có bậc rất lớn, cho phép chứa rất nhiều khóa-con trỏ trong cùng một _____ đĩa.
Đáp án: block
Giải thích: Một block đĩa (hoặc page) chứa được nhiều khóa và con trỏ con giúp cây rẽ nhiều nhánh và giảm chiều cao tối đa.

Câu 99. Khi ta thực hiện câu lệnh UPDATE trên cột có chỉ mục, hệ thống phải cập nhật dữ liệu bảng chính và đồng thời _____ cấu trúc cây chỉ mục tương ứng.
Đáp án: cập nhật
Giải thích: Cập nhật dữ liệu bảng bắt buộc phải cập nhật lại cấu trúc chỉ mục tương ứng để tránh lỗi không đồng bộ.

Câu 100. Chỉ mục _____ (Sparse Index) có dung lượng cực nhỏ, giúp tiết kiệm bộ nhớ RAM tối đa khi nạp chỉ mục từ đĩa.
Đáp án: thưa
Giải thích: Chỉ mục thưa (Sparse index) có kích thước rất bé do số lượng phần tử ít, giúp tiết kiệm RAM đệm tối đa.
