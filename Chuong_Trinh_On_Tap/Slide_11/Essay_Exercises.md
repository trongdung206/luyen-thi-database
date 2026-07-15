# Bài Tập Tự Luận Chuyên Sâu: Xử lý & Tối ưu hóa Truy vấn (Query Processing & Optimization)

---

## BÀI TẬP 1: Tối ưu hóa cây truy vấn bằng Heuristics (3.5 điểm)

### Đề bài
Cho lược đồ cơ sở dữ liệu quan hệ quản lý học tập tại một trường Đại học gồm hai bảng sau:
- **student**(`student_id`, `name`, `age`, `clazz_id`)
- **clazz**(`clazz_id`, `name`, `faculty`)

Xét câu truy vấn SQL tìm tên sinh viên và tên lớp học của các sinh viên trên 20 tuổi thuộc khoa 'CNTT':
```sql
SELECT student.name, clazz.name
FROM student, clazz
WHERE student.clazz_id = clazz.clazz_id
  AND student.age > 20
  AND clazz.faculty = 'CNTT';
```

1. **(1.0 điểm)** Hãy biểu diễn câu truy vấn trên dưới dạng cây đại số quan hệ (Query Tree) ban đầu chưa tối ưu (tương ứng trực tiếp với phép Tích Descartes và phép chọn lọc ở mệnh đề WHERE).
2. **(1.5 điểm)** Áp dụng các quy tắc tối ưu hóa Heuristics từng bước để biến đổi cây đại số quan hệ ban đầu. Giải thích rõ quy tắc tương đương nào đã được áp dụng trong mỗi bước.
3. **(1.0 điểm)** Vẽ cây đại số quan hệ tối ưu hóa cuối cùng sau khi đã đẩy các phép chọn và phép chiếu xuống thấp nhất có thể.

---

### Lời giải chi tiết

#### 1. Cây đại số quan hệ ban đầu chưa tối ưu:
Mặc định, Parser sẽ chuyển dịch câu truy vấn chứa nhiều bảng ở mệnh đề `FROM` thành phép Tích Descartes ($\times$). Mệnh đề `WHERE` được chuyển thành một phép chọn ($\sigma$) lớn với điều kiện logic liên hợp ($\land$). Mệnh đề `SELECT` được chuyển thành phép chiếu ($\pi$).

Biểu thức đại số quan hệ ban đầu:
$$E_{init} = \pi_{student.name, clazz.name} \left( \sigma_{student.clazz\_id = clazz.clazz\_id \land student.age > 20 \land clazz.faculty = 'CNTT'} (student \times clazz) \right)$$

*Mô tả cây truy vấn ban đầu (từ dưới lên):*
- Lá: Hai quan hệ `student` và `clazz`.
- Nút cha của lá: Phép tích Descartes `student` $\times$ `clazz`.
- Nút tiếp theo: Phép chọn $\sigma_{student.clazz\_id = clazz.clazz\_id \land student.age > 20 \land clazz.faculty = 'CNTT'}$.
- Nút gốc (root): Phép chiếu $\pi_{student.name, clazz.name}$.

---

#### 2. Các bước biến đổi tối ưu hóa bằng Heuristics:

* **Bước 1: Phân rã phép chọn liên hợp (Conjunctive Selection)**
  - *Quy tắc áp dụng:* $\sigma_{\theta_1 \land \theta_2 \land \theta_3}(E) \equiv \sigma_{\theta_1}(\sigma_{\theta_2}(\sigma_{\theta_3}(E)))$ (Luật phân rã phép chọn).
  - *Biến đổi:*
    $$E_1 = \pi_{student.name, clazz.name} \left( \sigma_{student.clazz\_id = clazz.clazz\_id} \left( \sigma_{student.age > 20} \left( \sigma_{clazz.faculty = 'CNTT'} (student \times clazz) \right) \right) \right)$$

* **Bước 2: Di chuyển phép chọn xuống dưới cây (Pushing Selections Down)**
  - *Quy tắc áp dụng:* Phép chọn phân phối qua phép tích Descartes / kết nối: $\sigma_{\theta}(E_1 \times E_2) \equiv \sigma_{\theta}(E_1) \times E_2$ nếu $\theta$ chỉ chứa các thuộc tính thuộc quan hệ $E_1$.
  - *Phân tích:*
    - Điều kiện `student.age > 20` chỉ chứa thuộc tính của bảng `student`. Ta đẩy phép chọn này trực tiếp xuống nhánh của bảng `student`.
    - Điều kiện `clazz.faculty = 'CNTT'` chỉ chứa thuộc tính của bảng `clazz`. Ta đẩy phép chọn này trực tiếp xuống nhánh của bảng `clazz`.
  - *Biến đổi:*
    $$E_2 = \pi_{student.name, clazz.name} \left( \sigma_{student.clazz\_id = clazz.clazz\_id} \left( \sigma_{student.age > 20}(student) \times \sigma_{clazz.faculty = 'CNTT'}(clazz) \right) \right)$$

