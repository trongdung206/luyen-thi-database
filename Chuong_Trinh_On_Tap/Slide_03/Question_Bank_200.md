# Ngân Hàng Câu Hỏi Trắc Nghiệm - Slide 03: Relational Algebra (Đại số quan hệ)

## ĐỢT 1: MỨC ĐỘ NHẬN BIẾT (CÂU 1 - 50)

### HÌNH THỨC 1: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (SINGLE-CHOICE) (CÂU 1 - 30)

Câu 1. Định nghĩa Đại số quan hệ (Relational Algebra) là gì?
A. Một ngôn ngữ truy vấn phi thủ tục dành cho cơ sở dữ liệu quan hệ.
B. Một ngôn ngữ truy vấn thủ tục cung cấp nền tảng lý thuyết cho cơ sở dữ liệu quan hệ.
C. Một hệ quản trị cơ sở dữ liệu quan hệ cụ thể.
D. Một ngôn ngữ lập trình hướng đối tượng dùng để thiết kế bảng.
Đáp án: B
Giải thích: Đại số quan hệ là một ngôn ngữ truy vấn thủ tục (procedural query language), đóng vai trò là cơ sở lý thuyết cho các cơ sở dữ liệu quan hệ và SQL.

Câu 2. Trong đại số quan hệ, đầu vào (input) của một phép toán có thể là gì?
A. Chỉ một quan hệ duy nhất.
B. Chỉ hai quan hệ khác nhau.
C. Một hoặc hai quan hệ.
D. Bất kỳ số lượng quan hệ nào.
Đáp án: C
Giải thích: Các phép toán trong đại số quan hệ gồm phép toán một ngôi (nhận 1 quan hệ đầu vào) và phép toán hai ngôi (nhận 2 quan hệ đầu vào).

Câu 3. Ký hiệu của phép chọn (Selection) trong đại số quan hệ là gì?
A. Π
B. σ
C. ρ
D. ⋈
Đáp án: B
Giải thích: Phép chọn được ký hiệu bằng chữ cái Hy Lạp sigma (σ).

Câu 4. Ký hiệu của phép chiếu (Projection) trong đại số quan hệ là gì?
A. σ
B. Π
C. ρ
D. ⋈
Đáp án: B
Giải thích: Phép chiếu được ký hiệu bằng chữ cái Hy Lạp pi (Π).

Câu 5. Phép toán nào sau đây là phép toán một ngôi (unary operator)?
A. Phép hợp (Union)
B. Phép giao (Intersection)
C. Phép chọn (Selection)
D. Phép nhân/Tích Descartes (Cartesian product)
Đáp án: C
Giải thích: Phép chọn (Selection) chỉ nhận một quan hệ đầu vào, trong khi các phép toán còn lại nhận hai quan hệ làm đầu vào (phép toán hai ngôi).

Câu 6. Phép toán nào sau đây KHÔNG phải là phép toán một ngôi?
A. Phép chọn (Selection)
B. Phép chiếu (Projection)
C. Phép đổi tên (Rename)
D. Phép trừ (Difference)
Đáp án: D
Giải thích: Phép trừ (Difference) yêu cầu hai quan hệ đầu vào nên là phép toán hai ngôi (binary operator).

Câu 7. Điều kiện để hai quan hệ R và S có thể thực hiện phép hợp (Union), phép giao (Intersection), phép trừ (Difference) là gì?
A. Hai quan hệ phải có cùng số dòng.
B. Hai quan hệ phải tương thích hợp (union-compatible).
C. Hai quan hệ phải có cùng khóa chính.
D. Hai quan hệ phải có ít nhất một thuộc tính chung.
Đáp án: B
Giải thích: Ba phép toán tập hợp (Hợp, Giao, Trừ) yêu cầu hai quan hệ đầu vào phải tương thích hợp (cùng số thuộc tính và miền giá trị các thuộc tính tương ứng tương thích).

