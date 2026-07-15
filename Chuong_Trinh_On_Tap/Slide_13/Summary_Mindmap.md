# 📚 SLIDE 13: TRANSACTION MANAGEMENT – PART 2

## TÓM TẮT KIẾN THỨC CỐT LÕI

---

## 1. Transaction & Recovery (Giao dịch và Phục hồi)

### 1.1. Khái niệm Transaction (Giao dịch)

- **Transaction** là một tập hợp các hành động (actions) nhằm **bảo toàn tính nhất quán** (consistency) của cơ sở dữ liệu.
- **Nguyên tắc cốt lõi:**
  - NẾU giao dịch T bắt đầu với một **trạng thái nhất quán** (consistent state),
  - VÀ T được thực thi **một cách cô lập** (in isolation),
  - THÌ T sẽ **để lại trạng thái nhất quán** khi kết thúc.

### 1.2. Các vấn đề (Problems)

Tính nhất quán có thể bị vi phạm (Constraint violation) do:

| Nguyên nhân | Mô tả |
|---|---|
| **Transaction bug** | Lỗi logic trong chính giao dịch |
| **DBMS bug** | Lỗi trong hệ quản trị CSDL |
| **Hardware failure** | Lỗi phần cứng (mất điện, hỏng đĩa) |
| **Data sharing** | Xung đột khi nhiều giao dịch truy cập cùng dữ liệu |

---

## 2. Failures (Sự cố)

### 2.1. Phân loại sự cố (Classification)

```
Sự kiện (Events)
├── Mong muốn (Desired)
└── Không mong muốn (Undesired)
    ├── Dự đoán được (Expected) → Có thể xử lý
    └── Không dự đoán được (Unexpected) → Khó xử lý
```

- **Các loại lỗi phần cứng:**
  - **CPU failure**: Lỗi bộ xử lý
  - **Memory failure**: Lỗi bộ nhớ chính (dữ liệu mất khi mất điện)
  - **Disk failure**: Lỗi đĩa cứng (dữ liệu bị mất vĩnh viễn)

### 2.2. Cách xử lý (How to do)

- **Phục hồi (Recovery):** ROLLBACK (quay lui) về **trạng thái nhất quán cuối cùng** (last consistency state).
- **Đảm bảo hai tính chất ACID quan trọng:**
  - **Atomicity (Tính nguyên tử):** Giao dịch hoặc thực hiện toàn bộ, hoặc không thực hiện gì.
  - **Durability (Tính bền vững):** Dữ liệu đã commit phải được lưu trữ vĩnh viễn.
- **Công cụ:** Sử dụng **LOG** (nhật ký giao dịch).

---

## 3. Transaction Log (Nhật ký giao dịch)

### 3.1. Log Record (Bản ghi nhật ký)

| Bản ghi | Ý nghĩa |
|---|---|
| `<start T>` | Giao dịch T **bắt đầu** |
| `<commit T>` | Giao dịch T **hoàn tất thành công** |
| `<abort T>` | Giao dịch T **bị hủy bỏ** |
| `<T, X, v, w>` | Giao dịch T **cập nhật** phần tử X từ giá trị cũ v sang giá trị mới w |

> [!IMPORTANT]
> **Quản lý Log:**
> - Log được xử lý trong **bộ nhớ chính** (main memory).
> - Log được đẩy ra **bộ nhớ ngoài** (external memory / disk) **khi có thể**.

---

### 3.2. Undo Logging (Ghi nhật ký hoàn tác)

#### Nguyên tắc (Rules):

| # | Quy tắc | Mô tả |
|---|---|---|
| **U1** | Ghi log với **giá trị CŨ** (OLD value) | Bản ghi: `<T, X, v>` với v là giá trị cũ |
| **U2** | **WAL – Write Ahead Logging** | Trước khi X được ghi lên đĩa, log record phải được ghi lên đĩa trước |
| **U3** | Trước khi commit được flush | **Tất cả** các thao tác ghi dữ liệu phải hoàn tất trên đĩa |

