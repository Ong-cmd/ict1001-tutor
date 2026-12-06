window.TUTOR_DATA = window.TUTOR_DATA || {};

window.TUTOR_DATA.exam = {
  meta: {
    title: "Đề Kiểm Tra Tổng Hợp ICT1.001 (Lectures 6–9)",
    subtitle: "20 câu Trắc nghiệm (6.0đ) + 5 câu Tự luận (4.0đ) • Chuẩn phân hóa mục tiêu 8.0+",
    durationMinutes: 60,
    totalPoints: 10,
    targetScore: 8.0
  },
  mcq: [
    {
      id: "mcq-01",
      number: 1,
      lectureId: "lec6",
      topicTag: "Cấu trúc tài liệu LaTeX & Preamble",
      skill: "concept",
      difficulty: "foundation",
      points: 0.3,
      question: "Trong một tệp nguồn LaTeX (.tex), phần khai báo đầu tài liệu (preamble) nằm ở vị trí nào và thường chứa những lệnh nào sau đây?",
      code: "",
      options: [
        "Nằm giữa \\begin{document} và \\end{document}, chứa nội dung văn bản, bảng biểu và hình ảnh hiển thị.",
        "Nằm trước \\begin{document}, chứa khai báo lớp tài liệu (\\documentclass), các gói mở rộng (\\usepackage) và thông tin tiêu đề (\\title, \\author, \\date).",
        "Nằm sau \\end{document}, dùng để biên dịch mục lục tự động (\\tableofcontents) và danh mục tài liệu tham khảo.",
        "Nằm bên trong cặp ngoặc nhọn của lệnh \\maketitle{...} để chỉnh phông chữ trực quan theo kiểu WYSIWYG."
      ],
      correctIndex: 1,
      hints: [
        "Gợi ý 1: Một tệp .tex luôn chia làm 2 phần lớn: phần thiết lập (setup) và phần thân nội dung hiển thị (body).",
        "Gợi ý 2: Lệnh \\maketitle nằm trong phần thân để in khối tiêu đề, còn mọi thiết lập trước \\begin{document} chính là preamble."
      ],
      explanation: "Phần preamble là toàn bộ nội dung đứng trước \\begin{document}, đóng vai trò cấu hình tài liệu: chọn lớp tài liệu (\\documentclass{article}), nạp gói (\\usepackage{amsmath}, \\usepackage{graphicx}) và khai báo thông tin \\title, \\author, \\date. Phần nội dung hiển thị thực tế (body) nằm giữa \\begin{document} và \\end{document}.",
      trapNote: "Không nhầm lẫn vị trí khai báo \\title (ở preamble) với lệnh in tiêu đề \\maketitle (phải đặt bên trong document body)."
    },
    {
      id: "mcq-02",
      number: 2,
      lectureId: "lec6",
      topicTag: "Danh sách & Phân cấp mục trong LaTeX",
      skill: "syntax",
      difficulty: "foundation",
      points: 0.3,
      question: "Phát biểu nào sau đây là ĐÚNG về các môi trường danh sách và các lệnh phân mục (sectioning) trong LaTeX?",
      code: "",
      options: [
        "Môi trường itemize tạo danh sách đánh số thứ tự, còn enumerate tạo danh sách dấu đầu dòng; lệnh \\chapter{...} dùng được trong lớp article.",
        "Môi trường itemize và enumerate đều bắt đầu mỗi mục con bằng lệnh \\li; lệnh \\section*{...} tạo mục có đánh số trong mục lục.",
        "Môi trường itemize tạo danh sách dấu đầu dòng, enumerate tạo danh sách đánh số (mỗi mục bắt đầu bằng \\item); lệnh \\chapter{...} chỉ được hỗ trợ trong report và book, không hoạt động trong article.",
        "Môi trường tabular dùng để tạo danh sách có thứ tự, còn ký tự % dùng để ngăn cách các cột trong bảng."
      ],
      correctIndex: 2,
      hints: [
        "Gợi ý 1: Hãy nhớ từ tiếng Anh 'enumerate' nghĩa là đếm/đánh số thứ tự, và mỗi phần tử danh sách trong LaTeX đều dùng cùng một lệnh mở đầu.",
        "Gợi ý 2: Lớp tài liệu ngắn như article chỉ bắt đầu từ \\section, không có cấp chương (\\chapter)."
      ],
      explanation: "Trong LaTeX, itemize tạo danh sách không thứ tự (bullet points), enumerate tạo danh sách đánh số thứ tự, và mọi mục bên trong đều bắt đầu bằng \\item. Đặc biệt, lệnh \\chapter{...} chỉ tồn tại trong lớp report và book (dùng trong article hoặc letter sẽ lỗi). Dạng có dấu sao như \\section*{...} tạo tiêu đề không đánh số và mặc định không đưa vào \\tableofcontents.",
      trapNote: "Dùng \\chapter{...} bên trong \\documentclass{article} là bẫy rất phổ biến trong đề thi Lý thuyết LaTeX."
    },
    {
      id: "mcq-03",
      number: 3,
      lectureId: "lec6",
      topicTag: "Định dạng \\emph & Tham chiếu chéo Hình/Bảng",
      skill: "trap",
      difficulty: "target8",
      points: 0.3,
      question: "Xét hai đoạn mã LaTeX độc lập dưới đây. Nhận xét nào đánh giá CHÍNH XÁC nhất kết quả hiển thị và lỗi tiềm ẩn của chúng?",
      code: "% Đoạn 1:\n\\textit{Some of the greatest \\emph{discoveries} in science.}\n\n% Đoạn 2:\n\\begin{figure}[h!]\n  \\centering\n  \\includegraphics[width=0.5\\textwidth]{mesh.png}\n  \\label{fig:mesh1}\n  \\caption{A nice plot.}\n\\end{figure}",
      options: [
        "Ở Đoạn 1, từ 'discoveries' được hiển thị chữ đứng (upright/không nghiêng) vì \\emph đảo ngược trạng thái khi lồng trong \\textit; ở Đoạn 2, đặt \\label trước \\caption là lỗi làm \\ref{fig:mesh1} không gắn đúng số thứ tự của hình.",
        "Ở Đoạn 1, từ 'discoveries' được in đậm nghiêng; ở Đoạn 2, \\label bắt buộc phải đặt trước \\caption để LaTeX cấp số trước khi in chú thích.",
        "Ở Đoạn 1, lệnh \\emph đặt bên trong \\textit gây lỗi biên dịch; ở Đoạn 2, thiếu gói amsmath nên \\includegraphics không chạy.",
        "Cả hai đoạn đều hoạt động chuẩn xác: 'discoveries' vẫn in nghiêng giống cả câu và \\ref{fig:mesh1} luôn tham chiếu đúng Hình 1."
      ],
      correctIndex: 0,
      hints: [
        "Gợi ý 1: Khác với \\textit luôn ép chữ nghiêng, tác dụng của \\emph phụ thuộc vào ngữ cảnh văn bản đang bao quanh nó.",
        "Gợi ý 2: Trong môi trường figure hoặc table, lệnh nào mới thực sự làm tăng bộ đếm số thứ tự (Figure 1, Table 1)?"
      ],
      explanation: "Lệnh \\emph{...} mang tính ngữ cảnh: trong văn bản thường (hoặc đang in đậm \\textbf) nó in nghiêng, nhưng khi nằm bên trong văn bản đã in nghiêng (\\textit), nó đảo ngược thành chữ đứng bình thường để tạo điểm nhấn. Ở Đoạn 2, lệnh \\caption mới sinh ra số thứ tự cho hình/bảng, nên \\label bắt buộc phải đặt SAU \\caption; nếu đặt trước \\caption, \\ref sẽ bắt nhầm số của mục (section) trước đó.",
      trapNote: "Luôn đặt \\label{...} NGAY SAU \\caption{...}, không bao giờ đặt trước \\caption!"
    },
    {
      id: "mcq-04",
      number: 4,
      lectureId: "lec6",
      topicTag: "Co giãn ngoặc \\left...\\right trong align*",
      skill: "syntax",
      difficulty: "target8",
      points: 0.3,
      question: "Khi gõ phương trình nhiều dòng bằng môi trường align* (đã nạp gói amsmath), giả sử một biểu thức có ngoặc đơn mở ở dòng 1 và đóng ở dòng 2. Cách viết nào sau đây KHÔNG gây lỗi biên dịch?",
      code: "% Cần ngắt dòng một biểu thức nằm trong cặp ngoặc lớn qua 2 dòng của align*",
      options: [
        "Dòng 1 mở \\left( ... \\\\ rồi sang dòng 2 viết tiếp ... \\right) mà không cần đóng ở dòng 1.",
        "Đặt \\left( ở bên trái dấu căn lề & và \\right) ở bên phải dấu & trên cùng một dòng.",
        "Bọc thêm cặp dấu $ ... $ bên ngoài \\begin{align*} ... \\end{align*} để nối ngoặc giữa hai dòng.",
        "Đóng dòng 1 bằng ngoặc giả vô hình \\right. \\\\ và mở đầu phần tương ứng ở dòng 2 (cùng phía dấu &) bằng \\left. trước khi kết thúc với \\right), hoặc dùng kích thước thủ công \\Bigl( ... \\Bigr)."
      ],
      correctIndex: 3,
      hints: [
        "Gợi ý 1: Trong môi trường align/align*, LaTeX kiểm tra sự cân bằng của \\left và \\right theo từng ô (cùng phía của dấu &) và từng dòng.",
        "Gợi ý 2: Dấu chấm sau \\left. hoặc \\right. tạo ra một giới hạn 'vô hình' để đóng/mở cặp ngoặc tự động hợp lệ trên dòng đó."
      ],
      explanation: "Trong LaTeX (đặc biệt với align, align*, aligned), mỗi lệnh \\left phải đi kèm một lệnh \\right cân bằng trên CÙNG một dòng và CÙNG một phía của ký tự căn cột &. Khi ngắt công thức xuống dòng, ta phải đóng giả ở cuối dòng 1 bằng \\right. và mở giả ở dòng 2 bằng \\left. (hoặc dùng các lệnh chỉnh cỡ ngoặc thủ công như \\bigl, \\Bigl, \\biggl, \\Biggl vốn không đòi hỏi ghép cặp tự động).",
      trapNote: "\\left và \\right không thể vượt qua dấu ngắt dòng \\\\ hay dấu tách cột & nếu không có \\right. và \\left. hỗ trợ."
    },
    {
      id: "mcq-05",
      number: 5,
      lectureId: "lec6",
      topicTag: "Chỉ số, Số mũ & Ký tự đặc biệt trong Toán học",
      skill: "trap",
      difficulty: "advanced",
      points: 0.3,
      question: "Trong chế độ toán học hiển thị \\[ ... \\], nếu sinh viên viết trực tiếp biểu thức: x_10 + 2^n+1 = {a, b} (không dùng thêm dấu ngoặc nhọn hay dấu gạch chéo ngược nào khác), LaTeX sẽ hiểu và hiển thị như thế nào?",
      code: "\\[\n  x_10 + 2^n+1 = {a, b}\n\\]",
      options: [
        "Hiển thị đúng công thức có chỉ số dưới 10, số mũ n+1 và cặp ngoặc nhọn {a, b} vì LaTeX tự nhận diện cụm số.",
        "Báo lỗi biên dịch Missing { inserted ngay tại x_10 vì chỉ số có hai chữ số không thể biên dịch nếu thiếu ngoặc.",
        "Chỉ ký tự sát ngay sau _ và ^ được đưa vào chỉ số/số mũ, còn { } bị hiểu là cặp gom nhóm cú pháp nên không in ra — kết quả thành x₁0 + 2ⁿ + 1 = a, b.",
        "Hiển thị x₁₀ + 2ⁿ + 1 = {a, b} vì LaTeX tự gom các chữ số liên tiếp sau _ nhưng tách dấu + sau ^."
      ],
      correctIndex: 2,
      hints: [
        "Gợi ý 1: Khi không có cặp ngoặc nhọn { } gom nhóm, toán tử _ và ^ trong LaTeX lấy bao nhiêu ký tự ngay sau nó?",
        "Gợi ý 2: Dấu { và } vốn là ký tự đặc biệt dùng để gom đối số lệnh trong LaTeX — muốn in ngoặc nhọn ra màn hình phải viết thế nào?"
      ],
      explanation: "Trong LaTeX, nếu chỉ số dưới (_) hoặc số mũ (^) có nhiều hơn 1 ký tự mà không bọc trong { }, chỉ duy nhất ký tự đầu tiên ngay sau đó được hạ/nâng (x_10 thành x₁ nhân với 0; 2^n+1 thành 2ⁿ cộng 1). Ngoài ra, { và } là ký tự gom nhóm ẩn của LaTeX nên không hiển thị ra PDF trừ khi được escape thành \\{ và \\}. Cách viết đúng là: x_{10} + 2^{n+1} = \\{a, b\\}.",
      trapNote: "Mọi chỉ số/số mũ dài hơn 1 ký tự phải bọc bằng { ... }, và ngoặc nhọn hiển thị trong công thức toán phải viết là \\{ ... \\}."
    },
    {
      id: "mcq-06",
      number: 6,
      lectureId: "lec7",
      topicTag: "Quy tắc đặt tên biến Python",
      skill: "syntax",
      difficulty: "foundation",
      points: 0.3,
      question: "Trong các nhóm tên biến dưới đây, nhóm nào CHỈ gồm các tên biến hợp lệ (valid variable names) trong Python?",
      code: "",
      options: [
        "_score, student_name, myVar2, SCORE",
        "2score, student_name, _total, myVar",
        "student-name, score_2, Age, total",
        "class, first_name, _id, value1"
      ],
      correctIndex: 0,
      hints: [
        "Gợi ý 1: Kiểm tra 4 quy tắc: ký tự bắt đầu, ký tự được phép bên trong, khoảng trắng/dấu gạch ngang, và từ khóa hệ thống (keywords).",
        "Gợi ý 2: Python phân biệt chữ hoa/thường nên SCORE là hợp lệ, nhưng từ khóa như class thì bị cấm."
      ],
      explanation: "Tên biến trong Python chỉ được chứa chữ cái (A–z), chữ số (0–9) và dấu gạch dưới (_); phải bắt đầu bằng chữ cái hoặc dấu gạch dưới (_). Nhóm 2 sai vì '2score' bắt đầu bằng số; nhóm 3 sai vì 'student-name' chứa dấu gạch ngang (Python hiểu là phép trừ); nhóm 4 sai vì 'class' là từ khóa dành riêng của Python.",
      trapNote: "Dấu gạch dưới (_) hợp lệ, nhưng dấu gạch ngang (-) và từ khóa hệ thống (class, def, return, if...) luôn bất hợp lệ."
    },
    {
      id: "mcq-07",
      number: 7,
      lectureId: "lec7",
      topicTag: "Hàm print() & Nối chuỗi với Số",
      skill: "concept",
      difficulty: "foundation",
      points: 0.3,
      question: "Câu lệnh Python 3 nào sau đây sẽ gây ra lỗi TypeError khi thực thi?",
      code: "",
      options: [
        "print(\"Age:\", 19, \"Score:\", 8.5)",
        "print(f\"Price: {12.5:.2f}\")",
        "print(\"Age: \" + str(19))",
        "print(\"Age: \" + 19)"
      ],
      correctIndex: 3,
      hints: [
        "Gợi ý 1: Toán tử + hoạt động như phép cộng khi gặp hai số và phép nối chuỗi khi gặp hai chuỗi (str).",
        "Gợi ý 2: Python có tự động ép số nguyên sang chuỗi khi dùng toán tử + không?"
      ],
      explanation: "Trong Python, toán tử + không thể ghép trực tiếp một chuỗi (str) với một số nguyên (int) và sẽ báo lỗi: TypeError: unsupported operand type(s) for +: 'int' and 'str'. Để in chung chữ và số, ta dùng dấu phẩy trong print(), ép kiểu bằng str(19), hoặc dùng f-string f\"Age: {19}\".",
      trapNote: "Dấu phẩy trong print(\"Age:\", 19) hợp lệ và tự chèn khoảng trắng, còn \"Age: \" + 19 gây TypeError."
    },
    {
      id: "mcq-08",
      number: 8,
      lectureId: "lec7",
      topicTag: "Ép kiểu (Casting) vs Làm tròn & Số khoa học",
      skill: "trap",
      difficulty: "target8",
      points: 0.3,
      question: "Dự đoán chính xác kết quả in ra màn hình khi thực thi đoạn mã Python sau:",
      code: "a = 3e2\nb = int(2.9)\nc = round(2.9)\nd = str(4.0)\nprint(type(a).__name__, b, c, d + \"1\")",
      options: [
        "int 3 3 5.0",
        "float 2 3 4.01",
        "float 3 3 4.01",
        "int 2 3 41"
      ],
      correctIndex: 1,
      hints: [
        "Gợi ý 1: Các số viết theo ký hiệu khoa học có chữ 'e' (như 3e2 = 300.0) thuộc kiểu dữ liệu nào trong Python?",
        "Gợi ý 2: Phân biệt rõ int(2.9) (cắt bỏ phần thập phân) với round(2.9) (làm tròn tới số nguyên gần nhất), và chú ý str(4.0) giữ nguyên '.0'."
      ],
      explanation: "1) a = 3e2 là ký hiệu khoa học (3 × 10² = 300.0) nên luôn mang kiểu float. 2) int(2.9) cắt bỏ phần thập phân về phía 0 (truncation) nên cho kết quả 2, KHÔNG làm tròn thành 3. 3) round(2.9) làm tròn tới số nguyên gần nhất nên cho 3. 4) str(4.0) tạo chuỗi '4.0', khi nối chuỗi + '1' thu được '4.01'.",
      trapNote: "int(2.8) hay int(2.9) đều cho 2 (cắt phần lẻ, không làm tròn!), và mọi số viết dạng e/E như 3e2 đều là float."
    },
    {
      id: "mcq-09",
      number: 9,
      lectureId: "lec7",
      topicTag: "Cắt chuỗi âm (Negative Slicing) & Tính bất biến",
      skill: "trace",
      difficulty: "target8",
      points: 0.3,
      question: "Cho chuỗi b = \"Hello, World!\" (gồm 13 ký tự). Kết quả in ra màn hình của đoạn mã dưới đây là gì?",
      code: "b = \"Hello, World!\"\npart = b[-5:-2]\nb.replace(\"World\", \"USTH\")\nprint(part, \"|\", b[7:12])",
      options: [
        "orl | USTH!",
        "orld | World",
        "orl | World",
        "Wor | USTH"
      ],
      correctIndex: 2,
      hints: [
        "Gợi ý 1: Đếm chỉ số âm từ cuối chuỗi \"World!\": '!' là -1, 'd' là -2, 'l' là -3, 'r' là -4, 'o' là -5. Nhớ quy tắc stop không được lấy!",
        "Gợi ý 2: Chuỗi (str) trong Python là bất biến (immutable). Gọi b.replace(...) mà không gán lại b = ... thì b có đổi không?"
      ],
      explanation: "Trong \"Hello, World!\": ký tự tại -5 là 'o', -4 là 'r', -3 là 'l', và -2 là 'd' (bị loại trừ vì stop không được tính), nên part = b[-5:-2] là \"orl\" (độ dài (-2) - (-5) = 3 ký tự). Ở dòng tiếp theo, vì chuỗi Python là bất biến (immutable), phương thức b.replace(\"World\", \"USTH\") trả về chuỗi mới nhưng không được gán lại cho b, nên b vẫn giữ nguyên \"Hello, World!\" và b[7:12] là \"World\".",
      trapNote: "Phương thức chuỗi (.upper(), .strip(), .replace()...) luôn trả về chuỗi MỚI và không bao giờ sửa trực tiếp chuỗi gốc tại chỗ."
    },
    {
      id: "mcq-10",
      number: 10,
      lectureId: "lec7",
      topicTag: "Số phức complex & Phương thức tìm kiếm chuỗi",
      skill: "trap",
      difficulty: "foundation",
      points: 0.3,
      question: "Phát biểu nào sau đây là ĐÚNG khi làm việc với kiểu số phức (complex) và các phương thức tìm kiếm chuỗi (find vs index) trong Python?",
      code: "",
      options: [
        "Có thể ép kiểu int(3 + 5j) để lấy phần thực là 3; cả find() và index() đều trả về -1 khi không tìm thấy chuỗi con.",
        "Đơn vị ảo trong Python viết bằng chữ i (ví dụ 3 + 5i); find() phát sinh lỗi nếu không tìm thấy chuỗi con.",
        "Hàm random.randrange(1, 10) có thể sinh ra số 10; biểu thức \"banana\".count(\"a\") trả về 2.",
        "Không thể ép kiểu trực tiếp số complex sang int hoặc float; khi không tìm thấy chuỗi con, find() trả về -1 còn index() phát sinh lỗi."
      ],
      correctIndex: 3,
      hints: [
        "Gợi ý 1: Trong Python, phần ảo của số phức được ký hiệu bằng chữ j (ví dụ 3+5j), và Lecture 7 có lưu ý riêng về việc ép kiểu từ complex.",
        "Gợi ý 2: So sánh hành vi của \"banana\".find(\"z\") với \"banana\".index(\"z\") trong bảng phương thức chuỗi."
      ],
      explanation: "Theo tài liệu Lecture 7: 1) Số phức viết phần ảo bằng 'j' và KHÔNG thể ép kiểu (convert) từ complex sang int hay float (sẽ gây TypeError). 2) Khi tìm kiếm chuỗi con không tồn tại, find() trả về -1 an toàn, trong khi index() ném ra lỗi ValueError. Ngoài ra random.randrange(1, 10) chỉ sinh từ 1 đến 9, và \"banana\".count(\"a\") trả về 3.",
      trapNote: "Phân biệt kỹ: find() không thấy trả về -1; index() không thấy sẽ báo lỗi dừng chương trình!"
    },
    {
      id: "mcq-11",
      number: 11,
      lectureId: "lec8",
      topicTag: "So sánh 4 Kiểu Tập hợp (list, tuple, set, dict)",
      skill: "concept",
      difficulty: "foundation",
      points: 0.3,
      question: "Khi cần lưu một tập hợp các mã môn học sao cho tự động loại bỏ phần tử trùng lặp và kiểm tra tồn tại (in) nhanh mà không cần truy cập theo chỉ số vị trí (index), kiểu dữ liệu nào trong 4 kiểu tập hợp dựng sẵn của Python phù hợp nhất?",
      code: "",
      options: [
        "set — viết bằng ngoặc nhọn {1, 2, 3}, không có thứ tự cố định/chỉ số và tự động gộp bỏ các giá trị trùng lặp.",
        "tuple — viết bằng ngoặc tròn (1, 2, 3), có thứ tự cố định và không thể thay đổi sau khi khởi tạo.",
        "list — viết bằng ngoặc vuông [1, 2, 3], có thứ tự, thay đổi được và cho phép chứa phần tử trùng lặp.",
        "dict — lưu trữ theo chỉ số nguyên tự động từ 0 giống hệt list nhưng không sửa được giá trị."
      ],
      correctIndex: 0,
      hints: [
        "Gợi ý 1: Trong 4 kiểu list, tuple, set, dict, kiểu nào KHÔNG cho phép các phần tử trùng lặp (No duplicates)?",
        "Gợi ý 2: dict lưu cặp key: value, còn kiểu tập hợp toán học chỉ lưu các phần tử duy nhất."
      ],
      explanation: "Trong 4 kiểu collection của Python: list ([]) có thứ tự, sửa được, cho phép trùng lặp; tuple (()) có thứ tự, không sửa được, cho phép trùng lặp; set ({}) không có thứ tự/index, có thể thêm/xóa phần tử và tự động loại bỏ giá trị trùng lặp; dict ({k: v}) lưu cặp khóa-giá trị với khóa duy nhất.",
      trapNote: "Chú ý {} rỗng tạo ra một dict rỗng chứ không phải set rỗng; còn {1, 2, 2} là set và tự rút gọn thành {1, 2}."
    },
    {
      id: "mcq-12",
      number: 12,
      lectureId: "lec8",
      topicTag: "Phép chia /, //, % & Toán tử == vs is",
      skill: "trace",
      difficulty: "foundation",
      points: 0.3,
      question: "Cho đoạn mã Python dưới đây. Kết quả in ra màn hình là gì?",
      code: "x, y = 15, 4\np = [1, 2]\nq = [1, 2]\nprint(x / y, x // y, x % y, p == q, p is q)",
      options: [
        "3.75 3 3 True True",
        "3.75 3 3 True False",
        "3 3.75 3 True False",
        "3.75 4 3 False False"
      ],
      correctIndex: 1,
      hints: [
        "Gợi ý 1: Toán tử / luôn trả về số thực float, // là chia lấy phần nguyên dưới (floor division), % là lấy số dư.",
        "Gợi ý 2: Hai danh sách p và q được tạo riêng biệt có nội dung giống nhau (==), nhưng chúng có phải cùng một đối tượng trong bộ nhớ (is) không?"
      ],
      explanation: "15 / 4 = 3.75 (phép chia thực luôn ra float); 15 // 4 = 3 (thương nguyên làm tròn xuống); 15 % 4 = 3 (số dư vì 15 = 4×3 + 3). Với danh sách, p == q kiểm tra giá trị bên trong bằng nhau nên ra True, còn p is q kiểm tra danh tính đối tượng (cùng vùng nhớ) nên ra False vì p và q là hai đối tượng list độc lập.",
      trapNote: "Không bao giờ nhầm 3 toán tử: = (gán giá trị), == (so sánh giá trị bằng nhau) và is (kiểm tra cùng một đối tượng trong bộ nhớ)."
    },
    {
      id: "mcq-13",
      number: 13,
      lectureId: "lec8",
      topicTag: "Giá trị chân lý bool() & Thứ tự ưu tiên Logic",
      skill: "trap",
      difficulty: "target8",
      points: 0.3,
      question: "Dự đoán chính xác kết quả in ra màn hình của đoạn mã kiểm tra bool() và biểu thức logic sau:",
      code: "a = bool(\"False\")\nb = bool([])\nc = bool(-2)\nres = False or not b and a\nprint(a, b, c, res)",
      options: [
        "False False False False",
        "False False True True",
        "True False False False",
        "True False True True"
      ],
      correctIndex: 3,
      hints: [
        "Gợi ý 1: Chuỗi \"False\" có phải là chuỗi rỗng \"\" không? Mọi chuỗi khác rỗng và mọi số khác 0 (kể cả số âm) khi đưa vào bool() cho kết quả gì?",
        "Gợi ý 2: Thứ tự ưu tiên toán tử logic trong Python từ cao xuống thấp là: not -> and -> or."
      ],
      explanation: "1) a = bool(\"False\") là True vì \"False\" là một chuỗi có 5 ký tự (không rỗng!), chỉ có chuỗi rỗng \"\" mới là False. 2) b = bool([]) là False vì danh sách rỗng. 3) c = bool(-2) là True vì chỉ số 0 mới là False, mọi số âm hay dương khác 0 đều là True. 4) Tính res theo thứ tự not -> and -> or: not b là True; (not b and a) là True and True = True; False or True = True.",
      trapNote: "Bẫy kinh điển Lecture 8: bool(\"False\") và bool(\"0\") đều trả về True vì chúng là các chuỗi KHÔNG rỗng!"
    },
    {
      id: "mcq-14",
      number: 14,
      lectureId: "lec8",
      topicTag: "Tham chiếu List, append vs extend & Thay thế Slice",
      skill: "trace",
      difficulty: "target8",
      points: 0.3,
      question: "Theo dõi từng phép biến đổi danh sách trong đoạn mã dưới đây và cho biết kết quả của lệnh print(len(a), a):",
      code: "a = [1, 2, 3]\nb = a\nc = a.copy()\nb.append([4, 5])\nc.extend([6, 7])\na[1:2] = [8, 9]\nprint(len(a), a)",
      options: [
        "5 [1, 8, 9, 3, [4, 5]]",
        "6 [1, 8, 9, 3, 4, 5]",
        "4 [1, 2, 3, [4, 5]]",
        "7 [1, 8, 9, 3, [4, 5], 6, 7]"
      ],
      correctIndex: 0,
      hints: [
        "Gợi ý 1: Phép gán b = a KHÔNG tạo bản sao mới mà cả a và b cùng trỏ tới một danh sách; ngược lại c = a.copy() tạo bản sao độc lập.",
        "Gợi ý 2: b.append([4, 5]) thêm cả danh sách con như 1 phần tử duy nhất, sau đó a[1:2] = [8, 9] thay phần tử ở vị trí 1 bằng hai phần tử 8 và 9."
      ],
      explanation: "Bước 1: a = [1, 2, 3], b = a cùng trỏ vào một list, còn c là bản sao riêng. Bước 2: b.append([4, 5]) gắn nguyên list [4, 5] thành 1 phần tử cuối của a -> a thành [1, 2, 3, [4, 5]]. Bước 3: c.extend([6, 7]) chỉ sửa bản sao c nên a không đổi. Bước 4: a[1:2] chỉ gồm phần tử 2 (index 1), gán a[1:2] = [8, 9] chèn 2 phần tử thế chỗ cho 1 phần tử -> a trở thành [1, 8, 9, 3, [4, 5]], có độ dài len(a) = 5.",
      trapNote: "b = a tạo bí danh trỏ chung vùng nhớ (muốn tách rời phải dùng .copy(), list(a) hoặc a[:]); append([4,5]) khác hoàn toàn extend([4,5])."
    },
    {
      id: "mcq-15",
      number: 15,
      lectureId: "lec8",
      topicTag: "Vòng lặp while kết hợp continue, break & else",
      skill: "trace",
      difficulty: "advanced",
      points: 0.3,
      question: "Hãy lập bảng vết (trace) cho đoạn mã vòng lặp dưới đây và xác định chính xác kết quả in ra màn hình:",
      code: "items = []\nn = 0\nwhile n < 6:\n    n += 1\n    if n % 2 == 0:\n        continue\n    if n == 5:\n        break\n    items.append(n)\nelse:\n    items.append(99)\nprint(items)",
      options: [
        "[1, 3, 5, 99]",
        "[1, 3, 99]",
        "[1, 3]",
        "[1, 3, 5]"
      ],
      correctIndex: 2,
      hints: [
        "Gợi ý 1: Lần lượt xét n tăng từ 1 đến 5: các số chẵn gặp continue nên bỏ qua lệnh append(n); khi n == 5 thì gặp lệnh break.",
        "Gợi ý 2: Nhớ quy tắc của khối else gắn với vòng lặp while/for: nếu vòng lặp bị dừng sớm bởi break thì khối else có chạy không?"
      ],
      explanation: "Vết từng vòng: n=1 (lẻ, !=5) -> items=[1]; n=2 (chẵn -> continue); n=3 (lẻ, !=5) -> items=[1, 3]; n=4 (chẵn -> continue); n=5 (lẻ, gặp n == 5 -> break thoát ngay khỏi vòng lặp trước khi kịp append(5)). Vì vòng lặp kết thúc do lệnh break chứ không phải kết thúc tự nhiên khi điều kiện n < 6 thành False, nên khối else bị bỏ qua hoàn toàn (không thêm 99). Kết quả là [1, 3].",
      trapNote: "Khối else của vòng lặp for/while CHỈ chạy khi vòng lặp kết thúc bình thường, KHÔNG BAO GIỜ chạy nếu thoát bằng break!"
    },
    {
      id: "mcq-16",
      number: 16,
      lectureId: "lec9",
      topicTag: "Hàm range() với bước nhảy âm (Negative Step)",
      skill: "concept",
      difficulty: "foundation",
      points: 0.3,
      question: "Cho đối tượng r = range(10, 2, -3). Kết quả của câu lệnh print(list(r), 4 in r, len(r)) là gì?",
      code: "r = range(10, 2, -3)\nprint(list(r), 4 in r, len(r))",
      options: [
        "[10, 7, 4, 1] True 4",
        "[10, 7, 4] True 3",
        "[10, 7, 4, 2] True 4",
        "[10, 8, 6, 4] False 4"
      ],
      correctIndex: 1,
      hints: [
        "Gợi ý 1: Với bước nhảy âm step = -3, dãy giảm dần từ start = 10 và dừng TRƯỚC khi chạm hoặc vượt qua mốc stop = 2.",
        "Gợi ý 2: Tính nhẩm từng bước: 10 -> 7 -> 4 -> số tiếp theo là 1 (đã nhỏ hơn 2 nên dừng!)."
      ],
      explanation: "range(10, 2, -3) bắt đầu từ 10, mỗi bước giảm 3 và dừng khi giá trị không còn lớn hơn 2 (stop = 2 luôn bị loại trừ). Các phần tử được sinh ra là 10, 7, 4. Do đó list(r) là [10, 7, 4], phép kiểm tra thành viên 4 in r trả về True, và len(r) bằng 3.",
      trapNote: "Dù bước nhảy dương hay âm, giá trị stop trong range(start, stop, step) luôn KHÔNG được bao gồm trong dãy."
    },
    {
      id: "mcq-17",
      number: 17,
      lectureId: "lec9",
      topicTag: "Hàm Python: return vs print & Keyword Arguments",
      skill: "trap",
      difficulty: "target8",
      points: 0.3,
      question: "Dự đoán chính xác kết quả xuất ra màn hình khi thực thi đoạn chương trình sau:",
      code: "def calc(a, b=2):\n    print(a * b, end=\" \")\n\nval = calc(b=3, a=4)\nprint(val)",
      options: [
        "12 12",
        "8 None",
        "12 None",
        "Phát sinh lỗi TypeError vì truyền đối số b trước a"
      ],
      correctIndex: 2,
      hints: [
        "Gợi ý 1: Khi gọi hàm bằng đối số từ khóa (keyword arguments: b=3, a=4), thứ tự truyền có bắt buộc giống thứ tự khai báo không?",
        "Gợi ý 2: Hàm calc chỉ gọi print() chứ không hề có câu lệnh return — vậy biến val nhận giá trị mặc định nào?"
      ],
      explanation: "Khi dùng keyword arguments calc(b=3, a=4), Python khớp đúng theo tên tham số (a=4, b=3 ghi đè giá trị mặc định b=2) và in ra '12 ' (kèm dấu cách, chưa xuống dòng nhờ end=\" \"). Tuy nhiên, vì thân hàm calc KHÔNG có câu lệnh return, Python tự động trả về None cho biến val. Lệnh print(val) tiếp theo in ra None trên cùng dòng, tạo thành '12 None'.",
      trapNote: "Mọi hàm không có câu lệnh return (dù bên trong có print bao nhiêu dòng đi nữa) đều trả về giá trị None!"
    },
    {
      id: "mcq-18",
      number: 18,
      lectureId: "lec9",
      topicTag: "Mô-đun math & Chỉ số Mảng 3-D NumPy",
      skill: "syntax",
      difficulty: "foundation",
      points: 0.3,
      question: "Kết quả in ra màn hình của đoạn mã sử dụng math và numpy dưới đây là gì?",
      code: "import math\nimport numpy as np\n\nt = np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])\nprint(math.sqrt(16), math.ceil(2.1), math.floor(2.9), t.ndim, t[1, 0, 1])",
      options: [
        "4 3 2 3 6",
        "4.0 3 2 3 6",
        "4.0 2 2 2 5",
        "4.0 3 3 3 3"
      ],
      correctIndex: 1,
      hints: [
        "Gợi ý 1: Chú ý kiểu dữ liệu trả về của math.sqrt(16) luôn là số thực (float), ceil làm tròn lên, floor làm tròn xuống.",
        "Gợi ý 2: Đọc chỉ số mảng 3-D t[1, 0, 1] từng cấp từ ngoài vào trong: khối 2-D thứ 2 (index 1) -> hàng đầu tiên (index 0) -> cột thứ 2 (index 1)."
      ],
      explanation: "1) math.sqrt(16) luôn trả về float là 4.0. 2) math.ceil(2.1) làm tròn lên số nguyên 3; math.floor(2.9) làm tròn xuống số nguyên 2. 3) Mảng t gồm 3 lớp ngoặc vuông lồng nhau nên t.ndim = 3. 4) Truy cập t[1, 0, 1]: chọn bảng thứ hai [[5, 6], [7, 8]] -> chọn hàng 0 là [5, 6] -> chọn phần tử cột 1 là 6.",
      trapNote: "math.sqrt() luôn trả về float (4.0 chứ không phải 4); khi đọc mảng 3-D arr[i, j, k], hãy bóc tách lần lượt từng chiều từ trái sang phải."
    },
    {
      id: "mcq-19",
      number: 19,
      lectureId: "lec9",
      topicTag: "Ghép nối & Xếp chồng Mảng NumPy (concatenate vs stack)",
      skill: "trap",
      difficulty: "target8",
      points: 0.3,
      question: "Cho hai mảng 1-D: a = np.array([1, 2, 3]) và b = np.array([4, 5, 6]). Phát biểu nào sau đây mô tả SAI về kết quả ghép mảng trong NumPy?",
      code: "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])",
      options: [
        "np.concatenate((a, b)) và np.hstack((a, b)) đều tạo ra mảng 1-D [1 2 3 4 5 6] có ndim bằng 1.",
        "np.vstack((a, b)) xếp hai mảng thành 2 hàng của một mảng 2-D kích thước (2, 3) gồm [[1 2 3], [4 5 6]].",
        "np.stack((a, b), axis=1) ghép dọc theo một trục mới để tạo mảng 2-D gồm 3 hàng: [1 4], [2 5] và [3 6].",
        "np.concatenate((a, b), axis=1) hoạt động bình thường trên hai mảng 1-D và cho kết quả giống hệt np.vstack((a, b))."
      ],
      correctIndex: 3,
      hints: [
        "Gợi ý 1: Phân biệt rõ: concatenate() nối dọc theo một trục ĐÃ TỒN TẠI, trong khi stack() ghép dọc theo một trục MỚI.",
        "Gợi ý 2: Mảng 1-D (ndim = 1) chỉ có duy nhất trục axis=0 — chuyện gì xảy ra nếu yêu cầu concatenate trên axis=1?"
      ],
      explanation: "Vì a và b là mảng 1-D (ndim = 1), chúng chỉ có duy nhất một trục là axis=0. Hàm np.concatenate() chỉ nối trên trục đã tồn tại, nên gọi np.concatenate((a, b), axis=1) trên mảng 1-D sẽ báo lỗi AxisError! Muốn tạo trục thứ hai từ các mảng 1-D, ta phải dùng np.stack((a, b), axis=1), np.vstack((a, b)), hoặc np.dstack((a, b)).",
      trapNote: "concatenate() nối trên trục sẵn có (mảng 1-D không có axis=1!), còn stack()/vstack()/dstack() tạo thêm chiều mới."
    },
    {
      id: "mcq-20",
      number: 20,
      lectureId: "lec9",
      topicTag: "Matplotlib: Lựa chọn biểu đồ, fmt & subplot()",
      skill: "concept",
      difficulty: "foundation",
      points: 0.3,
      question: "Khẳng định nào sau đây là ĐÚNG khi trực quan hóa dữ liệu với matplotlib.pyplot as plt?",
      code: "",
      options: [
        "Lệnh plt.subplot(2, 1, 2) chọn ô vẽ thứ 2 trong lưới gồm 2 hàng, 1 cột (chỉ số của subplot bắt đầu từ 1, không phải 0); chuỗi fmt 'o:r' vẽ điểm tròn (o), đường chấm chấm (:) màu đỏ (r).",
        "Lệnh plt.subplot(1, 2, 0) chọn biểu đồ đầu tiên bên trái vì mọi chỉ số trong Python và Matplotlib đều bắt đầu từ 0.",
        "Hàm plt.hist() dùng để so sánh giá trị giữa các danh mục chữ rời rạc (như 'A', 'B', 'C'), còn plt.bar() dùng để xem phân phối tần suất theo khoảng chia (bins).",
        "Hàm plt.barh() vẽ biểu đồ cột đứng (vertical bars) và tham số ms trong plt.plot() dùng để đổi màu nét vẽ."
      ],
      correctIndex: 0,
      hints: [
        "Gợi ý 1: Khác với chỉ số list/array bắt đầu từ 0, đối số thứ ba của plt.subplot(rows, columns, index) đánh số từ mấy?",
        "Gợi ý 2: Cú pháp chuỗi định dạng fmt tuân theo quy tắc marker|line|color, và hist() dành cho phân phối tần suất số học."
      ],
      explanation: "Trong Matplotlib: 1) plt.subplot(rows, columns, index) chia hình thành lưới rows × columns và đánh số vị trí bắt đầu từ 1 (subplot(2, 1, 2) là 2 hàng, 1 cột, ô thứ 2 nằm bên dưới). 2) Chuỗi fmt 'o:r' kết hợp marker 'o' (hình tròn), line ':' (đường chấm dotted) và color 'r' (đỏ). 3) plt.hist() biểu diễn phân phối tần suất của dữ liệu số theo các khoảng (bins), còn plt.bar()/plt.barh() mới dùng để so sánh các nhóm/danh mục rời rạc.",
      trapNote: "Bẫy số 1 của Matplotlib: chỉ số vị trí trong plt.subplot(rows, cols, index) bắt đầu từ 1 (KHÔNG phải 0)!"
    }
  ],
  essay: [
    {
      id: "essay-01",
      number: 1,
      lectureId: "lec6",
      topicTag: "Soạn thảo Bảng, Công thức & Tham chiếu chéo trong LaTeX",
      skill: "latex",
      difficulty: "target8",
      points: 0.8,
      title: "Câu 1 (Tự luận LaTeX - 0.8đ): Hoàn thiện tài liệu Báo cáo Khoa học chuẩn LaTeX",
      prompt: "Viết một tệp nguồn LaTeX hoàn chỉnh (từ \\documentclass{article} đến \\end{document}) đáp ứng đủ 4 yêu cầu kỹ thuật sau:\n(a) Ở phần preamble, nạp gói toán học amsmath; ở phần thân tài liệu, tạo một mục chính có đánh số mang tên 'Experiment Results'.\n(b) Tạo môi trường bảng nổi \\begin{table}[h!] căn giữa (\\centering), bên trong chứa bảng \\begin{tabular}{|l|c|r|} gồm 3 cột (trái, giữa, phải) có đường kẻ dọc và kẻ ngang \\hline, gồm dòng tiêu đề 'Method & Accuracy & Loss \\\\' và ít nhất 1 dòng số liệu.\n(c) Đặt chú thích \\caption{...} và nhãn \\label{tab:results} ĐÚNG THỨ TỰ để tham chiếu chính xác, kèm một câu văn bản gọi \\ref{tab:results}.\n(d) Tạo một phương trình hiển thị CÓ ĐÁNH SỐ (môi trường equation) biểu diễn định luật vạn vật hấp dẫn F = G * ((m_1 m_2) / r^2) với cặp ngoặc đơn tự động co giãn chiều cao theo phân số.",
      starterCode: "\\documentclass{article}\n% (a) Khai báo gói amsmath ở preamble\n\n\\begin{document}\n\n% Viết mục chính, bảng table/tabular, tham chiếu \\ref và phương trình equation tại đây\n\n\\end{document}",
      hints: [
        "Gợi ý 1: Nhớ cấu trúc lồng nhau: \\begin{table}[h!] bọc ngoài \\centering, khối \\begin{tabular}{|l|c|r|}...\\end{tabular}, rồi đến \\caption{...} và NGAY SAU ĐÓ mới là \\label{tab:results}.",
        "Gợi ý 2: Để phương trình tự đánh số và ngoặc đơn tự cao bằng phân số, hãy dùng \\begin{equation} F = G\\left(\\frac{m_1 m_2}{r^2}\\right) \\end{equation}."
      ],
      rubric: [
        {
          id: "e1-r1",
          criterion: "Khai báo đúng \\documentclass{article}, \\usepackage{amsmath} trước \\begin{document} và tạo mục có đánh số \\section{Experiment Results}.",
          points: 0.2,
          mustMatchAny: [
            "\\\\documentclass(?:\\[[^\\]]*\\])?\\{article\\}[\\s\\S]*\\\\usepackage\\{amsmath\\}[\\s\\S]*\\\\begin\\{document\\}[\\s\\S]*\\\\section\\{Experiment Results\\}"
          ],
          feedbackIfMissing: "Hãy kiểm tra lại: \\usepackage{amsmath} phải đặt ở preamble (trước \\begin{document}), và mục chính đánh số dùng \\section{Experiment Results} (không có dấu *)."
        },
        {
          id: "e1-r2",
          criterion: "Xây dựng đúng bảng \\begin{tabular}{|l|c|r|} với các đường kẻ \\hline, tách 3 cột bằng & và kết thúc dòng bằng \\\\.",
          points: 0.2,
          mustMatchAny: [
            "\\\\begin\\{tabular\\}\\{\\|l\\|c\\|r\\|\\}[\\s\\S]*\\\\hline[\\s\\S]*&[\\s\\S]*&[\\s\\S]*\\\\\\\\[\\s\\S]*\\\\end\\{tabular\\}"
          ],
          feedbackIfMissing: "Bảng cần khai báo đúng căn lề cột \\begin{tabular}{|l|c|r|}, có \\hline, đủ 2 dấu & cho 3 cột trên mỗi hàng và kết thúc hàng bằng \\\\."
        },
        {
          id: "e1-r3",
          criterion: "Đặt \\label{tab:results} SAU \\caption{...} trong môi trường table và gọi tham chiếu \\ref{tab:results} trong câu văn.",
          points: 0.2,
          mustMatchAny: [
            "\\\\caption\\{[^}]+\\}\\s*\\\\label\\{tab:results\\}[\\s\\S]*\\\\ref\\{tab:results\\}",
            "\\\\ref\\{tab:results\\}[\\s\\S]*\\\\caption\\{[^}]+\\}\\s*\\\\label\\{tab:results\\}"
          ],
          feedbackIfMissing: "Chú ý bẫy kinh điển: \\label{tab:results} bắt buộc phải đứng SAU \\caption{...}, và đừng quên viết một câu văn có \\ref{tab:results}."
        },
        {
          id: "e1-r4",
          criterion: "Viết phương trình đánh số \\begin{equation}...\\end{equation} dùng \\left( ... \\frac{...}{r^2} ... \\right).",
          points: 0.2,
          mustMatchAny: [
            "\\\\begin\\{equation\\}[\\s\\S]*\\\\left\\([\\s\\S]*\\\\frac\\{[^}]+\\}\\{r\\^\\{?2\\}?\\}[\\s\\S]*\\\\right\\)[\\s\\S]*\\\\end\\{equation\\}"
          ],
          feedbackIfMissing: "Phương trình cần dùng môi trường có đánh số \\begin{equation}...\\end{equation} (không có dấu *), phân số \\frac{m_1 m_2}{r^2} và cặp ngoặc co giãn \\left( ... \\right)."
        }
      ],
      sampleSolution: "\\documentclass{article}\n\\usepackage{amsmath}\n\n\\begin{document}\n\n\\section{Experiment Results}\nAs shown in Table~\\ref{tab:results}, our proposed model improves accuracy.\n\n\\begin{table}[h!]\n  \\centering\n  \\begin{tabular}{|l|c|r|}\n    \\hline\n    Method & Accuracy & Loss \\\\\n    \\hline\n    Baseline & 0.85 & 0.32 \\\\\n    Proposed & 0.93 & 0.14 \\\\\n    \\hline\n  \\end{tabular}\n  \\caption{Performance comparison across methods.}\n  \\label{tab:results}\n\\end{table}\n\n\\begin{equation}\n  F = G\\left(\\frac{m_1 m_2}{r^2}\\right)\n\\end{equation}\n\n\\end{document}",
      traceOrExplanation: "Điểm mấu chốt để đạt trọn vẹn mốc 8+ ở câu LaTeX: (1) Phân tách rõ preamble (nơi đặt \\usepackage{amsmath}) và body; (2) Trong tabular, {|l|c|r|} khớp đúng 3 cột ngăn bởi 2 dấu &; (3) Đặt \\label{tab:results} NGAY SAU \\caption{...} và dùng dấu cách không ngắt dòng Table~\\ref{tab:results}; (4) Dùng môi trường equation (có đánh số tự động) kết hợp \\left( và \\right) bao quanh \\frac{m_1 m_2}{r^2}."
    },
    {
      id: "essay-02",
      number: 2,
      lectureId: "lec7",
      topicTag: "Lập Bảng Vết (Trace Table) Chuỗi, Ép kiểu & Vòng lặp",
      skill: "trace",
      difficulty: "target8",
      points: 0.8,
      title: "Câu 2 (Tự luận Trace Code - 0.8đ): Truy vết biến Chuỗi, Ép kiểu & Vòng lặp continue",
      prompt: "Cho đoạn mã Python 3 dưới đây. Hãy lập bảng vết (trace) từng bước mà không chạy máy:\n\n```python\nraw = \"  pyThOn_3.9  \"\nclean = raw.strip().upper()\ntag = clean[:6] + \"-\" + str(int(float(clean[-3:])))\ntotal = 0\nfor i in range(2, len(tag), 2):\n    if tag[i] == \"-\":\n        continue\n    total += i\nprint(\"TAG:\", tag)\nprint(\"TOTAL:\", total)\n```\n\nHãy trình bày rõ:\n(a) Giá trị của `clean`, `clean[-3:]` và kết quả từng bước ép kiểu `float(...) -> int(...) -> str(...)` tạo ra `tag`.\n(b) Độ dài `len(tag)` và danh sách các giá trị `i` được sinh ra bởi `range(2, len(tag), 2)`.\n(c) Vết từng vòng lặp: giá trị `tag[i]`, vòng nào kích hoạt `continue`, và giá trị `total` sau mỗi vòng.\n(d) Hai dòng Output chính xác in ra màn hình ở cuối chương trình.",
      starterCode: "(a) Biến đổi chuỗi & ép kiểu:\n- clean = \n- tag = \n\n(b) Dãy range:\n- len(tag) = \n- Các giá trị i = \n\n(c) Bảng vết vòng lặp:\n- i = ... : tag[i] = ... -> total = ...\n\n(d) Output cuối cùng:\nTAG: \nTOTAL: ",
      hints: [
        "Gợi ý 1: raw.strip().upper() bỏ khoảng trắng hai đầu rồi viết hoa toàn bộ thành \"PYTHON_3.9\". Ba ký tự cuối clean[-3:] là \"3.9\" -> float(\"3.9\") ra 3.9 -> int(3.9) cắt phần lẻ còn 3!",
        "Gợi ý 2: Chuỗi tag = \"PYTHON-3\" có độ dài len(tag) = 8, nên range(2, 8, 2) chỉ sinh i = 2, 4, 6 (không lấy 8). Kiểm tra xem ký tự tại vị trí i = 6 của \"PYTHON-3\" là gì!"
      ],
      rubric: [
        {
          id: "e2-r1",
          criterion: "Xác định đúng clean = \"PYTHON_3.9\" và giải thích ép kiểu int(float(\"3.9\")) cắt phần thập phân cho 3, tạo ra tag = \"PYTHON-3\".",
          points: 0.2,
          mustMatchAny: [
            "PYTHON_3\\.9[\\s\\S]*PYTHON-3",
            "PYTHON-3[\\s\\S]*PYTHON_3\\.9"
          ],
          feedbackIfMissing: "Cần chỉ rõ clean = \"PYTHON_3.9\" và int(float(\"3.9\")) cắt bỏ .9 thành 3 (không làm tròn lên 4!), từ đó tag = \"PYTHON-3\"."
        },
        {
          id: "e2-r2",
          criterion: "Tính đúng len(tag) = 8 và liệt kê đúng dãy giá trị của range(2, 8, 2) là i = 2, 4, 6 (loại trừ stop = 8).",
          points: 0.2,
          mustMatchAny: [
            "(?:len\\(tag\\)\\s*=\\s*8|8\\s*ký tự)[\\s\\S]*2\\s*,\\s*4\\s*,\\s*6",
            "\\[?2\\s*,\\s*4\\s*,\\s*6\\]?"
          ],
          feedbackIfMissing: "Độ dài của \"PYTHON-3\" là 8 ký tự, nên range(2, 8, 2) sinh ra đúng 3 giá trị: 2, 4, 6 (giá trị dừng 8 không được tính)."
        },
        {
          id: "e2-r3",
          criterion: "Chỉ ra tại i = 6 thì tag[6] == '-' nên lệnh continue bỏ qua phép cộng total += 6.",
          points: 0.2,
          mustMatchAny: [
            "i\\s*=\\s*6[\\s\\S]*continue",
            "tag\\[6\\][\\s\\S]*continue"
          ],
          feedbackIfMissing: "Hãy nêu rõ ở vòng lặp i = 6, ký tự tag[6] là dấu '-' nên điều kiện đúng và lệnh continue bỏ qua dòng total += i."
        },
        {
          id: "e2-r4",
          criterion: "Viết chính xác 2 dòng kết quả đầu ra: 'TAG: PYTHON-3' và 'TOTAL: 6'.",
          points: 0.2,
          mustMatchAny: [
            "TAG:\\s*PYTHON-3[\\s\\S]*TOTAL:\\s*6\\b"
          ],
          feedbackIfMissing: "Kiểm tra lại 2 dòng Output chuẩn xác: 'TAG: PYTHON-3' (không phải PYTHON-4) và 'TOTAL: 6' (do 0 + 2 + 4 = 6)."
        }
      ],
      sampleSolution: "(a) Biến đổi chuỗi & ép kiểu:\n- raw.strip() xóa khoảng trắng 2 đầu -> \"pyThOn_3.9\", .upper() chuyển hoa -> clean = \"PYTHON_3.9\".\n- clean[:6] lấy chỉ số 0..5 -> \"PYTHON\".\n- clean[-3:] lấy 3 ký tự cuối -> \"3.9\" -> float(\"3.9\") = 3.9 -> int(3.9) = 3 (cắt phần thập phân, không làm tròn!) -> str(3) = \"3\".\n- Do đó tag = \"PYTHON-3\".\n\n(b) Dãy range:\n- len(tag) = 8 (các chỉ số: 0:'P', 1:'Y', 2:'T', 3:'H', 4:'O', 5:'N', 6:'-', 7:'3').\n- range(2, 8, 2) sinh các giá trị i = 2, 4, 6 (giá trị stop = 8 bị loại trừ).\n\n(c) Bảng vết vòng lặp (khởi đầu total = 0):\n- i = 2: tag[2] = 'T' (!= '-') -> total = 0 + 2 = 2.\n- i = 4: tag[4] = 'O' (!= '-') -> total = 2 + 4 = 6.\n- i = 6: tag[6] = '-' (== '-') -> gặp continue, bỏ qua lệnh cộng, total giữ nguyên bằng 6.\n\n(d) Output cuối cùng:\nTAG: PYTHON-3\nTOTAL: 6",
      traceOrExplanation: "Bài toán này kiểm tra cùng lúc 4 bẫy phân hóa điểm 8: (1) Phải qua float(\"3.9\") trước khi int() và int(3.9) cắt phần lẻ thành 3 chứ không làm tròn thành 4; (2) Slicing clean[:6] dừng trước vị trí 6; (3) range(2, 8, 2) loại trừ mốc dừng 8; (4) Khi i = 6 trùng ngay ký tự '-', continue bỏ qua phép cộng nên total = 6 thay vì 12."
    },
    {
      id: "essay-03",
      number: 3,
      lectureId: "lec8",
      topicTag: "Lọc, Chống trùng & Sắp xếp List theo Quy tắc Colab Lecture 8",
      skill: "coding",
      difficulty: "target8",
      points: 0.8,
      title: "Câu 3 (Tự luận Viết Code - 0.8đ): Xử lý Danh sách Điểm theo Quy tắc Checkpoint Colab",
      prompt: "Tuân thủ nghiêm ngặt quy tắc bài nộp Checkpoint Lecture 8 trên Google Colab (CHỈ sử dụng biến, danh sách, câu lệnh điều kiện và vòng lặp cơ bản; KHÔNG dùng hàm tự định nghĩa `def`, KHÔNG dùng list comprehension, KHÔNG `import` thư viện):\n\nCho danh sách điểm thô:\n`raw_scores = [8.5, -1.0, 7.0, 10.5, 9.0, 8.5, 4.5, 8.0]`\n\nHãy viết đoạn mã Python thực hiện:\n(a) Tạo một bản sao độc lập `scores_backup` từ `raw_scores` (đảm bảo không bị dính tham chiếu vùng nhớ).\n(b) Dùng vòng lặp duyệt qua `raw_scores`, lọc các điểm hợp lệ nằm trong đoạn từ 0 đến 10 (`0 <= s <= 10`) VÀ chưa xuất hiện trong danh sách kết quả để thêm vào danh sách mới `valid_unique` (không chứa phần tử trùng lặp).\n(c) Sắp xếp `valid_unique` theo thứ tự GIẢM DẦN tại chỗ.\n(d) Dùng vòng lặp đếm số lượng điểm đạt mức Giỏi (`>= 8.0`) trong `valid_unique` lưu vào biến `distinction_count`, sau đó in `valid_unique` và `distinction_count` ra màn hình.",
      starterCode: "raw_scores = [8.5, -1.0, 7.0, 10.5, 9.0, 8.5, 4.5, 8.0]\n\n# (a) Tạo bản sao độc lập scores_backup\n\n# (b) Lọc điểm hợp lệ [0, 10] và không trùng lặp vào valid_unique\nvalid_unique = []\n\n# (c) Sắp xếp valid_unique giảm dần\n\n# (d) Đếm số điểm >= 8.0 vào distinction_count và in kết quả\n",
      hints: [
        "Gợi ý 1: Để sao chép độc lập list, hãy dùng raw_scores.copy(), list(raw_scores) hoặc raw_scores[:]. Khi lọc, kết hợp điều kiện 0 <= s <= 10 and s not in valid_unique.",
        "Gợi ý 2: Sắp xếp giảm dần bằng valid_unique.sort(reverse=True). Kết quả chuẩn sẽ là [9.0, 8.5, 8.0, 7.0, 4.5] và distinction_count = 3."
      ],
      rubric: [
        {
          id: "e3-r1",
          criterion: "Tạo bản sao độc lập scores_backup bằng .copy(), list(raw_scores) hoặc raw_scores[:] (không gán trực tiếp).",
          points: 0.2,
          mustMatchAny: [
            "scores_backup\\s*=\\s*(?:raw_scores\\.copy\\(\\)|list\\(\\s*raw_scores\\s*\\)|raw_scores\\[\\s*:\\s*\\])"
          ],
          feedbackIfMissing: "Phép gán scores_backup = raw_scores chỉ tạo tham chiếu chung vùng nhớ! Hãy dùng raw_scores.copy(), list(raw_scores) hoặc raw_scores[:]."
        },
        {
          id: "e3-r2",
          criterion: "Dùng vòng lặp kiểm tra điểm hợp lệ trong đoạn [0, 10] kết hợp toán tử 'not in valid_unique' và '.append(...)'.",
          points: 0.2,
          mustMatchAny: [
            "for\\s+\\w+\\s+in\\s+raw_scores[\\s\\S]*not\\s+in\\s+valid_unique[\\s\\S]*valid_unique\\.append\\("
          ],
          feedbackIfMissing: "Cần dùng vòng lặp for duyệt qua raw_scores, kiểm tra điều kiện khoảng [0, 10] cùng 'not in valid_unique' rồi gọi valid_unique.append(...)."
        },
        {
          id: "e3-r3",
          criterion: "Sắp xếp danh sách valid_unique theo thứ tự giảm dần bằng sort(reverse=True) (hoặc sort() rồi reverse()).",
          points: 0.2,
          mustMatchAny: [
            "valid_unique\\.sort\\(\\s*reverse\\s*=\\s*True\\s*\\)",
            "valid_unique\\.sort\\(\\s*\\)[\\s\\S]*valid_unique\\.reverse\\(\\s*\\)"
          ],
          feedbackIfMissing: "Để sắp xếp giảm dần, hãy gọi valid_unique.sort(reverse=True) (lưu ý chỉ gọi .reverse() một mình sẽ chỉ đảo ngược chứ không sắp xếp!)."
        },
        {
          id: "e3-r4",
          criterion: "Đếm đúng số điểm >= 8.0 vào biến distinction_count bằng vòng lặp và in ra valid_unique cùng distinction_count.",
          points: 0.2,
          mustMatchAny: [
            "distinction_count\\s*=\\s*0[\\s\\S]*>=\\s*8(?:\\.0)?[\\s\\S]*distinction_count\\s*(?:\\+=\\s*1|=\\s*distinction_count\\s*\\+\\s*1)[\\s\\S]*print\\("
          ],
          feedbackIfMissing: "Khởi tạo distinction_count = 0, duyệt qua valid_unique tăng biến đếm khi điểm >= 8.0 và dùng print() xuất cả hai kết quả."
        }
      ],
      sampleSolution: "raw_scores = [8.5, -1.0, 7.0, 10.5, 9.0, 8.5, 4.5, 8.0]\n\n# (a) Bản sao độc lập\nscores_backup = raw_scores.copy()\n\n# (b) Lọc điểm trong đoạn [0, 10] và loại bỏ trùng lặp\nvalid_unique = []\nfor s in raw_scores:\n    if 0 <= s <= 10 and s not in valid_unique:\n        valid_unique.append(s)\n\n# (c) Sắp xếp giảm dần\nvalid_unique.sort(reverse=True)\n\n# (d) Đếm số lượng điểm >= 8.0\ndistinction_count = 0\nfor s in valid_unique:\n    if s >= 8.0:\n        distinction_count += 1\n\nprint(\"Valid unique scores:\", valid_unique)\nprint(\"Distinction count:\", distinction_count)\n# Output:\n# Valid unique scores: [9.0, 8.5, 8.0, 7.0, 4.5]\n# Distinction count: 3",
      traceOrExplanation: "Giải thích kết quả: Trong raw_scores, hai giá trị -1.0 và 10.5 bị loại vì nằm ngoài [0, 10]; số 8.5 xuất hiện lần thứ hai bị loại nhờ 's not in valid_unique'. Sau khi gọi valid_unique.sort(reverse=True), danh sách thành [9.0, 8.5, 8.0, 7.0, 4.5] và có đúng 3 điểm >= 8.0 (9.0, 8.5, 8.0). Bài giải tuân thủ tuyệt đối quy tắc Colab Lecture 8 (không dùng set(), không dùng list comprehension, không def)."
    },
    {
      id: "essay-04",
      number: 4,
      lectureId: "lec9",
      topicTag: "Xây dựng Hàm Python với Tham số Mặc định, range() & math",
      skill: "coding",
      difficulty: "advanced",
      points: 0.8,
      title: "Câu 4 (Tự luận Viết Hàm - 0.8đ): Thiết kế Hàm Phân tích Dãy số với Tham số Mặc định & Tuple Unpacking",
      prompt: "Viết chương trình Python kết hợp mô-đun `math` và định nghĩa hàm thực hiện đầy đủ 4 yêu cầu sau:\n(a) Nạp mô-đun `math`. Định nghĩa hàm `analyze_step_series(start, stop, step=2, bonus=0.0)` có 2 tham số bắt buộc và 2 tham số mặc định.\n(b) Bên trong hàm, tạo danh sách `numbers` chứa các số nguyên tăng dần từ `start` đến BAO GỒM CẢ `stop` với bước nhảy `step` (giả sử `step > 0` và `start <= stop` — chú ý xử lý giá trị dừng của `range()`).\n(c) Tính trung bình cộng của danh sách `numbers`, cộng thêm `bonus`, rồi dùng `math.ceil()` làm tròn lên thành số nguyên `final_mark`. Hàm TRẢ VỀ (`return`) một tuple gồm 3 phần tử: `(numbers, len(numbers), final_mark)`.\n(d) Gọi hàm bằng đối số từ khóa (keyword arguments): `analyze_step_series(stop=10, start=2, bonus=1.2)`, giải nén (unpack) kết quả trả về vào 3 biến `nums, count, mark` và in ra màn hình.",
      starterCode: "import math\n\ndef analyze_step_series(start, stop, step=2, bonus=0.0):\n    # Viết thân hàm tạo danh sách numbers, tính final_mark và return tuple 3 phần tử\n    pass\n\n# Gọi hàm bằng keyword arguments, unpack vào nums, count, mark và print\n",
      hints: [
        "Gợi ý 1: Để dãy tăng bao gồm cả giá trị stop, bạn phải truyền stop + 1 vào hàm range: list(range(start, stop + 1, step)).",
        "Gợi ý 2: Trung bình cộng tính bằng tổng các phần tử chia cho len(numbers); nhớ dùng từ khóa return (numbers, len(numbers), final_mark) chứ không chỉ print trong hàm!"
      ],
      rubric: [
        {
          id: "e4-r1",
          criterion: "Khai báo import math và định nghĩa đúng chữ ký hàm def analyze_step_series(start, stop, step=2, bonus=0.0):",
          points: 0.2,
          mustMatchAny: [
            "import\\s+math[\\s\\S]*def\\s+analyze_step_series\\(\\s*start\\s*,\\s*stop\\s*,\\s*step\\s*=\\s*2\\s*,\\s*bonus\\s*=\\s*0(?:\\.0)?\\s*\\)\\s*:"
          ],
          feedbackIfMissing: "Kiểm tra lại lệnh 'import math' và đúng tên hàm kèm giá trị mặc định: def analyze_step_series(start, stop, step=2, bonus=0.0):"
        },
        {
          id: "e4-r2",
          criterion: "Sử dụng range(start, stop + 1, step) để bao gồm cả mốc stop khi tạo danh sách numbers.",
          points: 0.2,
          mustMatchAny: [
            "range\\(\\s*start\\s*,\\s*stop\\s*\\+\\s*1\\s*,\\s*step\\s*\\)"
          ],
          feedbackIfMissing: "Vì range() luôn loại trừ giá trị dừng, để lấy cả mốc stop (với step > 0) bạn phải viết range(start, stop + 1, step)!"
        },
        {
          id: "e4-r3",
          criterion: "Tính trung bình cộng + bonus, áp dụng math.ceil(...) và dùng lệnh return trả về đủ 3 giá trị.",
          points: 0.2,
          mustMatchAny: [
            "math\\.ceil\\([\\s\\S]*return\\s+\\(?[^\\n,]+,[^\\n,]+,[^\\n]+\\)?"
          ],
          feedbackIfMissing: "Đừng quên gọi math.ceil(avg + bonus) để làm tròn lên và dùng câu lệnh return trả về tuple 3 phần tử (không chỉ dùng print!)."
        },
        {
          id: "e4-r4",
          criterion: "Gọi hàm với keyword arguments (stop=10, start=2, bonus=1.2) và giải nén vào 3 biến nums, count, mark rồi in ra.",
          points: 0.2,
          mustMatchAny: [
            "nums\\s*,\\s*count\\s*,\\s*mark\\s*=\\s*analyze_step_series\\(\\s*(?=[^)]*stop\\s*=\\s*10)(?=[^)]*start\\s*=\\s*2)(?=[^)]*bonus\\s*=\\s*1\\.2)[^)]*\\)[\\s\\S]*print\\("
          ],
          feedbackIfMissing: "Hãy giải nén tuple trả về bằng 'nums, count, mark = analyze_step_series(stop=10, start=2, bonus=1.2)' rồi gọi print()."
        }
      ],
      sampleSolution: "import math\n\ndef analyze_step_series(start, stop, step=2, bonus=0.0):\n    numbers = list(range(start, stop + 1, step))\n    total = 0\n    for n in numbers:\n        total += n\n    avg = total / len(numbers)\n    final_mark = math.ceil(avg + bonus)\n    return (numbers, len(numbers), final_mark)\n\nnums, count, mark = analyze_step_series(stop=10, start=2, bonus=1.2)\nprint(\"Numbers:\", nums)\nprint(\"Count:\", count)\nprint(\"Final mark:\", mark)\n# Output:\n# Numbers: [2, 4, 6, 8, 10]\n# Count: 5\n# Final mark: 8",
      traceOrExplanation: "Kiểm chứng với lời gọi analyze_step_series(stop=10, start=2, bonus=1.2): Tham số step không truyền nên nhận mặc định step=2. range(2, 11, 2) tạo danh sách [2, 4, 6, 8, 10] gồm 5 phần tử, trung bình cộng = 30 / 5 = 6.0. Cộng bonus = 1.2 được 7.2, qua math.ceil(7.2) làm tròn lên thành 8. Tuple trả về ([2, 4, 6, 8, 10], 5, 8) được giải nén gọn gàng vào 3 biến nums, count, mark."
    },
    {
      id: "essay-05",
      number: 5,
      lectureId: "lec9",
      topicTag: "Mảng 2-D NumPy & Vẽ Đa biểu đồ với Matplotlib subplot()",
      skill: "coding",
      difficulty: "advanced",
      points: 0.8,
      title: "Câu 5 (Tự luận NumPy & Matplotlib - 0.8đ): Ghép Mảng 2-D & Trực quan hóa song song bằng subplot()",
      prompt: "Viết đoạn chương trình Python sử dụng thư viện `numpy as np` và `matplotlib.pyplot as plt` để tổng hợp và vẽ biểu đồ điểm thực hành:\n(a) Khởi tạo `lab1 = np.array([7, 8, 6, 9])` và `lab2 = np.array([8, 9, 7, 10])`. Dùng `np.vstack()` (hoặc `np.stack(..., axis=0)`) xếp chồng hai mảng thành ma trận 2-D `matrix` (2 hàng × 4 cột); in ra số chiều `matrix.ndim` và phần tử ở HÀNG THỨ HAI, CỘT CUỐI CÙNG bằng cú pháp chỉ số `[hàng, cột]` (sử dụng chỉ số âm cho cột cuối).\n(b) Khởi tạo mảng tên `students = np.array([\"An\", \"Binh\", \"Chi\", \"Dung\"])`. Thiết lập ô vẽ thứ nhất của lưới **1 hàng, 2 cột** bằng `plt.subplot(1, 2, 1)`.\n(c) Trên ô thứ nhất đó, vẽ biểu đồ đường (`plt.plot`) biểu diễn `lab1` và `lab2` theo `students`, trong đó có sử dụng chuỗi định dạng rút gọn `fmt` (ví dụ `'o:r'` hoặc `'s--b'`) cho ít nhất một đường.\n(d) Chuyển sang ô vẽ thứ hai bằng `plt.subplot(1, 2, 2)`, vẽ biểu đồ cột đứng (`plt.bar`) so sánh điểm `lab2` giữa các sinh viên `students`, rồi gọi `plt.show()` để hiển thị.",
      starterCode: "import numpy as np\nimport matplotlib.pyplot as plt\n\nlab1 = np.array([7, 8, 6, 9])\nlab2 = np.array([8, 9, 7, 10])\n\n# (a) Xếp chồng tạo matrix 2-D, in matrix.ndim và phần tử hàng 2 cột cuối\n\n# (b) & (c) Tạo students, chọn subplot(1, 2, 1) và vẽ plt.plot có dùng chuỗi fmt\n\n# (d) Chọn subplot(1, 2, 2), vẽ biểu đồ cột đứng plt.bar cho lab2 và gọi plt.show()\n",
      hints: [
        "Gợi ý 1: np.vstack((lab1, lab2)) nhận một bộ (tuple) gồm hai mảng! Hàng thứ hai có chỉ số 1, cột cuối cùng có chỉ số âm -1 -> matrix[1, -1].",
        "Gợi ý 2: Lưới 1 hàng 2 cột có hai ô lần lượt là plt.subplot(1, 2, 1) và plt.subplot(1, 2, 2) (nhớ đánh số từ 1!)."
      ],
      rubric: [
        {
          id: "e5-r1",
          criterion: "Ghép đúng ma trận 2-D bằng np.vstack((lab1, lab2)) (hoặc np.stack) và in matrix.ndim cùng phần tử matrix[1, -1].",
          points: 0.2,
          mustMatchAny: [
            "np\\.(?:vstack|stack)\\(\\s*[\\(\\[][\\s\\S]*\\.ndim[\\s\\S]*matrix\\[\\s*1\\s*,\\s*-1\\s*\\]"
          ],
          feedbackIfMissing: "Hãy truyền tuple hai mảng vào np.vstack((lab1, lab2)), in matrix.ndim (bằng 2) và truy cập hàng thứ 2, cột cuối bằng matrix[1, -1]."
        },
        {
          id: "e5-r2",
          criterion: "Chia lưới đúng chỉ số bắt đầu từ 1 với cả hai lệnh plt.subplot(1, 2, 1) và plt.subplot(1, 2, 2).",
          points: 0.2,
          mustMatchAny: [
            "plt\\.subplot\\(\\s*1\\s*,\\s*2\\s*,\\s*1\\s*\\)[\\s\\S]*plt\\.subplot\\(\\s*1\\s*,\\s*2\\s*,\\s*2\\s*\\)"
          ],
          feedbackIfMissing: "Cần gọi đủ plt.subplot(1, 2, 1) cho ô bên trái và plt.subplot(1, 2, 2) cho ô bên phải (chỉ số bắt đầu từ 1, không phải 0!)."
        },
        {
          id: "e5-r3",
          criterion: "Vẽ biểu đồ đường plt.plot(...) ở ô 1 có sử dụng chuỗi định dạng fmt kiểu 'marker|line|color' (như 'o:r', 's--b', '*-.g'...).",
          points: 0.2,
          mustMatchAny: [
            "plt\\.plot\\([^)]*['\"][o.*xX+sDdpHhv^<>1234|_](?:--|-\\.|[-:])?[rgbcmykw]['\"]",
            "plt\\.plot\\([^)]*marker\\s*="
          ],
          feedbackIfMissing: "Trong lệnh plt.plot(...), hãy truyền chuỗi định dạng fmt theo quy tắc marker|line|color, ví dụ plt.plot(students, lab1, 'o:r')."
        },
        {
          id: "e5-r4",
          criterion: "Vẽ biểu đồ cột đứng bằng plt.bar(students, lab2) ở ô thứ hai và kết thúc bằng plt.show().",
          points: 0.2,
          mustMatchAny: [
            "plt\\.bar\\(\\s*students\\s*,\\s*lab2[^)]*\\)[\\s\\S]*plt\\.show\\(\\s*\\)"
          ],
          feedbackIfMissing: "Ở ô thứ hai hãy dùng plt.bar(students, lab2) để vẽ cột đứng và gọi plt.show() ở cuối để hiển thị toàn bộ hình."
        }
      ],
      sampleSolution: "import numpy as np\nimport matplotlib.pyplot as plt\n\nlab1 = np.array([7, 8, 6, 9])\nlab2 = np.array([8, 9, 7, 10])\n\n# (a) Xếp chồng dọc tạo mảng 2-D (2 hàng x 4 cột)\nmatrix = np.vstack((lab1, lab2))\nprint(\"Dimensions:\", matrix.ndim)        # 2\nprint(\"Row 2, last col:\", matrix[1, -1]) # 10\n\nstudents = np.array([\"An\", \"Binh\", \"Chi\", \"Dung\"])\n\n# (b) & (c) Ô thứ nhất: Biểu đồ đường với chuỗi định dạng fmt\nplt.subplot(1, 2, 1)\nplt.plot(students, lab1, 'o:r')\nplt.plot(students, lab2, 's--b')\n\n# (d) Ô thứ hai: Biểu đồ cột đứng so sánh điểm lab2\nplt.subplot(1, 2, 2)\nplt.bar(students, lab2, color=\"teal\")\n\nplt.show()",
      traceOrExplanation: "Điểm cần lưu ý: (1) np.vstack((lab1, lab2)) nhận 1 tham số là tuple (lab1, lab2), tạo ma trận [[7, 8, 6, 9], [8, 9, 7, 10]] có ndim = 2 và matrix[1, -1] = 10; (2) Chỉ số ô trong plt.subplot(1, 2, 1) và plt.subplot(1, 2, 2) bắt đầu từ 1; (3) Chuỗi fmt 'o:r' kết hợp gọn tròn + chấm chấm + đỏ; (4) Chỉ gọi plt.show() một lần duy nhất sau khi đã vẽ xong cả hai subplot để chúng nằm chung trên một figure."
    }
  ]
};
