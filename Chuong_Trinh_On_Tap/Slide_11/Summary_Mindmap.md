# Tóm tắt Kiến thức & Sơ đồ Tư duy: Xử lý Truy vấn (Query Processing)

## 1. Tổng quan về Xử lý Truy vấn (Introduction to Query Processing)
- **Khái niệm:** Xử lý truy vấn là toàn bộ các hoạt động liên quan đến việc tiếp nhận câu truy vấn SQL từ người dùng, biên dịch, tối ưu hóa và trích xuất/lưu trữ dữ liệu từ cơ sở dữ liệu vật lý một cách hiệu quả nhất.
- **4 Giai đoạn xử lý chính (Phases):**
  1. **Parser (Bộ phân tích cú pháp):**
     - Quét (scans) và phân tích câu truy vấn SQL thành các token riêng biệt.
     - Kiểm tra tính đúng đắn của câu truy vấn: kiểm tra cú pháp (syntax), kiểm tra ngữ nghĩa (valid tables, attributes trong hệ thống catalog/data dictionary).
     - **Đầu ra:** Kế hoạch truy vấn logic (Query Plan), thường được biểu diễn dưới dạng biểu thức **Đại số quan hệ (Relational Algebra)**. Kế hoạch này là không duy nhất.
  2. **Optimizer (Bộ tối ưu hóa):**
     - **Đầu vào:** Biểu thức đại số quan hệ từ Parser.
     - Nhiệm vụ: Chọn ra kế hoạch thực thi tối ưu nhất (cheapest execution plan) dựa trên các quy tắc tương đương và ước lượng chi phí I/O.
     - **Đầu ra:** Kế hoạch thực thi truy vấn (Query Execution Plan - QEP), bao gồm biểu thức đại số quan hệ kèm các chú thích về thuật toán thực thi cụ thể cho từng toán tử.
  3. **Code Generator (Bộ phát sinh mã):** Chuyển đổi kế hoạch thực thi đã được tối ưu thành mã thực thi mức thấp (low-level code) mà hệ thống có thể chạy trực tiếp.
  4. **Execution (Thực thi):** Chạy mã nguồn và trích xuất kết quả từ bộ nhớ/đĩa để trả về cho người dùng.

---

## 2. Bộ Tối ưu hóa Truy vấn (Query Optimizer) và 3 Bước Tối ưu
Để tìm được kế hoạch thực thi rẻ nhất, Optimizer thực hiện qua 3 bước cốt lõi:
1. **Equivalence Transformation (Biến đổi tương đương):** Áp dụng các quy tắc đại số để biến đổi biểu thức đại số quan hệ ban đầu thành các biểu thức tương đương có chi phí xử lý dự kiến thấp hơn (ví dụ: lọc bớt dòng và cột sớm).
2. **Annotation (Chú thích thuật toán):** Gán các thuật toán vật lý cụ thể (ví dụ: nested-loop join, sort-merge join, index scan) cho từng toán tử trong cây đại số quan hệ.
3. **Cost Estimation (Ước lượng chi phí):** Sử dụng các số liệu thống kê được lưu trong Database Catalog để ước tính chi phí Disk I/O và CPU cho từng kế hoạch thực thi, từ đó chọn kế hoạch có chi phí nhỏ nhất.

---

## 3. 12 Quy tắc Tương đương Đại số Quan hệ (Equivalence Rules)
Hai biểu thức đại số quan hệ được gọi là tương đương ($E_1 \equiv E_2$) nếu chúng tạo ra cùng một tập hợp kết quả trên mọi trạng thái dữ liệu (database instance). Các quy tắc biến đổi tương đương chính bao gồm:

