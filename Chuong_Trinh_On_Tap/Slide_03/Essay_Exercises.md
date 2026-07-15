# Bài Tập Tự Luận Chuyên Sâu - Slide 03: Relational Algebra (Đại số quan hệ)

Lược đồ cơ sở dữ liệu mẫu được sử dụng trong các bài tập:
* `student(student_id, first_name, last_name, dob, gender, address, note, clazz_id)`
* `clazz(clazz_id, name, lecturer_id, monitor_id)`
* `subject(subject_id, name, credit, percentage_final_exam)`
* `enrollment(student_id, subject_id, semester, midterm_score, final_score)`
* `lecturer(lecturer_id, first_name, last_name, dob, gender, address, email)`
* `teaching(subject_id, lecturer_id)`

---

## BÀI 1: Truy vấn phức tạp bằng biểu thức đại số quan hệ (10 điểm)

### Đề bài
Hãy biểu diễn các yêu cầu truy vấn dưới đây bằng các biểu thức đại số quan hệ bám sát lược đồ quản lý sinh viên/môn học ở trên. Bạn có thể sử dụng các phép toán cơ bản ($\sigma, \Pi, \rho, \times, -, \cup, \cap$) và các phép toán mở rộng ($\bowtie, *$). Hãy trình bày lời giải bằng cả hai cách: các bước trung gian (sử dụng biến tạm) và một biểu thức gộp duy nhất.

1. **Truy vấn A (5 điểm):** Tìm thông tin sinh viên gồm: `student_id`, `first_name`, `last_name`, và tên lớp `name` của các sinh viên nữ (`gender` là 'Nữ' hoặc 'Female') thuộc lớp có tên bắt đầu bằng "CNTT1" (sử dụng điều kiện like hoặc so sánh gần đúng, ví dụ `name = 'CNTT1%'` hoặc mô tả điều kiện bằng lời) và đã đăng ký học môn học có mã "IT3090" trong học kỳ "20172" với điểm thi cuối kỳ (`final_score`) đạt từ 8.0 trở lên.
2. **Truy vấn B (5 điểm):** Tìm mã giảng viên (`lecturer_id`), họ tên (`first_name`, `last_name`) của các giảng viên phụ trách giảng dạy ít nhất một môn học nhưng chưa từng dạy bất kỳ sinh viên nào của lớp có tên là "CNTT1.01-K61".

---

### Lời giải chi tiết

#### 1. Giải quyết Truy vấn A
* **Phân tích yêu cầu:**
  * Cần lọc lớp học có tên bắt đầu bằng "CNTT1": $\sigma_{name \text{ like } 'CNTT1\%'}(clazz)$
  * Cần lọc sinh viên nữ: $\sigma_{gender = 'Nữ'}(student)$
  * Cần lọc kết quả đăng ký môn "IT3090", học kỳ "20172", điểm cuối kỳ $\geq 8.0$: $\sigma_{subject\_id = 'IT3090' \land semester = '20172' \land final\_score \geq 8.0}(enrollment)$
  * Thực hiện kết nối các quan hệ đã lọc trên thuộc tính chung `clazz_id` và `student_id`.
  * Chiếu lấy các cột đầu ra yêu cầu: `student_id`, `first_name`, `last_name`, `name`. Tuy nhiên, thuộc tính `name` của lớp học trùng tên với thuộc tính trong quan hệ khác (ví dụ: tên môn học, nhưng ở đây ta chỉ kết nối lớp, sinh viên và đăng ký nên không sợ bị trùng với môn học. Để tường minh, ta có thể đổi tên thuộc tính `name` của lớp thành `class_name`).

