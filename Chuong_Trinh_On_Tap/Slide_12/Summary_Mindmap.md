# Tóm Tắt Kiến Thức & Sơ Đồ Tư Duy - Slide 12: Transaction Management – Part 1

## I. Tóm Tắt Lý Thuyết Cốt Lõi

### 1. Khái Niệm Giao Dịch (Transaction)
*   **Định nghĩa:** Một giao dịch (Transaction) là một chuỗi các thao tác đọc (read) và ghi (write) dữ liệu hoạt động logic như một đơn vị công việc duy nhất (one unit of work).
*   **Mục tiêu:** Bảo đảm tính toàn vẹn và tính chính xác của dữ liệu trong cơ sở dữ liệu khi có sự cố hệ thống hoặc truy cập đồng thời.
*   **Hai cơ chế hỗ trợ:** 
    *   *Concurrency Control* (Điều khiển đồng thời): Xử lý truy cập đồng thời của nhiều giao dịch.
    *   *Recovery* (Phục hồi): Khôi phục CSDL về trạng thái nhất quán gần nhất khi xảy ra lỗi bằng lệnh ROLLBACK.

### 2. Thuộc Tính ACID Của Giao Dịch
Một giao dịch phải đảm bảo đầy đủ 4 thuộc tính cơ bản sau để giữ CSDL ở trạng thái đúng đắn:
*   **Tính nguyên tố (Atomicity - All or Nothing):**
    *   *Định nghĩa:* Đảm bảo rằng hoặc toàn bộ các thao tác trong giao dịch được thực hiện thành công, hoặc không có thao tác nào được thực hiện.
    *   *Ví dụ:* Giao dịch chuyển 500 USD từ tài khoản A sang B gồm các bước: trừ tiền A và cộng tiền B. Nếu hệ thống sập (crash) ngay sau khi trừ tiền A nhưng chưa cộng tiền B, DBMS phải hoàn tác (rollback) để trả lại tiền cho A, tránh việc tiền của A bị mất mà B chưa nhận được.
*   **Tính nhất quán (Consistency):**
    *   *Định nghĩa:* Đảm bảo cơ sở dữ liệu chuyển từ trạng thái nhất quán này sang trạng thái nhất quán khác trước và sau khi giao dịch kết thúc.
    *   *Ví dụ:* Trong giao dịch chuyển tiền trên, tổng số tiền trong hai tài khoản ($A + B$) trước khi giao dịch bắt đầu và sau khi giao dịch kết thúc thành công phải luôn bằng một hằng số $C$ cố định.
*   **Tính cô lập (Isolation):**
    *   *Định nghĩa:* Đảm bảo rằng một giao dịch đang thực thi sẽ xuất hiện độc lập và không bị ảnh hưởng bởi các giao dịch khác chạy đồng thời. Kết quả trung gian của giao dịch đang chạy không được để lộ ra cho giao dịch khác nhìn thấy.
    *   *Ví dụ:* Khi giao dịch $T$ đang thực hiện chuyển tiền (A đã bị trừ nhưng B chưa được cộng), một giao dịch truy vấn $T'$ tính tổng số tiền $A + B$ sẽ không được phép đọc giá trị trung gian này (vì lúc đó $A + B$ sẽ bị hụt mất 500 USD), mà bắt buộc phải đọc trước khi $T$ chạy hoặc sau khi $T$ đã commit.
*   **Tính bền vững (Durability):**
    *   *Định nghĩa:* Đảm bảo rằng một khi giao dịch đã hoàn thành thành công (Committed) và người dùng nhận được thông báo, kết quả của giao dịch sẽ được lưu trữ vĩnh viễn trong CSDL và không bị mất đi ngay cả khi hệ thống bị sập (crash) lập tức sau đó.

### 3. Giao Diện Quản Trị Và Các Trạng Thái Giao Dịch
*   **Giao diện quản trị (Interface commands):**
    *   `Begin Trans`: Bắt đầu một giao dịch mới.
    *   `Commit()`: Hoàn thành giao dịch thành công, ghi nhận vĩnh viễn các thay đổi vào CSDL.
    *   `Abort()`: Hủy bỏ giao dịch, hoàn tác mọi thay đổi đã thực hiện về trạng thái ban đầu.
    *   `Savepoint Save()`: Tạo một điểm lưu trữ trung gian bên trong giao dịch.
    *   `Rollback(savepoint)`: Hoàn tác các thao tác quay về savepoint được chỉ định. Nếu `savepoint = 0` (hoặc không chỉ định), tương đương với `Abort()` toàn bộ giao dịch.
