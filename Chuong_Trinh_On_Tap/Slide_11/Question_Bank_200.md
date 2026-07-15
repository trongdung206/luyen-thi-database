# Ngân hàng Câu hỏi Trắc nghiệm: Xử lý Truy vấn (Query Processing)

---

## ĐỢT 1: CÂU 1 ĐẾN 50 (MỨC ĐỘ NHẬN BIẾT)

### PHẦN 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) - CÂU 1 ĐẾN 30

Câu 1. Xử lý truy vấn (Query Processing) được định nghĩa là gì?
A. Quá trình thiết kế lược đồ quan hệ và chuẩn hóa dữ liệu
B. Toàn bộ các hoạt động liên quan đến việc trích xuất hoặc lưu trữ dữ liệu từ/vào cơ sở dữ liệu dựa trên yêu cầu truy vấn của người dùng
C. Quá trình sao lưu và phục hồi dữ liệu khi hệ thống gặp sự cố
D. Việc viết mã nguồn ứng dụng để kết nối CSDL qua JDBC/ODBC
Đáp án: B
Giải thích: Theo slide bài học, Query Processing là toàn bộ các hoạt động/quy trình liên quan đến việc trích xuất (retrieving) hoặc lưu trữ (storing) dữ liệu từ/vào cơ sở dữ liệu.

Câu 2. Quy trình xử lý truy vấn trong hệ quản trị cơ sở dữ liệu quan hệ (RDBMS) thường trải qua các giai đoạn chính theo thứ tự nào sau đây?
A. Optimizer ➔ Parser ➔ Code Generator ➔ Execution
B. Parser ➔ Optimizer ➔ Code Generator ➔ Execution
C. Code Generator ➔ Parser ➔ Optimizer ➔ Execution
D. Parser ➔ Code Generator ➔ Optimizer ➔ Execution
Đáp án: B
Giải thích: Quy trình chuẩn gồm: Parser nhận câu truy vấn SQL chuyển thành Query Plan; Optimizer tối ưu hóa thành Optimized Execution Plan; Code Generator phát sinh mã nguồn; và cuối cùng là Execution thực thi mã để trả kết quả.

Câu 3. Thành phần nào trong xử lý truy vấn có nhiệm vụ quét câu lệnh SQL, phân tích thành các token, và kiểm tra tính đúng đắn về cú pháp cũng như ngữ nghĩa?
A. Optimizer
B. Code Generator
C. Parser
D. Execution Engine
Đáp án: C
Giải thích: Parser là bộ phân tích cú pháp, chịu trách nhiệm kiểm tra xem câu truy vấn có đúng từ khóa, đúng cú pháp SQL, và bảng hay thuộc tính có tồn tại trong cơ sở dữ liệu hay không.

Câu 4. Kết quả đầu ra của bộ Parser trong quy trình xử lý truy vấn là gì?
A. Đoạn mã máy thực thi mức thấp
B. Kết quả dữ liệu dạng bảng trả về cho người dùng
C. Kế hoạch truy vấn (Query Plan), thường biểu diễn dưới dạng biểu thức đại số quan hệ
D. Kế hoạch thực thi tối ưu nhất kèm chú thích thuật toán
Đáp án: C
Giải thích: Parser phân tích câu truy vấn SQL và chuyển đổi nó thành một kế hoạch truy vấn logic (Query Plan), thường là biểu thức đại số quan hệ.

Câu 5. Bộ tối ưu hóa truy vấn (Query Optimizer) có nhiệm vụ chính là gì?
A. Thiết kế cấu trúc bảng và tạo chỉ mục index cho người dùng
B. Lựa chọn kế hoạch thực thi truy vấn hiệu quả nhất (có chi phí Disk I/O và CPU thấp nhất) từ các kế hoạch khả thi
C. Kiểm tra xem người dùng có quyền truy cập bảng dữ liệu hay không
D. Trực tiếp thực thi mã máy để đọc ghi các block trên đĩa cứng
Đáp án: B
Giải thích: Nhiệm vụ cốt lõi của Optimizer là nhận biểu thức đại số quan hệ đầu vào và tìm ra kế hoạch thực thi truy vấn (Query Execution Plan) rẻ nhất để tiết kiệm tài nguyên.