1. **Phân rã phép chọn (Cascade of $\sigma$):** $\sigma_{\theta_1 \land \theta_2}(E) \equiv \sigma_{\theta_1}(\sigma_{\theta_2}(E))$.
2. **Giao hoán phép chọn:** $\sigma_{\theta_1}(\sigma_{\theta_2}(E)) \equiv \sigma_{\theta_2}(\sigma_{\theta_1}(E))$.
3. **Thu gọn chuỗi phép chiếu (Cascade of $\pi$):** $\pi_{L_1}(\pi_{L_2}(...\pi_{L_n}(E)...)) \equiv \pi_{L_1}(E)$ (với $L_1 \subseteq L_2 \subseteq ... \subseteq L_n$).
4. **Kết hợp chọn và tích Descartes tạo Theta Join:** $\sigma_{\theta}(E_1 \times E_2) \equiv E_1 \bowtie_{\theta} E_2$, và $\sigma_{\theta_1}(E_1 \bowtie_{\theta_2} E_2) \equiv E_1 \bowtie_{\theta_1 \land \theta_2} E_2$.
5. **Giao hoán phép Theta Join:** $E_1 \bowtie_{\theta} E_2 \equiv E_2 \bowtie_{\theta} E_1$.
6. **Kết hợp phép kết nối tự nhiên và theta join (Associativity):**
   - Phép kết nối tự nhiên: $(E_1 \bowtie E_2) \bowtie E_3 \equiv E_1 \bowtie (E_2 \bowtie E_3)$.
   - Phép Theta Join: $(E_1 \bowtie_{\theta_1} E_2) \bowtie_{\theta_2 \land \theta_3} E_3 \equiv E_1 \bowtie_{\theta_1 \land \theta_3} (E_2 \bowtie_{\theta_2} E_3)$ (nếu $\theta_2$ chỉ liên quan đến các thuộc tính trong $E_2, E_3$).
7. **Phép chọn phân phối qua kết nối (Selection distribution over join):**
   - Nếu điều kiện $\theta_1$ chỉ liên quan đến thuộc tính của $E_1$: $\sigma_{\theta_1}(E_1 \bowtie_{\theta_2} E_2) \equiv \sigma_{\theta_1}(E_1) \bowtie_{\theta_2} E_2$.
   - Nếu $\theta_1$ chỉ liên quan $E_1$ và $\theta_2$ chỉ liên quan $E_2$: $\sigma_{\theta_1 \land \theta_2}(E_1 \bowtie_{\theta_3} E_2) \equiv \sigma_{\theta_1}(E_1) \bowtie_{\theta_3} \sigma_{\theta_2}(E_2)$.
8. **Phép chiếu phân phối qua kết nối (Projection distribution over join):**
   - $\pi_{L_1 \cup L_2}(E_1 \bowtie_{\theta} E_2) \equiv \pi_{L_1}(E_1) \bowtie_{\theta} \pi_{L_2}(E_2)$ (nếu điều kiện $\theta$ chỉ liên quan thuộc tính trong $L_1 \cup L_2$ và $L_i$ chỉ chứa thuộc tính của $E_i$).
9. **Giao hoán phép hội và phép giao:** $E_1 \cup E_2 \equiv E_2 \cup E_1$, và $E_1 \cap E_2 \equiv E_2 \cap E_1$.
10. **Kết hợp phép hội và phép giao:** $(E_1 \cup E_2) \cup E_3 \equiv E_1 \cup (E_2 \cup E_3)$.
11. **Phép chọn phân phối qua phép hội, giao, hiệu:**
    - $\sigma_{\theta}(E_1 \cup E_2) \equiv \sigma_{\theta}(E_1) \cup \sigma_{\theta}(E_2)$.
    - $\sigma_{\theta}(E_1 \cap E_2) \equiv \sigma_{\theta}(E_1) \cap \sigma_{\theta}(E_2)$.
    - $\sigma_{\theta}(E_1 - E_2) \equiv \sigma_{\theta}(E_1) - \sigma_{\theta}(E_2)$.
12. **Phép chiếu phân phối qua phép hội:** $\pi_L(E_1 \cup E_2) \equiv \pi_L(E_1) \cup \pi_L(E_2)$.

---

## 4. Thuật toán Thực thi Phép toán Vật lý (Physical Execution Algorithms)

### 4.1. Phép quét bảng (Table Scan)
- **Sequential Scan (Quét tuần tự):** Đọc qua toàn bộ các block của bảng dữ liệu trên đĩa để tìm các bộ.
- **Index Scan (Quét chỉ mục):** Duyệt qua cấu trúc chỉ mục (Index) để chỉ lấy các bộ thỏa mãn điều kiện, tiết kiệm chi phí I/O đĩa.

### 4.2. Các thuật toán thực thi phép kết nối (Join Operations)
- **Nested-loop Join (Kết nối vòng lặp lồng nhau):**
  - Không cần chỉ mục, áp dụng cho mọi loại điều kiện kết nối.
  - Hoạt động: Với mỗi dòng ở bảng ngoài (outer relation), duyệt toàn bộ các dòng ở bảng trong (inner relation). Chi phí rất đắt: $O(n^2)$.