*   **Sơ đồ trạng thái giao dịch (Transaction States):**
    *   **Active (Hoạt động):** Trạng thái ban đầu khi giao dịch bắt đầu thực thi các thao tác đọc/ghi.
    *   **Partially Committed (Cam kết một phần):** Đạt được sau khi thao tác cuối cùng của giao dịch đã thực thi xong, nhưng dữ liệu thay đổi vẫn còn trên bộ nhớ đệm (buffer) chưa ghi xuống đĩa cứng vật lý.
    *   **Committed (Đã cam kết):** Đạt được sau khi DBMS ghi thành công tất cả dữ liệu thay đổi xuống thiết bị lưu trữ vật lý (đĩa cứng). Giao dịch kết thúc thành công.
    *   **Failed (Bị lỗi):** Trạng thái xảy ra khi giao dịch không thể tiếp tục thực thi bình thường do lỗi logic, lỗi phần cứng hoặc bị DBMS phát hiện deadlock.
    *   **Aborted (Đã hủy bỏ):** Trạng thái sau khi giao dịch bị lỗi đã được phục hồi (rollback) đưa CSDL về trạng thái trước khi giao dịch bắt đầu. Hệ thống có thể chọn chạy lại (restart) hoặc hủy hẳn giao dịch.

### 4. Điều Khiển Đồng Thời Và Lịch Trình (Concurrency Control & Scheduling)
*   **Điều khiển đồng thời (Concurrency Control):** Nhằm cho phép nhiều giao dịch truy cập đồng thời vào CSDL mà không vi phạm tính toàn vẹn dữ liệu, đảm bảo không mất mát cập nhật của các giao dịch đã committed và không để lại vết của giao dịch bị aborted.
*   **Lịch trình (Schedule):** Là thứ tự sắp xếp tuyến tính (linear ordering) các thao tác đọc/ghi của một tập hợp các giao dịch thực thi đồng thời.
*   **Lịch trình tuần tự (Serial Schedule):** Lịch trình thực hiện lần lượt từng giao dịch một, giao dịch này kết thúc thành công thì giao dịch khác mới bắt đầu chạy (không có sự đan xen thao tác). Lịch trình tuần tự luôn đảm bảo tính nhất quán của CSDL.
*   **Lịch trình khả tuần tự (Serializable Schedule):** Lịch trình có sự đan xen (concurrent) các thao tác của nhiều giao dịch nhưng cho ra kết quả cuối cùng tương đương với một lịch trình tuần tự nào đó.

### 5. Cơ Chế Khóa (Locking Mechanism)
Khóa (Lock) là cơ chế đồng bộ hóa để giới hạn quyền truy cập vào các phần tử dữ liệu khi chạy đồng thời.
*   **Hai loại khóa cơ bản:**
    *   **Khóa chia sẻ (Shared Lock - LS):** Cấp quyền đọc dữ liệu cho giao dịch nhưng không được phép ghi dữ liệu (`readable but can not write`). Nhiều giao dịch có thể cùng giữ khóa LS trên một phần tử dữ liệu cùng lúc.
    *   **Khóa độc quyền (Exclusive Lock - LX):** Cấp cả quyền đọc và ghi dữ liệu cho giao dịch (`read and write`). Chỉ duy nhất một giao dịch được giữ khóa LX trên một phần tử dữ liệu tại một thời điểm.
    *   **Mở khóa (Unlock - UN/UN(D)):** Giải phóng khóa đã giữ trên dữ liệu.
*   **Bảng tương thích khóa (Lock Compatibility Matrix):**

    | Khóa yêu cầu \ Khóa đang giữ | Shared Lock (LS) | Exclusive Lock (LX) |
    | :--- | :---: | :---: |
    | **Shared Lock (LS)** | **True** (Được cấp) | **False** (Phải chờ) |
    | **Exclusive Lock (LX)** | **False** (Phải chờ) | **False** (Phải chờ) |

### 6. Cấp Độ Cô Lập Giao Dịch (Isolation Levels) & Các Hiện Tượng Dị Thường
Các cấp độ cô lập xác định mức độ DBMS bảo vệ giao dịch khỏi các hiện tượng truy cập đồng thời:

1.  **Read Uncommitted (Đọc dữ liệu chưa cam kết):**
    *   *Cơ chế khóa:* Giữ khóa độc quyền (LX) khi thực hiện thao tác ghi cho đến khi commit. Không yêu cầu khóa khi đọc (không khóa LS).
    *   *Ngăn chặn:* Lost Update.
    *   *Dị thường có thể xảy ra:* Dirty Read, Non-repeatable Read, Phantom.
2.  **Read Committed (Đọc dữ liệu đã cam kết):**
    *   *Cơ chế khóa:* Khóa LX giữ đến cuối giao dịch. Khóa LS được giải phóng ngay lập tức sau khi thao tác đọc kết thúc.
    *   *Ngăn chặn:* Lost Update, Dirty Read.
    *   *Dị thường có thể xảy ra:* Non-repeatable Read, Phantom.
3.  **Repeatable Read (Đọc lặp lại được):**
    *   *Cơ chế khóa:* Áp dụng khóa hai pha nghiêm ngặt (Strict 2PL) - cả khóa LS và LX đều phải giữ cho đến khi giao dịch kết thúc (Commit/Abort).
    *   *Ngăn chặn:* Lost Update, Dirty Read, Non-repeatable Read.
    *   *Dị thường có thể xảy ra:* Phantom.
4.  **Serializable (Khả tuần tự hóa):**
    *   *Cơ chế khóa:* Khóa ở cấp độ bảng (Table locking) hoặc khóa chỉ mục (Index locking) để tránh các bản ghi ảo xen vào.
    *   *Ngăn chặn:* Ngăn ngừa tất cả các dị thường (kể cả Phantom).

