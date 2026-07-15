# SLIDE 12 – TRANSACTION MANAGEMENT (PART 1)
# NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM – 200 CÂU

> **Môn học:** Cơ sở dữ liệu (Database)
> **Chủ đề:** Transaction Management – Part 1
> **Nội dung:** Transaction, ACID Properties, Transaction States, Concurrent Control, Lock, Isolation Levels
> **Tổng số câu:** 200

---

## ĐỢT 1 – MỨC ĐỘ NHẬN BIẾT (Câu 1 – 50)

*Mục tiêu: Kiểm tra khả năng ghi nhớ, nhận diện các khái niệm cơ bản về Transaction Management.*

---

### PHẦN A – CÂU HỎI 1 ĐÁP ÁN ĐÚNG (Câu 1 – 30)

**Câu 1.** Transaction (giao dịch) trong cơ sở dữ liệu là gì?
A. Một câu lệnh SQL duy nhất
B. Một chuỗi các thao tác đọc và ghi trên các mục dữ liệu, hoạt động như một đơn vị công việc logic
C. Một chương trình ứng dụng hoàn chỉnh
D. Một bảng trong cơ sở dữ liệu
*   **Đáp án:** B
*   **Giải thích:** Theo định nghĩa trên slide, Transaction là "a sequence of read and write operations on data items that logically functions as one unit of work" – tức là một chuỗi các thao tác đọc/ghi hoạt động như một đơn vị công việc logic.

**Câu 2.** ACID là viết tắt của những thuộc tính nào?
A. Atomicity, Consistency, Isolation, Durability
B. Atomicity, Concurrency, Isolation, Durability
C. Atomicity, Consistency, Integration, Durability
D. Authentication, Consistency, Isolation, Durability
*   **Đáp án:** A
*   **Giải thích:** ACID là viết tắt của 4 thuộc tính: Atomicity (tính nguyên tử), Consistency (tính nhất quán), Isolation (tính cô lập), Durability (tính bền vững).

**Câu 3.** Thuộc tính Atomicity đảm bảo điều gì?
A. Dữ liệu luôn nhất quán trước và sau giao dịch
B. Hoặc tất cả các thao tác trong giao dịch được thực hiện, hoặc không thao tác nào được thực hiện
C. Các giao dịch được cô lập với nhau
D. Dữ liệu được lưu trữ vĩnh viễn sau khi giao dịch hoàn tất
*   **Đáp án:** B
*   **Giải thích:** Atomicity đảm bảo "either all of the tasks of a transaction are performed or none of them are" – tức là tính "tất cả hoặc không có gì" (all-or-nothing).

**Câu 4.** Thuộc tính nào trong ACID đảm bảo cơ sở dữ liệu duy trì trạng thái nhất quán trước và sau giao dịch?
A. Atomicity
B. Consistency
C. Isolation
D. Durability
*   **Đáp án:** B
*   **Giải thích:** Consistency "ensures that the DB remains in a consistent state before and after transaction" – đảm bảo CSDL duy trì trạng thái nhất quán.

**Câu 5.** Thuộc tính Isolation có nghĩa là gì?
A. Giao dịch phải được thực hiện tuần tự
B. Các thao tác trong giao dịch phải xuất hiện cô lập với tất cả các thao tác khác
C. Dữ liệu phải được mã hóa
D. Giao dịch không thể bị rollback
*   **Đáp án:** B
*   **Giải thích:** Isolation là "ability of the application to make operations in a transaction appear isolated from all other operations" – khả năng làm cho các thao tác trong giao dịch xuất hiện cô lập với mọi thao tác khác.

**Câu 6.** Thuộc tính Durability đảm bảo điều gì?
A. Giao dịch luôn thành công
B. Một khi người dùng được thông báo thành công, giao dịch sẽ tồn tại vĩnh viễn
C. Dữ liệu được sao lưu mỗi ngày
D. Giao dịch không bao giờ thất bại
*   **Đáp án:** B
*   **Giải thích:** Durability đảm bảo "once the user has been notified of success, the transaction will persist" – giao dịch sẽ tồn tại bền vững sau khi thông báo thành công.

**Câu 7.** Trạng thái đầu tiên của một giao dịch khi bắt đầu thực thi là gì?
A. Partially Committed
B. Committed
C. Active
D. Aborted
*   **Đáp án:** C
*   **Giải thích:** Theo sơ đồ trạng thái trên slide: Active → Partially Committed → Committed / Failed → Aborted. Trạng thái đầu tiên luôn là Active.

**Câu 8.** Lệnh nào dùng để bắt đầu một giao dịch?
A. Commit()
B. Begin Trans
C. Abort()
D. Rollback()
*   **Đáp án:** B
*   **Giải thích:** Theo slide, "Begin Trans" là lệnh dùng để bắt đầu một giao dịch mới.

**Câu 9.** Lệnh Commit() có chức năng gì?
A. Hủy bỏ giao dịch
B. Lưu tạm thời kết quả giao dịch
C. Xác nhận và lưu vĩnh viễn các thay đổi của giao dịch
D. Quay lại điểm lưu trước đó
*   **Đáp án:** C
*   **Giải thích:** Commit() xác nhận giao dịch hoàn tất thành công, các thay đổi được lưu vĩnh viễn vào CSDL.

**Câu 10.** Lệnh Abort() có chức năng gì?
A. Lưu vĩnh viễn các thay đổi
B. Hủy bỏ toàn bộ giao dịch
C. Tạo điểm lưu (savepoint)
D. Bắt đầu giao dịch mới
*   **Đáp án:** B
*   **Giải thích:** Abort() hủy bỏ toàn bộ giao dịch, hoàn tác mọi thay đổi đã thực hiện trong giao dịch đó.

**Câu 11.** Shared Lock (LS) cho phép thực hiện thao tác nào?
A. Chỉ đọc (read), không được ghi (write)
B. Chỉ ghi (write), không được đọc (read)
C. Cả đọc và ghi
D. Không được đọc cũng không được ghi
*   **Đáp án:** A
*   **Giải thích:** Theo slide, Shared Lock (LS) là "readable but can not write" – chỉ được đọc, không được ghi.

**Câu 12.** Exclusive Lock (LX) cho phép thực hiện thao tác nào?
A. Chỉ đọc
B. Chỉ ghi
C. Cả đọc và ghi
D. Không thao tác nào
*   **Đáp án:** C
*   **Giải thích:** Theo slide, Exclusive Lock (LX) cho phép "read and write" – cả đọc và ghi.

**Câu 13.** UN(D) trong cơ chế khóa (lock) có nghĩa là gì?
A. Đặt khóa chia sẻ trên mục dữ liệu D
B. Đặt khóa độc quyền trên mục dữ liệu D
C. Mở khóa (unlock) mục dữ liệu D
D. Xóa mục dữ liệu D
*   **Đáp án:** C
*   **Giải thích:** UN(D) là lệnh unlock – mở khóa trên mục dữ liệu D, cho phép các giao dịch khác truy cập.

**Câu 14.** Hai Shared Lock (LS) trên cùng một mục dữ liệu có tương thích (compatible) với nhau không?
A. Có (True)
B. Không (False)
C. Tùy thuộc vào giao dịch
D. Chỉ khi giao dịch cùng người dùng
*   **Đáp án:** A
*   **Giải thích:** Theo bảng tương thích trên slide: LS + LS = true. Hai Shared Lock hoàn toàn tương thích vì cả hai đều chỉ đọc.

**Câu 15.** Shared Lock (LS) và Exclusive Lock (LX) trên cùng một mục dữ liệu có tương thích không?
A. Có
B. Không
C. Chỉ khi LS đặt trước
D. Chỉ khi LX đặt trước
*   **Đáp án:** B
*   **Giải thích:** Theo bảng tương thích trên slide: LS + LX = false. Shared Lock và Exclusive Lock không tương thích vì LX cần quyền ghi độc quyền.

**Câu 16.** Hai Exclusive Lock (LX) trên cùng một mục dữ liệu có tương thích không?
A. Có
B. Không
C. Chỉ khi cùng giao dịch
D. Chỉ khi mục dữ liệu chưa bị thay đổi
*   **Đáp án:** B
*   **Giải thích:** Theo bảng tương thích trên slide: LX + LX = false. Hai Exclusive Lock hoàn toàn không tương thích vì cả hai đều yêu cầu quyền ghi độc quyền.

**Câu 17.** Serial Schedule (lịch tuần tự) là gì?
A. Lịch trong đó các giao dịch được thực hiện song song
B. Lịch trong đó các giao dịch được thực hiện lần lượt, hết giao dịch này mới đến giao dịch khác
C. Lịch trong đó các thao tác được sắp xếp ngẫu nhiên
D. Lịch trong đó chỉ có một giao dịch duy nhất
*   **Đáp án:** B
*   **Giải thích:** Serial Schedule là lịch tuần tự, trong đó các giao dịch được thực hiện lần lượt, không xen kẽ – hết giao dịch này mới bắt đầu giao dịch khác.

**Câu 18.** Mức cô lập (Isolation Level) thấp nhất là gì?
A. Read Committed
B. Read Uncommitted
C. Repeatable Read
D. Serializable
*   **Đáp án:** B
*   **Giải thích:** Read Uncommitted là mức cô lập thấp nhất, cho phép đọc dữ liệu chưa được commit (dirty read).

**Câu 19.** Mức cô lập (Isolation Level) cao nhất là gì?
A. Read Committed
B. Read Uncommitted
C. Repeatable Read
D. Serializable
*   **Đáp án:** D
*   **Giải thích:** Serializable là mức cô lập cao nhất, sử dụng table locking hoặc index locking để tránh phantom reads.

**Câu 20.** Ở mức Read Uncommitted, khóa nào được giữ trong suốt thời gian giao dịch?
A. Shared Lock cho read
B. Exclusive Lock cho write
C. Cả Shared Lock và Exclusive Lock
D. Không có khóa nào
*   **Đáp án:** B
*   **Giải thích:** Theo slide, ở mức Read Uncommitted: "Exclusive locks for write held for duration, no locks for read" – Exclusive Lock cho write được giữ trong suốt giao dịch, không dùng khóa cho read.

**Câu 21.** Ở mức Read Committed, Shared Lock được giải phóng khi nào?
A. Khi giao dịch kết thúc
B. Ngay khi thao tác đọc kết thúc
C. Khi có lệnh Commit
D. Không bao giờ giải phóng
*   **Đáp án:** B
*   **Giải thích:** Theo slide, ở mức Read Committed: "Shared locks released as soon as read terminates" – Shared Lock được giải phóng ngay khi thao tác đọc kết thúc.

**Câu 22.** Mức cô lập Repeatable Read sử dụng kỹ thuật gì?
A. Table locking
B. Index locking
C. Strict Two-Phase Locking
D. No locking
*   **Đáp án:** C
*   **Giải thích:** Theo slide, Repeatable Read sử dụng "Strict two phase locking" – khóa hai pha nghiêm ngặt.

**Câu 23.** Mức cô lập Serializable sử dụng kỹ thuật gì để tránh phantom?
A. Shared Lock
B. Exclusive Lock
C. Table locking hoặc Index locking
D. Strict Two-Phase Locking
*   **Đáp án:** C
*   **Giải thích:** Theo slide, Serializable dùng "Table locking or index locking to avoid phantoms" – khóa bảng hoặc khóa chỉ mục để tránh phantom.

**Câu 24.** Savepoint trong giao dịch có chức năng gì?
A. Kết thúc giao dịch
B. Đánh dấu một điểm lưu tạm thời trong giao dịch để có thể quay lui về
C. Bắt đầu giao dịch mới
D. Xóa dữ liệu trong giao dịch
*   **Đáp án:** B
*   **Giải thích:** Savepoint Save() đánh dấu một điểm lưu tạm thời trong giao dịch, cho phép Rollback(savepoint) quay lui về điểm đó thay vì hủy toàn bộ giao dịch.

**Câu 25.** Khi Rollback(savepoint) với savepoint = 0, điều gì xảy ra?
A. Quay về savepoint đầu tiên
B. Tương đương với lệnh Abort() – hủy toàn bộ giao dịch
C. Không có tác dụng gì
D. Quay về savepoint cuối cùng
*   **Đáp án:** B
*   **Giải thích:** Theo slide, "Rollback(savepoint) (savepoint=0 → Abort)" – khi savepoint = 0, lệnh Rollback tương đương với Abort, hủy toàn bộ giao dịch.

**Câu 26.** Mục tiêu của Concurrent Control (điều khiển đồng thời) là gì?
A. Tăng tốc độ xử lý bằng cách bỏ qua kiểm tra dữ liệu
B. Các giao dịch thực hiện đồng thời mà không vi phạm tính toàn vẹn dữ liệu
C. Chỉ cho phép một giao dịch tại một thời điểm
D. Xóa các giao dịch trùng lặp
*   **Đáp án:** B
*   **Giải thích:** Theo slide, mục tiêu của Concurrent Control là "transactions performed concurrently without violating data integrity" – thực hiện giao dịch đồng thời mà không vi phạm toàn vẹn dữ liệu.

**Câu 27.** Schedule (lịch biểu) trong quản lý giao dịch là gì?
A. Bảng thời gian thực hiện backup
B. Sắp xếp tuyến tính (linear ordering) các hành động của các giao dịch
C. Danh sách các giao dịch đang chờ
D. Bảng phân quyền người dùng
*   **Đáp án:** B
*   **Giải thích:** Theo slide, Schedule là "linear ordering of actions" – sắp xếp tuyến tính các hành động/thao tác của các giao dịch.