* **Bước 3: Chuyển đổi Tích Descartes kết hợp Chọn thành phép Kết nối (Join)**
  - *Quy tắc áp dụng:* $\sigma_{\theta}(E_1 \times E_2) \equiv E_1 \bowtie_{\theta} E_2$.
  - *Biến đổi:* Thay thế phép tích Descartes và phép chọn liên kết khóa ngoại bằng phép kết nối có điều kiện (Theta Join):
    $$E_3 = \pi_{student.name, clazz.name} \left( \sigma_{student.age > 20}(student) \bowtie_{student.clazz\_id = clazz.clazz\_id} \sigma_{clazz.faculty = 'CNTT'}(clazz) \right)$$

* **Bước 4: Đẩy phép chiếu xuống dưới (Pushing Projections Down)**
  - *Quy tắc áp dụng:* $\pi_{L_1 \cup L_2}(E_1 \bowtie_{\theta} E_2) \equiv \pi_{L_1}(E_1) \bowtie_{\theta} \pi_{L_2}(E_2)$.
  - *Phân tích:* Để giảm kích thước bộ nhớ đệm cho phép kết nối, ta chỉ giữ lại các cột cần thiết cho phép kết nối và phép chiếu cuối cùng.
    - Nhánh `student`: Cần giữ lại `name` (để hiển thị) và `clazz_id` (để kết nối).
    - Nhánh `clazz`: Cần giữ lại `name` (để hiển thị) và `clazz_id` (để kết nối).
  - *Biến đổi:*
    $$E_{final} = \pi_{student.name, clazz.name} \left( \pi_{student.name, student.clazz\_id}(\sigma_{student.age > 20}(student)) \bowtie_{student.clazz\_id = clazz.clazz\_id} \pi_{clazz.name, clazz.clazz\_id}(\sigma_{clazz.faculty = 'CNTT'}(clazz)) \right)$$

---

#### 3. Cây đại số quan hệ tối ưu hóa cuối cùng:

```mermaid
graph TD
    Root["Π student.name, clazz.name"] --> Join["⋈ student.clazz_id = clazz.clazz_id"]
    Join --> ProjL["Π student.name, student.clazz_id"]
    Join --> ProjR["Π clazz.name, clazz.clazz_id"]
    ProjL --> SelL["σ student.age > 20"]
    ProjR --> SelR["σ clazz.faculty = 'CNTT'"]
    SelL --> Student["Table: student"]
    SelR --> Clazz["Table: clazz"]
```

---

### Biểu điểm chấm bài 1
- **Câu 1: 1.0 điểm**
  - Viết đúng biểu thức ĐSQH ban đầu chưa tối ưu: 0.5 điểm.
  - Vẽ hoặc mô tả đúng cấu trúc cây truy vấn ban đầu: 0.5 điểm.
- **Câu 2: 1.5 điểm**
  - Thực hiện phân rã và đẩy đúng phép chọn của `student` xuống dưới: 0.5 điểm.
  - Thực hiện đẩy đúng phép chọn của `clazz` xuống dưới: 0.5 điểm.
  - Chuyển đổi chính xác tích Descartes + chọn thành phép kết nối: 0.5 điểm.
- **Câu 3: 1.0 điểm**
  - Áp dụng phép chiếu sớm ở các nhánh để loại bỏ cột thừa trước khi kết nối: 0.5 điểm.
  - Vẽ đúng cây truy vấn tối ưu cuối cùng (như sơ đồ Mermaid): 0.5 điểm.

---

## BÀI TẬP 2: Đánh giá chi phí đĩa I/O của các thuật toán Join (3.5 điểm)

### Đề bài
Cho hai quan hệ $R$ và $S$ cần thực hiện phép kết nối trên thuộc tính chung $A$ ($R \bowtie_{R.A = S.A} S$). Các thông số thống kê từ Database Catalog được cho như sau:
- Số lượng block của $R$: $B_R = 600$ block.
- Số lượng bộ của $R$: $N_R = 12,000$ bộ.
- Số lượng block của $S$: $B_S = 4,000$ block.
- Số lượng bộ của $S$: $N_S = 80,000$ bộ.
- Bộ nhớ đệm RAM dành cho phép kết nối có dung lượng $M = 3$ block (1 block đệm đọc dữ liệu từ bảng ngoài, 1 block đệm đọc dữ liệu từ bảng trong, 1 block cho kết quả đầu ra).