Câu 8. Thuộc tính tương thích hợp (union-compatibility) yêu cầu điều gì?
A. Cùng số lượng thuộc tính và miền giá trị của các thuộc tính tương ứng phải tương thích.
B. Cùng số lượng bộ và các bộ phải giống nhau hoàn toàn.
C. Tên của tất cả các thuộc tính ở hai bảng phải hoàn toàn giống nhau.
D. Cả hai quan hệ phải có cùng số lượng khóa phụ.
Đáp án: A
Giải thích: Tương thích hợp yêu cầu hai quan hệ có cùng bậc (số lượng cột) và miền giá trị của thuộc tính tương ứng ở cùng vị trí phải tương thích với nhau.

Câu 9. Ký hiệu của phép hợp (Union) trong đại số quan hệ là gì?
A. ∩
B. ∪
C. ×
D. ⋈
Đáp án: B
Giải thích: Phép hợp giữa hai quan hệ ký hiệu là ∪.

Câu 10. Phép trừ (Difference) giữa hai quan hệ R và S, ký hiệu R - S (hoặc R \ S), trả về kết quả là gì?
A. Các bộ thuộc S nhưng không thuộc R.
B. Các bộ thuộc R nhưng không thuộc S.
C. Các bộ xuất hiện trong cả R và S.
D. Tất cả các bộ thuộc R hoặc S.
Đáp án: B
Giải thích: R - S trả về các bộ xuất hiện trong quan hệ thứ nhất R nhưng không xuất hiện trong quan hệ thứ hai S.

Câu 11. Phép tích Descartes (Cartesian product) ký hiệu bằng ký tự nào?
A. ∪
B. *
C. ×
D. ⋈
Đáp án: C
Giải thích: Phép tích Descartes giữa hai quan hệ được ký hiệu bằng dấu nhân (×).

Câu 12. Nếu quan hệ R có m thuộc tính và quan hệ S có n thuộc tính, kết quả của phép toán R × S sẽ có bao nhiêu thuộc tính?
A. m × n
B. m + n
C. max(m, n)
D. m - n
Đáp án: B
Giải thích: Tích Descartes ghép tất cả các thuộc tính của R với tất cả các thuộc tính của S, nên số thuộc tính của quan hệ kết quả là tổng số thuộc tính của hai quan hệ đầu vào (m + n).

Câu 13. Nếu quan hệ R có p bộ và quan hệ S có q bộ, kết quả của phép toán R × S sẽ có bao nhiêu bộ?
A. p + q
B. p × q
C. p - q
D. max(p, q)
Đáp án: B
Giải thích: Số bộ của tích Descartes bằng tích số lượng bộ của hai quan hệ đầu vào (p × q).

Câu 14. Phép toán nào trong số các phép toán sau đây có tính chất giao hoán (commutative)?
A. Phép trừ (Difference)
B. Phép chia (Division)
C. Phép hợp (Union)
D. Phép kết ngoài bên trái (Left Outer Join)
Đáp án: C
Giải thích: Phép hợp có tính chất giao hoán (R ∪ S = S ∪ R). Phép trừ, phép chia và phép kết ngoài không có tính chất này.

Câu 15. Phép toán nào sau đây KHÔNG có tính chất giao hoán?
A. Phép hợp (Union)
B. Phép giao (Intersection)
C. Tích Descartes (Cartesian Product)
D. Phép trừ (Difference)
Đáp án: D
Giải thích: Phép trừ không giao hoán vì R - S khác S - R. Tích Descartes giao hoán về mặt thông tin, phép hợp và giao hoàn toàn giao hoán.

Câu 16. Phép toán chọn (Selection) thực hiện hành động nào trên quan hệ?
A. Lọc bỏ các thuộc tính (cột) không cần thiết.
B. Lọc các bộ (dòng) thỏa mãn điều kiện logic được chỉ định.
C. Gom nhóm các dòng theo thuộc tính khóa.
D. Tính toán tổng của một thuộc tính số.
Đáp án: B
Giải thích: Phép chọn dùng để lọc ra các bộ (dòng) thỏa mãn điều kiện logic cụ thể, giữ nguyên cấu trúc cột của quan hệ gốc.