- **Single-loop Join / Index-based Join (Vòng lặp đơn dựa trên chỉ mục):**
  - Đòi hỏi bảng trong (inner relation) phải có chỉ mục trên thuộc tính kết nối.
  - Hoạt động: Duyệt qua từng dòng của bảng ngoài, sử dụng chỉ mục của bảng trong để tìm kiếm nhanh các dòng khớp. Chi phí rẻ hơn: $O(n \log m)$.
- **Sort-merge Join (Kết nối sắp xếp - trộn):**
  - Yêu cầu dữ liệu của cả hai quan hệ phải được sắp xếp vật lý theo thuộc tính kết nối.
  - Hoạt động: Duyệt đồng thời hai con trỏ trên hai bảng đã sắp xếp để ghép khớp. Rất hiệu quả đối với dữ liệu đã được sắp xếp trước. Nếu chưa sắp xếp, hệ thống phải tốn thêm chi phí sắp xếp (External Sort).
- **Partition-hash Join (Kết nối băm):**
  - Hoạt động: Sử dụng hàm băm trên các thuộc tính kết nối để phân chia (partition) cả hai quan hệ thành các bucket tương ứng. Sau đó kết nối các bộ trong từng cặp bucket khớp nhau.

---

## 5. Chiến lược Thực thi Kế hoạch: Materialization vs. Pipelining

- **Materialization (Vật lý hóa / Gom kết quả trung gian):**
  - Nguyên lý: Thực hiện các phép toán từ dưới lên. Kết quả trung gian của mỗi phép toán được ghi hoàn toàn xuống đĩa dưới dạng một quan hệ tạm thời để làm đầu vào cho phép toán tiếp theo.
  - Nhược điểm: Tạo ra rất nhiều file tạm thời trên đĩa, tốn chi phí Disk I/O ghi/đọc đĩa rất lớn.
- **Pipelining (Đường ống):**
  - Nguyên lý: Truyền trực tiếp kết quả của phép toán này sang phép toán khác dưới dạng luồng dữ liệu (streams of tuples) ngay khi chúng được tính toán xong mà không cần ghi xuống đĩa đệm.
  - Ưu điểm: Tiết kiệm Disk I/O đĩa và phản hồi kết quả nhanh cho người dùng.
  - Hạn chế: Các toán tử yêu cầu phải đọc toàn bộ dữ liệu trước khi xử lý (như toán tử sắp xếp SORT, gom nhóm GROUP BY) sẽ chặn luồng Pipelining (blocking operators). Pipelining chỉ dùng được cho sắp xếp nếu dữ liệu đầu vào đã được sắp xếp sẵn từ trước.

---

## 6. Ước lượng Chi phí và Tối ưu hóa Heuristics

### 6.1. Ước lượng chi phí (Cost Estimation)
- Hệ quản trị CSDL sử dụng thông tin thống kê trong **Database Catalog** để tính toán chi phí (Disk I/O và CPU) cho từng kế hoạch thực thi:
  - $n_R$ hoặc $N_R$: Số lượng bộ dữ liệu trong quan hệ $R$.
  - $b_R$ hoặc $B_R$: Số lượng block của quan hệ $R$ trên đĩa.
  - $V(A, R)$ hoặc $d_A$: Số lượng giá trị phân biệt của thuộc tính $A$ trong quan hệ $R$.
  - Các lược đồ tần suất (histograms) của thuộc tính.
- *Lưu ý:* Việc tính toán chi phí cho tất cả kế hoạch là cực kỳ đắt đỏ, nên hệ thống kết hợp **Heuristics** và **Pruning** (cắt tỉa các kế hoạch có chi phí tạm tính quá cao) để chọn kế hoạch tối ưu.

### 6.2. Các quy tắc tối ưu hóa Heuristics quan trọng (Heuristic Rules)
1. **Thực hiện phép chọn ($\sigma$) càng sớm càng tốt:** Đẩy phép chọn xuống thấp nhất có thể trên cây truy vấn để giảm kích thước quan hệ trung gian sớm, giảm chi phí Disk I/O đĩa cho các phép toán phía trên (như kết nối).
2. **Tách phép chọn liên hợp ($\land$):** Phân rã phép chọn phức tạp $\sigma_{\theta_1 \land \theta_2}$ thành chuỗi các phép chọn đơn $\sigma_{\theta_1}(\sigma_{\theta_2})$ để dễ dàng đẩy từng phần xuống dưới các nhánh cây khác nhau.
3. **Thay thế cặp Chọn - Tích Descartes bằng phép Kết nối:** Thay thế $\sigma_{\theta}(E_1 \times E_2)$ bằng $E_1 \bowtie_{\theta} E_2$ để tránh tạo ra bảng tích Descartes khổng lồ trong bộ nhớ.
4. **Thực hiện phép chiếu ($\pi$) sớm:** Loại bỏ các thuộc tính không cần thiết càng sớm càng tốt để thu hẹp độ rộng của các bộ dữ liệu trung gian.
5. **Thực hiện phép kết nối có kết quả mong đợi nhỏ nhất trước:** Giúp giảm kích thước dữ liệu của các bước trung gian tiếp theo.