* **Giải pháp từng bước (Sử dụng biến tạm):**
  * Bước 1: Lọc các lớp học thỏa mãn điều kiện:
    $$R_{class} \leftarrow \sigma_{name \text{ like } 'CNTT1\%'}(clazz)$$
  * Bước 2: Đổi tên thuộc tính `name` của lớp để tránh nhầm lẫn (nếu cần) và chuẩn bị kết nối:
    $$R_{class\_rename} \leftarrow \rho_{class\_name \mid name}(R_{class})$$
  * Bước 3: Lọc sinh viên nữ:
    $$R_{female\_student} \leftarrow \sigma_{gender = 'Nữ'}(student)$$
  * Bước 4: Lọc thông tin đăng ký học thỏa mãn điều kiện điểm số và học kỳ:
    $$R_{enroll} \leftarrow \sigma_{subject\_id = 'IT3090' \land semester = '20172' \land final\_score \geq 8.0}(enrollment)$$
  * Bước 5: Kết nối sinh viên nữ với thông tin đăng ký thông qua `student_id`:
    $$R_{student\_enroll} \leftarrow R_{female\_student} * R_{enroll}$$
  * Bước 6: Kết nối tiếp với lớp học đã lọc thông qua `clazz_id`:
    $$R_{final\_join} \leftarrow R_{student\_enroll} * R_{class\_rename}$$
  * Bước 7: Chiếu lấy các thuộc tính cần hiển thị:
    $$Result \leftarrow \Pi_{student\_id, first\_name, last\_name, class\_name}(R_{final\_join})$$

* **Biểu thức gộp duy nhất:**
  $$\Pi_{student\_id, first\_name, last\_name, class\_name} \left( \sigma_{gender = 'Nữ'}(student) * \sigma_{subject\_id = 'IT3090' \land semester = '20172' \land final\_score \geq 8.0}(enrollment) * \rho_{class\_name \mid name}(\sigma_{name \text{ like } 'CNTT1\%'}(clazz)) \right)$$

---

#### 2. Giải quyết Truy vấn B
* **Phân tích yêu cầu:**
  * Giảng viên phụ trách giảng dạy ít nhất một môn học: Ta lấy danh sách giảng viên từ quan hệ `teaching`.
  * Giảng viên đã từng dạy lớp "CNTT1.01-K61":
    * Lớp "CNTT1.01-K61" có `clazz_id` tìm được từ: $\sigma_{name = 'CNTT1.01-K61'}(clazz)$.
    * Sinh viên thuộc lớp này có mặt trong `student`.
    * Các sinh viên này đăng ký các môn học trong `enrollment`.
    * Các môn học này được dạy bởi giảng viên tương ứng thông qua quan hệ `teaching`.
    * Vậy ta kết nối: $clazz \rightarrow student \rightarrow enrollment \rightarrow teaching$ để tìm ra danh sách các `lecturer_id` đã từng dạy ít nhất một sinh viên của lớp này.
  * Ta lấy tập hợp thứ nhất trừ đi tập hợp thứ hai để ra được các giảng viên chưa từng dạy sinh viên nào của lớp này.
  * Cuối cùng, kết nối lại với bảng `lecturer` để lấy họ tên giảng viên.

* **Giải pháp từng bước (Sử dụng biến tạm):**
  * Bước 1: Tập hợp tất cả các giảng viên tham gia giảng dạy (ít nhất một môn):
    $$L_{all} \leftarrow \Pi_{lecturer\_id}(teaching)$$
  * Bước 2: Xác định mã lớp "CNTT1.01-K61":
    $$C_{target} \leftarrow \sigma_{name = 'CNTT1.01-K61'}(clazz)$$
  * Bước 3: Tìm danh sách sinh viên thuộc lớp này:
    $$S_{target} \leftarrow \Pi_{student\_id}(C_{target} * student)$$
  * Bước 4: Tìm danh sách các môn học mà các sinh viên lớp này đăng ký:
    $$Subj_{target} \leftarrow \Pi_{subject\_id}(S_{target} * enrollment)$$
  * Bước 5: Tìm các giảng viên đã dạy các môn học đó (tức là đã dạy lớp này):
    $$L_{taught} \leftarrow \Pi_{lecturer\_id}(Subj_{target} * teaching)$$
  * Bước 6: Lấy danh sách giảng viên giảng dạy nhưng chưa từng dạy lớp này (sử dụng phép hiệu):
    $$L_{result} \leftarrow L_{all} - L_{taught}$$
  * Bước 7: Kết nối lại với bảng `lecturer` để lấy thông tin họ tên:
    $$Result \leftarrow \Pi_{lecturer\_id, first\_name, last\_name}(L_{result} * lecturer)$$