#### Thứ tự thao tác Undo Logging:
```
1. Ghi log record (trong memory)
2. Flush log ra disk (WAL)
3. Ghi dữ liệu thực tế ra disk
4. Ghi <commit T> vào log
5. Flush commit record ra disk
```

#### Phục hồi với Undo Logging:

```
Bước 1: Tìm tập S = các giao dịch chưa hoàn tất
         (có <start Ti> nhưng KHÔNG có <commit Ti> hoặc <abort Ti>)

Bước 2: Duyệt log từ CUỐI lên ĐẦU (backward)
         Với mỗi <Ti, X, v>:
           Nếu Ti ∈ S thì:
             Write(X, v)    → Ghi giá trị cũ v vào X
             Output(X)      → Đẩy X ra đĩa

Bước 3: Ghi <abort Ti> cho mỗi Ti ∈ S
```

> [!NOTE]
> Undo Logging khôi phục giá trị **CŨ** cho các giao dịch chưa commit.

---

### 3.3. Redo Logging (Ghi nhật ký làm lại)

#### Nguyên tắc (Rules):

| # | Quy tắc | Mô tả |
|---|---|---|
| **R1** | Ghi log với **giá trị MỚI** (NEW value) | Bản ghi: `<T, X, w>` với w là giá trị mới |
| **R2** | Trước khi X ghi lên đĩa | **Tất cả** log records kể cả commit phải đã trên đĩa |
| **R3** | Flush log khi commit | Ghi commit record và flush ngay |
| **R4** | Ghi END sau khi flush | Sau khi tất cả dữ liệu DB đã flush, ghi `<T, end>` |

#### Thứ tự thao tác Redo Logging:
```
1. Ghi log record (trong memory)
2. Ghi <commit T> vào log
3. Flush tất cả log (bao gồm commit) ra disk
4. Ghi dữ liệu thực tế ra disk
5. Ghi <T, end> vào log
```

#### Phục hồi với Redo Logging:

```
Bước 1: Tìm tập S = các giao dịch đã commit nhưng chưa end
         (có <Ti, commit> nhưng KHÔNG có <Ti, end>)

Bước 2: Duyệt log từ ĐẦU đến CUỐI (forward)
         Với mỗi <Ti, X, v>:
           Nếu Ti ∈ S thì:
             Write(X, v)    → Ghi giá trị mới v vào X
             Output(X)      → Đẩy X ra đĩa

Bước 3: Ghi <Ti, end> cho mỗi Ti ∈ S
```

> [!NOTE]
> Redo Logging khôi phục giá trị **MỚI** cho các giao dịch đã commit nhưng chưa ghi xong dữ liệu.

---

### 3.4. So sánh Undo vs Redo Logging

| Tiêu chí | Undo Logging | Redo Logging |
|---|---|---|
| **Giá trị lưu trong log** | Giá trị CŨ (old value) | Giá trị MỚI (new value) |
| **Thời điểm ghi dữ liệu ra đĩa** | **Trước** commit | **Sau** commit |
| **Thời điểm flush log** | Trước ghi dữ liệu (WAL) | Trước ghi dữ liệu (kể cả commit) |
| **Hướng duyệt log khi recovery** | **Ngược** (backward) | **Xuôi** (forward) |
| **Giao dịch cần phục hồi** | Giao dịch **chưa commit** | Giao dịch **đã commit chưa end** |
| **Hành động phục hồi** | Khôi phục giá trị cũ | Áp dụng lại giá trị mới |
| **Nhược điểm** | Cần truy cập đĩa **sớm** sau khi thực hiện | Cần giữ dữ liệu trong **bộ nhớ** cho đến commit |

> [!TIP]
> **Mẹo nhớ:**
> - **Undo** = "Hoàn tác" → Lưu giá trị **cũ** → Duyệt **ngược**
> - **Redo** = "Làm lại" → Lưu giá trị **mới** → Duyệt **xuôi**

---

## 4. Checkpoint (Điểm kiểm tra)

### 4.1. Mục đích (Purpose)