1. **(1.5 điểm)** Tính chi phí Disk I/O (số block cần đọc từ đĩa) của thuật toán **Nested-loop Join** mức block (Block-oriented Nested-loop Join) trong hai trường hợp:
   - Trường hợp 1: Chọn $R$ làm quan hệ vòng ngoài (outer relation).
   - Trường hợp 2: Chọn $S$ làm quan hệ vòng ngoài (outer relation).
   Từ đó rút ra kết luận về nguyên tắc lựa chọn bảng ngoài/bảng trong để tối ưu hóa chi phí.
2. **(1.5 điểm)** Giả sử quan hệ $S$ có một chỉ mục B+ Tree trên thuộc tính kết nối $A$. Cây chỉ mục này có độ cao $h = 3$ (gồm 3 block chỉ mục cần đọc để đi từ gốc đến lá). Mỗi giá trị của $R.A$ khớp với trung bình đúng 1 bộ của $S$.
   Hãy tính chi phí Disk I/O của thuật toán **Single-loop Index Join** (Index Nested-loop Join) với $R$ là quan hệ vòng ngoài.
3. **(0.5 điểm)** So sánh kết quả chi phí Disk I/O của các thuật toán trên và đưa ra đánh giá thuật toán nào tối ưu nhất cho truy vấn này.

---

### Lời giải chi tiết

#### 1. Tính chi phí Block-oriented Nested-loop Join:
Công thức tính chi phí Disk I/O của thuật toán Block-oriented Nested-loop Join khi bộ nhớ đệm hạn chế ($M = 3$) là:
$$\text{Cost} = B_{\text{outer}} + (B_{\text{outer}} \times B_{\text{inner}})$$
Trong đó bảng ngoài (outer relation) được nạp tuần tự từng block vào RAM, ứng với mỗi block bảng ngoài, ta phải quét toàn bộ các block của bảng trong (inner relation) từ đĩa.

* **Trường hợp 1: Chọn $R$ làm quan hệ vòng ngoài ($B_{\text{outer}} = B_R = 600$, $B_{\text{inner}} = B_S = 4,000$)**
  - Số block đọc từ đĩa:
    $$\text{Cost}_1 = B_R + (B_R \times B_S) = 600 + (600 \times 4,000) = 600 + 2,400,000 = 2,400,600 \text{ block I/O.}$$

* **Trường hợp 2: Chọn $S$ làm quan hệ vòng ngoài ($B_{\text{outer}} = B_S = 4,000$, $B_{\text{inner}} = B_R = 600$)**
  - Số block đọc từ đĩa:
    $$\text{Cost}_2 = B_S + (B_S \times B_R) = 4,000 + (4,000 \times 600) = 4,000 + 2,400,000 = 2,404,000 \text{ block I/O.}$$

* **Kết luận:**
  - Ta thấy $\text{Cost}_1 < \text{Cost}_2$ (2,400,600 < 2,404,000). 
  - **Nguyên tắc tối ưu:** Khi thực hiện phép kết nối vòng lặp lồng nhau, ta luôn phải chọn quan hệ có kích thước nhỏ hơn (số lượng block nhỏ hơn) làm quan hệ vòng ngoài để giảm chi phí đọc đĩa.

---

#### 2. Tính chi phí Single-loop Index Join (Index Nested-loop Join):
Thuật toán Index Nested-loop Join hoạt động bằng cách duyệt qua từng bộ (tuple) của quan hệ vòng ngoài $R$. Với mỗi bộ $t_r \in R$, ta sử dụng chỉ mục của quan hệ vòng trong $S$ trên thuộc tính $A$ để tìm các bộ trùng khớp.

* **Công thức chi phí Disk I/O:**
  $$\text{Cost}_{\text{index}} = B_R + (N_R \times \text{Cost}_{\text{lookup}})$$
  Trong đó:
  - $B_R$: Chi phí đọc toàn bộ bảng ngoài $R$ từ đĩa (600 block).
  - $N_R$: Số lượng bộ của bảng ngoài $R$ (12,000 bộ).
  - $\text{Cost}_{\text{lookup}}$: Chi phí tìm kiếm một giá trị trên chỉ mục và đọc bộ dữ liệu tương ứng của bảng trong $S$.
    $$\text{Cost}_{\text{lookup}} = h + \text{số block chứa bộ dữ liệu thỏa mãn}$$
    Với $h = 3$ (độ cao chỉ mục B+ Tree) và trung bình mỗi giá trị $R.A$ chỉ khớp với đúng 1 bộ của $S$ (nằm trên 1 block dữ liệu đĩa).
    $$\text{Cost}_{\text{lookup}} = 3 + 1 = 4 \text{ block I/O.}$$