* **Biểu thức gộp duy nhất:**
  $$Result \leftarrow \Pi_{lecturer\_id, first\_name, last\_name} \left( \left( \Pi_{lecturer\_id}(teaching) - \Pi_{lecturer\_id}\left(\Pi_{subject\_id}(\Pi_{student\_id}(\sigma_{name = 'CNTT1.01-K61'}(clazz) * student) * enrollment) * teaching\right) \right) * lecturer \right)$$

---

### Tiêu chí chấm điểm (Rubric)
* **Truy vấn A (5.0 điểm):**
  * Lọc đúng điều kiện lớp bắt đầu bằng "CNTT1" (và đổi tên hợp lý): 1.5 điểm.
  * Lọc đúng sinh viên nữ và điều kiện điểm thi học kỳ: 1.5 điểm.
  * Thực hiện kết nối (Join) các quan hệ chính xác: 1.0 điểm.
  * Chiếu đúng các thuộc tính đầu ra: 1.0 điểm.
* **Truy vấn B (5.0 điểm):**
  * Xác định đúng danh sách tất cả các giảng viên thực tế giảng dạy: 1.0 điểm.
  * Thiết lập đúng chuỗi kết nối để tìm giảng viên đã dạy lớp "CNTT1.01-K61": 2.0 điểm.
  * Sử dụng phép trừ tập hợp (Difference) chính xác: 1.0 điểm.
  * Kết nối bảng `lecturer` và chiếu đúng thông tin họ tên: 1.0 điểm.

---

## BÀI 2: Phép chia quan hệ (Division) và các biến thể ứng dụng (10 điểm)

### Đề bài
Phép chia quan hệ ($R \div S$) là một phép toán rất quan trọng dùng để biểu diễn các truy vấn chứa lượng từ toàn thể ("cho tất cả", "mọi").
1. **(3 điểm):** Hãy phát biểu định nghĩa hình thức của phép chia quan hệ $R(X, Y) \div S(Y)$. Cho ví dụ minh họa bằng hai bảng cụ thể $R$ và $S$ và kết quả $R \div S$.
2. **(4 điểm):** Viết lại biểu thức đại số quan hệ biểu diễn phép chia $R(X, Y) \div S(Y)$ chỉ sử dụng ba phép toán đại số quan hệ cơ bản gồm: Phép chiếu ($\Pi$), Phép trừ ($-$), và Tích Descartes ($\times$). Hãy giải thích ý nghĩa logic của từng bước trong biểu thức biến đổi đó.
3. **(3 điểm):** Áp dụng: Sử dụng phép chia quan hệ, viết biểu thức đại số quan hệ để:
   * Tìm mã sinh viên (`student_id`) đã đăng ký học **tất cả** các môn học có số tín chỉ (`credit`) bằng 3.

---

### Lời giải chi tiết

#### 1. Định nghĩa hình thức và ví dụ minh họa
* **Định nghĩa hình thức:**
  Cho quan hệ $R(U)$ và quan hệ $S(V)$ sao cho $V \subset U$. Đặt $X = U - V$. Phép chia $R \div S$ cho ra một quan hệ kết quả $T(X)$ gồm các bộ $x$ sao cho với mọi bộ $y \in S$, bộ $x \cup y$ (hoặc ký hiệu là $(x, y)$) đều thuộc về quan hệ $R$.
  $$R \div S = \{ t \mid t \in \Pi_X(R) \land (\forall s \in S \Rightarrow (t \cup s) \in R) \}$$

* **Ví dụ minh họa:**
  Giả sử quan hệ $R$ (lịch sử học sinh học môn học) và quan hệ $S$ (danh sách môn bắt buộc):
  
  **Quan hệ $R$:**
  | student_id | subject_id |
  | :--- | :--- |
  | SV01 | Toán |
  | SV01 | Lý |
  | SV01 | Hóa |
  | SV02 | Toán |
  | SV02 | Lý |
  | SV03 | Toán |

  **Quan hệ $S$:**
  | subject_id |
  | :--- |
  | Toán |
  | Lý |

  **Kết quả $R \div S$:**
  | student_id |
  | :--- |
  | SV01 |
  | SV02 |
  *(Giải thích: SV01 học Toán, Lý, Hóa chứa cả Toán và Lý của S. SV02 học Toán, Lý chứa đúng Toán và Lý của S. SV03 chỉ học Toán, thiếu môn Lý nên không được chọn).*

---