**Câu 28.** Giao dịch có thể chuyển từ trạng thái Active sang trạng thái nào?
A. Committed
B. Aborted
C. Partially Committed
D. Failed
*   **Đáp án:** C
*   **Giải thích:** Theo sơ đồ trạng thái: Active → Partially Committed. Giao dịch phải qua Partially Committed trước khi Committed hoặc Failed.

**Câu 29.** Transaction đảm bảo điều gì cho cơ sở dữ liệu?
A. Tốc độ truy vấn nhanh
B. Tính toàn vẹn và chính xác của dữ liệu (data integrity and correctness)
C. Dung lượng lưu trữ tối ưu
D. Giao diện người dùng thân thiện
*   **Đáp án:** B
*   **Giải thích:** Theo slide, Transaction đảm bảo "data integrity and correctness" – tính toàn vẹn và chính xác của dữ liệu.

**Câu 30.** Serializable Schedule là gì?
A. Lịch trong đó các giao dịch chạy tuần tự
B. Lịch mà kết quả tương đương với một lịch tuần tự nào đó
C. Lịch trong đó chỉ có thao tác đọc
D. Lịch trong đó không dùng khóa
*   **Đáp án:** B
*   **Giải thích:** Serializable Schedule là lịch mà kết quả thực thi tương đương (equivalent) với một Serial Schedule nào đó, đảm bảo tính đúng đắn khi thực hiện đồng thời.

---

### PHẦN B – CÂU HỎI NHIỀU ĐÁP ÁN ĐÚNG (Câu 31 – 40)

**Câu 31.** Những thuộc tính nào thuộc nhóm ACID? *(Chọn 4 đáp án đúng)*
A. Atomicity
B. Consistency
C. Concurrency
D. Isolation
E. Durability
*   **Đáp án:** A, B, D, E
*   **Giải thích:** ACID gồm: Atomicity (tính nguyên tử), Consistency (tính nhất quán), Isolation (tính cô lập), Durability (tính bền vững). Concurrency không thuộc ACID.

**Câu 32.** Các trạng thái nào có trong vòng đời của một giao dịch? *(Chọn 4 đáp án đúng)*
A. Active
B. Partially Committed
C. Waiting
D. Committed
E. Aborted
*   **Đáp án:** A, B, D, E
*   **Giải thích:** Theo slide, các trạng thái gồm: Active → Partially Committed → Committed / Failed → Aborted. Waiting không phải trạng thái trong sơ đồ trạng thái giao dịch.

**Câu 33.** Các lệnh nào thuộc Transaction Management Interface? *(Chọn 4 đáp án đúng)*
A. Begin Trans
B. Commit()
C. Abort()
D. SELECT
E. Rollback(savepoint)
*   **Đáp án:** A, B, C, E
*   **Giải thích:** Theo slide, Transaction Management Interface gồm: Begin Trans, Commit(), Abort(), Savepoint Save(), Rollback(savepoint). SELECT là lệnh SQL thông thường, không thuộc interface quản lý giao dịch.

**Câu 34.** Những loại khóa nào được đề cập trong slide? *(Chọn 2 đáp án đúng)*
A. Shared Lock (LS)
B. Exclusive Lock (LX)
C. Intent Lock
D. Row Lock
E. Schema Lock
*   **Đáp án:** A, B
*   **Giải thích:** Slide chỉ đề cập hai loại khóa: Shared Lock (LS) – khóa chia sẻ và Exclusive Lock (LX) – khóa độc quyền.

**Câu 35.** Thuộc tính ACID phục vụ cho những mục đích nào? *(Chọn 2 đáp án đúng)*
A. Điều khiển đồng thời (Concurrence Control)
B. Phục hồi dữ liệu (Recovery)
C. Tối ưu hóa truy vấn (Query Optimization)
D. Thiết kế giao diện (Interface Design)
*   **Đáp án:** A, B
*   **Giải thích:** Theo quiz trên slide, ACID properties phục vụ cho cả Concurrence Control và Recovery.

**Câu 36.** Các mức cô lập (Isolation Level) nào được liệt kê trong slide? *(Chọn 4 đáp án đúng)*
A. Read Uncommitted
B. Read Committed
C. Snapshot Isolation
D. Repeatable Read
E. Serializable
*   **Đáp án:** A, B, D, E
*   **Giải thích:** Slide liệt kê 4 mức cô lập: Read Uncommitted, Read Committed, Repeatable Read, Serializable. Snapshot Isolation không được đề cập.

**Câu 37.** Transaction có thể bao gồm những thành phần nào? *(Chọn 2 đáp án đúng)*
A. Một chuỗi các câu truy vấn SQL (sequence of SQL queries)
B. Một chương trình (a program)
C. Một bảng dữ liệu
D. Một stored procedure duy nhất
*   **Đáp án:** A, B
*   **Giải thích:** Theo quiz trên slide, Transaction có thể là "a sequence of SQL queries" hoặc "a program" hoặc cả hai (Both).

**Câu 38.** Với Shared Lock (LS), những phát biểu nào đúng? *(Chọn 2 đáp án đúng)*
A. Cho phép đọc dữ liệu
B. Không cho phép ghi dữ liệu
C. Cho phép cả đọc và ghi
D. Không tương thích với Shared Lock khác
*   **Đáp án:** A, B
*   **Giải thích:** Shared Lock cho phép đọc (readable) nhưng không cho phép ghi (can not write), và tương thích với Shared Lock khác (LS + LS = true).

**Câu 39.** Các kỹ thuật nào được sử dụng ở mức Serializable để tránh phantom? *(Chọn 2 đáp án đúng)*
A. Table locking (khóa bảng)
B. Index locking (khóa chỉ mục)
C. Row locking (khóa dòng)
D. Page locking (khóa trang)
*   **Đáp án:** A, B
*   **Giải thích:** Theo slide, Serializable sử dụng "Table locking or index locking to avoid phantoms" – khóa bảng hoặc khóa chỉ mục.

**Câu 40.** Khi một giao dịch ở trạng thái Partially Committed, nó có thể chuyển sang trạng thái nào? *(Chọn 2 đáp án đúng)*
A. Committed
B. Failed
C. Active
D. Aborted
*   **Đáp án:** A, B
*   **Giải thích:** Từ Partially Committed, giao dịch có thể chuyển sang Committed (nếu thành công) hoặc Failed (nếu xảy ra lỗi).

---

### PHẦN C – CÂU HỎI ĐÚNG/SAI (Câu 41 – 50)

**Câu 41.** Transaction là một chuỗi các thao tác đọc và ghi trên các mục dữ liệu, hoạt động như một đơn vị công việc logic.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Đây chính là định nghĩa gốc từ slide: "A sequence of read and write operations on data items that logically functions as one unit of work."

**Câu 42.** Thuộc tính Atomicity đảm bảo rằng cơ sở dữ liệu luôn nhất quán trước và sau giao dịch.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Đó là thuộc tính Consistency, không phải Atomicity. Atomicity đảm bảo "all or nothing" – tất cả hoặc không có gì.

**Câu 43.** Exclusive Lock (LX) chỉ cho phép thao tác ghi, không cho phép đọc.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Exclusive Lock cho phép cả đọc và ghi ("read and write"), không phải chỉ ghi.

**Câu 44.** Hai Shared Lock (LS) trên cùng một mục dữ liệu là tương thích (compatible) với nhau.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Theo bảng tương thích: LS + LS = true. Vì cả hai đều chỉ đọc nên không xung đột.

**Câu 45.** Read Uncommitted là mức cô lập cao nhất trong các mức Isolation Level.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Read Uncommitted là mức cô lập THẤP nhất. Serializable mới là mức cô lập cao nhất.

**Câu 46.** Lệnh Rollback(0) tương đương với lệnh Abort().
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Theo slide: "Rollback(savepoint) (savepoint=0 → Abort)" – Rollback với savepoint = 0 tương đương Abort.

**Câu 47.** Trạng thái đầu tiên mà mọi giao dịch đều phải có là Active.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Theo quiz trên slide và sơ đồ trạng thái, trạng thái đầu tiên bắt buộc là Active. Mọi giao dịch đều bắt đầu ở Active.

**Câu 48.** Isolation Level (mức cô lập) và Isolation Property (thuộc tính cô lập) là cùng một khái niệm.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Theo quiz trên slide, Isolation Level và Isolation Property là hai khái niệm khác nhau. Isolation Property là thuộc tính ACID, còn Isolation Level là các cấp độ cô lập cụ thể mà hệ thống hỗ trợ.

**Câu 49.** Ở mức Read Uncommitted, không sử dụng khóa cho thao tác đọc (read).
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Theo slide: "no locks for read" – không dùng khóa cho thao tác đọc ở mức Read Uncommitted.

**Câu 50.** Serializable Schedule là lịch trong đó các giao dịch phải được thực hiện tuần tự.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Serializable Schedule không yêu cầu thực hiện tuần tự, mà chỉ yêu cầu kết quả tương đương với một Serial Schedule nào đó. Các giao dịch vẫn có thể xen kẽ nhưng kết quả phải giống như thực hiện tuần tự.

---

## ĐỢT 2 – MỨC ĐỘ THÔNG HIỂU (Câu 51 – 100)

*Mục tiêu: Kiểm tra khả năng hiểu, giải thích, so sánh các khái niệm về Transaction Management.*

---

### PHẦN A – CÂU HỎI 1 ĐÁP ÁN ĐÚNG (Câu 51 – 80)

**Câu 51.** Khi chuyển 500 USD từ tài khoản A sang tài khoản B, hệ thống crash sau khi trừ A nhưng chưa cộng B. Thuộc tính ACID nào đảm bảo giao dịch sẽ được rollback?
A. Consistency
B. Isolation
C. Atomicity
D. Durability
*   **Đáp án:** C
*   **Giải thích:** Đây là ví dụ minh họa Atomicity trên slide: "chuyển 500 USD từ A sang B, nếu crash sau khi trừ A mà chưa cộng B → rollback." Atomicity đảm bảo all-or-nothing.

**Câu 52.** Nếu trước giao dịch A + B = 1000 (hằng số), sau giao dịch A + B vẫn phải bằng 1000. Đây là minh họa cho thuộc tính nào?
A. Atomicity
B. Consistency
C. Isolation
D. Durability
*   **Đáp án:** B
*   **Giải thích:** Theo slide, ví dụ A + B = C (hằng số) là minh họa cho Consistency – CSDL phải nhất quán trước và sau giao dịch.

**Câu 53.** Giao dịch T' không được đọc giá trị trung gian mà giao dịch T đang sửa đổi. Đây là minh họa cho thuộc tính nào?
A. Atomicity
B. Consistency
C. Isolation
D. Durability
*   **Đáp án:** C
*   **Giải thích:** Theo slide: "T' không được đọc giá trị trung gian của T" – đây là minh họa cho Isolation, đảm bảo các giao dịch cô lập với nhau.

**Câu 54.** Tại sao cần Concurrent Control thay vì chỉ thực hiện giao dịch tuần tự?
A. Vì lịch tuần tự luôn cho kết quả sai
B. Vì thực hiện tuần tự sẽ rất chậm khi có nhiều giao dịch đồng thời
C. Vì CSDL không hỗ trợ thực hiện tuần tự
D. Vì lệnh Begin Trans yêu cầu song song
*   **Đáp án:** B
*   **Giải thích:** Thực hiện tuần tự đảm bảo đúng nhưng hiệu suất rất kém. Concurrent Control cho phép nhiều giao dịch chạy đồng thời mà vẫn đảm bảo tính toàn vẹn dữ liệu.

**Câu 55.** Sự khác biệt chính giữa Serial Schedule và Serializable Schedule là gì?
A. Serial Schedule nhanh hơn Serializable Schedule
B. Serial Schedule thực hiện các giao dịch lần lượt, còn Serializable Schedule cho phép xen kẽ nhưng kết quả tương đương serial
C. Serializable Schedule không dùng khóa
D. Serial Schedule cho phép xen kẽ giao dịch
*   **Đáp án:** B
*   **Giải thích:** Serial Schedule thực hiện giao dịch lần lượt (không xen kẽ). Serializable Schedule cho phép các giao dịch xen kẽ nhưng đảm bảo kết quả tương đương với một lịch tuần tự nào đó.

**Câu 56.** Vì sao Shared Lock (LS) + Shared Lock (LS) tương thích nhưng Shared Lock (LS) + Exclusive Lock (LX) không tương thích?
A. Vì LS nhanh hơn LX
B. Vì hai thao tác đọc không xung đột, nhưng đọc và ghi có thể gây xung đột
C. Vì LS được ưu tiên hơn LX
D. Vì LX chỉ dùng cho admin
*   **Đáp án:** B
*   **Giải thích:** Hai thao tác đọc (LS + LS) không xung đột vì không thay đổi dữ liệu. Nhưng khi một giao dịch muốn ghi (LX), nó xung đột với bất kỳ khóa nào khác vì cần quyền độc quyền.

**Câu 57.** Trong ví dụ chuyển tiền, nếu thuộc tính Durability được đảm bảo, điều gì xảy ra sau khi hệ thống thông báo giao dịch thành công?
A. Giao dịch có thể bị mất nếu hệ thống crash
B. Giao dịch được lưu vĩnh viễn, không bị mất ngay cả khi hệ thống crash
C. Giao dịch cần được xác nhận lại bởi người dùng
D. Giao dịch sẽ được thực hiện lại từ đầu
*   **Đáp án:** B
*   **Giải thích:** Durability đảm bảo "once the user has been notified of success, the transaction will persist" – giao dịch tồn tại vĩnh viễn sau khi thông báo thành công.