* **Tính chi phí tổng cộng:**
  $$\text{Cost}_{\text{index}} = 600 + (12,000 \times 4) = 600 + 48,000 = 48,600 \text{ block I/O.}$$

---

#### 3. So sánh và Đánh giá:
- Chi phí Block Nested-loop Join (tốt nhất): **2,400,600 block I/O**.
- Chi phí Index Nested-loop Join: **48,600 block I/O**.
- **Đánh giá:** 
  - Chi phí của Index Nested-loop Join chỉ bằng khoảng $2\%$ so với Block Nested-loop Join.
  - Thuật toán Single-loop Index Join là tối ưu nhất trong trường hợp này. Lý do là vì bảng ngoài $R$ có số lượng bộ ($N_R = 12,000$) tương đối nhỏ, và bảng trong $S$ có cấu trúc chỉ mục hỗ trợ tìm kiếm trực tiếp nhanh chóng, tránh việc phải quét toàn bộ bảng $S$ ($5,000$ block) lặp đi lặp lại nhiều lần.

---

### Biểu điểm chấm bài 2
- **Câu 1: 1.5 điểm**
  - Tính đúng chi phí trường hợp 1 (chọn $R$ làm bảng ngoài): 0.5 điểm.
  - Tính đúng chi phí trường hợp 2 (chọn $S$ làm bảng ngoài): 0.5 điểm.
  - Đưa ra đúng nguyên tắc chọn bảng ngoài nhỏ hơn kèm giải thích ngắn gọn: 0.5 điểm.
- **Câu 2: 1.5 điểm**
  - Xác định đúng công thức chi phí Index-based Join: 0.5 điểm.
  - Tính chính xác chi phí tìm kiếm $\text{Cost}_{\text{lookup}} = 4$: 0.5 điểm.
  - Tính chính xác tổng chi phí Disk I/O bằng 48,600 block: 0.5 điểm.
- **Câu 3: 0.5 điểm**
  - Đưa ra so sánh số liệu trực quan giữa hai thuật toán và kết luận chính xác thuật toán tối ưu nhất: 0.5 điểm.

---

## BÀI TẬP 3: Phân tích chiến lược thực thi Materialization và Pipelining (3.0 điểm)

### Đề bài
Trong giai đoạn thực thi truy vấn, hệ quản trị cơ sở dữ liệu phải lựa chọn chiến lược để luân chuyển dữ liệu giữa các toán tử trong kế hoạch thực thi (QEP). Hai chiến lược phổ biến nhất là **Materialization** và **Pipelining**.

1. **(1.5 điểm)** Hãy so sánh chi tiết hai chiến lược này về các tiêu chí: nguyên lý hoạt động, yêu cầu tài nguyên bộ nhớ đệm (RAM) và chi phí Disk I/O đĩa.
2. **(1.5 điểm)** Giả sử cây truy vấn yêu cầu thực hiện phép toán sắp xếp dữ liệu (toán tử `SORT` tương ứng với mệnh đề `ORDER BY`) hoặc phép gom nhóm (`GROUP BY`) trên một thuộc tính chưa được sắp xếp. 
   - Hãy phân tích ảnh hưởng của toán tử này đối với chiến lược Pipelining. 
   - Hệ quản trị cơ sở dữ liệu có thể tối ưu hoặc khắc phục ảnh hưởng này bằng cách nào để vẫn giữ được lợi ích của Pipelining?

---

### Lời giải chi tiết

#### 1. So sánh Materialization và Pipelining:

| Tiêu chí so sánh | Materialization (Vật lý hóa) | Pipelining (Đường ống) |
| :--- | :--- | :--- |
| **Nguyên lý hoạt động** | Thực hiện tuần tự các toán tử từ dưới lên. Kết quả của toán tử con được lưu hoàn toàn vào một quan hệ tạm thời trên đĩa (materialized), làm đầu vào cho toán tử cha ở mức trên. | Các toán tử được thực thi đồng thời. Kết quả của toán tử con được truyền trực tiếp qua bộ đệm (buffer) dưới dạng dòng dữ liệu (stream) đến toán tử cha ngay khi vừa tính xong. |
| **Yêu cầu bộ nhớ đệm (RAM)** | Thấp tại mỗi thời điểm, vì hệ thống chỉ cần cấp bộ nhớ đủ để chạy một toán tử duy nhất, dữ liệu trung gian đã được đẩy hết xuống đĩa. | Cao, vì tất cả các toán tử trên cây truy vấn phải hoạt động đồng thời và cần được cấp bộ nhớ RAM cùng lúc để duy trì luồng dữ liệu trung chuyển. |
| **Chi phí Disk I/O đĩa** | Rất cao, do phải thực hiện nhiều thao tác ghi kết quả trung gian xuống đĩa và đọc lại ở bước tiếp theo. | Rất thấp, dữ liệu được chuyển trực tiếp trong bộ nhớ RAM, hầu như không phát sinh chi phí I/O ghi đĩa đệm. |