---

## 7. Sơ đồ Tư duy (Mindmap) - Mermaid

```mermaid
graph TD
    QP_Main["XỬ LÝ TRUY VẤN<br/>(Query Processing)"] --> Phases["1. 4 Giai đoạn xử lý"]
    Phases --> Parser["Parser: Phân tích cú pháp & ngữ nghĩa<br/>Kiểm tra Catalog ➔ Tạo Query Plan (Biểu thức ĐSQH)"]
    Phases --> Optimizer["Optimizer: Tối ưu hóa truy vấn<br/>Chọn QEP rẻ nhất dựa trên biến đổi & chi phí"]
    Phases --> CodeGen["Code Generator: Phát sinh mã thực thi mức thấp"]
    Phases --> Exec["Execution: Thực thi mã và trích xuất dữ liệu"]

    QP_Main --> OptSteps["2. 3 Bước tối ưu của Optimizer"]
    OptSteps --> EquivTrans["Bước 1: Equivalence Transformation<br/>Biến đổi biểu thức ĐSQH tương đương"]
    OptSteps --> Annot["Bước 2: Annotation<br/>Gán thuật toán thực thi vật lý cho toán tử"]
    OptSteps --> CostEst["Bước 3: Cost Estimation<br/>Ước lượng chi phí Disk I/O & CPU từ Catalog"]

    QP_Main --> EquivRules["3. Các quy tắc tương đương chính"]
    EquivRules --> CascadeSelect["Phân rã & Giao hoán phép chọn σ"]
    EquivRules --> CascadeProject["Thu gọn chuỗi phép chiếu π"]
    EquivRules --> DistSelect["Phép chọn σ phân phối qua Join ⋈ và Union/Intersect"]
    EquivRules --> DistProject["Phép chiếu π phân phối qua Join ⋈ và Union"]
    EquivRules --> CartesianToJoin["Tích Descartes + Chọn ➔ Theta Join"]

    QP_Main --> PhysAlg["4. Thuật toán thực thi vật lý"]
    PhysAlg --> Scans["Phép quét bảng"]
    Scans --> SeqScan["Sequential Scan: Quét tuần tự các block"]
    Scans --> IndexScan["Index Scan: Quét dựa trên chỉ mục"]
    PhysAlg --> Joins["Phép kết nối Join"]
    Joins --> NLJoin["Nested-loop Join: Lặp lồng nhau, O(n2)"]
    Joins --> ILJoin["Index Nested-loop Join: Tìm qua chỉ mục, O(n log m)"]
    Joins --> SMJoin["Sort-merge Join: Sắp xếp và trộn, hiệu quả cao"]
    Joins --> HJoin["Partition-hash Join: Băm thuộc tính kết nối"]

    QP_Main --> ExecStrat["5. Chiến lược thực thi"]
    ExecStrat --> Mat["Materialization (Vật lý hóa)<br/>Ghi kết quả trung gian xuống đĩa<br/>Tốn Disk I/O và nhiều file tạm"]
    ExecStrat --> Pipe["Pipelining (Đường ống)<br/>Truyền luồng dữ liệu stream trực tiếp<br/>Hạn chế bởi các blocking operators (Sort, Group by)"]

    QP_Main --> Heuristics["6. Quy tắc tối ưu Heuristics"]
    Heuristics --> PushSelect["Đẩy phép chọn σ xuống dưới càng sớm càng tốt"]
    Heuristics --> PushProject["Đẩy phép chiếu π xuống dưới để giảm độ rộng bộ"]
    Heuristics --> AvoidCartesian["Tránh Tích Descartes, thay bằng phép kết nối ⋈"]
    Heuristics --> SmallJoinFirst["Thực hiện phép kết nối có kết quả nhỏ trước"]
```