#### 2. Biểu diễn phép chia qua các toán tử cơ bản
Công thức biến đổi phép chia $R(X, Y) \div S(Y)$ như sau:
$$R \div S = \Pi_X(R) - \Pi_X\left( \left( \Pi_X(R) \times S \right) - R \right)$$

* **Giải thích ý nghĩa logic từng bước:**
  * **Bước 1: $\Pi_X(R)$**
    Lấy ra tất cả các giá trị $x$ khả dĩ xuất hiện trong quan hệ $R$. Đây là tập hợp ứng viên tiềm năng có khả năng thỏa mãn điều kiện.
  * **Bước 2: $\Pi_X(R) \times S$**
    Tạo ra một tập hợp giả định gồm tất cả các cặp kết hợp có thể có giữa mọi ứng viên $x \in \Pi_X(R)$ với tất cả các giá trị $y \in S$. Tập hợp này đại diện cho trạng thái "lý tưởng" khi tất cả các ứng viên đều kết nối với mọi giá trị của quan hệ chia.
  * **Bước 3: $(\Pi_X(R) \times S) - R$**
    Lấy tập hợp giả định lý tưởng trừ đi quan hệ thực tế $R$. Kết quả của phép trừ này là các cặp $(x, y)$ mà đáng nhẽ ra phải có nếu $x$ thỏa mãn điều kiện chia, nhưng thực tế cặp này lại **không tồn tại** trong $R$. Điều này chỉ ra những môn học mà sinh viên $x$ chưa đăng ký.
  * **Bước 4: $\Pi_X\left( \left( \Pi_X(R) \times S \right) - R \right)$**
    Chiếu lên thuộc tính $X$ để lấy ra danh sách các ứng viên $x$ bị "thiếu sót" (tức là những sinh viên có ít nhất một môn học trong $S$ mà họ chưa học).
  * **Bước 5: $\Pi_X(R) - \text{Kết quả Bước 4}$**
    Lấy toàn bộ danh sách ứng viên trừ đi danh sách ứng viên bị thiếu sót. Kết quả cuối cùng chính là những ứng viên không bị thiếu bất kỳ giá trị nào trong $S$, tức là những sinh viên đã học **tất cả** các môn học trong $S$.

---

#### 3. Áp dụng giải quyết yêu cầu thực tế
* **Bước 1:** Tìm danh sách môn học có số tín chỉ bằng 3 (quan hệ chia $S$):
  $$S_{sub} \leftarrow \Pi_{subject\_id} \left( \sigma_{credit = 3}(subject) \right)$$
* **Bước 2:** Lấy danh sách các cặp sinh viên và môn học thực tế đã học (quan hệ bị chia $R$):
  $$R_{enroll} \leftarrow \Pi_{student\_id, subject\_id} (enrollment)$$
* **Bước 3:** Thực hiện phép chia quan hệ:
  $$Result \leftarrow R_{enroll} \div S_{sub}$$
  
* **Biểu thức đại số quan hệ hoàn chỉnh:**
  $$\left( \Pi_{student\_id, subject\_id} (enrollment) \right) \div \left( \Pi_{subject\_id} ( \sigma_{credit = 3}(subject) ) \right)$$

---

### Tiêu chí chấm điểm (Rubric)
* **Ý 1 (3.0 điểm):**
  * Định nghĩa hình thức chính xác (các tập thuộc tính, điều kiện $\forall$): 1.5 điểm.
  * Đưa ra ví dụ bảng dữ liệu trực quan và kết quả phép chia chính xác: 1.5 điểm.
* **Ý 2 (4.0 điểm):**
  * Viết đúng biểu thức tương đương hoàn chỉnh: 1.5 điểm.
  * Giải thích rõ ràng ý nghĩa của từng bước trung gian và logic phủ định của phép trừ: 2.5 điểm.
* **Ý 3 (3.0 điểm):**
  * Xác định đúng quan hệ chia (môn học có 3 tín chỉ): 1.0 điểm.
  * Xác định đúng quan hệ bị chia (sinh viên và môn học thực tế đăng ký): 1.0 điểm.
  * Thực hiện phép chia chính xác và gộp biểu thức đúng: 1.0 điểm.

---

## BÀI 3: Phép Gom nhóm & Tính toán Aggregation kết hợp với Outer Join (10 điểm)