**Câu 58.** Giao dịch ở trạng thái Partially Committed có nghĩa là gì?
A. Giao dịch đã hoàn tất hoàn toàn
B. Giao dịch đã thực hiện xong thao tác cuối cùng nhưng chưa được ghi vĩnh viễn
C. Giao dịch đang chạy giữa chừng
D. Giao dịch đã bị hủy
*   **Đáp án:** B
*   **Giải thích:** Partially Committed nghĩa là giao dịch đã hoàn thành thao tác cuối cùng nhưng chưa được commit vĩnh viễn. Từ đây có thể chuyển sang Committed hoặc Failed.

**Câu 59.** Sự khác biệt giữa trạng thái Failed và Aborted là gì?
A. Failed và Aborted là cùng một trạng thái
B. Failed là khi giao dịch gặp lỗi, Aborted là khi giao dịch đã bị hoàn tác (rollback) xong
C. Failed xảy ra trước Active, Aborted xảy ra sau Committed
D. Không có sự khác biệt
*   **Đáp án:** B
*   **Giải thích:** Failed là trạng thái khi giao dịch gặp lỗi và không thể tiếp tục. Aborted là trạng thái sau khi các thay đổi đã được hoàn tác hoàn toàn. Thứ tự: Failed → Aborted.

**Câu 60.** Tại sao Savepoint hữu ích trong quản lý giao dịch?
A. Vì nó tự động commit giao dịch
B. Vì nó cho phép rollback về một điểm trung gian mà không cần hủy toàn bộ giao dịch
C. Vì nó tăng tốc độ xử lý
D. Vì nó thay thế lệnh Begin Trans
*   **Đáp án:** B
*   **Giải thích:** Savepoint cho phép đánh dấu điểm trung gian trong giao dịch. Khi cần, có thể Rollback(savepoint) để quay về điểm đó mà không phải hủy toàn bộ giao dịch.

**Câu 61.** Ở mức Read Uncommitted, tại sao không dùng khóa cho thao tác đọc?
A. Vì thao tác đọc không cần thiết
B. Vì cho phép đọc dữ liệu chưa commit (dirty read) để tăng hiệu suất
C. Vì không có thao tác đọc ở mức này
D. Vì Exclusive Lock đã bảo vệ đủ
*   **Đáp án:** B
*   **Giải thích:** Read Uncommitted là mức cô lập thấp nhất, chấp nhận dirty read (đọc dữ liệu chưa commit) để đổi lấy hiệu suất cao hơn. Do đó không cần khóa cho đọc.

**Câu 62.** Mức cô lập Read Committed giải quyết được vấn đề gì so với Read Uncommitted?
A. Phantom reads
B. Non-repeatable reads
C. Dirty reads
D. Deadlock
*   **Đáp án:** C
*   **Giải thích:** Read Committed yêu cầu Shared Lock cho đọc (dù giải phóng ngay khi đọc xong), nên ngăn chặn dirty read – không đọc được dữ liệu chưa commit.

**Câu 63.** Tại sao mức Repeatable Read sử dụng Strict Two-Phase Locking?
A. Để cho phép dirty read
B. Để đảm bảo rằng dữ liệu đã đọc không bị thay đổi bởi giao dịch khác trong suốt giao dịch hiện tại
C. Để tăng tốc độ ghi
D. Để giảm bộ nhớ sử dụng
*   **Đáp án:** B
*   **Giải thích:** Strict Two-Phase Locking giữ tất cả các khóa cho đến khi giao dịch kết thúc, đảm bảo dữ liệu đã đọc không bị thay đổi bởi giao dịch khác (repeatable read).

**Câu 64.** Phantom là gì trong ngữ cảnh Isolation Level?
A. Dữ liệu bị mất sau khi commit
B. Hiện tượng xuất hiện hoặc biến mất các hàng dữ liệu giữa hai lần đọc trong cùng một giao dịch
C. Khóa bị mất đột ngột
D. Giao dịch bị treo
*   **Đáp án:** B
*   **Giải thích:** Phantom xảy ra khi một giao dịch thực hiện cùng một truy vấn hai lần nhưng nhận được tập kết quả khác nhau do giao dịch khác thêm/xóa hàng. Mức Serializable dùng table/index locking để tránh vấn đề này.

**Câu 65.** Khi giao dịch T1 giữ Shared Lock trên mục dữ liệu X, giao dịch T2 muốn đặt Exclusive Lock trên X. Điều gì xảy ra?
A. T2 được cấp LX ngay lập tức
B. T2 phải đợi cho đến khi T1 giải phóng LS
C. T1 tự động giải phóng LS
D. Cả T1 và T2 đều bị hủy
*   **Đáp án:** B
*   **Giải thích:** LS + LX = false (không tương thích). T2 phải đợi T1 giải phóng Shared Lock trước khi có thể đặt Exclusive Lock.

**Câu 66.** Thuộc tính ACID nào liên quan trực tiếp đến cơ chế Recovery (phục hồi)?
A. Isolation và Consistency
B. Atomicity và Durability
C. Chỉ Isolation
D. Chỉ Consistency
*   **Đáp án:** B
*   **Giải thích:** Atomicity (rollback khi thất bại) và Durability (đảm bảo dữ liệu tồn tại sau crash) là hai thuộc tính liên quan trực tiếp đến cơ chế Recovery.

**Câu 67.** Thuộc tính ACID nào liên quan trực tiếp đến Concurrence Control?
A. Atomicity và Durability
B. Isolation và Consistency
C. Chỉ Durability
D. Chỉ Atomicity
*   **Đáp án:** B
*   **Giải thích:** Isolation (đảm bảo giao dịch cô lập khi chạy đồng thời) và Consistency (duy trì tính nhất quán khi nhiều giao dịch chạy cùng lúc) liên quan trực tiếp đến Concurrence Control.

**Câu 68.** Nếu một hệ thống chỉ hỗ trợ Serial Schedule mà không hỗ trợ Serializable Schedule, hạn chế chính là gì?
A. Không đảm bảo tính đúng đắn
B. Hiệu suất rất kém vì các giao dịch phải chờ lần lượt
C. Không hỗ trợ khóa
D. Dữ liệu bị mất
*   **Đáp án:** B
*   **Giải thích:** Serial Schedule yêu cầu giao dịch chạy lần lượt nên hiệu suất rất kém khi có nhiều giao dịch đồng thời. Serializable Schedule cho phép xen kẽ để tăng hiệu suất.

**Câu 69.** Trong trường hợp nào giao dịch chuyển từ Partially Committed sang Failed?
A. Khi lệnh Commit được gọi thành công
B. Khi xảy ra lỗi trong quá trình ghi dữ liệu vĩnh viễn
C. Khi giao dịch bắt đầu
D. Khi người dùng yêu cầu rollback trước khi giao dịch bắt đầu
*   **Đáp án:** B
*   **Giải thích:** Từ Partially Committed, nếu xảy ra lỗi (ví dụ: lỗi disk, lỗi hệ thống) trong quá trình ghi dữ liệu vĩnh viễn, giao dịch chuyển sang Failed.

**Câu 70.** Nếu giao dịch T thực hiện Savepoint Save() tại điểm S1, sau đó tiếp tục thực hiện và gặp lỗi, Rollback(S1) sẽ làm gì?
A. Hủy toàn bộ giao dịch T
B. Quay lại trạng thái tại điểm S1, các thao tác sau S1 bị hoàn tác
C. Commit các thao tác trước S1
D. Bắt đầu giao dịch mới
*   **Đáp án:** B
*   **Giải thích:** Rollback(S1) hoàn tác tất cả các thao tác sau savepoint S1, đưa giao dịch về trạng thái tại điểm S1. Các thao tác trước S1 vẫn được giữ nguyên.

**Câu 71.** Tại sao Shared Lock được gọi là "Shared" (chia sẻ)?
A. Vì nó chia sẻ dữ liệu với tất cả giao dịch không cần khóa
B. Vì nhiều giao dịch có thể đồng thời giữ Shared Lock trên cùng một mục dữ liệu
C. Vì nó chia sẻ quyền ghi cho nhiều giao dịch
D. Vì nó chia sẻ bộ nhớ giữa các giao dịch
*   **Đáp án:** B
*   **Giải thích:** Shared Lock tương thích với Shared Lock khác (LS + LS = true), nên nhiều giao dịch có thể đồng thời giữ LS trên cùng mục dữ liệu – vì vậy gọi là "chia sẻ."

**Câu 72.** Tại sao Exclusive Lock được gọi là "Exclusive" (độc quyền)?
A. Vì nó chỉ dành cho quản trị viên
B. Vì khi một giao dịch giữ LX, không giao dịch nào khác có thể đặt bất kỳ loại khóa nào trên mục dữ liệu đó
C. Vì nó nhanh hơn Shared Lock
D. Vì nó chỉ dùng cho thao tác ghi
*   **Đáp án:** B
*   **Giải thích:** Exclusive Lock không tương thích với bất kỳ loại khóa nào khác (LX + LS = false, LX + LX = false), nên chỉ một giao dịch duy nhất có thể giữ LX – vì vậy gọi là "độc quyền."

**Câu 73.** So sánh mức Read Committed và Repeatable Read: điểm khác biệt chính là gì?
A. Read Committed giải phóng Shared Lock ngay khi đọc xong, Repeatable Read giữ đến khi giao dịch kết thúc
B. Read Committed không dùng khóa, Repeatable Read dùng khóa
C. Repeatable Read nhanh hơn Read Committed
D. Không có sự khác biệt
*   **Đáp án:** A
*   **Giải thích:** Ở Read Committed, Shared Lock được giải phóng ngay khi read terminates. Ở Repeatable Read (Strict 2PL), mọi khóa được giữ đến khi giao dịch kết thúc, đảm bảo dữ liệu đã đọc không bị thay đổi.

**Câu 74.** Giao dịch T1 đọc giá trị X, sau đó T2 sửa X và commit, rồi T1 đọc lại X và thấy giá trị khác. Đây là vấn đề gì?
A. Dirty read
B. Non-repeatable read
C. Phantom read
D. Lost update
*   **Đáp án:** B
*   **Giải thích:** Non-repeatable read xảy ra khi cùng một giao dịch đọc cùng một mục dữ liệu hai lần nhưng nhận giá trị khác nhau vì giao dịch khác đã sửa và commit giữa hai lần đọc.

**Câu 75.** Giao dịch T1 đọc giá trị X mà T2 đang sửa nhưng chưa commit. Sau đó T2 rollback. T1 đang sử dụng giá trị sai. Đây là vấn đề gì?
A. Non-repeatable read
B. Phantom read
C. Dirty read
D. Lost update
*   **Đáp án:** C
*   **Giải thích:** Dirty read xảy ra khi giao dịch đọc dữ liệu chưa commit của giao dịch khác. Nếu giao dịch kia rollback, dữ liệu đã đọc là không hợp lệ.

**Câu 76.** Trong sơ đồ trạng thái giao dịch, trạng thái nào đánh dấu giao dịch kết thúc thành công hoàn toàn?
A. Partially Committed
B. Committed
C. Active
D. Aborted
*   **Đáp án:** B
*   **Giải thích:** Committed đánh dấu giao dịch đã hoàn tất thành công và các thay đổi được lưu vĩnh viễn. Partially Committed mới chỉ là bước trung gian trước Committed.

**Câu 77.** Nếu một giao dịch chuyển từ Failed sang Aborted, điều gì đã xảy ra?
A. Giao dịch được commit
B. Các thay đổi đã thực hiện bởi giao dịch bị hoàn tác (undo) hoàn toàn
C. Giao dịch được khởi động lại
D. Dữ liệu bị xóa khỏi CSDL
*   **Đáp án:** B
*   **Giải thích:** Khi chuyển từ Failed sang Aborted, hệ thống thực hiện hoàn tác (undo/rollback) tất cả các thay đổi đã thực hiện, đưa CSDL về trạng thái trước khi giao dịch bắt đầu.

**Câu 78.** Mức cô lập nào giải quyết được tất cả các vấn đề: dirty read, non-repeatable read, và phantom read?
A. Read Uncommitted
B. Read Committed
C. Repeatable Read
D. Serializable
*   **Đáp án:** D
*   **Giải thích:** Serializable là mức cô lập cao nhất, sử dụng table/index locking để tránh phantom, đồng thời giải quyết cả dirty read và non-repeatable read.

**Câu 79.** Khái niệm "unit of work" (đơn vị công việc) trong định nghĩa Transaction có ý nghĩa gì?
A. Mỗi thao tác đọc/ghi là một đơn vị riêng biệt
B. Toàn bộ chuỗi thao tác được xem như một khối không thể chia nhỏ
C. Chỉ thao tác ghi mới tạo thành đơn vị
D. Đơn vị công việc chỉ áp dụng cho thao tác đọc
*   **Đáp án:** B
*   **Giải thích:** "Logically functions as one unit of work" nghĩa là toàn bộ chuỗi thao tác (đọc + ghi) được xem như một khối không thể chia nhỏ – hoặc thực hiện hết, hoặc không thực hiện gì.