- **Giảm thời gian phục hồi** (decrease recovery time).
- Làm cho **một phần log không cần thiết nữa** (makes portion of log unneeded).
- Cho phép **xóa bớt log cũ** (delete old log files).

### 4.2. Checkpoint cho Undo Logging

```
Quy trình:
1. Ghi <start ckpt(T1, T2, ...)>   → Liệt kê các giao dịch đang hoạt động
2. Đợi tất cả T1, T2, ... hoàn tất (commit hoặc abort)
   (KHÔNG ngăn giao dịch mới bắt đầu)
3. Ghi <end ckpt>

Khi Recovery:
- Nếu gặp <end ckpt>: Chỉ cần quét ngược đến <start ckpt(...)>
- Nếu KHÔNG gặp <end ckpt>: Quét ngược đến <start Ti> sớm nhất trong danh sách
```

### 4.3. Checkpoint cho Redo Logging

- Tương tự Undo nhưng áp dụng cho Redo Logging.
- Checkpoint ghi lại các giao dịch đã commit nhưng chưa ghi end.

### 4.4. Checkpoint cho Undo/Redo Logging

- **Kết hợp cả Undo và Redo** trong cùng một log.
- **Định dạng log:** `<T, X, old_value, new_value>` → Lưu **cả giá trị cũ VÀ mới**.
- Cho phép **linh hoạt** trong việc ghi dữ liệu ra đĩa (trước hoặc sau commit).

---

## 📊 SƠ ĐỒ TƯ DUY TỔNG QUAN

```mermaid
mindmap
  root((Transaction Management<br/>Part 2))
    Transaction & Recovery
      Consistency Preservation
        Start consistent state
        Execute in isolation
        End consistent state
      Constraint Violations
        Transaction bug
        DBMS bug
        Hardware failure
        Data sharing
    Failures
      Classification
        Desired vs Undesired
        Expected vs Unexpected
      Hardware Failures
        CPU failure
        Memory failure
        Disk failure
      Recovery Method
        ROLLBACK
        Ensure Atomicity
        Ensure Durability
        Using LOG
    Transaction Log
      Log Records
        start T
        commit T
        abort T
        T X v w
      Undo Logging
        OLD value
        WAL rule
        Backward recovery
      Redo Logging
        NEW value
        Commit before write
        Forward recovery
      Undo vs Redo
        Disk access timing
        Memory requirements
    Checkpoint
      Purpose
        Reduce recovery time
        Remove old logs
      Undo Checkpoint
        start ckpt
        end ckpt
      Redo Checkpoint
      Undo Redo Checkpoint
        Both old and new values
```

---

## 📊 SƠ ĐỒ QUY TRÌNH UNDO LOGGING

```mermaid
flowchart TD
    A["Bắt đầu Transaction T"] --> B["Ghi < start T > vào Log"]
    B --> C["Thực hiện thao tác: Đọc X"]
    C --> D["Ghi Log < T, X, old_value >"]
    D --> E["FLUSH Log ra Disk<br/>(WAL - Write Ahead Logging)"]
    E --> F["Ghi dữ liệu X mới ra Disk"]
    F --> G{"Tất cả thao tác<br/>hoàn tất?"}
    G -->|Chưa| C
    G -->|Rồi| H["Ghi < commit T > vào Log"]
    H --> I["FLUSH commit ra Disk"]

    style A fill:#4CAF50,color:#fff
    style E fill:#FF9800,color:#fff
    style F fill:#2196F3,color:#fff
    style H fill:#9C27B0,color:#fff
    style I fill:#f44336,color:#fff
```

---

## 📊 SƠ ĐỒ QUY TRÌNH REDO LOGGING