Câu 17. Phép chiếu (Projection) thực hiện hành động nào trên quan hệ?
A. Chọn các bộ thỏa mãn điều kiện.
B. Chọn các thuộc tính (cột) được chỉ định và loại bỏ các cột khác.
C. Đổi tên quan hệ kết quả.
D. Kết hợp thông tin từ hai bảng dữ liệu.
Đáp án: B
Giải thích: Phép chiếu lọc thông tin theo cột, chỉ giữ lại các cột được chỉ định và loại bỏ các cột khác đồng thời loại bỏ các bộ trùng lặp.

Câu 18. Ký hiệu của phép đổi tên (Rename) trong đại số quan hệ là gì?
A. σ
B. Π
C. ρ
D. ⋈
Đáp án: C
Giải thích: Phép đổi tên được ký hiệu bằng chữ cái Hy Lạp rho (ρ).

Câu 19. Phép kết nối bằng (Equi-join) là trường hợp đặc biệt của phép kết nối nào?
A. Phép hợp (Union)
B. Phép kết nối Theta (Theta join)
C. Phép chia (Division)
D. Phép kết ngoài (Outer Join)
Đáp án: B
Giải thích: Phép kết bằng (Equi-join) là một dạng của kết Theta (Theta join) trong đó điều kiện so sánh θ chỉ chứa các phép bằng (=).

Câu 20. Phép kết tự nhiên (Natural Join) thường được ký hiệu bằng ký hiệu nào sau đây?
A. ∪
B. ×
C. * hoặc ⋈ (không ghi điều kiện dưới chân)
D. :
Đáp án: C
Giải thích: Kết tự nhiên được ký hiệu là * hoặc ký hiệu phép kết ⋈ không kèm điều kiện dưới chân, tự động so khớp bằng trên các cột cùng tên.

Câu 21. Phép kết tự nhiên (Natural Join) thực hiện so sánh bằng trên những thuộc tính nào?
A. Trên thuộc tính khóa chính của hai quan hệ.
B. Trên tất cả các thuộc tính có cùng tên ở cả hai quan hệ.
C. Trên thuộc tính đầu tiên của mỗi quan hệ.
D. Trên các thuộc tính do người dùng tự chỉ định rõ ràng.
Đáp án: B
Giải thích: Kết tự nhiên tự động so khớp bằng trên mọi thuộc tính có cùng tên giữa hai quan hệ và loại bỏ các thuộc tính trùng thừa trong kết quả.

Câu 22. Phép toán nào dưới đây được sử dụng để giải quyết các câu hỏi dạng tìm kiếm đối tượng thỏa mãn điều kiện với "tất cả" (all / every)?
A. Phép kết tự nhiên (Natural Join)
B. Phép gom nhóm (Aggregation)
C. Phép chia (Division)
D. Phép chiếu (Projection)
Đáp án: C
Giải thích: Phép chia quan hệ (Division) được sử dụng để truy vấn các điều kiện mang tính toàn thể như "tất cả", "mọi".

Câu 23. Kết quả của phép kết ngoài bên trái (Left Outer Join) R ⋈_left S bao gồm những bộ nào?
A. Chỉ những bộ của R và S khớp điều kiện kết.
B. Các bộ của R và S khớp điều kiện, cùng với các bộ của R không khớp điều kiện (điền NULL cho thuộc tính của S).
C. Các bộ của R và S khớp điều kiện, cùng với các bộ của S không khớp điều kiện (điền NULL cho thuộc tính của R).
D. Tất cả các bộ của cả R và S dù có khớp hay không.
Đáp án: B
Giải thích: Left Outer Join giữ lại tất cả các dòng của bảng bên trái R. Nếu dòng nào không khớp với bảng bên phải S thì các cột của S được điền giá trị NULL.