**Câu 80.** Khi nào cần sử dụng Exclusive Lock (LX) thay vì Shared Lock (LS)?
A. Khi chỉ cần đọc dữ liệu
B. Khi cần ghi (cập nhật/thay đổi) dữ liệu
C. Khi dữ liệu không quan trọng
D. Khi giao dịch đang ở trạng thái Aborted
*   **Đáp án:** B
*   **Giải thích:** Exclusive Lock cho phép cả đọc và ghi, được sử dụng khi giao dịch cần sửa đổi dữ liệu. Shared Lock chỉ phù hợp khi chỉ cần đọc.

---

### PHẦN B – CÂU HỎI NHIỀU ĐÁP ÁN ĐÚNG (Câu 81 – 90)

**Câu 81.** Atomicity liên quan đến những tình huống nào? *(Chọn 2 đáp án đúng)*
A. Giao dịch thành công → tất cả thay đổi được lưu
B. Giao dịch thất bại → tất cả thay đổi bị hoàn tác
C. Dữ liệu được mã hóa tự động
D. Giao dịch chạy nhanh hơn
*   **Đáp án:** A, B
*   **Giải thích:** Atomicity = all-or-nothing: thành công → tất cả được lưu; thất bại → tất cả bị hoàn tác. Không liên quan đến mã hóa hay tốc độ.

**Câu 82.** Giao dịch có thể kết thúc ở những trạng thái cuối cùng nào? *(Chọn 2 đáp án đúng)*
A. Active
B. Committed
C. Partially Committed
D. Aborted
E. Failed
*   **Đáp án:** B, D
*   **Giải thích:** Các trạng thái kết thúc cuối cùng (terminal states) là Committed (thành công) và Aborted (thất bại và đã hoàn tác). Active, Partially Committed, Failed là các trạng thái trung gian.

**Câu 83.** Những phát biểu nào đúng về Consistency? *(Chọn 2 đáp án đúng)*
A. CSDL phải nhất quán trước khi giao dịch bắt đầu
B. CSDL phải nhất quán sau khi giao dịch kết thúc
C. CSDL có thể không nhất quán trong quá trình giao dịch thực thi
D. CSDL phải nhất quán tại mọi thời điểm, kể cả giữa giao dịch
*   **Đáp án:** A, B
*   **Giải thích:** Consistency đảm bảo CSDL nhất quán trước và sau giao dịch. Trong quá trình thực thi, CSDL có thể ở trạng thái không nhất quán tạm thời (nhờ Isolation che giấu điều này).

**Câu 84.** Những tổ hợp khóa nào KHÔNG tương thích trên cùng một mục dữ liệu? *(Chọn 2 đáp án đúng)*
A. LS + LS
B. LS + LX
C. LX + LX
D. LS + UN
*   **Đáp án:** B, C
*   **Giải thích:** Theo bảng tương thích: LS + LX = false và LX + LX = false. Chỉ LS + LS = true là tương thích.

**Câu 85.** Những vấn đề nào có thể xảy ra ở mức Read Uncommitted? *(Chọn 3 đáp án đúng)*
A. Dirty read
B. Non-repeatable read
C. Phantom read
D. Deadlock luôn xảy ra
*   **Đáp án:** A, B, C
*   **Giải thích:** Read Uncommitted là mức thấp nhất nên có thể gặp cả 3 vấn đề: dirty read, non-repeatable read, phantom read. Deadlock là vấn đề khác, không đặc trưng cho mức cô lập này.

**Câu 86.** Những phát biểu nào đúng về Savepoint? *(Chọn 2 đáp án đúng)*
A. Savepoint cho phép rollback một phần giao dịch
B. Rollback(savepoint=0) tương đương Abort
C. Savepoint tự động commit giao dịch
D. Savepoint chỉ dùng được một lần trong giao dịch
*   **Đáp án:** A, B
*   **Giải thích:** Savepoint cho phép rollback về điểm trung gian (rollback một phần). Khi savepoint = 0, Rollback tương đương Abort.

**Câu 87.** Thuộc tính Isolation đảm bảo những điều gì? *(Chọn 2 đáp án đúng)*
A. Các thao tác trong giao dịch xuất hiện cô lập với các thao tác khác
B. Giao dịch T' không được đọc giá trị trung gian của giao dịch T
C. Dữ liệu được lưu vĩnh viễn
D. Tất cả thao tác đều thực hiện hoặc không thao tác nào
*   **Đáp án:** A, B
*   **Giải thích:** Isolation đảm bảo (A) cô lập các thao tác và (B) ngăn đọc giá trị trung gian. (C) là Durability, (D) là Atomicity.

**Câu 88.** Mức cô lập nào sử dụng cơ chế khóa để ngăn phantom? *(Chọn 2 đáp án đúng)*
A. Table locking ở mức Serializable
B. Index locking ở mức Serializable
C. Row locking ở mức Read Committed
D. No locking ở mức Read Uncommitted
*   **Đáp án:** A, B
*   **Giải thích:** Theo slide, Serializable sử dụng "Table locking or index locking to avoid phantoms." Các mức khác không được thiết kế để ngăn phantom.

**Câu 89.** Những lệnh nào có thể kết thúc (terminate) một giao dịch? *(Chọn 2 đáp án đúng)*
A. Commit()
B. Abort()
C. Savepoint Save()
D. Begin Trans
*   **Đáp án:** A, B
*   **Giải thích:** Commit() kết thúc giao dịch thành công, Abort() kết thúc giao dịch bằng cách hủy bỏ. Savepoint và Begin Trans không kết thúc giao dịch.

**Câu 90.** Những phát biểu nào đúng về mức Read Committed? *(Chọn 2 đáp án đúng)*
A. Ngăn chặn dirty read
B. Shared Lock được giải phóng ngay khi thao tác đọc kết thúc
C. Ngăn chặn phantom read
D. Giữ tất cả khóa đến khi giao dịch kết thúc
*   **Đáp án:** A, B
*   **Giải thích:** Read Committed dùng Shared Lock cho đọc (ngăn dirty read) nhưng giải phóng ngay khi đọc xong (released as soon as read terminates), nên vẫn có thể gặp non-repeatable read và phantom.

---

### PHẦN C – CÂU HỎI ĐÚNG/SAI (Câu 91 – 100)

**Câu 91.** Consistency đảm bảo rằng nếu A + B = 1000 trước giao dịch, thì A + B = 1000 sau giao dịch.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Đây chính là ví dụ minh họa Consistency trên slide: A + B = C (hằng số) trước và sau giao dịch.

**Câu 92.** Atomicity cho phép một phần giao dịch được commit trong khi phần còn lại bị rollback.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Atomicity = all-or-nothing. Không cho phép commit một phần – hoặc tất cả hoặc không gì cả.

**Câu 93.** Serial Schedule luôn đảm bảo tính đúng đắn (correctness) của kết quả.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Serial Schedule thực hiện giao dịch tuần tự nên luôn đúng. Đây là chuẩn để đánh giá các Serializable Schedule.

**Câu 94.** Ở mức Read Uncommitted, Shared Lock không được sử dụng cho thao tác đọc.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Theo slide: "no locks for read" – ở mức Read Uncommitted, không dùng khóa cho thao tác đọc.

**Câu 95.** Giao dịch có thể chuyển trực tiếp từ Active sang Committed mà không qua Partially Committed.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Theo sơ đồ trạng thái: Active → Partially Committed → Committed. Giao dịch phải qua Partially Committed trước khi Committed.

**Câu 96.** Exclusive Lock (LX) tương thích với Shared Lock (LS) trên cùng mục dữ liệu.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Theo bảng tương thích: LS + LX = false. Chúng không tương thích.

**Câu 97.** Durability đảm bảo rằng giao dịch không bao giờ thất bại.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Durability không đảm bảo giao dịch không thất bại. Nó chỉ đảm bảo rằng một khi giao dịch đã commit thành công, kết quả sẽ tồn tại vĩnh viễn.

**Câu 98.** Repeatable Read sử dụng Strict Two-Phase Locking để ngăn non-repeatable read.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Theo slide, Repeatable Read sử dụng "Strict two phase locking" – giữ khóa đến khi giao dịch kết thúc, ngăn dữ liệu đã đọc bị thay đổi.

**Câu 99.** Mức Serializable có hiệu suất cao nhất trong các mức Isolation Level.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Serializable là mức cô lập cao nhất nên có hiệu suất THẤP nhất do yêu cầu khóa chặt chẽ nhất. Read Uncommitted có hiệu suất cao nhất.

**Câu 100.** Concurrent Control cho phép nhiều giao dịch chạy đồng thời mà vẫn đảm bảo tính toàn vẹn dữ liệu.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Đây chính là định nghĩa mục tiêu Concurrent Control từ slide: "transactions performed concurrently without violating data integrity."

---

## ĐỢT 3 – MỨC ĐỘ VẬN DỤNG (Câu 101 – 150)

*Mục tiêu: Kiểm tra khả năng áp dụng kiến thức vào tình huống cụ thể, phân tích sơ đồ, giải bài tập.*

---

### PHẦN A – CÂU HỎI 1 ĐÁP ÁN ĐÚNG (Câu 101 – 130)

**Câu 101.** Tài khoản A có 2000 USD, tài khoản B có 3000 USD. Giao dịch T chuyển 500 USD từ A sang B. Nếu giao dịch thành công, giá trị A và B lần lượt là bao nhiêu?
A. A = 1500, B = 3500
B. A = 2500, B = 2500
C. A = 2000, B = 3000
D. A = 1000, B = 4000
*   **Đáp án:** A
*   **Giải thích:** Chuyển 500 từ A sang B: A = 2000 - 500 = 1500, B = 3000 + 500 = 3500. Tổng A + B = 5000 vẫn không đổi (Consistency).

**Câu 102.** Tài khoản A = 1000, B = 2000. Giao dịch T: trừ A 300, cộng B 300. Nếu crash sau khi trừ A nhưng chưa cộng B, thuộc tính Atomicity yêu cầu gì?
A. Giữ A = 700, B = 2000
B. Rollback: A = 1000, B = 2000 (về trạng thái ban đầu)
C. Tiếp tục cộng B = 2300
D. A = 700, B = 2300
*   **Đáp án:** B
*   **Giải thích:** Atomicity = all-or-nothing. Vì giao dịch chưa hoàn tất, toàn bộ phải được rollback: A quay về 1000, B giữ 2000.

**Câu 103.** Cho lịch S: T1(Read A), T2(Read A), T1(Write A), T2(Write A). Đây là loại lịch gì?
A. Serial Schedule
B. Non-serial Schedule (lịch không tuần tự)
C. Lịch rỗng
D. Lịch chỉ đọc
*   **Đáp án:** B
*   **Giải thích:** Các thao tác của T1 và T2 xen kẽ nhau (T1 Read, T2 Read, T1 Write, T2 Write), nên đây là lịch không tuần tự (non-serial schedule).

**Câu 104.** Cho lịch S: T1(Read A), T1(Write A), T1(Commit), T2(Read A), T2(Write A), T2(Commit). Đây là loại lịch gì?
A. Non-serial Schedule
B. Serial Schedule
C. Lịch không hợp lệ
D. Serializable Schedule nhưng không serial
*   **Đáp án:** B
*   **Giải thích:** T1 thực hiện tất cả thao tác và commit trước khi T2 bắt đầu → đây là Serial Schedule (T1 trước T2).

**Câu 105.** Giao dịch T1 đặt LS(A). Giao dịch T2 muốn đặt LS(A). T2 có phải đợi không?
A. Có, T2 phải đợi
B. Không, T2 được cấp LS(A) ngay vì LS + LS = true
C. T2 bị hủy
D. T1 tự động mở khóa
*   **Đáp án:** B
*   **Giải thích:** LS + LS = true (tương thích). T2 được cấp Shared Lock ngay lập tức vì cả hai chỉ đọc, không xung đột.

**Câu 106.** Giao dịch T1 đặt LX(A). Giao dịch T2 muốn đặt LS(A). T2 có phải đợi không?
A. Không, T2 được cấp ngay
B. Có, T2 phải đợi vì LX + LS = false
C. T1 và T2 cùng giữ khóa
D. Hệ thống tự giải quyết bằng cách hủy T1
*   **Đáp án:** B
*   **Giải thích:** LX + LS = false (không tương thích, vì LS + LX = false theo bảng tương thích). T2 phải đợi T1 giải phóng LX trước.

**Câu 107.** Giao dịch T1 đặt LX(A). Giao dịch T2 muốn đặt LX(A). Kết quả?
A. T2 được cấp ngay
B. T2 phải đợi vì LX + LX = false
C. Cả hai đều bị hủy
D. T1 tự nâng cấp thành LS
*   **Đáp án:** B
*   **Giải thích:** LX + LX = false (không tương thích). T2 phải đợi T1 giải phóng LX.

**Câu 108.** Ứng dụng thương mại điện tử có hàng nghìn giao dịch mua hàng đồng thời. Nếu dùng Serial Schedule, vấn đề gì xảy ra?
A. Dữ liệu bị lỗi
B. Hiệu suất cực kỳ chậm vì các giao dịch phải xếp hàng chờ
C. Không thể hoạt động trên CSDL quan hệ
D. Dữ liệu bị mất
*   **Đáp án:** B
*   **Giải thích:** Với hàng nghìn giao dịch đồng thời, Serial Schedule buộc mỗi giao dịch chờ lần lượt, gây bottleneck nghiêm trọng và hiệu suất cực kỳ chậm.