*   **Các hiện tượng dị thường đồng thời:**
    *   **Lost Update (Mất mát cập nhật):** T1 ghi dữ liệu, T2 ghi đè lên dữ liệu đó trước khi T1 commit, làm mất cập nhật của T1.
    *   **Dirty Read (Đọc bẩn):** T1 ghi dữ liệu nhưng chưa commit, T2 đọc dữ liệu này. Sau đó T1 abort/rollback, dữ liệu T2 đã đọc trở thành vô giá trị (ảo).
    *   **Non-repeatable Read (Đọc không lặp lại được):** T1 đọc dòng dữ liệu, T2 cập nhật dòng đó và commit, T1 đọc lại dòng đó lần hai và thấy giá trị đã bị thay đổi.
    *   **Phantom (Bản ghi ảo):** T1 truy vấn danh sách dòng thỏa mãn điều kiện, T2 chèn một dòng mới thỏa mãn điều kiện đó và commit, T1 truy vấn lại lần hai thấy xuất hiện dòng mới (dòng ma).

---

## II. Sơ Đồ Tư Duy (Mindmap)

```mermaid
graph TD
    Root["Quản Lý Giao Dịch - Transaction Management (Part 1)"] --> Transaction["1. Khái Niệm Giao Dịch"]
    Root --> ACID["2. Thuộc Tính ACID"]
    Root --> InterfaceState["3. Trạng Thái & Giao Diện"]
    Root --> Concurrency["4. Điều Khiển Đồng Thời"]
    Root --> Locking["5. Cơ Chế Khóa"]
    Root --> Isolation["6. Cấp Độ Cô Lập & Dị Thường"]

    %% Nhánh 1: Khái niệm
    Transaction --> TransDef["Transaction: Chuỗi đọc/ghi hoạt động như một đơn vị công việc duy nhất"]
    Transaction --> TransGoal["Mục tiêu: Đảm bảo toàn vẹn dữ liệu khi lỗi hoặc chạy song song"]

    %% Nhánh 2: Thuộc tính ACID
    ACID --> Atomicity["A - Atomicity (Nguyên tố): Thực hiện hết hoặc không gì cả (All or Nothing)"]
    ACID --> Consistency["C - Consistency (Nhất quán): Giữ CSDL ở trạng thái đúng đắn trước/sau giao dịch"]
    ACID --> IsolationACID["I - Isolation (Cô lập): Các giao dịch chạy song song không nhìn thấy kết quả trung gian"]
    ACID --> Durability["D - Durability (Bền vững): Dữ liệu commit được lưu vĩnh viễn dù sập nguồn"]

    %% Nhánh 3: Trạng thái & Giao diện
    InterfaceState --> Commands["Lệnh: Begin Trans, Commit, Abort, Savepoint, Rollback"]
    InterfaceState --> States["Trạng thái: Active -> Partially Committed -> Committed / Failed -> Aborted"]

    %% Nhánh 4: Điều khiển đồng thời
    Concurrency --> SchDef["Schedule (Lịch trình): Thứ tự sắp xếp các thao tác của nhiều giao dịch"]
    Concurrency --> SchSerial["Serial Schedule: Thực hiện tuần tự từng giao dịch (Không đan xen)"]
    Concurrency --> SchSerializable["Serializable Schedule: Đan xen nhưng kết quả tương đương tuần tự"]

    %% Nhánh 5: Cơ chế khóa
    Locking --> LockTypes["Loại khóa"]
    LockTypes --> LS["LS (Shared Lock): Khóa chia sẻ chỉ cho phép đọc, không cho ghi"]
    LockTypes --> LX["LX (Exclusive Lock): Khóa độc quyền cho phép cả đọc và ghi"]
    Locking --> Matrix["Bảng tương thích: LS-LS (True); LS-LX (False); LX-LX (False)"]

    %% Nhánh 6: Cô lập & Dị thường
    Isolation --> Anomalies["Dị thường"]
    Anomalies --> LostUpdate["Lost Update: Ghi đè làm mất cập nhật chưa commit"]
    Anomalies --> DirtyRead["Dirty Read: Đọc dữ liệu chưa commit rồi bị rollback"]
    Anomalies --> NonRepRead["Non-repeatable Read: Đọc lại 1 dòng thấy giá trị thay đổi"]
    Anomalies --> Phantom["Phantom: Truy vấn lại thấy xuất hiện thêm dòng mới"]
    Isolation --> Levels["Cấp độ cô lập (Isolation Levels)"]
    Levels --> RU["Read Uncommitted: Giữ khóa LX khi ghi; không khóa khi đọc (Chặn Lost Update)"]
    Levels --> RC["Read Committed: Giải phóng khóa LS ngay sau khi đọc (Chặn Dirty Read)"]
    Levels --> RR["Repeatable Read: Strict 2PL - Giữ mọi khóa đến cuối giao dịch (Chặn Đọc không lặp)"]
    Levels --> SE["Serializable: Khóa cấp bảng/chỉ mục (Chặn tất cả kể cả Phantom)"]
```