### Đề bài
Trong thực tế, các truy vấn thống kê dữ liệu thường yêu cầu hiển thị cả những thực thể không có dữ liệu liên quan (ví dụ: thống kê số môn học của từng sinh viên, kể cả sinh viên chưa đăng ký môn nào).
Cho hai quan hệ:
* `student(student_id, first_name, last_name)`
* `enrollment(student_id, subject_id, midterm_score, final_score)`

1. **(3 điểm):** Tại sao nếu chỉ sử dụng phép kết tự nhiên (Natural Join) hoặc kết bằng (Equi-join) kết hợp với phép gom nhóm Aggregation, chúng ta sẽ không thể thống kê đúng những sinh viên chưa đăng ký môn học nào? Minh họa cụ thể bằng ví dụ dữ liệu gồm ít nhất 3 sinh viên (trong đó có ít nhất 1 sinh viên chưa đăng ký môn nào).
2. **(4 điểm):** Hãy viết biểu thức đại số quan hệ sử dụng phép kết ngoài (Left Outer Join) và phép gom nhóm (Aggregation) để giải quyết yêu cầu: "Thống kê số lượng môn học đã đăng ký của mỗi sinh viên, kết quả hiển thị gồm `student_id`, `first_name`, `last_name`, và thuộc tính số lượng môn học đặt tên là `num_subjects` (lưu ý: sinh viên chưa học môn nào phải hiển thị số lượng là 0)".
3. **(3 điểm):** Giải thích tại sao trong biểu thức gom nhóm trên, việc chọn thuộc tính làm đối số cho hàm `COUNT` (ví dụ: `COUNT(subject_id)` so với `COUNT(student_id)`) lại quyết định tính chính xác của kết quả đối với các sinh viên chưa đăng ký học.

---

### Lời giải chi tiết

#### 1. Hạn chế của kết nối thông thường (Inner Join)
* **Nguyên nhân:**
  Phép kết trong (Inner Join hoặc Natural Join) chỉ giữ lại các bộ từ hai quan hệ thỏa mãn điều kiện kết nối (tức là có `student_id` tồn tại ở cả hai bảng). Nếu một sinh viên chưa từng đăng ký môn học nào, mã sinh viên đó sẽ không xuất hiện trong bảng `enrollment`. Do đó, khi thực hiện phép kết, bộ dữ liệu của sinh viên này sẽ bị loại bỏ hoàn toàn khỏi kết quả kết nối trước khi đưa vào bước gom nhóm. Kết quả thống kê sẽ thiếu sót và bỏ qua các sinh viên này.

* **Minh họa bằng dữ liệu:**
  * **Quan hệ `student`:**
    | student_id | first_name | last_name |
    | :--- | :--- | :--- |
    | SV01 | An | Nguyễn |
    | SV02 | Bình | Trần |
    | SV03 | Chi | Lê |

  * **Quan hệ `enrollment`:**
    | student_id | subject_id | final_score |
    | :--- | :--- | :--- |
    | SV01 | IT3090 | 8.5 |
    | SV02 | IT3090 | 7.0 |
    *(Bình luận: Sinh viên `SV03` chưa đăng ký môn nào).*

  * **Kết quả kết tự nhiên $student * enrollment$:**
    | student_id | first_name | last_name | subject_id | final_score |
    | :--- | :--- | :--- | :--- | :--- |
    | SV01 | An | Nguyễn | IT3090 | 8.5 |
    | SV02 | Bình | Trần | IT3090 | 7.0 |
    *(Sinh viên SV03 hoàn toàn bị mất tích khỏi kết quả này).*

---

#### 2. Giải pháp sử dụng Left Outer Join và Aggregation
Để giữ lại các sinh viên chưa đăng ký học, ta phải sử dụng phép kết ngoài bên trái (Left Outer Join) giữa bảng `student` và `enrollment`. Sau đó tiến hành gom nhóm trên các thông tin định danh của sinh viên và sử dụng hàm `COUNT` trên mã môn học để tính số lượng môn học.