**Câu 109.** Trong hệ thống ngân hàng, giao dịch chuyển tiền cần đảm bảo A + B = hằng số. Nếu vi phạm điều này, thuộc tính ACID nào bị vi phạm?
A. Atomicity
B. Consistency
C. Isolation
D. Durability
*   **Đáp án:** B
*   **Giải thích:** A + B = C (hằng số) là ràng buộc Consistency. Nếu tổng thay đổi sau giao dịch, Consistency bị vi phạm.

**Câu 110.** Giao dịch T thực hiện: Begin Trans → Write A → Savepoint S1 → Write B → Savepoint S2 → Write C → Rollback(S1). Thao tác nào bị hoàn tác?
A. Chỉ Write C
B. Write B và Write C
C. Write A, Write B, và Write C
D. Không thao tác nào bị hoàn tác
*   **Đáp án:** B
*   **Giải thích:** Rollback(S1) hoàn tác tất cả thao tác sau Savepoint S1, tức là Write B và Write C. Write A trước S1 nên vẫn được giữ.

**Câu 111.** Giao dịch T thực hiện: Begin Trans → Write A → Write B → Rollback(0). Kết quả?
A. Chỉ Write B bị hoàn tác
B. Chỉ Write A bị hoàn tác
C. Toàn bộ giao dịch bị hủy (Abort) – cả Write A và Write B bị hoàn tác
D. Giao dịch được commit
*   **Đáp án:** C
*   **Giải thích:** Rollback(0) = Abort. Toàn bộ giao dịch bị hủy, tất cả thay đổi (Write A và Write B) bị hoàn tác.

**Câu 112.** Cho tình huống: T1 giữ LS(X), T2 giữ LS(X), T3 muốn LX(X). T3 sẽ thế nào?
A. Được cấp LX(X) ngay
B. Phải đợi cả T1 và T2 giải phóng LS(X) trước
C. Chỉ cần T1 giải phóng LS(X)
D. T3 bị từ chối vĩnh viễn
*   **Đáp án:** B
*   **Giải thích:** LX không tương thích với LS. T3 phải đợi TẤT CẢ các Shared Lock trên X (của cả T1 và T2) được giải phóng mới có thể đặt LX.

**Câu 113.** Ứng dụng báo cáo chỉ cần đọc dữ liệu, không cần tính chính xác tuyệt đối. Nên dùng mức cô lập nào để tối ưu hiệu suất?
A. Serializable
B. Repeatable Read
C. Read Committed
D. Read Uncommitted
*   **Đáp án:** D
*   **Giải thích:** Read Uncommitted cho hiệu suất cao nhất vì không dùng khóa cho read. Phù hợp cho báo cáo gần đúng không cần chính xác tuyệt đối.

**Câu 114.** Hệ thống tài chính yêu cầu mức bảo mật dữ liệu cao nhất. Nên dùng mức cô lập nào?
A. Read Uncommitted
B. Read Committed
C. Repeatable Read
D. Serializable
*   **Đáp án:** D
*   **Giải thích:** Serializable là mức cô lập cao nhất, tránh tất cả các vấn đề (dirty read, non-repeatable read, phantom). Phù hợp cho hệ thống tài chính yêu cầu bảo mật cao.

**Câu 115.** Giao dịch T1 đang ở trạng thái Partially Committed. Xảy ra sự cố mất điện. Thuộc tính ACID nào quyết định giao dịch sẽ được xử lý thế nào?
A. Isolation
B. Consistency
C. Atomicity
D. Durability
*   **Đáp án:** C
*   **Giải thích:** Ở trạng thái Partially Committed, giao dịch chưa commit vĩnh viễn. Atomicity đảm bảo nếu không thể hoàn tất commit, toàn bộ giao dịch sẽ bị rollback.

**Câu 116.** Cho giao dịch T: Begin Trans → Read(A) → A = A - 100 → Write(A) → Read(B) → B = B + 100 → Write(B) → Commit. Nếu hệ thống crash SAU Commit, Durability đảm bảo gì?
A. Giao dịch bị rollback
B. Giá trị mới của A và B được giữ nguyên vĩnh viễn
C. Giao dịch cần thực hiện lại
D. Giá trị A và B quay về ban đầu
*   **Đáp án:** B
*   **Giải thích:** Crash xảy ra SAU Commit. Durability đảm bảo giao dịch đã commit sẽ tồn tại vĩnh viễn, nên giá trị mới của A và B được giữ nguyên.

**Câu 117.** Giao dịch T1 ở mức Read Committed: T1 đọc X (X=100), sau đó T2 sửa X thành 200 và commit, T1 đọc lại X. T1 sẽ thấy giá trị nào cho lần đọc thứ hai?
A. X = 100
B. X = 200
C. X = NULL
D. T1 bị lỗi
*   **Đáp án:** B
*   **Giải thích:** Ở Read Committed, Shared Lock được giải phóng ngay khi đọc xong. T2 đã commit nên giá trị 200 là hợp lệ. T1 đọc lại sẽ thấy X = 200 (đây là non-repeatable read).

**Câu 118.** Cùng tình huống câu 117, nhưng ở mức Repeatable Read. T1 đọc lại X sẽ thấy giá trị gì?
A. X = 100
B. X = 200
C. X = NULL
D. T2 phải đợi T1 kết thúc
*   **Đáp án:** A
*   **Giải thích:** Ở Repeatable Read (Strict 2PL), T1 giữ Shared Lock trên X đến khi giao dịch kết thúc. T2 không thể sửa X cho đến khi T1 giải phóng khóa. Nếu câu hỏi giả sử T2 đã sửa trước khi T1 khóa, thì T1 sẽ vẫn thấy X = 100 vì Strict 2PL ngăn non-repeatable read. Thực tế, T2 sẽ phải đợi T1.

**Câu 119.** Giao dịch T1 thực hiện SELECT COUNT(*) FROM Orders WHERE status='pending' và nhận được 10. T2 INSERT thêm 1 row mới với status='pending' và commit. T1 chạy lại câu SELECT và nhận 11. Đây là vấn đề gì?
A. Dirty read
B. Non-repeatable read
C. Phantom read
D. Lost update
*   **Đáp án:** C
*   **Giải thích:** Phantom read: số lượng hàng trong kết quả thay đổi giữa hai lần truy vấn cùng điều kiện trong cùng giao dịch, do giao dịch khác INSERT thêm hàng mới.

**Câu 120.** Mức cô lập nào có thể ngăn chặn vấn đề ở câu 119?
A. Read Uncommitted
B. Read Committed
C. Repeatable Read
D. Serializable
*   **Đáp án:** D
*   **Giải thích:** Phantom read chỉ được ngăn bởi Serializable, sử dụng table locking hoặc index locking. Các mức thấp hơn không ngăn được phantom.

**Câu 121.** Cho lịch: T1(LS(A)), T2(LS(A)), T1(UN(A)), T2(LX(A)). Bước cuối T2(LX(A)) có thể thực hiện được không? Tại sao?
A. Không, vì T2 đang giữ LS(A) nên không thể đặt LX(A)
B. Có, vì T1 đã UN(A), và T2 có thể nâng cấp LS(A) thành LX(A) khi không còn LS nào khác trên A
C. Không, vì LX(A) luôn bị từ chối
D. Có, vì LS và LX luôn tương thích
*   **Đáp án:** B
*   **Giải thích:** Sau khi T1 UN(A), chỉ còn T2 giữ LS(A). T2 có thể nâng cấp (upgrade) LS thành LX vì không còn khóa nào khác trên A gây xung đột.

**Câu 122.** Giao dịch T thực hiện: Begin Trans → Write(A) → Savepoint S1 → Write(B) → Write(C) → Rollback(S1) → Write(D) → Commit. Thao tác nào được lưu vĩnh viễn?
A. Write(A), Write(B), Write(C), Write(D)
B. Write(A) và Write(D) chỉ
C. Chỉ Write(D)
D. Tất cả bị rollback
*   **Đáp án:** B
*   **Giải thích:** Write(A) trước S1 nên được giữ. Write(B) và Write(C) sau S1 bị Rollback(S1) hoàn tác. Write(D) thực hiện sau rollback và trước Commit nên được lưu. Kết quả: Write(A) và Write(D) được commit.

**Câu 123.** Hệ thống có 3 giao dịch T1, T2, T3 chạy đồng thời. Có bao nhiêu Serial Schedule có thể?
A. 3
B. 6
C. 9
D. 12
*   **Đáp án:** B
*   **Giải thích:** Với n giao dịch, số Serial Schedule = n! = 3! = 3 × 2 × 1 = 6. Các lịch là: T1T2T3, T1T3T2, T2T1T3, T2T3T1, T3T1T2, T3T2T1.

**Câu 124.** Giao dịch T đang ở trạng thái Active. Người dùng gọi Abort(). Giao dịch sẽ chuyển qua những trạng thái nào?
A. Active → Failed → Aborted
B. Active → Partially Committed → Aborted
C. Active → Committed → Aborted
D. Active → Aborted trực tiếp
*   **Đáp án:** A
*   **Giải thích:** Khi Abort() được gọi ở Active, giao dịch chuyển sang Failed (giao dịch bị đánh dấu thất bại) rồi sang Aborted (hoàn tác xong).

**Câu 125.** Website bán vé máy bay cần đảm bảo: nếu khách hàng đã nhận xác nhận đặt vé, vé phải được giữ ngay cả khi server crash. Thuộc tính ACID nào đảm bảo điều này?
A. Atomicity
B. Consistency
C. Isolation
D. Durability
*   **Đáp án:** D
*   **Giải thích:** Durability đảm bảo "once the user has been notified of success, the transaction will persist." Khách hàng đã nhận xác nhận = đã commit → dữ liệu phải tồn tại vĩnh viễn.

**Câu 126.** Cho tình huống: T1 giữ LX(A), T2 muốn LS(A), T3 muốn LS(A). Khi T1 giải phóng LX(A), T2 và T3 sẽ thế nào?
A. Chỉ T2 được cấp LS(A), T3 phải đợi T2
B. Cả T2 và T3 đều được cấp LS(A) đồng thời vì LS + LS = true
C. Chỉ T3 được cấp LS(A)
D. Cả hai đều bị từ chối
*   **Đáp án:** B
*   **Giải thích:** Khi T1 giải phóng LX(A), cả T2 và T3 đều muốn LS(A). Vì LS + LS = true (tương thích), cả hai đều được cấp đồng thời.

**Câu 127.** Giao dịch T ở mức Read Uncommitted đọc giá trị X = 500 (do T2 đang sửa chưa commit). T2 sau đó rollback, X quay về 400. T đang sử dụng giá trị sai (X = 500). Để tránh vấn đề này, T nên dùng mức cô lập nào tối thiểu?
A. Read Uncommitted
B. Read Committed
C. Repeatable Read
D. Serializable
*   **Đáp án:** B
*   **Giải thích:** Đây là dirty read. Tối thiểu cần Read Committed để tránh, vì ở mức này Shared Lock cho read đảm bảo chỉ đọc dữ liệu đã commit.

**Câu 128.** Hệ thống quản lý kho có giao dịch T: kiểm tra tồn kho → nếu đủ → trừ kho → xuất hàng. Nếu xảy ra lỗi sau khi trừ kho nhưng trước khi xuất hàng, ACID yêu cầu gì?
A. Chỉ hoàn tác bước trừ kho
B. Toàn bộ giao dịch bị rollback (Atomicity) – kho quay về trạng thái ban đầu
C. Tiếp tục xuất hàng bất chấp lỗi
D. Commit phần đã hoàn thành
*   **Đáp án:** B
*   **Giải thích:** Atomicity đảm bảo all-or-nothing. Vì giao dịch chưa hoàn tất, toàn bộ phải rollback – bao gồm hoàn tác bước trừ kho.

**Câu 129.** Giao dịch T1 thực hiện: Begin → LS(A) → Read(A) → UN(A) → LS(B) → Read(B) → UN(B) → Commit. Mô hình khóa này phù hợp với mức cô lập nào?
A. Read Uncommitted
B. Read Committed
C. Repeatable Read
D. Serializable
*   **Đáp án:** B
*   **Giải thích:** Shared Lock được giải phóng ngay sau khi đọc xong (UN(A) ngay sau Read(A)) – đúng với mô tả Read Committed: "Shared locks released as soon as read terminates."

**Câu 130.** Giao dịch T1 thực hiện: Begin → LS(A) → Read(A) → LS(B) → Read(B) → [các thao tác khác] → UN(A) → UN(B) → Commit. Mô hình khóa này phù hợp với mức cô lập nào?
A. Read Uncommitted
B. Read Committed
C. Repeatable Read
D. Read Uncommitted hoặc Read Committed
*   **Đáp án:** C
*   **Giải thích:** Tất cả Shared Lock được giữ đến gần cuối giao dịch mới giải phóng – đúng với Strict Two-Phase Locking ở mức Repeatable Read.

---

### PHẦN B – CÂU HỎI NHIỀU ĐÁP ÁN ĐÚNG (Câu 131 – 140)

**Câu 131.** Trong ví dụ chuyển 500 USD từ A sang B, những thuộc tính ACID nào liên quan trực tiếp? *(Chọn 2 đáp án đúng)*
A. Atomicity – rollback nếu crash giữa chừng
B. Consistency – A + B phải bằng hằng số
C. Isolation – không liên quan trong ví dụ này
D. Durability – chỉ áp dụng cho hệ thống phân tán
*   **Đáp án:** A, B
*   **Giải thích:** Slide minh họa Atomicity (rollback khi crash) và Consistency (A + B = hằng số) bằng ví dụ chuyển tiền.