Câu 24. Ký hiệu của phép toán gom nhóm và tính toán (Aggregation) trong phần mở rộng đại số quan hệ là gì?
A. σ
B. Π
C. G hoặc 𝒢
D. ρ
Đáp án: C
Giải thích: Phép toán gom nhóm Aggregation được ký hiệu bằng chữ G viết hoa hoặc chữ viết hoa Hy Lạp 𝒢 (hoặc G cách điệu).

Câu 25. Phép toán nào sau đây không thuộc nhóm các phép toán đại số quan hệ cơ bản (tối thiểu)?
A. Phép chọn (Selection)
B. Phép chiếu (Projection)
C. Phép kết tự nhiên (Natural Join)
D. Tích Descartes (Cartesian Product)
Đáp án: C
Giải thích: Phép kết tự nhiên có thể biểu diễn bằng phép chọn trên tích Descartes rồi chiếu, nên nó là phép toán mở rộng (phép toán dẫn xuất), không phải cơ bản.

Câu 26. Theo slide bài học, điều gì xảy ra với kết quả của phép gom nhóm (Aggregation) nếu thực hiện gom nhóm trên toàn bộ quan hệ đầu vào (không chỉ định thuộc tính gom nhóm)?
A. Kết quả vẫn là một quan hệ bình thường.
B. Kết quả là một giá trị đơn (value) chứ không phải là một quan hệ.
C. Phép toán bị báo lỗi cú pháp.
D. Kết quả là một tập hợp rỗng.
Đáp án: B
Giải thích: Slide ghi nhận: "For an aggregation over the whole input relation, the result will be a value, otherwise it is a relation".

Câu 27. Phép toán giao (Intersection: R ∩ S) có thể được biểu diễn thông qua phép toán cơ bản nào sau đây?
A. Phép chiếu (Π) và Phép chọn (σ)
B. Phép trừ (R - (R - S))
C. Tích Descartes (R × S)
D. Phép chia (R ÷ S)
Đáp án: B
Giải thích: Phép giao có thể biểu diễn qua phép trừ: R ∩ S = R - (R - S).

Câu 28. Ký hiệu nào biểu diễn phép toán chia trong slide?
A. /
B. :
C. \
D. *
Đáp án: B
Giải thích: Trong slide 3, phép chia quan hệ (Division) được biểu diễn bằng ký hiệu dấu hai chấm (:).

Câu 29. Ai là tác giả của các tài liệu tham khảo được liệt kê ở cuối Slide 03?
A. Codd, Date và Silberschatz.
B. Elmasri & Navathe, Garcia-Molina, Ramakrishnan & Gehrke.
C. Vu Tuyet Trinh & Nguyen Kim Anh.
D. Kroenke & Auer.
Đáp án: B
Giải thích: Slide cuối ghi tài liệu tham khảo của Elmasri & Navathe (2010), Garcia-Molina (2008), và Ramakrishnan & Gehrke (2000).

Câu 30. Kết quả của phép toán đại số quan hệ có thể chứa các bộ trùng lặp không?
A. Có, nếu đó là phép chiếu.
B. Không, vì kết quả luôn là một quan hệ (tập hợp) và các bộ trùng lặp sẽ tự động bị loại bỏ.
C. Có, nếu người dùng chỉ định giữ lại.
D. Có, nếu đó là phép hợp.
Đáp án: B
Giải thích: Định nghĩa của quan hệ là một tập hợp các bộ dữ liệu, do đó kết quả của các phép toán đại số quan hệ luôn loại bỏ các bộ trùng lặp để đảm bảo tính chất của tập hợp.

---

### HÌNH THỨC 2: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG (MULTIPLE-CHOICE) (CÂU 31 - 40)

Câu 31. Những phép toán nào sau đây yêu cầu hai quan hệ đầu vào phải tương thích hợp (union-compatible)?
A. Phép hợp (Union)
B. Phép giao (Intersection)
C. Phép trừ (Difference)
D. Tích Descartes (Cartesian Product)
Đáp án: A, B, C
Giải thích: Phép hợp, giao, trừ bắt buộc hai quan hệ đầu vào có cùng số cột và miền giá trị tương thích. Tích Descartes thì không yêu cầu.