Câu 6. Đầu ra của bộ tối ưu hóa truy vấn (Query Optimizer) được gọi là gì?
A. Biểu thức SQL ban đầu
B. Kế hoạch thực thi truy vấn (Query Execution Plan)
C. Tệp tin chứa dữ liệu tạm thời
D. Tập hợp các khóa chính của lược đồ quan hệ
Đáp án: B
Giải thích: Optimizer nhận Query Plan thô từ Parser và tối ưu hóa nó thành Kế hoạch thực thi truy vấn (Query Execution Plan - QEP).

Câu 7. Kế hoạch thực thi truy vấn (Query Execution Plan) khác biệt như thế nào so với kế hoạch truy vấn logic (Query Plan) đầu ra của Parser?
A. Nó chứa các câu lệnh SQL viết lại hoàn chỉnh hơn
B. Nó bổ sung thêm các thuật toán thực thi vật lý cụ thể (như Sort-merge join, Index scan) cho từng toán tử đại số quan hệ
C. Nó được viết hoàn toàn bằng ngôn ngữ lập trình C++ hoặc Java
D. Nó chỉ chứa các phép toán tập hợp và bỏ qua các phép toán quan hệ
Đáp án: B
Giải thích: Theo bài học, Query Execution Plan = Query Plan (biểu thức ĐSQH) + các thuật toán cụ thể (algorithms) được chỉ định để thực thi các phép toán ĐSQH đó.

Câu 8. Bộ tối ưu hóa truy vấn thực hiện quy trình tối ưu hóa qua bao nhiêu bước chính?
A. 2 bước
B. 3 bước
C. 4 bước
D. 5 bước
Đáp án: B
Giải thích: Optimizer thực hiện qua 3 bước cốt lõi: 1) Equivalence transformation (Biến đổi tương đương); 2) Annotation (Gán chú thích thuật toán); 3) Cost estimation (Ước lượng chi phí).

Câu 9. Bước đầu tiên "Equivalence Transformation" của bộ tối ưu hóa truy vấn thực hiện công việc gì?
A. Ước lượng số lượng Disk I/O cho mỗi kế hoạch
B. Lựa chọn chỉ mục B+ Tree để tìm kiếm dữ liệu nhanh hơn
C. Áp dụng các quy tắc tương đương để biến đổi một biểu thức đại số quan hệ thành một biểu thức tương đương
D. Biên dịch mã thực thi sang mã máy
Đáp án: C
Giải thích: Bước 1 là áp dụng các quy tắc tương đương (Equivalence rules) để chuyển đổi biểu thức đại số quan hệ ban đầu thành các dạng tương đương có lợi hơn về hiệu năng.

Câu 10. Hai biểu thức đại số quan hệ được định nghĩa là tương đương (Equivalent) khi nào?
A. Khi chúng có cùng số lượng toán tử đại số quan hệ
B. Khi chúng trả về cùng một tập hợp các bộ dữ liệu trên mọi trạng thái cơ sở dữ liệu hợp lệ
C. Khi chúng cùng tham chiếu đến duy nhất một bảng dữ liệu
D. Khi chúng được viết bằng cùng một phiên bản cú pháp SQL
Đáp án: B
Giải thích: Theo định nghĩa, hai biểu thức đại số quan hệ tương đương nếu chúng sinh ra cùng một tập bộ dữ liệu (generate the same set of tuples) trên mọi trạng thái dữ liệu (every database instance).

Câu 11. Quy tắc tương đương nào sau đây mô tả đúng luật phân rã phép chọn (Conjunctive selection)?
A. $\sigma_{\theta_1 \land \theta_2}(E) \equiv \sigma_{\theta_1}(\sigma_{\theta_2}(E))$
B. $\sigma_{\theta_1 \land \theta_2}(E) \equiv \sigma_{\theta_1}(E) \cup \sigma_{\theta_2}(E)$
C. $\sigma_{\theta_1 \land \theta_2}(E) \equiv \sigma_{\theta_1}(E) - \sigma_{\theta_2}(E)$
D. $\sigma_{\theta_1 \land \theta_2}(E) \equiv \pi_{\theta_1}(\sigma_{\theta_2}(E))$
Đáp án: A
Giải thích: Phép chọn có điều kiện và ($\land$) có thể được phân rã thành một chuỗi các phép chọn đơn tiếp nối nhau (cascade of $\sigma$).