**Câu 132.** Giao dịch T thực hiện: Begin → Write(A) → Savepoint S1 → Write(B) → Savepoint S2 → Write(C) → Rollback(S2). Thao tác nào bị hoàn tác? *(Chọn 1 đáp án đúng — nhưng đây là multiple choice format)*
A. Write(A)
B. Write(B)
C. Write(C)
D. Write(A) và Write(B)
*   **Đáp án:** C
*   **Giải thích:** Rollback(S2) chỉ hoàn tác các thao tác sau Savepoint S2, tức chỉ Write(C). Write(A) và Write(B) vẫn được giữ.

**Câu 133.** Những mức cô lập nào ngăn chặn được dirty read? *(Chọn 3 đáp án đúng)*
A. Read Uncommitted
B. Read Committed
C. Repeatable Read
D. Serializable
*   **Đáp án:** B, C, D
*   **Giải thích:** Dirty read chỉ xảy ra ở Read Uncommitted (không dùng khóa cho read). Từ Read Committed trở lên đều ngăn dirty read.

**Câu 134.** Với Exclusive Lock (LX) trên mục dữ liệu X, những phát biểu nào đúng? *(Chọn 3 đáp án đúng)*
A. Cho phép giao dịch hiện tại đọc X
B. Cho phép giao dịch hiện tại ghi X
C. Không tương thích với LS của giao dịch khác
D. Tương thích với LX của giao dịch khác
*   **Đáp án:** A, B, C
*   **Giải thích:** LX cho phép đọc và ghi (A, B đúng). LX không tương thích với LS (C đúng) và không tương thích với LX khác (D sai).

**Câu 135.** Lịch S gồm T1 và T2. Lịch nào sau đây là Serial Schedule? *(Chọn 2 đáp án đúng)*
A. T1(R(A)), T1(W(A)), T1(Commit), T2(R(A)), T2(W(A)), T2(Commit)
B. T1(R(A)), T2(R(A)), T1(W(A)), T2(W(A))
C. T2(R(A)), T2(W(A)), T2(Commit), T1(R(A)), T1(W(A)), T1(Commit)
D. T1(R(A)), T2(W(A)), T1(W(A)), T2(R(A))
*   **Đáp án:** A, C
*   **Giải thích:** A là Serial (T1 trước T2), C là Serial (T2 trước T1). B và D có các thao tác xen kẽ nên không phải Serial.

**Câu 136.** Khi hệ thống crash, những trạng thái giao dịch nào cần được xử lý bởi cơ chế Recovery? *(Chọn 3 đáp án đúng)*
A. Active – cần rollback
B. Partially Committed – cần rollback hoặc redo
C. Committed – cần redo nếu chưa ghi vào disk
D. Aborted – không cần xử lý vì đã hoàn tác
*   **Đáp án:** A, B, C
*   **Giải thích:** Active (cần rollback), Partially Committed (cần rollback hoặc redo tùy thuộc trạng thái log), Committed (cần redo nếu dữ liệu chưa flush vào disk). Aborted đã hoàn tác xong.

**Câu 137.** Ứng dụng nào phù hợp với mức Read Uncommitted? *(Chọn 2 đáp án đúng)*
A. Hệ thống báo cáo thống kê gần đúng
B. Hệ thống giao dịch ngân hàng
C. Dashboard hiển thị số liệu tổng quan
D. Hệ thống chuyển tiền quốc tế
*   **Đáp án:** A, C
*   **Giải thích:** Read Uncommitted phù hợp cho hệ thống không cần chính xác tuyệt đối như báo cáo gần đúng, dashboard tổng quan. Ngân hàng và chuyển tiền cần mức cao hơn.

**Câu 138.** Giao dịch T1 giữ LS(X) và LS(Y). Giao dịch T2 muốn LX(X) và LX(Y). Những gì sẽ xảy ra? *(Chọn 2 đáp án đúng)*
A. T2 phải đợi T1 giải phóng LS(X) trước khi đặt LX(X)
B. T2 phải đợi T1 giải phóng LS(Y) trước khi đặt LX(Y)
C. T2 được cấp LX(X) và LX(Y) ngay lập tức
D. T1 tự động bị hủy để nhường T2
*   **Đáp án:** A, B
*   **Giải thích:** LS + LX = false cho cả X và Y. T2 phải đợi T1 giải phóng LS trên cả hai mục dữ liệu.

**Câu 139.** Những phát biểu nào đúng khi so sánh Read Committed và Repeatable Read? *(Chọn 2 đáp án đúng)*
A. Read Committed giải phóng LS ngay khi đọc xong
B. Repeatable Read giữ LS đến khi giao dịch kết thúc (Strict 2PL)
C. Read Committed ngăn non-repeatable read
D. Repeatable Read không ngăn dirty read
*   **Đáp án:** A, B
*   **Giải thích:** (A) đúng theo slide. (B) đúng – Repeatable Read dùng Strict 2PL giữ khóa đến khi kết thúc. (C) sai – Read Committed không ngăn non-repeatable read. (D) sai – Repeatable Read ngăn cả dirty read.

**Câu 140.** Khi giao dịch kết thúc ở trạng thái Aborted, những điều gì đúng? *(Chọn 2 đáp án đúng)*
A. Tất cả thay đổi đã bị hoàn tác
B. CSDL quay về trạng thái trước khi giao dịch bắt đầu
C. Một phần thay đổi vẫn được giữ
D. Giao dịch có thể được commit sau đó
*   **Đáp án:** A, B
*   **Giải thích:** Aborted nghĩa là giao dịch đã bị hoàn tác hoàn toàn (A) và CSDL quay về trạng thái ban đầu (B). Không có thay đổi nào được giữ (C sai) và không thể commit (D sai).

---

### PHẦN C – CÂU HỎI ĐÚNG/SAI (Câu 141 – 150)

**Câu 141.** Nếu giao dịch T chuyển 500 từ A sang B và crash sau khi trừ A mà chưa cộng B, hệ thống phải rollback để A quay về giá trị ban đầu.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Đây chính là ví dụ Atomicity trên slide. All-or-nothing: giao dịch chưa hoàn tất → rollback.

**Câu 142.** Với 4 giao dịch đồng thời, số Serial Schedule có thể là 24.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Số Serial Schedule = n! = 4! = 4 × 3 × 2 × 1 = 24.

**Câu 143.** Giao dịch ở trạng thái Committed có thể bị rollback.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Committed là trạng thái cuối cùng thành công. Giao dịch đã commit không thể rollback – thay đổi là vĩnh viễn (Durability).

**Câu 144.** Ở mức Read Committed, có thể xảy ra non-repeatable read.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Ở Read Committed, Shared Lock giải phóng ngay khi đọc xong, nên giao dịch khác có thể sửa dữ liệu giữa hai lần đọc, gây non-repeatable read.

**Câu 145.** Savepoint cho phép rollback một phần giao dịch mà không hủy toàn bộ.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Savepoint đánh dấu điểm trung gian. Rollback(savepoint) hoàn tác thao tác sau savepoint mà giữ lại phần trước đó.

**Câu 146.** Khi T1 giữ LS(A), T2 có thể đặt LS(A) ngay lập tức mà không cần đợi.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** LS + LS = true (tương thích). T2 được cấp LS ngay mà không cần đợi.

**Câu 147.** Serializable Schedule luôn là Serial Schedule.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Serializable Schedule chỉ cần kết quả TƯƠNG ĐƯƠNG với Serial Schedule, nhưng bản thân nó có thể cho phép xen kẽ giao dịch. Mọi Serial Schedule là Serializable, nhưng không phải mọi Serializable Schedule là Serial.

**Câu 148.** Ở mức Repeatable Read, phantom read vẫn có thể xảy ra.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Repeatable Read dùng Strict 2PL ngăn non-repeatable read nhưng không ngăn phantom (thêm/xóa hàng mới). Cần Serializable (table/index locking) để ngăn phantom.

**Câu 149.** Exclusive Lock cho phép nhiều giao dịch cùng giữ trên một mục dữ liệu.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** LX + LX = false. Exclusive Lock là "độc quyền" – chỉ một giao dịch có thể giữ LX tại một thời điểm.

**Câu 150.** Concurrent Control sử dụng cơ chế khóa (lock) là một trong các phương pháp để đảm bảo tính đúng đắn khi nhiều giao dịch chạy đồng thời.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Lock (Shared Lock, Exclusive Lock) là phương pháp chính của Concurrent Control để đảm bảo tính đúng đắn khi nhiều giao dịch chạy song song.

---

## ĐỢT 4 – MỨC ĐỘ VẬN DỤNG CAO (Câu 151 – 200)

*Mục tiêu: Kiểm tra khả năng phân tích, đánh giá, và giải quyết các tình huống phức tạp, tổng hợp nhiều khái niệm.*

---

### PHẦN A – CÂU HỎI 1 ĐÁP ÁN ĐÚNG (Câu 151 – 180)

**Câu 151.** Hệ thống có hai giao dịch: T1 giữ LX(A) và muốn LS(B); T2 giữ LX(B) và muốn LS(A). Tình huống này gọi là gì?
A. Starvation
B. Deadlock
C. Livelock
D. Cascade rollback
*   **Đáp án:** B
*   **Giải thích:** T1 đợi T2 giải phóng B, T2 đợi T1 giải phóng A → vòng chờ đợi (circular wait) = Deadlock. Đây là tình huống kinh điển khi hai giao dịch giữ khóa và chờ khóa của nhau.

**Câu 152.** Cho lịch S: T1(R(A)), T2(R(A)), T2(W(A)), T1(W(A)). Gọi giá trị ban đầu A = 100. T1: A = A + 10; T2: A = A * 2. Nếu Serial T1→T2: A = (100+10)*2 = 220. Nếu Serial T2→T1: A = 100*2+10 = 210. Lịch S cho A = bao nhiêu?
A. 220
B. 210
C. 110 (T1 ghi đè T2 – lost update)
D. 200
*   **Đáp án:** C
*   **Giải thích:** Trong S: T1 đọc A=100, T2 đọc A=100, T2 ghi A=200, T1 ghi A=110 (vì T1 dùng giá trị đọc cũ A=100+10). T1 ghi đè kết quả của T2 → lost update. A=110 ≠ 220 và ≠ 210, nên S không serializable.

**Câu 153.** Cho tình huống: T1 giữ LS(X), T2 giữ LS(X), T1 muốn nâng cấp lên LX(X), T2 cũng muốn nâng cấp lên LX(X). Kết quả?
A. Cả hai đều nâng cấp thành công
B. Deadlock – cả hai đợi nhau giải phóng LS
C. T1 nâng cấp trước vì đặt LS trước
D. Hệ thống tự động hủy cả hai
*   **Đáp án:** B
*   **Giải thích:** T1 muốn LX(X) nhưng T2 giữ LS(X) → T1 đợi. T2 muốn LX(X) nhưng T1 giữ LS(X) → T2 đợi. Cả hai đợi nhau → Deadlock (lock upgrade deadlock).

**Câu 154.** Hệ thống thương mại điện tử: T1 (mua hàng) giữ LX trên record sản phẩm P. T2 (kiểm kho) muốn LS trên P. T3 (cập nhật giá) muốn LX trên P. Khi T1 commit và UN(P), giao dịch nào được ưu tiên?
A. Luôn T2 vì LS nhẹ hơn
B. Luôn T3 vì LX quan trọng hơn
C. Tùy thuộc vào chính sách lập lịch (scheduling policy) của hệ thống
D. Cả T2 và T3 được cấp đồng thời
*   **Đáp án:** C
*   **Giải thích:** Việc ưu tiên phụ thuộc vào chính sách lập lịch: FCFS, priority-based, hoặc các thuật toán khác. Không có quy tắc mặc định nào luôn ưu tiên LS hay LX.

**Câu 155.** Cho giao dịch: T1 đọc X (mức Read Committed), T2 sửa X và chưa commit. T1 có thể đọc giá trị X mới của T2 không?
A. Có, vì Read Committed cho phép
B. Không, vì Read Committed chỉ đọc dữ liệu đã commit
C. Có, vì T1 không dùng khóa
D. Không, vì T2 đang giữ LX nên T1 phải đợi
*   **Đáp án:** D
*   **Giải thích:** Ở Read Committed, T1 cần LS để đọc. T2 đang sửa nên giữ LX. LS + LX = false → T1 phải đợi T2 commit hoặc rollback trước. Kết quả là T1 chỉ đọc được dữ liệu đã commit.

**Câu 156.** Hệ thống ngân hàng xử lý 10,000 giao dịch/giây. So sánh hiệu suất giữa Serial Schedule và Serializable Schedule (dùng lock):
A. Serial nhanh hơn vì đơn giản
B. Serializable nhanh hơn vì cho phép chạy song song trong khi vẫn đảm bảo đúng đắn
C. Cả hai có hiệu suất giống nhau
D. Không thể so sánh
*   **Đáp án:** B
*   **Giải thích:** Với throughput 10,000 TPS, Serial Schedule buộc tuần tự nên rất chậm. Serializable Schedule cho phép xen kẽ (song song) mà kết quả vẫn tương đương serial, tăng hiệu suất đáng kể.