---

#### 2. Ảnh hưởng của toán tử Sắp xếp (Sort) lên Pipelining và giải pháp khắc phục:

* **Phân tích ảnh hưởng (Khái niệm Blocking Operator):**
  - Toán tử sắp xếp (`SORT`) hay gom nhóm (`GROUP BY` trên cột chưa sắp xếp) được gọi là **Blocking Operator** (toán tử gây nghẽn/chặn).
  - Bản chất của việc sắp xếp là hệ thống bắt buộc phải nhận và biết toàn bộ tất cả các bộ dữ liệu đầu vào thì mới có thể xác định được bộ nào có giá trị nhỏ nhất/lớn nhất để xuất ra đầu tiên. 
  - Điều này phá vỡ nguyên lý của Pipelining (vốn yêu cầu truyền ngay các bộ dữ liệu lên trên khi vừa xử lý xong). Toán tử `SORT` sẽ giữ lại toàn bộ luồng dữ liệu cho đến khi đọc hết bộ cuối cùng từ toán tử con, thực hiện sắp xếp xong, rồi mới bắt đầu đẩy dữ liệu lên toán tử cha. Do đó, pipelining bị chặn hoàn toàn tại nút `SORT`.

* **Các giải pháp khắc phục của hệ quản trị CSDL:**
  - **Sử dụng Chỉ mục có sẵn (Index-based avoidance):** Nếu trên thuộc tính cần sắp xếp hoặc gom nhóm đã có sẵn một chỉ mục (như B+ Tree Index), Optimizer sẽ chọn phương án quét chỉ mục (Index Scan). Dữ liệu khi đọc qua chỉ mục đã tự động được sắp xếp theo đúng thứ tự vật lý. Do đó, toán tử `SORT` hoàn toàn bị loại bỏ khỏi kế hoạch thực thi, khôi phục lại tính liên tục cho Pipelining.
  - **Sử dụng thuật toán Sort-Merge Join tối ưu:** Nếu câu truy vấn sử dụng phép kết nối Sort-Merge Join, dữ liệu đi ra từ phép kết nối này đã giữ nguyên thứ tự sắp xếp của quan hệ ngoài (outer relation). Nếu thuộc tính sắp xếp của `ORDER BY` trùng với thuộc tính kết nối, hệ thống không cần sắp xếp lại.
  - **Pipelining từng phần (Pipeline Breaker handling):** Hệ thống chia cây truy vấn thành các phân đoạn (sub-pipelines). Đoạn dưới nút `SORT` sẽ chạy Materialization để sắp xếp dữ liệu ghi ra đĩa tạm, sau đó đoạn trên nút `SORT` sẽ đọc luồng dữ liệu đã sắp xếp này dưới dạng Pipelining để tiếp tục xử lý nhanh.
  - **Sử dụng thuật toán băm (Hash-based aggregation):** Đối với `GROUP BY`, thay vì sắp xếp để gom nhóm, hệ thống sử dụng bảng băm (Hash Table) trong bộ nhớ. Luồng dữ liệu đi qua có thể được phân loại ngay vào các bucket trong bộ nhớ mà không cần đợi toàn bộ bảng dữ liệu, giúp duy trì một phần luồng pipelining.

---

### Biểu điểm chấm bài 3
- **Câu 1: 1.5 điểm**
  - So sánh đúng nguyên lý hoạt động của hai chiến lược: 0.5 điểm.
  - So sánh đúng yêu cầu tài nguyên bộ nhớ đệm (RAM): 0.5 điểm.
  - So sánh đúng chi phí Disk I/O đĩa: 0.5 điểm.
- **Câu 2: 1.5 điểm**
  - Giải thích rõ tại sao `SORT` là Blocking Operator và cách nó chặn luồng Pipelining: 0.75 điểm.
  - Đưa ra ít nhất 2 giải pháp khắc phục thực tế của DBMS (ví dụ: dùng chỉ mục Index Scan, bảng băm Hash table, hoặc phân đoạn pipelining): 0.75 điểm.