* **Bước 1: Thực hiện Left Outer Join ($\bowtie\hspace{-1.0em}\subset$)**
  $$R_{join} \leftarrow student \bowtie\hspace{-1.0em}\subset enrollment$$
  *Kết quả $R_{join}$ sẽ chứa cả bộ của `SV03` với thuộc tính của bảng `enrollment` mang giá trị `NULL`:*
  | student_id | first_name | last_name | subject_id | final_score |
  | :--- | :--- | :--- | :--- | :--- |
  | SV01 | An | Nguyễn | IT3090 | 8.5 |
  | SV02 | Bình | Trần | IT3090 | 7.0 |
  | SV03 | Chi | Lê | `NULL` | `NULL` |

* **Bước 2: Thực hiện gom nhóm và tính toán (Aggregation)**
  Ta gom nhóm theo các thuộc tính `student_id`, `first_name`, `last_name` để định danh sinh viên, và áp dụng hàm `COUNT` trên thuộc tính `subject_id` để đếm số lượng môn học.
  $$Result \leftarrow _{student\_id, first\_name, last\_name}\mathcal{G}_{COUNT(subject\_id) \to num\_subjects}(R_{join})$$

* **Biểu thức đại số quan hệ gộp:**
  $$_{student\_id, first\_name, last\_name}\mathcal{G}_{COUNT(subject\_id) \to num\_subjects} \left( student \bowtie\hspace{-1.0em}\subset enrollment \right)$$

---

#### 3. Tầm quan trọng của đối số trong hàm COUNT
Sự khác biệt giữa việc sử dụng `COUNT(subject_id)` và `COUNT(student_id)` (hoặc `COUNT(*)`) đối với sinh viên chưa học môn nào (`SV03`) là rất quan trọng:
* **Khi dùng `COUNT(subject_id)`:**
  Hàm `COUNT(tên_thuộc_tính)` hoạt động theo nguyên tắc: Chỉ đếm các giá trị **khác NULL** trong nhóm. Đối với sinh viên `SV03`, bộ dữ liệu sau phép kết ngoài là `(SV03, Chi, Lê, NULL, NULL)`. Giá trị của thuộc tính `subject_id` là `NULL`. Do đó, hàm `COUNT(subject_id)` sẽ trả về kết quả là **0** (Chính xác).
* **Khi dùng `COUNT(student_id)` hoặc `COUNT(*)`:**
  * `COUNT(*)` đếm tổng số dòng trong mỗi nhóm mà không quan tâm đến giá trị của các cột. Vì nhóm của sinh viên `SV03` có 1 dòng (dòng chứa các giá trị `NULL`), nên `COUNT(*)` sẽ trả về **1**.
  * `COUNT(student_id)` đếm các giá trị khác NULL của thuộc tính `student_id`. Vì `student_id` của `SV03` là `'SV03'` (khác NULL), nên kết quả trả về cũng sẽ là **1**.
  * Cả hai trường hợp này đều đưa ra thông tin sai lệch là sinh viên Chi đã đăng ký học 1 môn, trong khi thực tế bạn ấy chưa đăng ký môn nào.
* **Kết luận:** Bắt buộc phải sử dụng một thuộc tính từ bảng bên phải của Left Outer Join (ở đây là `subject_id` từ bảng `enrollment`) làm đối số cho hàm `COUNT` để đảm bảo đếm chính xác số lượng là 0 cho các thực thể không có dữ liệu liên quan.

---

### Tiêu chí chấm điểm (Rubric)
* **Ý 1 (3.0 điểm):**
  * Giải thích rõ ràng nguyên lý lọc bỏ bộ của phép Inner Join: 1.5 điểm.
  * Đưa ra ví dụ cụ thể về dữ liệu đầu vào và kết quả kết nối làm rõ sự mất mát dữ liệu: 1.5 điểm.
* **Ý 2 (4.0 điểm):**
  * Viết đúng biểu thức Left Outer Join: 1.5 điểm.
  * Viết đúng biểu thức gom nhóm Aggregation hoàn chỉnh (có đổi tên kết quả): 1.5 điểm.
  * Gộp biểu thức chính xác: 1.0 điểm.
* **Ý 3 (3.0 điểm):**
  * Giải thích cơ chế hoạt động của `COUNT` bỏ qua `NULL` đối với `COUNT(subject_id)` để ra kết quả 0: 1.5 điểm.
  * Giải thích cơ chế đếm dòng/đếm giá trị khác NULL dẫn đến kết quả sai của `COUNT(*)` hoặc `COUNT(student_id)`: 1.5 điểm.