Câu 32. Những toán tử nào sau đây là toán tử hai ngôi (nhận 2 quan hệ làm đầu vào)?
A. Phép chia (Division)
B. Phép đổi tên (Rename)
C. Phép chọn (Selection)
D. Phép kết (Join)
Đáp án: A, D
Giải thích: Phép chia và phép kết nhận hai quan hệ làm đầu vào. Phép chọn và phép đổi tên là phép toán một ngôi.

Câu 33. Phép toán nào sau đây là phép toán mở rộng (common extension), không nằm trong 5 phép toán cơ bản của đại số quan hệ?
A. Kết tự nhiên (Natural Join)
B. Kết ngoài (Outer Join)
C. Gom nhóm (Aggregation)
D. Tích Descartes (Cartesian Product)
Đáp án: A, B, C
Giải thích: Tích Descartes là phép toán cơ bản. Kết tự nhiên, Kết ngoài và Gom nhóm là các phép toán mở rộng được định nghĩa từ các phép toán cơ bản hoặc bổ sung thêm để tăng tiện ích.

Câu 34. Cho biết những hàm nào là hàm gom nhóm (aggregation function) thường được sử dụng trong phép toán gom nhóm?
A. COUNT
B. SUM
C. AVG
D. RENAME
Đáp án: A, B, C
Giải thích: COUNT, SUM, AVG là các hàm gom nhóm thông dụng. RENAME là một phép toán đổi tên, không phải hàm gom nhóm.

Câu 35. Những phát biểu nào sau đây về phép đổi tên ρ_a|b(R) là đúng?
A. Phép toán đổi tên thuộc tính b thành a.
B. Phép toán đổi tên thuộc tính a thành b.
C. Đây là phép toán một ngôi.
D. Phép toán này làm thay đổi dữ liệu của các bộ trong bảng R.
Đáp án: A, C
Giải thích: ρ_a|b(R) đổi tên thuộc tính b thành a, đây là phép toán một ngôi và chỉ đổi tên thuộc tính/quan hệ chứ không thay đổi giá trị dữ liệu bên trong.

Câu 36. Kết quả của các phép toán nào sau đây luôn là một quan hệ (bảng)?
A. Phép chiếu (Projection)
B. Phép chọn (Selection)
C. Phép đổi tên (Rename)
D. Gom nhóm trên toàn bộ bảng (Aggregation over the whole relation)
Đáp án: A, B, C
Giải thích: Phép chiếu, chọn, đổi tên luôn trả về quan hệ. Phép gom nhóm trên toàn bộ bảng (không chỉ định thuộc tính gom nhóm) sẽ trả về một giá trị đơn (value) chứ không phải là một quan hệ.

Câu 37. Những điều kiện nào cần thỏa mãn để thực hiện phép kết tự nhiên giữa hai quan hệ R và S?
A. Không cần điều kiện gì đặc biệt.
B. Hai quan hệ phải có ít nhất một thuộc tính cùng tên.
C. Các thuộc tính cùng tên phải có miền giá trị tương thích.
D. Hai quan hệ phải hoàn toàn tương thích hợp.
Đáp án: B, C
Giải thích: Kết tự nhiên tìm và so khớp các thuộc tính cùng tên, do đó cần ít nhất một thuộc tính cùng tên và các thuộc tính cùng tên đó phải tương thích miền giá trị để so sánh bằng.

Câu 38. Những phép toán nào sau đây KHÔNG có tính chất giao hoán?
A. Phép trừ (R - S)
B. Phép chia (R ÷ S)
C. Phép kết ngoài bên trái (R ⋈_left S)
D. Phép giao (R ∩ S)
Đáp án: A, B, C
Giải thích: Phép trừ, phép chia và kết ngoài trái không có tính giao hoán. Phép giao có tính giao hoán.