Câu 12. Quy tắc tương đương nào sau đây phát biểu về tính giao hoán của phép chọn (Selection commutativity)?
A. $\sigma_{\theta_1}(\sigma_{\theta_2}(E)) \equiv \sigma_{\theta_2}(\sigma_{\theta_1}(E))$
B. $\sigma_{\theta_1}(E) \equiv \pi_{\theta_1}(E)$
C. $\sigma_{\theta_1}(E_1 \times E_2) \equiv E_1 \bowtie_{\theta_1} E_2$
D. $\sigma_{\theta_1}(E_1 \cup E_2) \equiv \sigma_{\theta_1}(E_1) \cup \sigma_{\theta_1}(E_2)$
Đáp án: A
Giải thích: Thứ tự thực hiện các phép chọn lọc liên tiếp trên cùng một quan hệ có tính chất giao hoán (không làm ảnh hưởng đến kết quả cuối cùng).

Câu 13. Quy tắc tương đương nào sau đây phát biểu về tính chất rút gọn chuỗi phép chiếu (Cascade of $\pi$)?
A. $\pi_{L_1}(\pi_{L_2}(E)) \equiv \pi_{L_1}(E)$ (với $L_1 \subseteq L_2$)
B. $\pi_{L_1}(E_1 \cup E_2) \equiv \pi_{L_1}(E_1) \cup \pi_{L_1}(E_2)$
C. $\pi_{L_1}(\sigma_{\theta}(E)) \equiv \sigma_{\theta}(\pi_{L_1}(E))$
D. $\pi_{L_1}(E_1 \times E_2) \equiv \pi_{L_1}(E_1) \times \pi_{L_1}(E_2)$
Đáp án: A
Giải thích: Trong một chuỗi các phép chiếu liên tiếp, chỉ có phép chiếu cuối cùng (ngoài cùng) là cần thiết, các phép chiếu trung gian có thể được loại bỏ (với điều kiện tập thuộc tính chiếu ngoài cùng là tập con của các tập chiếu trong).

Câu 14. Biểu thức đại số quan hệ $\sigma_{\theta}(E_1 \times E_2)$ tương đương với biểu thức nào sau đây?
A. $E_1 \cup_{\theta} E_2$
B. $E_1 \bowtie_{\theta} E_2$
C. $E_1 - E_2$
D. $\pi_{\theta}(E_1 \times E_2)$
Đáp án: B
Giải thích: Phép chọn lọc kết hợp với tích Descartes của hai bảng tương đương với phép kết nối Theta Join ($\bowtie_{\theta}$) giữa hai bảng đó.

Câu 15. Phép toán tập hợp nào sau đây KHÔNG có tính chất giao hoán?
A. Phép Hội (Union)
B. Phép Giao (Intersection)
C. Phép Hiệu (Set Difference)
D. Phép Theta Join
Đáp án: C
Giải thích: Phép hội, phép giao và phép theta join đều có tính chất giao hoán. Phép hiệu tập hợp không có tính chất giao hoán ($E_1 - E_2 \neq E_2 - E_1$).

Câu 16. Phép quét bảng Sequential Scan hoạt động như thế nào?
A. Đọc trực tiếp các bộ thông qua địa chỉ con trỏ của chỉ mục B+ Tree
B. Đọc tuần tự qua tất cả các block của bảng dữ liệu trên đĩa cứng để tìm các bộ
C. Chỉ đọc ghi trên bộ nhớ RAM và không tương tác với đĩa cứng
D. Sử dụng bảng băm để tìm kiếm nhanh bộ dữ liệu
Đáp án: B
Giải thích: Sequential Scan (Quét tuần tự) là thuật toán cơ bản nhất, đọc qua toàn bộ các block dữ liệu của bảng trên đĩa để lọc bộ thỏa mãn.

Câu 17. Thuật toán kết nối Nested-loop Join hoạt động theo nguyên lý nào?
A. Sắp xếp cả hai bảng dữ liệu theo thuộc tính kết nối trước rồi mới kết hợp
B. Tạo bảng băm cho quan hệ vòng trong để đối chiếu giá trị
C. Duyệt qua từng bộ của quan hệ ngoài (outer relation), ứng với mỗi bộ đó, duyệt qua toàn bộ các bộ của quan hệ trong (inner relation) để kiểm tra điều kiện kết nối
D. Sử dụng chỉ mục để tìm kiếm trực tiếp các dòng khớp mà không cần vòng lặp
Đáp án: C
Giải thích: Thuật toán Nested-loop join sử dụng hai vòng lặp lồng nhau duyệt qua từng bộ của hai quan hệ để đối chiếu điều kiện ghép khớp.