**Câu 157.** Giao dịch T1 (mức Serializable) thực hiện: SELECT * FROM Employee WHERE dept='IT'. T2 INSERT một nhân viên mới vào dept='IT'. Ở mức Serializable, T2 có thể INSERT thành công không?
A. Có, vì T2 chỉ INSERT không xung đột với SELECT
B. Không, vì Serializable dùng table/index locking ngăn cả INSERT mới
C. Có, nhưng T1 sẽ thấy row mới
D. Không, vì T1 giữ LX trên toàn bảng
*   **Đáp án:** B
*   **Giải thích:** Ở Serializable, table locking hoặc index locking ngăn T2 INSERT row mới phù hợp điều kiện WHERE của T1, tránh phantom read.

**Câu 158.** Cho lịch: T1(LS(A)), T1(R(A)), T2(LS(A)), T2(R(A)), T1(UN(A)), T2(UN(A)), T1(LX(B)), T1(W(B)), T1(UN(B)), T2(LX(B)), T2(W(B)), T2(UN(B)). Lịch này có phải Serializable không?
A. Có, tương đương Serial T1→T2
B. Có, tương đương Serial T2→T1
C. Không, vì có xung đột không thể giải quyết
D. Cần thêm thông tin để xác định
*   **Đáp án:** A
*   **Giải thích:** Phân tích xung đột: T1 đọc A trước T2 đọc A (không xung đột đọc-đọc), T1 ghi B trước T2 ghi B (xung đột ghi-ghi, T1 trước T2). Đồ thị phụ thuộc: T1→T2 (không chu trình) → Serializable, tương đương T1→T2.

**Câu 159.** Ngân hàng A chuyển tiền cho ngân hàng B qua hệ thống liên ngân hàng. Giao dịch gồm: (1) Trừ tiền tài khoản khách hàng ở ngân hàng A, (2) Cộng tiền tài khoản khách hàng ở ngân hàng B. Nếu bước (1) thành công nhưng bước (2) thất bại, theo ACID phải xử lý thế nào?
A. Giữ nguyên bước (1), bỏ qua bước (2)
B. Rollback toàn bộ: hoàn trả tiền vào tài khoản ở ngân hàng A
C. Thử lại bước (2) vô hạn lần
D. Chấp nhận mất tiền
*   **Đáp án:** B
*   **Giải thích:** Atomicity (all-or-nothing): vì bước (2) thất bại, toàn bộ giao dịch phải rollback. Tiền phải được hoàn trả vào tài khoản ở ngân hàng A.

**Câu 160.** Hệ thống có 5 giao dịch. Cần bao nhiêu Serial Schedule khác nhau?
A. 5
B. 25
C. 120
D. 625
*   **Đáp án:** C
*   **Giải thích:** Số Serial Schedule = n! = 5! = 5 × 4 × 3 × 2 × 1 = 120.

**Câu 161.** Giao dịch T: Begin → Write(A) → SP1 → Write(B) → SP2 → Write(C) → SP3 → Write(D) → Rollback(SP2). Những thao tác nào còn hiệu lực?
A. Write(A) và Write(B)
B. Write(A), Write(B), và Write(C)
C. Chỉ Write(A)
D. Write(A), Write(B)
*   **Đáp án:** A
*   **Giải thích:** Rollback(SP2) hoàn tác tất cả sau SP2: Write(C) và Write(D) bị hoàn tác. Còn lại Write(A) (trước SP1) và Write(B) (trước SP2).

**Câu 162.** Cho 3 giao dịch T1, T2, T3 chạy đồng thời trên dữ liệu X. T1 cần đọc X, T2 cần đọc X, T3 cần ghi X. Thứ tự cấp khóa tối ưu nhất để giảm thời gian chờ?
A. T3(LX) → T1(LS) → T2(LS)
B. T1(LS), T2(LS) đồng thời → sau đó T3(LX)
C. T1(LS) → T2(LS) → T3(LX) lần lượt
D. T3(LX) → T2(LS) → T1(LS) lần lượt
*   **Đáp án:** B
*   **Giải thích:** Cấp LS cho T1 và T2 đồng thời (LS+LS=true) giảm thời gian chờ. Sau khi cả hai hoàn thành đọc và giải phóng, T3 đặt LX. Phương án A bắt T1, T2 đợi T3 ghi xong.

**Câu 163.** Xét tình huống: T1 ở mức Read Committed đọc dữ liệu X = 100. T2 sửa X = 200 (chưa commit). T3 sửa X = 300 (chưa commit). T2 commit. T3 rollback. T1 đọc lại X. Giá trị T1 thấy?
A. X = 100
B. X = 200
C. X = 300
D. X = NULL
*   **Đáp án:** B
*   **Giải thích:** Ở Read Committed, T1 chỉ đọc dữ liệu đã commit. T2 đã commit X = 200. T3 rollback nên thay đổi của T3 bị hủy. Giá trị X hiện tại đã commit là 200.

**Câu 164.** Hệ thống booking khách sạn: Phòng P chỉ còn 1 phòng. T1 và T2 đồng thời muốn đặt phòng P. Nếu không có Concurrent Control, vấn đề gì xảy ra?
A. Cả hai đều đặt được → overbooking (lost update)
B. Không giao dịch nào đặt được
C. Chỉ T1 đặt được
D. Hệ thống tự động chọn ngẫu nhiên
*   **Đáp án:** A
*   **Giải thích:** Không có Concurrent Control: cả T1 và T2 đều đọc "còn 1 phòng" → cả hai đều trừ 1 → overbooking. Đây là vấn đề lost update kinh điển.

**Câu 165.** Tiếp câu 164, để giải quyết overbooking, cơ chế nào phù hợp?
A. Dùng Shared Lock cho cả đọc và ghi
B. Dùng Exclusive Lock khi kiểm tra và cập nhật số phòng
C. Không dùng khóa và để ứng dụng xử lý
D. Dùng Read Uncommitted
*   **Đáp án:** B
*   **Giải thích:** Exclusive Lock đảm bảo chỉ một giao dịch kiểm tra và cập nhật số phòng tại một thời điểm. T1 giữ LX → T2 phải đợi → khi T2 chạy, thấy phòng đã hết → tránh overbooking.

**Câu 166.** Cho giao dịch phức tạp: Begin → Read(A) → Write(A) → SP1 → Read(B) → Write(B) → SP2 → Read(C) → Write(C) → SP3 → Read(D) → Write(D). Nếu lỗi xảy ra ở Write(D), strategy tốt nhất là gì?
A. Abort toàn bộ giao dịch
B. Rollback(SP3) để chỉ hoàn tác Read(D), Write(D) và thử lại
C. Rollback(SP1) để hoàn tác hầu hết
D. Commit phần đã hoàn thành
*   **Đáp án:** B
*   **Giải thích:** Rollback(SP3) chỉ hoàn tác phần sau SP3 (Read(D), Write(D)), giữ lại tất cả thao tác trước đó. Đây là strategy tốt nhất vì giảm thiểu công việc phải làm lại.

**Câu 167.** Hệ thống CSDL phân tán có giao dịch T thực hiện trên 3 server. Server 1 commit thành công, Server 2 commit thành công, Server 3 thất bại. Theo Atomicity?
A. Giữ kết quả trên Server 1 và 2, bỏ qua Server 3
B. Rollback tất cả trên cả 3 server
C. Chỉ rollback trên Server 3
D. Commit lại Server 3
*   **Đáp án:** B
*   **Giải thích:** Atomicity = all-or-nothing áp dụng cho toàn bộ giao dịch. Vì Server 3 thất bại, toàn bộ giao dịch (cả 3 server) phải rollback.

**Câu 168.** Cho bảng tương thích khóa:
| | LS | LX |
|---|---|---|
| LS | ✓ | ✗ |
| LX | ✗ | ✗ |

T1 giữ LS(A) và LS(B). T2 giữ LS(A). T3 muốn LX(A). Trạng thái nào mô tả đúng?
A. T3 được cấp LX(A) ngay
B. T3 phải đợi T1 và T2 đều giải phóng LS(A)
C. T3 chỉ đợi T1
D. T3 chỉ đợi T2
*   **Đáp án:** B
*   **Giải thích:** LX không tương thích với LS. Cả T1 và T2 đều giữ LS(A), nên T3 phải đợi CẢ HAI giải phóng LS(A) trước khi đặt LX(A).

**Câu 169.** Xét scenario: T1 (mức Repeatable Read) đọc tất cả nhân viên dept='HR' (5 records). T2 INSERT nhân viên mới vào dept='HR'. T1 đọc lại dept='HR'. Kết quả?
A. T1 vẫn thấy 5 records (Repeatable Read ngăn phantom)
B. T1 thấy 6 records (Repeatable Read không ngăn phantom)
C. T2 bị block
D. T1 bị lỗi
*   **Đáp án:** B
*   **Giải thích:** Repeatable Read dùng Strict 2PL ngăn non-repeatable read nhưng KHÔNG ngăn phantom. T2 có thể INSERT row mới. T1 đọc lại thấy 6 records → phantom read. Cần Serializable để ngăn.

**Câu 170.** Cùng scenario câu 169, ở mức Serializable, kết quả?
A. T1 thấy 6 records
B. T2 bị block do table/index locking
C. T1 bị lỗi
D. Cả hai đều thành công với 5 records cho T1
*   **Đáp án:** B
*   **Giải thích:** Ở Serializable, table locking hoặc index locking ngăn T2 INSERT row phù hợp điều kiện. T2 phải đợi T1 kết thúc → ngăn phantom.

**Câu 171.** Hệ thống ATM: Khách hàng rút 1000 USD, hệ thống trừ tài khoản thành công, nhưng máy ATM bị kẹt tiền. Xử lý theo ACID?
A. Giữ nguyên số dư đã trừ (Durability)
B. Rollback toàn bộ giao dịch (Atomicity) – hoàn trả tiền vào tài khoản
C. Trừ thêm phí kẹt tiền
D. Chờ sửa máy rồi tiếp tục
*   **Đáp án:** B
*   **Giải thích:** Giao dịch rút tiền gồm: trừ tài khoản + phát tiền. Vì phát tiền thất bại → giao dịch chưa hoàn tất → Atomicity yêu cầu rollback toàn bộ.

**Câu 172.** Cho 4 mức cô lập, sắp xếp theo thứ tự tăng dần về mức bảo vệ dữ liệu:
A. Read Uncommitted → Read Committed → Repeatable Read → Serializable
B. Serializable → Repeatable Read → Read Committed → Read Uncommitted
C. Read Committed → Read Uncommitted → Serializable → Repeatable Read
D. Repeatable Read → Read Committed → Serializable → Read Uncommitted
*   **Đáp án:** A
*   **Giải thích:** Thứ tự tăng dần: Read Uncommitted (thấp nhất) → Read Committed → Repeatable Read → Serializable (cao nhất).

**Câu 173.** Cho 4 mức cô lập, sắp xếp theo thứ tự giảm dần về hiệu suất (throughput):
A. Read Uncommitted → Read Committed → Repeatable Read → Serializable
B. Serializable → Repeatable Read → Read Committed → Read Uncommitted
C. Read Committed → Read Uncommitted → Serializable → Repeatable Read
D. Repeatable Read → Serializable → Read Committed → Read Uncommitted
*   **Đáp án:** A
*   **Giải thích:** Mức cô lập thấp hơn → ít khóa hơn → hiệu suất cao hơn. Read Uncommitted nhanh nhất → Serializable chậm nhất.

**Câu 174.** T1: Begin → LX(A) → W(A) → LX(B) [đợi]. T2: Begin → LX(B) → W(B) → LX(A) [đợi]. Hệ thống phát hiện deadlock. Giải pháp phổ biến?
A. Hủy cả hai giao dịch
B. Chọn một giao dịch làm victim và rollback nó (ví dụ: T2)
C. Tăng timeout và chờ thêm
D. Bỏ qua deadlock
*   **Đáp án:** B
*   **Giải thích:** Khi phát hiện deadlock, hệ thống chọn một giao dịch làm victim (thường là giao dịch "rẻ" nhất) và rollback nó để giải phóng khóa cho giao dịch còn lại.

**Câu 175.** Hệ thống e-commerce có READ nhiều hơn WRITE (tỷ lệ 90:10). Mức cô lập nào phù hợp để cân bằng hiệu suất và bảo vệ dữ liệu?
A. Read Uncommitted
B. Read Committed
C. Repeatable Read
D. Serializable
*   **Đáp án:** B
*   **Giải thích:** Read Committed ngăn dirty read (bảo vệ cơ bản) và giải phóng LS ngay khi đọc xong (hiệu suất tốt cho 90% read). Là lựa chọn phổ biến nhất cho ứng dụng web.

**Câu 176.** Giao dịch T có nhiều bước phức tạp. Lập trình viên muốn có khả năng quay lại các điểm trung gian nếu lỗi xảy ra. Nên sử dụng tính năng nào?
A. Nhiều lệnh Commit xen kẽ
B. Savepoint Save() tại các điểm quan trọng
C. Nhiều giao dịch nhỏ riêng biệt
D. Không sử dụng giao dịch
*   **Đáp án:** B
*   **Giải thích:** Savepoint cho phép đánh dấu điểm trung gian và Rollback(savepoint) quay lại điểm đó mà không hủy toàn bộ giao dịch. Phù hợp cho giao dịch phức tạp nhiều bước.