Câu 39. Lược đồ quan hệ enrollment được định nghĩa trong slide gồm các thuộc tính nào?
A. student_id
B. subject_id
C. semester
D. grade_code
Đáp án: A, B, C
Giải thích: Lược đồ enrollment gồm (student_id, subject_id, semester, midterm_score, final_score). Thuộc tính grade_code không có trong bảng này.

Câu 40. Từ các phép toán cơ bản, ta có thể xây dựng biểu thức đại số quan hệ tương đương cho các phép toán nào?
A. Phép giao (Intersection)
B. Phép kết (Join)
C. Phép chia (Division)
D. Phép gom nhóm (Aggregation)
Đáp án: A, B, C
Giải thích: Giao, Kết, Chia đều có thể biểu diễn qua các phép toán cơ bản. Phép gom nhóm (Aggregation) là phép toán mở rộng bổ sung năng lực tính toán gom nhóm, không thể biểu diễn bằng các phép toán cơ bản đơn thuần của đại số quan hệ cổ điển.

---

### HÌNH THỨC 3: ĐIỀN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANK) (CÂU 41 - 50)

Câu 41. Đại số quan hệ là một ngôn ngữ truy vấn _____ cung cấp nền tảng lý thuyết cho cơ sở dữ liệu quan hệ.
Đáp án: thủ tục
Giải thích: Đại số quan hệ mang tính thủ tục (procedural) vì nó xác định rõ các phép toán và trình tự thực hiện để có được kết quả.

Câu 42. Các phép toán Union, Intersection và Difference yêu cầu các quan hệ đầu vào phải _____ với nhau.
Đáp án: tương thích hợp
Giải thích: Đây là điều kiện bắt buộc (union-compatible) để thực hiện các phép toán tập hợp này.

Câu 43. Kết quả của phép toán tích Descartes giữa quan hệ R bậc k1 và quan hệ S bậc k2 sẽ có bậc bằng _____.
Đáp án: k1 + k2
Giải thích: Bậc của tích Descartes bằng tổng bậc của hai quan hệ thành phần.

Câu 44. Phép toán _____ dùng để chọn ra các bộ (dòng) thỏa mãn một điều kiện cho trước.
Đáp án: chọn
Giải thích: Phép chọn (Selection) lọc dữ liệu theo hàng (bộ).

Câu 45. Phép chiếu (Projection) thực hiện trích chọn các thuộc tính chỉ định và tự động loại bỏ các bộ _____ trong kết quả.
Đáp án: trùng lặp
Giải thích: Vì kết quả phải là quan hệ (tập hợp) nên các bộ trùng lặp bị loại bỏ.

Câu 46. Phép toán kết nối bằng (Equi-join) có điều kiện kết nối chỉ sử dụng toán tử _____.
Đáp án: bằng
Giải thích: Equi-join sử dụng toán tử so sánh bằng (=).

Câu 47. Phép toán _____ chia một quan hệ bị chia bậc m+n cho quan hệ chia bậc n để được quan hệ thương bậc m.
Đáp án: chia
Giải thích: Đó là định nghĩa của phép chia quan hệ (Division).

Câu 48. Phép kết ngoài bên trái điền giá trị _____ vào các thuộc tính của quan hệ bên phải đối với các bộ không khớp.
Đáp án: NULL
Giải thích: Giá trị NULL (rỗng) được dùng để đại diện cho thông tin thiếu.

Câu 49. Nếu thực hiện gom nhóm trên _____ quan hệ đầu vào (không có thuộc tính gom nhóm), kết quả thu được sẽ là một giá trị đơn chứ không phải là một quan hệ.
Đáp án: toàn bộ
Giải thích: Gom nhóm trên toàn bộ bảng (không ghi thuộc tính gom nhóm) trả về một giá trị đơn.

Câu 50. Theo định nghĩa trong bài học, một phép toán _____ chỉ nhận một quan hệ đầu vào.
Đáp án: một ngôi
Giải thích: Phép toán một ngôi (unary operator) nhận một quan hệ làm đầu vào (ví dụ: Selection, Projection, Rename).