Câu 18. Thuật toán kết nối nào đòi hỏi bảng trong (inner relation) phải có chỉ mục trên thuộc tính kết nối để tối ưu hóa việc tìm kiếm?
A. Block Nested-loop Join
B. Sort-merge Join
C. Partition-hash Join
D. Single-loop Join (Index-based)
Đáp án: D
Giải thích: Single-loop Join (Index-based) duyệt qua bảng ngoài, và với mỗi dòng của bảng ngoài, nó tìm kiếm trực tiếp dòng khớp ở bảng trong thông qua chỉ mục của bảng trong.

Câu 19. Thuật toán kết nối Sort-merge Join đòi hỏi dữ liệu đầu vào của hai quan hệ phải thỏa mãn điều kiện gì?
A. Phải có chỉ mục trên tất cả các thuộc tính của bảng
B. Phải được sắp xếp vật lý theo thuộc tính kết nối
C. Phải có cùng số lượng dòng (bộ) dữ liệu
D. Phải được băm thành các bucket bằng cùng một hàm băm
Đáp án: B
Giải thích: Sort-merge join đòi hỏi dữ liệu của hai quan hệ tham gia kết nối phải được sắp xếp trước theo thuộc tính kết nối (join attributes) thì mới có thể tiến hành trộn và khớp.

Câu 20. Thuật toán Partition-hash Join hoạt động bằng cách nào?
A. Sắp xếp hai quan hệ rồi dùng hai con trỏ duyệt đồng thời
B. Sử dụng chỉ mục B+ Tree để lọc dữ liệu
C. Băm cả hai quan hệ dựa trên thuộc tính kết nối thành các bucket tương ứng, sau đó thực hiện kết nối giữa các cặp bucket khớp nhau
D. Sử dụng hai vòng lặp lồng nhau duyệt qua toàn bộ dữ liệu bảng
Đáp án: C
Giải thích: Partition-hash Join thực hiện phân hoạch (băm) các dòng của hai bảng vào các bucket tương ứng dựa trên giá trị băm của thuộc tính kết nối, sau đó đối chiếu các bucket cùng chỉ số băm để ghép khớp.

Câu 21. Trong chiến lược thực thi kế hoạch truy vấn, chiến lược Materialization hoạt động theo nguyên lý nào?
A. Truyền trực tiếp luồng dữ liệu (stream) giữa các toán tử thông qua bộ nhớ RAM
B. Thực hiện tuần tự các toán tử từ dưới lên, lưu kết quả trung gian của mỗi toán tử vào một quan hệ tạm thời trên đĩa để làm đầu vào cho toán tử tiếp theo
C. Không thực hiện các phép chọn lọc dữ liệu để tăng tốc độ ghi đĩa
D. Chỉ thực hiện các truy vấn trên View ảo
Đáp án: B
Giải thích: Materialization (Vật lý hóa) lưu trữ hoàn toàn kết quả trung gian của mỗi toán tử xuống đĩa dưới dạng quan hệ tạm thời (temporary relation) trước khi chuyển sang toán tử tiếp theo.

Câu 22. Hạn chế lớn nhất của chiến lược thực thi Materialization là gì?
A. Đòi hỏi dung lượng bộ nhớ RAM cực kỳ lớn để chạy đồng thời các toán tử
B. Tạo ra rất nhiều file tạm trên đĩa và gây ra chi phí Disk I/O (ghi/đọc đĩa) cực kỳ cao
C. Không thể thực hiện được phép kết nối Join
D. Chỉ áp dụng được khi bảng dữ liệu đã có chỉ mục sẵn
Đáp án: B
Giải thích: Do phải ghi/đọc kết quả trung gian xuống/từ đĩa liên tục nên Materialization tốn rất nhiều file tạm và chi phí đọc ghi đĩa đệm (I/O) rất lớn.

Câu 23. Chiến lược thực thi Pipelining (Đường ống) hoạt động theo nguyên lý nào?
A. Ghi toàn bộ dữ liệu xuống đĩa cứng sau mỗi phép chọn lọc
B. Chạy các toán tử đồng thời, truyền trực tiếp kết quả (luồng các bộ) từ toán tử con lên toán tử cha ngay khi chúng vừa được tính toán xong
C. Chỉ thực hiện quét chỉ mục index scan
D. Sắp xếp toàn bộ dữ liệu trước khi thực hiện các phép toán
Đáp án: B
Giải thích: Pipelining cho phép các toán tử chạy đồng thời và truyền dữ liệu trực tiếp dạng luồng (streams of tuples) qua bộ nhớ đệm mà không cần trung chuyển qua đĩa đệm.