```mermaid
flowchart TD
    A2["Bắt đầu Transaction T"] --> B2["Ghi < start T > vào Log"]
    B2 --> C2["Thực hiện thao tác: Đọc X"]
    C2 --> D2["Ghi Log < T, X, new_value >"]
    D2 --> G2{"Tất cả thao tác<br/>hoàn tất?"}
    G2 -->|Chưa| C2
    G2 -->|Rồi| H2["Ghi < commit T > vào Log"]
    H2 --> E2["FLUSH toàn bộ Log<br/>(bao gồm commit) ra Disk"]
    E2 --> F2["Ghi dữ liệu X mới ra Disk"]
    F2 --> I2["Ghi < end T > vào Log"]

    style A2 fill:#4CAF50,color:#fff
    style H2 fill:#9C27B0,color:#fff
    style E2 fill:#FF9800,color:#fff
    style F2 fill:#2196F3,color:#fff
    style I2 fill:#f44336,color:#fff
```

---

## 📊 SƠ ĐỒ QUY TRÌNH RECOVERY

```mermaid
flowchart LR
    subgraph UNDO["UNDO Recovery"]
        direction TB
        U1["Quét log từ CUỐI → ĐẦU"] --> U2["Tìm giao dịch<br/>CHƯA commit"]
        U2 --> U3["Khôi phục<br/>giá trị CŨ"]
        U3 --> U4["Ghi < abort Ti >"]
    end

    subgraph REDO["REDO Recovery"]
        direction TB
        R1["Quét log từ ĐẦU → CUỐI"] --> R2["Tìm giao dịch<br/>ĐÃ commit, CHƯA end"]
        R2 --> R3["Áp dụng lại<br/>giá trị MỚI"]
        R3 --> R4["Ghi < end Ti >"]
    end

    style UNDO fill:#fff3e0
    style REDO fill:#e3f2fd
```

---

## 📊 SƠ ĐỒ CHECKPOINT

```mermaid
flowchart TD
    subgraph CK["Quy trình Checkpoint - Undo Logging"]
        direction TB
        CK1["Ghi < start ckpt(T1, T2,...) ><br/>Liệt kê giao dịch đang hoạt động"] --> CK2["Đợi T1, T2,... hoàn tất<br/>(commit hoặc abort)"]
        CK2 --> CK3["Các giao dịch mới<br/>vẫn có thể bắt đầu"]
        CK3 --> CK4["Ghi < end ckpt >"]
    end

    subgraph REC["Recovery với Checkpoint"]
        direction TB
        R1{"Tìm thấy<br/>< end ckpt > ?"} -->|Có| R2["Quét ngược đến<br/>< start ckpt >"]
        R1 -->|Không| R3["Quét ngược đến<br/>< start Ti > sớm nhất"]
    end

    style CK fill:#e8f5e9
    style REC fill:#fce4ec
```

---

## 🔑 BẢNG TÓM TẮT NHANH

| Khái niệm | Từ khóa cần nhớ |
|---|---|
| **Transaction** | Tập hành động bảo toàn consistency |
| **Recovery** | ROLLBACK về trạng thái nhất quán cuối cùng |
| **Log** | Công cụ đảm bảo Atomicity + Durability |
| **Undo Logging** | Giá trị CŨ + WAL + Ghi đĩa TRƯỚC commit + Duyệt NGƯỢC |
| **Redo Logging** | Giá trị MỚI + Commit TRƯỚC ghi đĩa + Duyệt XUÔI |
| **Undo/Redo Logging** | Lưu CẢ HAI giá trị cũ và mới |
| **Checkpoint** | Giảm thời gian recovery + Xóa log cũ |
| **WAL** | Write Ahead Logging – Log phải ghi trước dữ liệu |

---

> [!CAUTION]
> **Những điểm HAY SAI trong thi:**
> 1. Nhầm lẫn hướng duyệt log: Undo duyệt **ngược**, Redo duyệt **xuôi**
> 2. Nhầm giá trị lưu: Undo lưu **cũ**, Redo lưu **mới**
> 3. Nhầm thời điểm ghi đĩa: Undo ghi đĩa **trước** commit, Redo ghi đĩa **sau** commit
> 4. Log phục vụ cho **Recovery** (phục hồi), KHÔNG phải Concurrency Control (kiểm soát đồng thời)
> 5. Checkpoint giúp **giảm thời gian recovery** VÀ **xóa log cũ** (cả hai)