**Câu 177.** Cho giao dịch T ở mức Read Uncommitted đọc giá trị trung gian của T'. Nếu T' rollback, T đang dùng "dirty data". Nếu T dựa vào dirty data để ghi dữ liệu khác và commit, hệ thống cần xử lý thế nào?
A. Chấp nhận kết quả vì T đã commit
B. Cascading rollback – rollback T vì phụ thuộc vào dữ liệu không hợp lệ
C. Chỉ cảnh báo người dùng
D. Không cần xử lý
*   **Đáp án:** B
*   **Giải thích:** Đây là vấn đề cascading rollback: T đọc dirty data từ T', T' rollback → dữ liệu T dùng không hợp lệ → T cũng cần rollback. Đây là lý do Read Uncommitted nguy hiểm.

**Câu 178.** So sánh chi phí (cost) giữa 4 mức cô lập. Nhận định nào ĐÚNG?
A. Read Uncommitted có chi phí khóa cao nhất
B. Serializable có chi phí khóa cao nhất nhưng đảm bảo nhất
C. Tất cả mức cô lập có chi phí bằng nhau
D. Read Committed có chi phí cao hơn Serializable
*   **Đáp án:** B
*   **Giải thích:** Serializable yêu cầu table/index locking → chi phí khóa cao nhất → hiệu suất thấp nhất, nhưng đảm bảo tránh mọi vấn đề đồng thời.

**Câu 179.** Giao dịch T: Begin → Read(X) → X = X * 2 → Write(X) → Partially Committed → (system check logs) → Committed. Nếu system check phát hiện log bị corrupt, giao dịch sẽ thế nào?
A. Vẫn Committed vì đã Partially Committed
B. Chuyển sang Failed → Aborted vì không thể đảm bảo Durability
C. Tiếp tục bình thường
D. Giao dịch bị treo vĩnh viễn
*   **Đáp án:** B
*   **Giải thích:** Ở Partially Committed, giao dịch đang chờ xác nhận ghi vĩnh viễn. Nếu log corrupt → không đảm bảo Durability → giao dịch chuyển sang Failed → Aborted.

**Câu 180.** Thiết kế hệ thống microservices với distributed transaction. Service A (trừ tiền) thành công, Service B (giao hàng) thất bại. Theo nguyên tắc ACID, mô hình nào phù hợp?
A. Chỉ cần commit Service A, bỏ qua Service B
B. Sử dụng Saga pattern hoặc Two-Phase Commit để đảm bảo Atomicity phân tán
C. Không cần transaction vì đã có microservices
D. Chỉ cần retry Service B
*   **Đáp án:** B
*   **Giải thích:** Trong distributed systems, Atomicity đòi hỏi toàn bộ phải thành công hoặc thất bại. Saga pattern (compensating transactions) hoặc Two-Phase Commit (2PC) được sử dụng để đảm bảo tính nguyên tử phân tán.

---

### PHẦN B – CÂU HỎI NHIỀU ĐÁP ÁN ĐÚNG (Câu 181 – 190)

**Câu 181.** Trong tình huống deadlock (T1 đợi T2, T2 đợi T1), những phương pháp nào có thể giải quyết? *(Chọn 3 đáp án đúng)*
A. Chọn victim và rollback
B. Sử dụng timeout – rollback giao dịch chờ quá lâu
C. Phòng tránh deadlock bằng ordering khóa
D. Bỏ qua deadlock và chờ tự giải quyết
*   **Đáp án:** A, B, C
*   **Giải thích:** (A) phát hiện và rollback victim, (B) timeout-based detection, (C) deadlock prevention bằng ordering. (D) sai vì deadlock không tự giải quyết.

**Câu 182.** Khi thiết kế isolation level cho ứng dụng, những yếu tố nào cần xem xét? *(Chọn 3 đáp án đúng)*
A. Mức độ chính xác dữ liệu yêu cầu
B. Hiệu suất (throughput) mong muốn
C. Loại vấn đề đồng thời cần tránh (dirty read, phantom, etc.)
D. Ngôn ngữ lập trình sử dụng
*   **Đáp án:** A, B, C
*   **Giải thích:** Chọn isolation level phụ thuộc: (A) yêu cầu chính xác, (B) hiệu suất, (C) loại vấn đề cần tránh. Ngôn ngữ lập trình không liên quan trực tiếp.

**Câu 183.** Trong hệ thống banking, transaction chuyển tiền cần đảm bảo những gì? *(Chọn 4 đáp án đúng)*
A. Trừ và cộng phải cùng thực hiện hoặc cùng hủy (Atomicity)
B. Tổng tiền trước và sau không đổi (Consistency)
C. Các giao dịch khác không thấy trạng thái trung gian (Isolation)
D. Sau khi xác nhận thành công, tiền phải được lưu vĩnh viễn (Durability)
*   **Đáp án:** A, B, C, D
*   **Giải thích:** Transaction chuyển tiền cần đảm bảo đầy đủ cả 4 thuộc tính ACID.

**Câu 184.** Lịch S nào sau đây có thể gây ra lost update? *(Chọn 2 đáp án đúng)*
A. T1(R(X)), T2(R(X)), T1(W(X)), T2(W(X))
B. T1(R(X)), T1(W(X)), T2(R(X)), T2(W(X))
C. T1(R(X)), T2(R(X)), T2(W(X)), T1(W(X))
D. T1(R(X)), T1(W(X)), T1(Commit), T2(R(X)), T2(W(X)), T2(Commit)
*   **Đáp án:** A, C
*   **Giải thích:** (A) T2 ghi đè T1 → lost update. (C) T1 ghi đè T2 → lost update. (B) và (D) là serial hoặc gần serial nên không lost update.

**Câu 185.** Khi phân tích một schedule, yếu tố nào xác định nó có serializable hay không? *(Chọn 2 đáp án đúng)*
A. Kết quả thực thi tương đương với một serial schedule nào đó
B. Đồ thị phụ thuộc (precedence graph) không có chu trình
C. Tất cả giao dịch đều chỉ đọc
D. Không sử dụng khóa
*   **Đáp án:** A, B
*   **Giải thích:** Schedule là serializable nếu (A) kết quả tương đương serial, kiểm tra bằng (B) precedence graph không có chu trình. C và D không phải điều kiện.

**Câu 186.** Những phát biểu nào đúng về mối quan hệ giữa mức cô lập và vấn đề đồng thời? *(Chọn 3 đáp án đúng)*
A. Read Uncommitted cho phép dirty read
B. Read Committed ngăn dirty read nhưng cho phép non-repeatable read
C. Repeatable Read ngăn phantom read
D. Serializable ngăn tất cả: dirty read, non-repeatable read, phantom read
*   **Đáp án:** A, B, D
*   **Giải thích:** (A) đúng – RU cho phép dirty read. (B) đúng – RC ngăn dirty read, không ngăn non-repeatable read. (C) sai – Repeatable Read KHÔNG ngăn phantom. (D) đúng – Serializable ngăn tất cả.

**Câu 187.** Giao dịch T có savepoint S1, S2, S3. Những lệnh Rollback nào hợp lệ? *(Chọn 4 đáp án đúng)*
A. Rollback(S1)
B. Rollback(S2)
C. Rollback(S3)
D. Rollback(0) – tương đương Abort
E. Rollback(S4) – S4 không tồn tại
*   **Đáp án:** A, B, C, D
*   **Giải thích:** Rollback đến S1, S2, S3 đều hợp lệ vì các savepoint tồn tại. Rollback(0) = Abort cũng hợp lệ. Rollback(S4) không hợp lệ vì S4 không tồn tại.

**Câu 188.** Khi hệ thống crash, giao dịch nào cần REDO (làm lại)? *(Chọn 2 đáp án đúng)*
A. Giao dịch đã Committed nhưng chưa ghi vào disk
B. Giao dịch đang Active
C. Giao dịch đã Aborted
D. Giao dịch Partially Committed đã quyết định commit
*   **Đáp án:** A, D
*   **Giải thích:** (A) đã commit nhưng dữ liệu chưa flush → cần redo. (D) đã quyết định commit → cần redo. Giao dịch Active và Aborted cần undo, không phải redo.

**Câu 189.** Những nhận định nào đúng về trade-off giữa isolation level và performance? *(Chọn 3 đáp án đúng)*
A. Mức cô lập càng cao → concurrency càng thấp
B. Mức cô lập càng cao → đảm bảo dữ liệu càng tốt
C. Mức cô lập càng thấp → throughput càng cao
D. Mức cô lập càng cao → throughput càng cao
*   **Đáp án:** A, B, C
*   **Giải thích:** (A) mức cao → khóa nhiều → ít song song. (B) mức cao → ít vấn đề đồng thời. (C) mức thấp → ít khóa → throughput cao. (D) sai vì mức cao → throughput thấp.

**Câu 190.** Một lịch cần thỏa mãn điều kiện gì để được xem là "correct" (đúng đắn)? *(Chọn 2 đáp án đúng)*
A. Là Serial Schedule
B. Là Serializable Schedule
C. Không sử dụng bất kỳ khóa nào
D. Chỉ có thao tác đọc
*   **Đáp án:** A, B
*   **Giải thích:** Serial Schedule luôn đúng (chuẩn gold). Serializable Schedule cũng đúng vì kết quả tương đương serial. C và D không phải điều kiện cho correctness.

---

### PHẦN C – CÂU HỎI ĐÚNG/SAI (Câu 191 – 200)

**Câu 191.** Deadlock xảy ra khi hai hoặc nhiều giao dịch chờ đợi nhau giải phóng khóa, tạo thành vòng chờ đợi (circular wait).
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Deadlock = circular wait: T1 đợi T2 giải phóng khóa, T2 đợi T1 giải phóng khóa → không giao dịch nào có thể tiến triển.

**Câu 192.** Cascading rollback là hiện tượng một giao dịch rollback dẫn đến các giao dịch khác cũng phải rollback vì đã đọc dirty data.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Cascading rollback: T1 rollback → T2 (đã đọc dirty data từ T1) cũng phải rollback → T3 (đã đọc từ T2) cũng rollback, gây hiệu ứng domino.

**Câu 193.** Mức Read Committed là mức cô lập mặc định phổ biến trong nhiều DBMS thương mại.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Read Committed là mức mặc định trong nhiều DBMS (PostgreSQL, Oracle, SQL Server) vì cân bằng tốt giữa bảo vệ dữ liệu và hiệu suất.

**Câu 194.** Strict Two-Phase Locking đảm bảo rằng một giao dịch không giải phóng bất kỳ khóa nào cho đến khi nó commit hoặc abort.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Strict 2PL: giữ tất cả khóa (cả LS và LX) cho đến khi giao dịch kết thúc (commit hoặc abort), ngăn non-repeatable read và cascading rollback.

**Câu 195.** Lost update là vấn đề chỉ xảy ra ở mức Read Uncommitted.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Lost update có thể xảy ra ở nhiều mức cô lập nếu không quản lý khóa đúng cách. Đây là vấn đề chung của concurrent control, không giới hạn ở Read Uncommitted.

**Câu 196.** Trong hệ thống có n giao dịch, số Serial Schedule là n! (n giai thừa).
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Mỗi Serial Schedule là một hoán vị (permutation) thứ tự thực hiện n giao dịch. Số hoán vị = n!.

**Câu 197.** Table locking ở mức Serializable có thể gây giảm hiệu suất đáng kể khi có nhiều giao dịch truy cập cùng bảng.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Table locking khóa toàn bộ bảng, ngăn tất cả giao dịch khác truy cập → bottleneck khi nhiều giao dịch cùng truy cập. Đây là trade-off của Serializable.

**Câu 198.** Giao dịch ở trạng thái Active có thể chuyển trực tiếp sang Aborted.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Theo sơ đồ trạng thái, Active phải chuyển sang Failed trước, rồi mới sang Aborted. Không có đường chuyển trực tiếp Active → Aborted.

**Câu 199.** Isolation Level và Isolation Property (thuộc tính cô lập ACID) là hai khái niệm giống nhau.
A. Đúng
B. Sai
*   **Đáp án:** B
*   **Giải thích:** Theo quiz slide: Isolation Level là mức cô lập cụ thể (Read Uncommitted, Read Committed, etc.), còn Isolation Property là thuộc tính ACID mô tả khả năng cô lập giao dịch. Hai khái niệm liên quan nhưng khác nhau.

**Câu 200.** Serializable là mức cô lập duy nhất có thể ngăn chặn phantom read bằng table locking hoặc index locking.
A. Đúng
B. Sai
*   **Đáp án:** A
*   **Giải thích:** Theo slide, chỉ Serializable sử dụng "Table locking or index locking to avoid phantoms." Các mức thấp hơn (Read Uncommitted, Read Committed, Repeatable Read) không ngăn phantom.

---

> **KẾT THÚC NGÂN HÀNG CÂU HỎI – 200 CÂU**
>
> **Tóm tắt phân bố:**
> | Đợt | Mức độ | Single-choice | Multiple-choice | True/False | Tổng |
> |------|--------|--------------|----------------|------------|------|
> | 1 | Nhận biết | Câu 1-30 | Câu 31-40 | Câu 41-50 | 50 |
> | 2 | Thông hiểu | Câu 51-80 | Câu 81-90 | Câu 91-100 | 50 |
> | 3 | Vận dụng | Câu 101-130 | Câu 131-140 | Câu 141-150 | 50 |
> | 4 | Vận dụng cao | Câu 151-180 | Câu 181-190 | Câu 191-200 | 50 |