Câu 24. Tiêu chí nào sau đây là ưu điểm nổi bật nhất của chiến lược Pipelining so với Materialization?
A. Yêu cầu dung lượng bộ nhớ RAM ít hơn tại mỗi thời điểm
B. Tiết kiệm Disk I/O đĩa đệm tối đa và phản hồi kết quả nhanh hơn cho người dùng
C. Cho phép thực hiện tất cả các thuật toán sắp xếp mà không cần bộ nhớ đệm
D. Đơn giản hơn trong việc cài đặt thuật toán
Đáp án: B
Giải thích: Pipelining tránh việc ghi đĩa kết quả trung gian, do đó giảm thiểu chi phí đọc ghi đĩa (I/O) và có thể trả về các dòng kết quả đầu tiên cho người dùng rất nhanh.

Câu 25. Hệ quản trị CSDL lưu trữ các thông tin thống kê về các bảng và chỉ mục (như số lượng bộ, số block đĩa) ở đâu để phục vụ bộ tối ưu hóa truy vấn?
A. Trong Transaction Log
B. Trong Database Catalog (Data Dictionary)
C. Trong tập tin cấu hình của hệ điều hành
D. Trong bộ nhớ cache của câu lệnh SQL
Đáp án: B
Giải thích: Database Catalog là nơi hệ thống lưu trữ siêu dữ liệu (metadata) bao gồm cả các thông số thống kê phục vụ ước lượng chi phí của Optimizer.

Câu 26. Thông số nào sau đây được lưu trong Catalog biểu thị số lượng block đĩa chiếm dụng của quan hệ $R$?
A. $n_R$ (hoặc $N_R$)
B. $b_R$ (hoặc $B_R$)
C. $V(A, R)$
D. $h$
Đáp án: B
Giải thích: Theo slide bài học, $b_R$ hoặc $B_R$ là số lượng block chứa dữ liệu của quan hệ $R$ trên đĩa (number of blocks on disk).

Câu 27. Thông số $V(A, R)$ (hoặc $d_A$) trong Database Catalog biểu thị điều gì?
A. Chiều cao của cây chỉ mục trên thuộc tính $A$
B. Số lượng giá trị phân biệt của thuộc tính $A$ trong quan hệ $R$
C. Tổng số lượng block dữ liệu của bảng $R$ trên đĩa
D. Tỷ lệ phần trăm các dòng thỏa mãn điều kiện lọc
Đáp án: B
Giải thích: $V(A, R)$ là số lượng các giá trị phân biệt (number of distinct values) của thuộc tính $A$ trong quan hệ $R$.

Câu 28. Tại sao việc tính toán chi phí Disk I/O cho mọi kế hoạch thực thi khả thi là không thể thực hiện trong thực tế đối với các truy vấn phức tạp?
A. Vì cơ sở dữ liệu không lưu trữ số liệu thống kê block đĩa
B. Vì không gian kế hoạch thực thi quá lớn, việc đánh giá tất cả kế hoạch sẽ cực kỳ đắt đỏ và tốn tài nguyên
C. Vì chi phí thực tế luôn bằng 0
D. Vì bộ tối ưu hóa truy vấn không có quyền truy cập đĩa cứng
Đáp án: B
Giải thích: Đối với truy vấn kết nối nhiều bảng, số lượng kế hoạch khả thi tăng lên rất nhanh theo cấp số nhân. Việc duyệt và tính chi phí cho mọi kế hoạch sẽ tốn thời gian hơn cả việc thực thi trực tiếp câu truy vấn chưa tối ưu.

Câu 29. Quy tắc Heuristic quan trọng nhất trong tối ưu hóa truy vấn là gì?
A. Thực hiện phép chọn ($\sigma$) muộn nhất có thể
B. Thực hiện phép chọn ($\sigma$) càng sớm càng tốt (đẩy phép chọn xuống dưới cây truy vấn)
C. Sử dụng Tích Descartes thay thế cho mọi phép kết nối Join
D. Luôn lưu toàn bộ kết quả trung gian xuống đĩa cứng
Đáp án: B
Giải thích: Đẩy phép chọn ($\sigma$) xuống dưới cây truy vấn càng sớm càng tốt giúp loại bỏ các dòng không thỏa mãn sớm, làm giảm kích thước dữ liệu trung gian tham gia các phép toán đắt đỏ phía trên (như kết nối Join).

Câu 30. Quy tắc Heuristic "Thay thế các cặp Chọn - Tích Descartes bằng phép Kết nối" nhằm mục đích gì?
A. Loại bỏ bớt các thuộc tính không cần thiết
B. Tránh việc tạo ra bảng kết quả trung gian khổng lồ của phép Tích Descartes trong bộ nhớ trước khi lọc điều kiện
C. Chuyển câu lệnh SELECT thành câu lệnh INSERT
D. Giảm số lượng chỉ mục cần quét
Đáp án: B
Giải thích: Phép tích Descartes $E_1 \times E_2$ tạo ra số lượng dòng khổng lồ ($N_1 \times N_2$). Nếu thực hiện chọn lọc sau đó sẽ rất lãng phí. Thay thế bằng phép kết nối $E_1 \bowtie E_2$ giúp lọc trực tiếp trong quá trình kết hợp dữ liệu.

---

### PHẦN 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) - CÂU 31 ĐẾN 40

Câu 31. Những giai đoạn nào sau đây thuộc quy trình xử lý truy vấn chuẩn (Query Processing) của hệ quản trị cơ sở dữ liệu?
A. Parser (Phân tích cú pháp)
B. Optimizer (Tối ưu hóa)
C. Code Generator (Phát sinh mã)
D. Normalizer (Chuẩn hóa lược đồ)
Đáp án: A, B, C
Giải thích: Quy trình Query Processing gồm Parser, Optimizer, Code Generator và Execution. Normalizer (Chuẩn hóa lược đồ) thuộc giai đoạn thiết kế CSDL (database design), không thuộc xử lý truy vấn thời gian chạy (runtime).

Câu 32. Bộ tối ưu hóa truy vấn (Query Optimizer) thực hiện những bước nào sau đây để tìm ra kế hoạch thực thi tốt nhất?
A. Equivalence transformation (Biến đổi tương đương)
B. Annotation (Gán chú thích thuật toán)
C. Cost estimation (Ước lượng chi phí)
D. Index creation (Tạo chỉ mục vật lý)
Đáp án: A, B, C
Giải thích: Đây là 3 bước chuẩn trong quy trình tối ưu hóa của Optimizer. Optimizer không tự tạo chỉ mục vật lý (Index creation) trên đĩa mà chỉ sử dụng các chỉ mục sẵn có để tối ưu kế hoạch.

Câu 33. Những quy tắc tương đương nào sau đây là hợp lệ trong đại số quan hệ?
A. $\sigma_{\theta_1}(\sigma_{\theta_2}(E)) \equiv \sigma_{\theta_2}(\sigma_{\theta_1}(E))$
B. $E_1 \bowtie_{\theta} E_2 \equiv E_2 \bowtie_{\theta} E_1$
C. $E_1 - E_2 \equiv E_2 - E_1$
D. $\sigma_{\theta}(E_1 \cup E_2) \equiv \sigma_{\theta}(E_1) \cup \sigma_{\theta}(E_2)$
Đáp án: A, B, D
Giải thích: 
- A đúng vì phép chọn có tính chất giao hoán.
- B đúng vì phép kết nối có tính chất giao hoán.
- D đúng vì phép chọn phân phối qua phép hội.
- C sai vì phép hiệu tập hợp không giao hoán.

Câu 34. Những thuật toán nào sau đây là thuật toán vật lý để thực thi phép kết nối (Join) trong cơ sở dữ liệu quan hệ?
A. Nested-loop join
B. Sort-merge join
C. Partition-hash join
D. Sequential scan
Đáp án: A, B, C
Giải thích: Nested-loop join, Sort-merge join và Partition-hash join là các thuật toán join vật lý. Sequential scan là thuật toán để thực thi phép quét bảng (Table Scan), không phải phép kết nối.

Câu 35. Bộ tối ưu hóa truy vấn sử dụng những số liệu thống kê nào sau đây từ Catalog để ước lượng chi phí của kế hoạch thực thi?
A. Số lượng bộ của mỗi quan hệ ($n_R$)
B. Số lượng block đĩa của mỗi quan hệ ($b_R$)
C. Số lượng giá trị phân biệt của thuộc tính ($V(A, R)$)
D. Kích thước file Log của hệ thống
Đáp án: A, B, C
Giải thích: Catalog lưu trữ các thông tin thống kê về quan hệ như số lượng bộ, số block đĩa, và số lượng giá trị phân biệt thuộc tính để phục vụ ước lượng chi phí của Optimizer. Kích thước file Log không phục vụ tối ưu hóa truy vấn.

Câu 36. Những nhận định nào sau đây là đúng về ưu và nhược điểm của chiến lược thực thi kế hoạch Materialization?
A. Tiết kiệm bộ nhớ RAM vì chỉ thực thi từng toán tử tại một thời điểm
B. Gây ra chi phí Disk I/O rất lớn do ghi dữ liệu tạm xuống đĩa liên tục
C. Phản hồi kết quả đầu tiên rất nhanh cho người dùng
D. Tạo ra nhiều file dữ liệu tạm thời trên đĩa cứng
Đáp án: A, B, D
Giải thích: 
- Materialization thực hiện tuần tự nên tại mỗi thời điểm chỉ chạy một toán tử, tiết kiệm RAM (A đúng).
- Ghi dữ liệu tạm xuống đĩa làm tăng chi phí Disk I/O và tạo file tạm (B, D đúng).
- C sai vì nó phải tính xong toàn bộ câu truy vấn và ghi kết quả tạm trước khi trả về, do đó phản hồi chậm hơn Pipelining.

Câu 37. Những nhận định nào sau đây là đúng về ưu và nhược điểm của chiến lược thực thi Pipelining?
A. Tiết kiệm Disk I/O đĩa tối đa vì truyền dữ liệu trực tiếp trong bộ nhớ RAM
B. Yêu cầu dung lượng bộ nhớ RAM cao hơn để chạy đồng thời các toán tử
C. Phản hồi các bộ kết quả đầu tiên rất nhanh cho người dùng
D. Không bị ảnh hưởng bởi bất kỳ toán tử nào trên cây truy vấn
Đáp án: A, B, C
Giải thích: 
- Pipelining truyền dữ liệu trực tiếp qua RAM nên giảm Disk I/O và trả kết quả nhanh (A, C đúng).
- Chạy đồng thời các toán tử nên tốn RAM hơn (B đúng).
- D sai vì pipelining bị chặn bởi các Blocking Operators (như Sort, Group by).

Câu 38. Những quy tắc Heuristics nào sau đây được sử dụng để tối ưu hóa cây truy vấn đại số quan hệ?
A. Di chuyển phép chọn ($\sigma$) xuống dưới cây truy vấn càng sớm càng tốt
B. Di chuyển phép chiếu ($\pi$) xuống dưới cây truy vấn để giảm độ rộng dòng dữ liệu
C. Thay thế cặp Chọn - Tích Descartes bằng phép Kết nối
D. Thực hiện các phép kết nối có kết quả mong đợi lớn nhất trước
Đáp án: A, B, C
Giải thích: 
- A, B, C đúng theo các quy tắc heuristics tối ưu hóa cây truy vấn.
- D sai vì quy tắc heuristics yêu cầu thực hiện phép kết nối có kết quả mong đợi nhỏ nhất trước (smallest expected result first) để hạn chế kích thước bảng trung gian.

Câu 39. Cho biểu thức đại số quan hệ: $\sigma_{\theta}(E_1 \bowtie E_2)$. Phép chọn $\sigma_{\theta}$ có thể được đẩy xuống dưới phép kết nối $\bowtie$ (thành $\sigma_{\theta}(E_1) \bowtie E_2$) trong những điều kiện nào sau đây?
A. Điều kiện chọn $\theta$ chỉ chứa các thuộc tính thuộc quan hệ $E_1$
B. Điều kiện chọn $\theta$ chỉ chứa các thuộc tính thuộc quan hệ $E_2$
C. Điều kiện chọn $\theta$ không chứa bất kỳ thuộc tính nào của quan hệ $E_2$
D. Phép kết nối phải là phép kết nối ngoài (Outer Join)
Đáp án: A, C
Giải thích: Nếu điều kiện $\theta$ chỉ chứa thuộc tính của $E_1$ (đồng nghĩa với không chứa thuộc tính nào của $E_2$), ta có thể đẩy phép chọn trực tiếp xuống quan hệ $E_1$ trước khi thực hiện kết nối.

Câu 40. Trong các toán tử đại số quan hệ dưới đây, những toán tử nào được gọi là "Blocking Operator" (toán tử gây nghẽn/chặn) đối với chiến lược Pipelining?
A. Phép Chọn ($\sigma$)
B. Phép Chiếu ($\pi$)
C. Phép Sắp xếp (Toán tử SORT)
D. Phép Gom nhóm (Toán tử GROUP BY trên thuộc tính chưa sắp xếp)
Đáp án: C, D
Giải thích: Phép chọn và chiếu xử lý từng dòng độc lập nên duy trì tốt Pipelining. Toán tử Sắp xếp và Gom nhóm bắt buộc phải đọc toàn bộ tất cả dữ liệu đầu vào thì mới thực hiện được phép toán, do đó chúng chặn hoàn toàn luồng truyền pipelining (Blocking Operators).

---

### PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) - CÂU 41 ĐẾN 50

Câu 41. Thành phần trong xử lý truy vấn có nhiệm vụ kiểm tra cú pháp và ngữ nghĩa của câu lệnh SQL đầu vào được gọi là bộ _____.
Đáp án: Parser
Giải thích: Parser phân tích cú pháp câu lệnh SQL đầu vào.

Câu 42. Bộ _____ chịu trách nhiệm lựa chọn một kế hoạch thực thi truy vấn tối ưu nhất dựa trên việc ước lượng chi phí I/O.
Đáp án: Optimizer
Giải thích: Query Optimizer chịu trách nhiệm tối ưu hóa và chọn kế hoạch thực thi tối ưu.

Câu 43. Bản chất của bước "Equivalence Transformation" là áp dụng các quy tắc tương đương trong _____ để biến đổi biểu thức truy vấn.
Đáp án: đại số quan hệ
Giải thích: Optimizer sử dụng các quy tắc của đại số quan hệ (Relational Algebra) để thực hiện biến đổi biểu thức tương đương.

Câu 44. Thuật toán kết nối duyệt qua từng dòng của bảng ngoài và đối chiếu với toàn bộ các dòng của bảng trong được gọi là thuật toán kết nối _____.
Đáp án: Nested-loop join
Giải thích: Đây là thuật toán kết nối vòng lặp lồng nhau (Nested-loop join).

Câu 45. Thuật toán _____ yêu cầu dữ liệu của cả hai bảng tham gia kết nối phải được sắp xếp trước theo thuộc tính kết nối.
Đáp án: Sort-merge join
Giải thích: Đây là thuật toán kết nối sắp xếp - trộn (Sort-merge join).

Câu 46. Thuật toán kết nối sử dụng hàm băm trên thuộc tính kết nối để chia nhỏ quan hệ thành các bucket được gọi là _____.
Đáp án: Partition-hash join
Giải thích: Thuật toán băm phân hoạch kết nối là Partition-hash join (hoặc Hash join).

Câu 47. Chiến lược thực thi lưu trữ hoàn toàn kết quả trung gian của các toán tử xuống đĩa đệm dưới dạng quan hệ tạm thời được gọi là chiến lược _____.
Đáp án: Materialization
Giải thích: Đây là chiến lược vật lý hóa kết quả trung gian (Materialization).

Câu 48. Chiến lược thực thi truyền kết quả trực tiếp dưới dạng luồng dữ liệu (stream) giữa các toán tử trong bộ nhớ RAM được gọi là chiến lược _____.
Đáp án: Pipelining
Giải thích: Đây là chiến lược đường ống (Pipelining).

Câu 49. Quy tắc kinh nghiệm giúp bộ tối ưu hóa truy vấn nhanh chóng thu hẹp không gian tìm kiếm các kế hoạch mà không cần tính chi phí Disk I/O được gọi là quy tắc _____.
Đáp án: Heuristics
Giải thích: Tối ưu hóa dựa trên quy tắc kinh nghiệm được gọi là tối ưu hóa Heuristics.

Câu 50. Số liệu thống kê về số lượng bộ ($n_R$) và số lượng block đĩa ($b_R$) của các quan hệ được hệ thống lưu trữ và cập nhật trong hệ thống _____.
Đáp án: Catalog
Giải thích: Database Catalog là nơi lưu trữ các thông tin thống kê này.
