// ICT1.001 Tutor Knowledge Base — Lectures 6 & 7
window.TUTOR_DATA = window.TUTOR_DATA || {};
window.TUTOR_DATA.lectures67 = [
  {
    "id": "lec6",
    "number": 6,
    "title": "Lecture 6: Scientific Communication with LaTeX",
    "viTitle": "Bài 6: Giao tiếp Khoa học với LaTeX & Overleaf",
    "summary": "Nắm vững triết lý sắp chữ tách biệt nội dung và hình thức của TeX/LaTeX2e, cấu trúc Preamble – Body, định dạng văn bản, chèn ảnh/bảng tham chiếu chéo, danh sách, chế độ toán học amsmath, ngoặc co giãn và quy trình biên dịch trên Overleaf.",
    "examWeight": "25%",
    "checklist": [
      "Phân biệt rõ hệ thống chuẩn bị tài liệu LaTeX với trình soạn thảo trực quan WYSIWYG (Word, Google Docs) và nhớ những việc LaTeX KHÔNG tự làm.",
      "Xác định chính xác phần Preamble (trước \\begin{document}) và phần Body (giữa \\begin{document} và \\end{document}).",
      "Hiểu vai trò của \\documentclass, \\usepackage, \\title, \\author (kèm \\thanks), \\date (kèm \\today) và \\maketitle.",
      "Không nhầm lẫn các ký tự đặc biệt: \\, { }, %, &, \\\\, ~, _, ^ và biết cách escape \\{, \\}, \\%.",
      "Nhớ quy tắc phụ thuộc ngữ cảnh của \\emph{...} khi đặt trong văn bản thường so với khi lồng bên trong \\textit{...}.",
      "Phân biệt itemize (danh sách chấm tròn) với enumerate (danh sách đánh số) và luôn mở đầu mỗi mục bằng \\item.",
      "Phân biệt Inline math \\(...\\), $...$ với Display math \\[...\\], equation (có số), equation* (không số, cần amsmath).",
      "Sử dụng đúng \\caption trước \\label và tham chiếu tự động bằng \\ref, \\pageref cho cả figure và table.",
      "Nắm vững quy tắc cân bằng \\left ... \\right trên cùng một dòng và cùng một phía của & trong align/align*.",
      "Xây dựng được bảng cơ bản với tabular (l, c, r, |, ||, &, \\\\, \\hline) và hiểu giới hạn của \\chapter trong lớp article."
    ],
    "topics": [
      {
        "id": "lec6-t1",
        "title": "1. Bản chất, Lịch sử TeX/LaTeX & So sánh với WYSIWYG",
        "theoryHtml": "\n        <h4>1.1. Lịch sử phát triển và cách phát âm chuẩn</h4>\n        <ul>\n          <li><strong>TeX (cuối thập niên 1970 – 1989):</strong> Hệ thống sắp chữ (<em>typesetting system</em>) bậc thấp nhưng cực kỳ mạnh mẽ do <strong>Donald Knuth</strong> sáng tạo. Điểm đặc biệt của TeX là đảm bảo bản in hôm nay và nhiều năm sau vẫn giống hệt nhau; hiện nhân TeX đã đóng băng phát triển (<em>frozen development</em>).</li>\n          <li><strong>LaTeX (đầu thập niên 1980):</strong> Ngôn ngữ bậc cao (thực chất là tập hợp các lệnh <em>macros</em> xây trên nền TeX) do <strong>Leslie Lamport</strong> phát triển để người viết tạo tài liệu có cấu trúc dễ dàng hơn. Phiên bản tiêu chuẩn hiện nay là <strong>LaTeX2e</strong> (viết bằng lệnh <code>\\LaTeXe{}</code>).</li>\n          <li><strong>Cách phát âm:</strong> Đọc là <strong>“lay-tech”</strong> hoặc <strong>“lah-tech”</strong> (chữ X bắt nguồn từ chữ cái Hy Lạp \\(\\chi\\) – <em>chi</em>), tuyệt đối <strong>không</strong> đọc là <em>“la-teks”</em>.</li>\n        </ul>\n        <h4>1.2. So sánh LaTeX với trình soạn thảo WYSIWYG</h4>\n        <table>\n          <thead>\n            <tr>\n              <th>Tiêu chí</th>\n              <th>LaTeX (Document Preparation System)</th>\n              <th>WYSIWYG (Word, Google Docs, LibreOffice)</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Triết lý cốt lõi</strong></td>\n              <td>Mô tả <strong>“nội dung là gì”</strong> (<em>what it is</em>: tiêu đề mục, hình vẽ, phương trình) bằng văn bản thuần kèm lệnh đánh dấu (<em>markup commands</em>).</td>\n              <td><em>What You See Is What You Get</em>: chỉnh sửa trực tiếp <strong>“nó trông như thế nào”</strong> (<em>how it looks</em>: cỡ chữ 18pt, phông chữ, căn lề từng dòng).</td>\n            </tr>\n            <tr>\n              <td><strong>Đổi định dạng / mẫu</strong></td>\n              <td>Chỉ cần đổi lớp tài liệu hoặc định nghĩa lại lệnh chung; toàn bộ tài liệu cập nhật đồng bộ 100%.</td>\n              <td>Dễ phải sửa thủ công từng tiêu đề/đoạn văn và dễ lệch chuẩn template tạp chí.</td>\n            </tr>\n            <tr>\n              <td><strong>Thế mạnh</strong></td>\n              <td>Bài báo khoa học, báo cáo kỹ thuật, luận văn, sách dài, công thức toán phức tạp, đánh số &amp; tham chiếu tự động, thư mục tài liệu (<em>bibliography</em>).</td>\n              <td>Soạn thảo văn bản hành chính ngắn, chỉnh sửa nhanh bằng giao diện kéo-thả trực quan.</td>\n            </tr>\n          </tbody>\n        </table>\n        <h4>1.3. Ba điều LaTeX KHÔNG tự làm (rất hay hỏi trắc nghiệm!)</h4>\n        <ul>\n          <li><strong>Không tự kiểm tra chính tả hay ngữ pháp</strong> (<em>does NOT spell-check</em>; tính năng gạch đỏ lỗi chính tả trên Overleaf là của trình duyệt hoặc công cụ bên ngoài).</li>\n          <li><strong>Không cung cấp giao diện đồ họa chỉnh sửa trực tiếp mặc định</strong> (<em>no built-in GUI</em>).</li>\n          <li><strong>Không khuyến khích can thiệp vi mô bằng mắt vào từng dòng trình bày</strong> — triết lý của LaTeX là để nhà thiết kế template lo bố cục, còn tác giả tập trung vào nội dung chuẩn xác.</li>\n        </ul>\n      ",
        "tutorTip": "Mẹo nhớ 1 câu để ăn trọn điểm lý thuyết: Word = WYSIWYG (chỉnh vẻ bề ngoài 'how it looks'), còn LaTeX = Markup (khai báo vai trò cấu trúc 'what it is' và để trình biên dịch tự sắp chữ).",
        "examples": [
          {
            "title": "Minh họa tư duy 'What it is' với lệnh nhấn mạnh và logo hệ thống",
            "language": "latex",
            "code": "The rain in Spain falls \\emph{mainly} on the plain.\n\\LaTeX{} was built on \\TeX{}; the current version is \\LaTeXe{}.",
            "predictionPrompt": "Hãy dự đoán: Từ 'mainly' sẽ hiển thị thế nào, và vì sao sau \\LaTeX phải có cặp ngoặc nhọn rỗng {}?",
            "expectedOutput": "Từ 'mainly' được in nghiêng nhấn mạnh (mainly). Các logo LaTeX, TeX, LaTeX2e được sắp chữ chuẩn khoa học và giữ nguyên khoảng trắng ngay sau chúng.",
            "stepByStep": [
              "Bước 1: \\emph{mainly} báo cho LaTeX biết từ 'mainly' cần nhấn mạnh trong câu thường -> LaTeX tự động in nghiêng.",
              "Bước 2: Các lệnh không nhận đối số như \\LaTeX, \\TeX, \\LaTeXe thường nuốt mất dấu cách ngay sau tên lệnh nếu viết \\LaTeX was...",
              "Bước 3: Thêm cặp ngoặc nhọn rỗng \\LaTeX{} kết thúc tên lệnh an toàn, giữ nguyên khoảng trắng trước chữ 'was'."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Tưởng LaTeX tự động kiểm tra lỗi chính tả và chất lượng văn viết",
            "wrongCode": "LaTeX automatically guarantees correct spelling and good writing.",
            "rightCode": "LaTeX ensures consistent typesetting/structure, NOT spelling or writing quality.",
            "why": "Cả Study Guide (trang 3) và Slide USTH (trang 11) đều nhấn mạnh LaTeX không phải trình xử lý từ và không tự kiểm tra chính tả."
          },
          {
            "mistake": "Đọc sai tên LaTeX hoặc nhầm tác giả của TeX và LaTeX",
            "wrongCode": "Pronounced 'la-teks'; TeX by Leslie Lamport, LaTeX by Donald Knuth.",
            "rightCode": "Pronounced 'lay-tech'/'lah-tech'; TeX by Donald Knuth, LaTeX by Leslie Lamport.",
            "why": "Đề thi trắc nghiệm rất thích đảo ngược tên hai tác giả Donald Knuth (TeX) và Leslie Lamport (LaTeX)."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t1-ex1",
            "type": "mcq",
            "question": "Phát biểu nào sau đây mô tả ĐÚNG nhất sự khác biệt cốt lõi giữa LaTeX và trình soạn thảo WYSIWYG như Microsoft Word?",
            "code": "",
            "options": [
              "LaTeX dùng lệnh đánh dấu để mô tả cấu trúc nội dung, còn trình biên dịch tự xử lý bố cục trang",
              "LaTeX tự động sửa lỗi chính tả và ngữ pháp tiếng Anh chính xác hơn Microsoft Word",
              "LaTeX chỉ cho phép soạn thảo công thức toán học và không thể chèn ảnh hay tạo bảng",
              "Trong LaTeX, người viết bắt buộc chọn thủ công cỡ chữ và phông chữ cho từng tiêu đề mục"
            ],
            "correctIndex": 0,
            "hints": [
              "Gợi ý 1: Hãy nhớ khẩu hiệu 'what it is, not how it looks' trong slide bài giảng.",
              "Gợi ý 2: LaTeX không tự kiểm tra chính tả và không bắt người dùng chỉnh tay cỡ chữ từng mục."
            ],
            "explanation": "Trong LaTeX, bạn viết văn bản thuần kết hợp các lệnh cấu trúc (như \\section, \\emph, \\frac), hệ thống sắp chữ sẽ tự động định dạng nhất quán toàn tài liệu."
          },
          {
            "id": "lec6-t1-ex2",
            "type": "fill",
            "question": "Ai là tác giả tạo ra hệ thống LaTeX vào đầu thập niên 1980 trên nền TeX của Donald Knuth? (Điền họ và tên tiếng Anh)",
            "code": "",
            "acceptedAnswers": [
              "leslie lamport",
              "lamport"
            ],
            "hints": [
              "Gợi ý 1: Donald Knuth tạo ra TeX, còn người viết lớp macro bậc cao LaTeX có tên viết tắt là L. L.",
              "Gợi ý 2: Họ của ông bắt đầu bằng chữ 'Lam...'."
            ],
            "explanation": "Donald Knuth tạo ra TeX (cuối thập niên 1970), còn Leslie Lamport tạo ra LaTeX (đầu thập niên 1980, bản hiện hành là LaTeX2e)."
          }
        ]
      },
      {
        "id": "lec6-t2",
        "title": "2. Cấu trúc Tài liệu: Preamble, Body, \\documentclass & \\maketitle",
        "theoryHtml": "\n        <h4>2.1. Hai phần bắt buộc của một file nguồn <code>.tex</code></h4>\n        <table>\n          <thead>\n            <tr>\n              <th>Phần</th>\n              <th>Vị trí trong file <code>.tex</code></th>\n              <th>Nội dung chứa bên trong</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Preamble</strong> (Phần khai báo)</td>\n              <td>Mọi dòng nằm <strong>trước</strong> <code>\\begin{document}</code></td>\n              <td><code>\\documentclass</code>, nạp gói lệnh <code>\\usepackage{...}</code>, cấu hình <code>\\graphicspath</code>, thông tin tiêu đề <code>\\title</code>, <code>\\author</code>, <code>\\date</code>. Không in trực tiếp văn bản ra trang.</td>\n            </tr>\n            <tr>\n              <td><strong>Body</strong> (Phần thân)</td>\n              <td>Nằm giữa <code>\\begin{document}</code> và <code>\\end{document}</code></td>\n              <td>Lệnh in tiêu đề <code>\\maketitle</code>, mục lục <code>\\tableofcontents</code>, toàn bộ văn bản, đề mục, hình ảnh, bảng biểu và công thức hiển thị cho người đọc.</td>\n            </tr>\n          </tbody>\n        </table>\n        <h4>2.2. Khai báo lớp tài liệu <code>\\documentclass[options]{class}</code></h4>\n        <ul>\n          <li>Mọi tài liệu LaTeX hoàn chỉnh đều bắt đầu bằng <code>\\documentclass</code>. Tham số tùy chọn đặt trong ngoặc vuông như <code>[12pt, a4paper]</code>, tên lớp bắt buộc đặt trong ngoặc nhọn <code>{article}</code>.</li>\n          <li><strong>Các lớp tài liệu tiêu chuẩn cần nhớ:</strong>\n            <ul>\n              <li><code>article</code>: Bài báo khoa học, báo cáo ngắn (dùng phổ biến nhất trên lớp; <strong>không hỗ trợ <code>\\chapter</code></strong>).</li>\n              <li><code>report</code> &amp; <code>book</code>: Báo cáo dài, luận văn, sách (hỗ trợ cả <code>\\part</code> và <code>\\chapter</code>).</li>\n              <li><code>letter</code>: Thư tín (không hỗ trợ các lệnh chia mục như <code>\\section</code> hay <code>\\chapter</code>).</li>\n              <li><code>beamer</code>: Thiết kế slide thuyết trình khoa học.</li>\n            </ul>\n          </li>\n        </ul>\n        <h4>2.3. Tạo khối tiêu đề với <code>\\title</code>, <code>\\author</code>, <code>\\thanks</code>, <code>\\date</code> &amp; <code>\\maketitle</code></h4>\n        <ul>\n          <li>Khai báo thông tin ở Preamble: <code>\\title{...}</code>, <code>\\author{Hien PHAN\\thanks{Funded by Overleaf}}</code> (lệnh <code>\\thanks{...}</code> đặt bên trong ngoặc nhọn của <code>\\author</code> để tạo dấu hoa thị và chú thích chân trang cảm ơn đơn vị tài trợ), <code>\\date{October 2024}</code> hoặc <code>\\date{\\today}</code> (tự động điền ngày biên dịch).</li>\n          <li>Gọi <code>\\maketitle</code> <strong>bên trong Body</strong> (ngay sau <code>\\begin{document}</code>) để thực sự in khối tiêu đề ra trang giấy.</li>\n        </ul>\n      ",
        "tutorTip": "Hãy hình dung Preamble giống như 'hậu trường sân khấu' (chuẩn bị đạo cụ, gói lệnh, tên vở diễn), còn \\begin{document} là lúc kéo màn — muốn tên vở diễn hiện ra trên sân khấu thì phải gọi \\maketitle sau khi kéo màn!",
        "examples": [
          {
            "title": "Một tài liệu LaTeX hoàn chỉnh với Preamble, \\thanks và \\maketitle",
            "language": "latex",
            "code": "\\documentclass[12pt, a4paper]{article}\n\\usepackage{amsmath}\n\\usepackage{graphicx}\n\n\\title{My First Report}\n\\author{Student Name\\thanks{USTH ICT1.001}}\n\\date{\\today}\n\n\\begin{document}\n\\maketitle\n\nHello! This is my first LaTeX document.\n\\end{document}",
            "predictionPrompt": "Nếu bạn xóa dòng \\maketitle trong đoạn code trên rồi nhấn Recompile thì chuyện gì xảy ra?",
            "expectedOutput": "Tài liệu vẫn biên dịch thành công và in ra câu 'Hello! This is my first LaTeX document.', nhưng toàn bộ tiêu đề, tên tác giả, chú thích \\thanks và ngày tháng sẽ KHÔNG xuất hiện trên trang PDF.",
            "stepByStep": [
              "Bước 1: \\documentclass[12pt, a4paper]{article} chọn lớp bài báo cỡ chữ 12pt trên khổ giấy A4.",
              "Bước 2: \\usepackage{amsmath} và \\usepackage{graphicx} mở rộng khả năng toán học và chèn ảnh.",
              "Bước 3: \\title, \\author (kèm \\thanks), \\date chỉ lưu thông tin vào bộ nhớ tạm trong Preamble.",
              "Bước 4: \\maketitle bên trong \\begin{document}...\\end{document} mới thực sự xuất khối tiêu đề và footnote ra trang."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên \\maketitle hoặc đặt \\usepackage bên dưới \\begin{document}",
            "wrongCode": "\\begin{document}\n\\usepackage{amsmath}\n\\title{Report}\nHello!\n\\end{document}",
            "rightCode": "\\documentclass{article}\n\\usepackage{amsmath}\n\\title{Report}\n\\begin{document}\n\\maketitle\nHello!\n\\end{document}",
            "why": "\\usepackage bắt buộc phải nằm trong Preamble (trước \\begin{document}), nếu đặt trong Body sẽ gây lỗi LaTeX Error: Can be used only in preamble."
          },
          {
            "mistake": "Nhầm lẫn vị trí ngoặc vuông [ ] và ngoặc nhọn { } trong \\documentclass",
            "wrongCode": "\\documentclass{12pt, a4paper}[article]",
            "rightCode": "\\documentclass[12pt, a4paper]{article}",
            "why": "Trong LaTeX, tham số tùy chọn luôn nằm trong ngoặc vuông [options] trước, còn đối số bắt buộc nằm trong ngoặc nhọn {argument}."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t2-ex1",
            "type": "mcq",
            "question": "Trong một file nguồn LaTeX, dòng lệnh nào đánh dấu ranh giới kết thúc phần Preamble và bắt đầu phần nội dung hiển thị (Body)?",
            "code": "",
            "options": [
              "\\documentclass{article}",
              "\\maketitle",
              "\\begin{document}",
              "\\usepackage{graphicx}"
            ],
            "correctIndex": 2,
            "hints": [
              "Gợi ý 1: Preamble là toàn bộ phần cài đặt nằm trước môi trường tài liệu chính.",
              "Gợi ý 2: Phần thân tài liệu luôn nằm trong cặp \\begin{...} và \\end{...} tên là document."
            ],
            "explanation": "Mọi khai báo trước \\begin{document} thuộc về Preamble; phần nội dung hiển thị (Body) nằm giữa \\begin{document} và \\end{document}."
          },
          {
            "id": "lec6-t2-ex2",
            "type": "mcq",
            "question": "Khi muốn làm slide thuyết trình trong LaTeX theo gợi ý của bài giảng USTH, bạn nên chọn lớp tài liệu (documentclass) nào?",
            "code": "",
            "options": [
              "article",
              "beamer",
              "letter",
              "report"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: article dùng cho bài báo khoa học, report/book dùng cho báo cáo dài và sách.",
              "Gợi ý 2: Tên lớp chuyên tạo slide thuyết trình bắt đầu bằng chữ 'b'."
            ],
            "explanation": "Theo slide bài giảng (trang 30): dùng lớp 'article' cho bài báo và lớp 'beamer' cho bài thuyết trình (presentation)."
          }
        ]
      },
      {
        "id": "lec6-t3",
        "title": "3. Cú pháp Lệnh, Ghi chú (%), Môi trường & Ký tự Đặc biệt",
        "theoryHtml": "\n        <h4>3.1. Ba thành phần cú pháp nền tảng trong LaTeX</h4>\n        <ul>\n          <li><strong>Lệnh (Commands):</strong> Bắt đầu bằng dấu gạch chéo ngược <code>\\</code> theo sau là tên lệnh (phân biệt chữ hoa – chữ thường). Đối số chính đặt trong <code>{...}</code>, tham số phụ đặt trong <code>[...]</code>. Ví dụ: <code>\\textbf{Important}</code>.</li>\n          <li><strong>Ghi chú (Comments):</strong> Bắt đầu bằng dấu phần trăm <code>%</code>. LaTeX sẽ bỏ qua toàn bộ phần còn lại của dòng đó từ vị trí dấu <code>%</code> trở đi.</li>\n          <li><strong>Môi trường (Environments):</strong> Đóng gói một vùng nội dung có quy tắc sắp chữ riêng (danh sách, bảng, hình, công thức), mở bằng <code>\\begin{name}</code> và đóng bằng <code>\\end{name}</code>. Tên mở và đóng phải trùng khớp tuyệt đối.</li>\n        </ul>\n        <h4>3.2. Bảng giải mã Ký tự Đặc biệt (Tuyệt đối không nhầm với Python!)</h4>\n        <table>\n          <thead>\n            <tr>\n              <th>Ký tự</th>\n              <th>Ý nghĩa trong LaTeX</th>\n              <th>Cách in ký tự thật ra văn bản / toán</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><code>\\</code></td>\n              <td>Mở đầu mọi tên lệnh (ví dụ <code>\\section</code>, <code>\\frac</code>). Lưu ý: <code>\\\\</code> (hai dấu gạch chéo ngược) dùng để ngắt dòng / kết thúc hàng bảng!</td>\n              <td><code>\\textbackslash</code> (trong văn bản)</td>\n            </tr>\n            <tr>\n              <td><code>{ }</code></td>\n              <td>Gom nhóm đối số của lệnh hoặc giới hạn phạm vi tác dụng. Không tự hiển thị ra PDF.</td>\n              <td>Escape bằng <code>\\{</code> và <code>\\}</code></td>\n            </tr>\n            <tr>\n              <td><code>%</code></td>\n              <td>Bắt đầu comment trong LaTeX (trong Python comment là <code>#</code>, còn <code>%</code> là chia lấy dư!).</td>\n              <td><code>\\%</code> (ví dụ <code>95\\%</code>)</td>\n            </tr>\n            <tr>\n              <td><code>&amp;</code></td>\n              <td>Ngăn cách các cột trên cùng một hàng của bảng <code>tabular</code> hoặc điểm căn lề trong <code>align</code>.</td>\n              <td><code>\\&amp;</code></td>\n            </tr>\n            <tr>\n              <td><code>$</code>, <code>_</code>, <code>^</code>, <code>~</code></td>\n              <td><code>$</code> chế độ toán inline; <code>_</code> chỉ số dưới; <code>^</code> số mũ; <code>~</code> khoảng trắng không ngắt dòng (<code>Figure~\\ref{...}</code>).</td>\n              <td><code>\\$</code>, <code>\\_</code></td>\n            </tr>\n          </tbody>\n        </table>\n      ",
        "tutorTip": "Cẩn thận khi chuyển não giữa LaTeX và Python trong phòng thi: trong LaTeX dấu % là comment, còn trong Python dấu # mới là comment và % là phép chia lấy phần dư!",
        "examples": [
          {
            "title": "Phân tích lệnh, comment và ký tự đặc biệt trong một đoạn mã",
            "language": "latex",
            "code": "% Bang diem tom tat\n\\begin{tabular}{l r}\nName & Score \\\\ % Ket thuc hang tieu de\nAn & 95\\% \\\\\n\\end{tabular}",
            "predictionPrompt": "Có bao nhiêu phần được LaTeX bỏ qua do comment, và tại sao phải viết 95\\% thay vì 95%?",
            "expectedOutput": "Bảng 2 cột gồm dòng tiêu đề 'Name | Score' và dòng dữ liệu 'An | 95%'. Hai phần ghi chú sau dấu % không xuất hiện.",
            "stepByStep": [
              "Bước 1: Dòng 1 bắt đầu bằng % nên toàn bộ dòng bị bỏ qua.",
              "Bước 2: Ở dòng 3, dấu & tách cột 'Name' và 'Score', \\\\ kết thúc hàng, còn '% Ket thuc...' bị bỏ qua.",
              "Bước 3: Ở dòng 4, nếu viết 95% không có dấu \\, dấu % sẽ biến phần '\\\\' phía sau thành comment và làm hỏng cú pháp bảng! Viết 95\\% để in ký tự phần trăm thật."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên đóng ngoặc nhọn { } hoặc đóng sai tên môi trường",
            "wrongCode": "\\begin{itemize}\n  \\item First point\n\\end{enumerate}",
            "rightCode": "\\begin{itemize}\n  \\item First point\n\\end{itemize}",
            "why": "Mở bằng \\begin{itemize} nhưng đóng bằng \\end{enumerate} gây lỗi LaTeX Error: \\begin{itemize} ended by \\end{enumerate}."
          },
          {
            "mistake": "Dùng ngoặc nhọn { } trần trong công thức toán tập hợp",
            "wrongCode": "\\( A = {1, 2, 3} \\)",
            "rightCode": "\\( A = \\{1, 2, 3\\} \\)",
            "why": "Ngoặc nhọn { } mặc định chỉ gom nhóm đối số và bị ẩn đi khi in; muốn hiển thị dấu ngoặc nhọn tập hợp bắt buộc phải viết \\{ và \\}."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t3-ex1",
            "type": "mcq",
            "question": "Trong môi trường bảng tabular của LaTeX, cặp ký tự dùng để (1) ngăn cách các ô trên cùng một hàng và (2) kết thúc hàng lần lượt là:",
            "code": "",
            "options": [
              ", và ;",
              "& và \\\\",
              "| và \\hline",
              "% và \\newline"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: | và \\hline chỉ dùng để kẻ đường viền dọc và ngang, không phải để tách ô.",
              "Gợi ý 2: Ký tự tách ô là dấu 'và' (&), còn kết thúc hàng là hai dấu gạch chéo ngược."
            ],
            "explanation": "Trong tabular, mỗi ô trên một hàng phân tách nhau bởi dấu & và kết thúc mỗi hàng bằng \\\\."
          },
          {
            "id": "lec6-t3-ex2",
            "type": "fill",
            "question": "Ký tự đơn nào dùng để bắt đầu một dòng ghi chú (comment) trong LaTeX?",
            "code": "",
            "acceptedAnswers": [
              "%"
            ],
            "hints": [
              "Gợi ý 1: Không phải dấu # của Python.",
              "Gợi ý 2: Đó là ký hiệu phần trăm."
            ],
            "explanation": "Trong LaTeX, dấu % bắt đầu một ghi chú và trình biên dịch sẽ bỏ qua phần còn lại của dòng nguồn đó."
          }
        ]
      },
      {
        "id": "lec6-t4",
        "title": "4. Định dạng Văn bản & Quy tắc Ngữ cảnh của \\emph{}",
        "theoryHtml": "\n        <h4>4.1. Bốn lệnh định dạng chữ cơ bản</h4>\n        <ul>\n          <li><code>\\textbf{...}</code>: <strong>In đậm</strong> (<em>boldface</em>).</li>\n          <li><code>\\textit{...}</code>: <em>In nghiêng</em> (<em>italic</em>).</li>\n          <li><code>\\underline{...}</code>: <u>Gạch chân</u> (<em>underlined</em>).</li>\n          <li><code>\\emph{...}</code>: Nhấn mạnh ngữ nghĩa (<em>emphasised text</em>).</li>\n        </ul>\n        <p>Các lệnh này chỉ tác động lên phần chữ nằm <strong>bên trong cặp ngoặc nhọn <code>{ }</code></strong> của chúng và hoàn toàn có thể lồng nhau, ví dụ <code>\\textbf{\\textit{accident}}</code> tạo chữ <strong><em>vừa đậm vừa nghiêng</em></strong>.</p>\n        <h4>4.2. Điểm phân hóa 8+ điểm: Hành vi đảo chiều của <code>\\emph{...}</code></h4>\n        <p>Khác với <code>\\textit{...}</code> (luôn ép chữ nghiêng), hiệu ứng của <code>\\emph{...}</code> <strong>phụ thuộc vào ngữ cảnh văn bản bao quanh nó</strong> (Slide 36 USTH):</p>\n        <ul>\n          <li>Đặt trong văn bản đứng bình thường: <code>Some \\emph{discoveries}</code> \\(\\rightarrow\\) từ <em>discoveries</em> được <strong>in nghiêng</strong>.</li>\n          <li>Đặt trong văn bản in đậm (<code>\\textbf</code>): <code>\\textbf{Some \\emph{discoveries}}</code> \\(\\rightarrow\\) cả câu in đậm, riêng từ <strong><em>discoveries</em></strong> vừa đậm vừa <strong>in nghiêng</strong>.</li>\n          <li>Đặt lồng bên trong văn bản <strong>đang in nghiêng</strong> (<code>\\textit</code>): <code>\\textit{Some \\emph{discoveries} here}</code> \\(\\rightarrow\\) hành vi bị <strong>đảo ngược</strong>, từ <span style=\"font-style:normal;font-weight:600\">discoveries</span> quay trở lại chữ <strong>đứng thẳng (upright)</strong> giữa câu in nghiêng!</li>\n        </ul>\n      ",
        "tutorTip": "Đừng đánh đồng \\emph với \\textit! Hãy nhớ \\emph là 'công tắc tương phản nghiêng/đứng': ngoài đang đứng thì nó nghiêng, ngoài đang nghiêng sẵn (\\textit) thì nó bật ngược về chữ đứng!",
        "examples": [
          {
            "title": "So sánh trực tiếp 3 ngữ cảnh của \\emph{}",
            "language": "latex",
            "code": "1. Normal: Some \\emph{discoveries} in science.\n2. Inside italic: \\textit{Some \\emph{discoveries} in science.}\n3. Inside bold: \\textbf{Some \\emph{discoveries} in science.}",
            "predictionPrompt": "Ở dòng số 2, từ 'discoveries' sẽ in nghiêng, in đậm hay in chữ đứng thường?",
            "expectedOutput": "Dòng 1: 'discoveries' in nghiêng. Dòng 2: cả câu in nghiêng NGOẠI TRỪ từ 'discoveries' in đứng thẳng (upright). Dòng 3: cả câu in đậm, riêng 'discoveries' vừa đậm vừa nghiêng.",
            "stepByStep": [
              "Bước 1: Dòng 1 nền là chữ thường (upright) nên \\emph chuyển 'discoveries' sang italic.",
              "Bước 2: Dòng 2 nằm trong \\textit{...} nên nền đã là italic; \\emph đảo ngược trạng thái của 'discoveries' về upright để nổi bật.",
              "Bước 3: Dòng 3 nằm trong \\textbf{...} (đậm nhưng vẫn đứng thẳng), nên \\emph cộng thêm kiểu italic thành bold-italic."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Nghĩ rằng \\emph{} bên trong \\textit{} vẫn giữ nguyên chữ in nghiêng",
            "wrongCode": "In \\textit{very \\emph{important} note}, all three words appear italic.",
            "rightCode": "'very' and 'note' are italic, while 'important' becomes upright (roman).",
            "why": "\\emph được thiết kế theo ngữ nghĩa 'nhấn mạnh': muốn nổi bật giữa một câu nghiêng thì chữ đó phải đứng thẳng."
          },
          {
            "mistake": "Viết nhầm tên lệnh sang kiểu HTML hoặc thiếu hậu tố bf/it",
            "wrongCode": "\\bold{Important} and \\italic{Note}",
            "rightCode": "\\textbf{Important} and \\textit{Note}",
            "why": "LaTeX dùng tiền tố \\text kết hợp viết tắt kiểu chữ: bf (boldface) và it (italic)."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t4-ex1",
            "type": "mcq",
            "question": "Khi biên dịch đoạn lệnh LaTeX sau, từ 'key' sẽ hiển thị như thế nào?",
            "code": "\\textit{This is a \\emph{key} observation.}",
            "options": [
              "In đậm và in nghiêng",
              "In chữ đứng thẳng (upright) giữa các từ còn lại đang in nghiêng",
              "In nghiêng giống hệt các từ xung quanh",
              "Gây lỗi biên dịch vì không được lồng \\emph bên trong \\textit"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: LaTeX cho phép lồng các lệnh định dạng chữ hoàn toàn hợp lệ.",
              "Gợi ý 2: Nhớ lại quy tắc đảo chiều của \\emph khi nằm trong ngữ cảnh đã in nghiêng."
            ],
            "explanation": "Bên trong \\textit{...}, văn bản nền đang ở dạng nghiêng nên \\emph{key} tự động đảo ngược lại thành chữ đứng (upright) để tạo điểm nhấn."
          },
          {
            "id": "lec6-t4-ex2",
            "type": "fill",
            "question": "Điền tên lệnh LaTeX (bắt đầu bằng dấu \\) dùng để gạch chân một cụm từ:",
            "code": "",
            "acceptedAnswers": [
              "\\underline",
              "\\underline{}"
            ],
            "hints": [
              "Gợi ý 1: Khác với \\textbf và \\textit, lệnh gạch chân không bắt đầu bằng \\text.",
              "Gợi ý 2: Ghép từ tiếng Anh 'under' và 'line' sau dấu \\."
            ],
            "explanation": "Lệnh gạch chân chuẩn trong LaTeX là \\underline{...}."
          }
        ]
      },
      {
        "id": "lec6-t5",
        "title": "5. Chèn Hình ảnh (graphicx), Chú thích, Nhãn & Tham chiếu chéo",
        "theoryHtml": "\n        <h4>5.1. Gói lệnh <code>graphicx</code> và cấu hình thư mục ảnh</h4>\n        <ul>\n          <li>Để chèn file hình ảnh bên ngoài bằng lệnh <code>\\includegraphics</code>, bạn <strong>bắt buộc khai báo <code>\\usepackage{graphicx}</code></strong> trong Preamble (chú ý chữ cuối là <strong><code>x</code></strong>, không phải <code>s</code>!).</li>\n          <li>Có thể khai báo thư mục chứa ảnh bằng <code>\\graphicspath{{images/}}</code> (chú ý hai cặp ngoặc nhọn!) và truyền tên file ảnh vào <code>\\includegraphics[width=0.6\\textwidth]{diagram.png}</code> (có thể lược đuôi <code>.png</code>/<code>.jpg</code> nếu tên duy nhất).</li>\n          <li>Trên Overleaf có 3 cách thêm ảnh: nút <em>Insert Figure</em> trên thanh công cụ, <em>Copy &amp; Paste</em> ảnh trực tiếp vào trình soạn thảo, hoặc tự gõ code trong Code Editor sau khi upload ảnh lên project.</li>\n        </ul>\n        <h4>5.2. Môi trường <code>figure</code>, đánh số tự động và tham chiếu</h4>\n        <pre><code>\\begin{figure}[h!]\n  \\centering\n  \\includegraphics[width=0.6\\textwidth]{diagram.png}\n  \\caption{A simple system diagram.}\n  \\label{fig:system}\n\\end{figure}\nAs shown in Figure~\\ref{fig:system} on page~\\pageref{fig:system}...</code></pre>\n        <ul>\n          <li><code>[h]</code> hoặc <code>[h!]</code>: Gợi ý đặt hình ngay gần vị trí hiện tại trong văn bản (<em>here</em>).</li>\n          <li><code>\\centering</code>: Căn giữa hình trong môi trường <code>figure</code>.</li>\n          <li><code>\\caption{...}</code>: Tạo dòng chú thích và <strong>tăng bộ đếm số thứ tự hình tự động</strong> (ví dụ <em>Figure 1: ...</em>).</li>\n          <li><code>\\label{fig:system}</code>: Gắn khóa định danh cho con số vừa được <code>\\caption</code> sinh ra.</li>\n          <li><code>\\ref{fig:system}</code> chèn <strong>số thứ tự hình</strong>, còn <code>\\pageref{fig:system}</code> chèn <strong>số trang</strong> chứa hình đó. Dấu <code>~</code> (non-breaking space) nối chữ <code>Figure</code> với số để không bị ngắt rớt dòng xấu xí.</li>\n        </ul>\n      ",
        "tutorTip": "Quy tắc sống còn khi đi thi: '\\caption sinh ra số, \\label chụp lấy số đó' — vì vậy \\label LUÔN PHẢI ĐẶT SAU \\caption! Đặt ngược thứ tự là mất điểm ngay!",
        "examples": [
          {
            "title": "Tham chiếu chéo an toàn khi thêm/bớt hình trong báo cáo dài",
            "language": "latex",
            "code": "\\begin{figure}[h]\n  \\centering\n  \\includegraphics[width=0.5\\textwidth]{mesh}\n  \\caption{A nice plot.}\n  \\label{fig:mesh1}\n\\end{figure}\nSee Figure~\\ref{fig:mesh1} on page~\\pageref{fig:mesh1}.",
            "predictionPrompt": "Tại sao dùng \\ref{fig:mesh1} lại an toàn hơn việc tự gõ tay chữ 'Figure 1'?",
            "expectedOutput": "Hiển thị hình căn giữa rộng bằng 50% chiều rộng dòng chữ, bên dưới có 'Figure 1: A nice plot.', và câu văn hiện 'See Figure 1 on page 1.' (tự động đổi thành Figure 2 nếu chèn thêm hình khác lên trên).",
            "stepByStep": [
              "Bước 1: width=0.5\\textwidth co giãn ảnh bằng nửa độ rộng vùng văn bản.",
              "Bước 2: \\caption{A nice plot.} cấp số thứ tự mới cho hình.",
              "Bước 3: \\label{fig:mesh1} nằm ngay sau \\caption nên ghi nhận đúng số thứ tự của hình này.",
              "Bước 4: Khi chèn thêm hình mới ở đầu bài và Recompile đủ số lần, \\ref{fig:mesh1} tự cập nhật số mới không sợ sai lệch."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Đặt \\label trước \\caption trong figure hoặc table",
            "wrongCode": "\\begin{figure}[h!]\n  \\includegraphics{diagram.png}\n  \\label{fig:system}\n  \\caption{System diagram.}\n\\end{figure}",
            "rightCode": "\\begin{figure}[h!]\n  \\includegraphics{diagram.png}\n  \\caption{System diagram.}\n  \\label{fig:system}\n\\end{figure}",
            "why": "Bộ đếm hình chỉ tăng khi lệnh \\caption thực thi; nếu đặt \\label trước \\caption, \\ref sẽ lấy nhầm số của \\section trước đó!"
          },
          {
            "mistake": "Quên nạp gói graphicx hoặc viết sai thành \\usepackage{graphics} khi dùng tùy chọn [width=...]",
            "wrongCode": "% Thieu \\usepackage{graphicx}\n\\includegraphics[width=0.6\\textwidth]{diagram.png}",
            "rightCode": "\\usepackage{graphicx} % Trong Preamble\n% ...\n\\includegraphics[width=0.6\\textwidth]{diagram.png}",
            "why": "Lệnh \\includegraphics với cú pháp key=value [width=...] do gói graphicx cung cấp."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t5-ex1",
            "type": "mcq",
            "question": "Tại sao trong môi trường figure hoặc table, ta bắt buộc phải đặt lệnh \\label{...} ở phía SAU lệnh \\caption{...}?",
            "code": "",
            "options": [
              "Vì \\caption là lệnh tạo ra số thứ tự của hình/bảng để \\label liên kết đúng với con số đó",
              "Vì \\label sẽ tự động in dòng chữ chú thích ra màn hình thay cho \\caption",
              "Vì đặt \\label trước \\caption sẽ xóa mất file ảnh trong thư mục dự án",
              "Thứ tự giữa \\label và \\caption không ảnh hưởng gì đến kết quả tham chiếu"
            ],
            "correctIndex": 0,
            "hints": [
              "Gợi ý 1: Hãy nhớ hộp cảnh báo màu vàng 'Common mistake' ở trang 5 của Study Guide.",
              "Gợi ý 2: Lệnh nào thực sự sinh ra con số 'Figure 1'?"
            ],
            "explanation": "\\caption tạo chú thích có đánh số tự động; đặt \\label ngay sau \\caption giúp LaTeX gắn khóa tham chiếu với đúng số thứ tự của hình/bảng đó."
          },
          {
            "id": "lec6-t5-ex2",
            "type": "fill",
            "question": "Trong khi \\ref{fig:mesh1} chèn số thứ tự của hình, lệnh LaTeX nào (bắt đầu bằng \\) dùng để chèn SỐ TRANG nơi hình đó xuất hiện?",
            "code": "",
            "acceptedAnswers": [
              "\\pageref",
              "\\pageref{fig:mesh1}"
            ],
            "hints": [
              "Gợi ý 1: Lệnh này có trong Slide 38 phần Captions, labels and references.",
              "Gợi ý 2: Ghép chữ 'page' vào trước chữ 'ref'."
            ],
            "explanation": "\\pageref{key} tự động điền số trang chứa nhãn key tương ứng."
          }
        ]
      },
      {
        "id": "lec6-t6",
        "title": "6. Tạo Danh sách Không thứ tự (itemize) & Có thứ tự (enumerate)",
        "theoryHtml": "\n        <h4>6.1. Hai môi trường danh sách cốt lõi</h4>\n        <table>\n          <thead>\n            <tr>\n              <th>Môi trường</th>\n              <th>Kết quả hiển thị</th>\n              <th>Khi nào sử dụng?</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><code>\\begin{itemize} ... \\end{itemize}</code></td>\n              <td>Danh sách <strong>dấu chấm đầu dòng</strong> (<em>bullet points</em> / unordered list)</td>\n              <td>Khi liệt kê các ý ngang hàng, thứ tự trước sau không quan trọng (ví dụ danh sách đồ uống, tính năng).</td>\n            </tr>\n            <tr>\n              <td><code>\\begin{enumerate} ... \\end{enumerate}</code></td>\n              <td>Danh sách <strong>đánh số tự động</strong> <code>1., 2., 3....</code> (<em>numbered / ordered list</em>)</td>\n              <td>Khi trình bày các bước thực hiện theo trình tự hoặc xếp hạng ưu tiên.</td>\n            </tr>\n          </tbody>\n        </table>\n        <h4>6.2. Quy tắc lệnh <code>\\item</code></h4>\n        <ul>\n          <li>Mỗi mục con bên trong <code>itemize</code> hoặc <code>enumerate</code> <strong>bắt buộc bắt đầu bằng lệnh <code>\\item</code></strong>.</li>\n          <li>Nội dung sau <code>\\item</code> có thể ngắn một từ hoặc dài nhiều câu/đoạn đều hợp lệ.</li>\n        </ul>\n      ",
        "tutorTip": "Cách nhớ siêu nhanh: 'itemize' = chia thành từng món (item -> chấm tròn •), còn 'enumerate' = đếm số (numerate -> đánh số 1, 2, 3).",
        "examples": [
          {
            "title": "So sánh itemize và enumerate trên cùng cấu trúc \\item",
            "language": "latex",
            "code": "% Danh sach khong thu tu\n\\begin{itemize}\n  \\item Tea\n  \\item Coffee\n\\end{itemize}\n\n% Quy trinh 3 buoc co thu tu\n\\begin{enumerate}\n  \\item Open the file.\n  \\item Edit the text.\n  \\item Recompile the document.\n\\end{enumerate}",
            "predictionPrompt": "Nếu bạn muốn thêm một bước mới chèn vào giữa bước 1 và bước 2 trong enumerate, bạn có cần sửa lại các con số không?",
            "expectedOutput": "Khối đầu in • Tea, • Coffee. Khối sau tự động in 1. Open the file., 2. Edit the text., 3. Recompile the document. Khi chèn thêm \\item mới vào giữa, LaTeX tự đánh số lại 1, 2, 3, 4.",
            "stepByStep": [
              "Bước 1: Hai môi trường dùng chung một cú pháp \\item, chỉ khác tên môi trường bao ngoài.",
              "Bước 2: Không bao giờ gõ tay số '1.' sau \\item trong enumerate (nếu gõ '\\item 1. Open' sẽ bị in lặp thành '1. 1. Open')."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên lệnh \\item bên trong môi trường danh sách",
            "wrongCode": "\\begin{itemize}\n  Tea\n  Coffee\n\\end{itemize}",
            "rightCode": "\\begin{itemize}\n  \\item Tea\n  \\item Coffee\n\\end{itemize}",
            "why": "Văn bản trần đứng đầu môi trường danh sách mà không có \\item sẽ gây lỗi biên dịch LaTeX Error: Something's wrong--perhaps a missing \\item."
          },
          {
            "mistake": "Dùng tên thẻ HTML ul / ol thay vì itemize / enumerate",
            "wrongCode": "\\begin{ul} \\item Tea \\end{ul}",
            "rightCode": "\\begin{itemize} \\item Tea \\end{itemize}",
            "why": "ul/ol là thẻ HTML; trong LaTeX danh sách không thứ tự là itemize và có thứ tự là enumerate."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t6-ex1",
            "type": "mcq",
            "question": "Để tạo một danh sách hướng dẫn các bước làm bài theo thứ tự 1, 2, 3 trong LaTeX, bạn sử dụng môi trường nào?",
            "code": "",
            "options": [
              "itemize",
              "enumerate",
              "tabular",
              "numberedlist"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: itemize tạo dấu chấm tròn không đánh số.",
              "Gợi ý 2: Từ tiếng Anh mang nghĩa 'liệt kê đếm số' bắt đầu bằng 'enum...'."
            ],
            "explanation": "Môi trường enumerate tự động tạo danh sách có đánh số thứ tự cho từng lệnh \\item."
          },
          {
            "id": "lec6-t6-ex2",
            "type": "fill",
            "question": "Mọi phần tử bên trong môi trường itemize hoặc enumerate đều phải mở đầu bằng lệnh nào?",
            "code": "",
            "acceptedAnswers": [
              "\\item"
            ],
            "hints": [
              "Gợi ý 1: Lệnh bắt đầu bằng dấu gạch chéo ngược \\.",
              "Gợi ý 2: Gồm 4 chữ cái lấy ngay từ phần đầu của chữ 'itemize'."
            ],
            "explanation": "Mỗi mục trong danh sách LaTeX bắt buộc mở đầu bằng \\item."
          }
        ]
      },
      {
        "id": "lec6-t7",
        "title": "7. Soạn thảo Toán học: Chế độ Toán, amsmath & Các ký hiệu chuẩn",
        "theoryHtml": "\n        <h4>7.1. Phân biệt các chế độ Toán học (Inline vs Display)</h4>\n        <table>\n          <thead>\n            <tr>\n              <th>Chế độ</th>\n              <th>Cú pháp chuẩn trong bài giảng</th>\n              <th>Đặc điểm hiển thị &amp; Gói yêu cầu</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Inline math</strong> (Toán nội dòng)</td>\n              <td><code>\\( ... \\)</code>, <code>$ ... $</code>, hoặc <code>\\begin{math} ... \\end{math}</code></td>\n              <td>Nằm gọn ngay bên trong dòng văn bản thường (ví dụ \\(A = \\pi r^2\\)).</td>\n            </tr>\n            <tr>\n              <td><strong>Display math không đánh số</strong></td>\n              <td><code>\\[ ... \\]</code>, <code>\\begin{displaymath}...\\end{displaymath}</code>, hoặc <code>\\begin{equation*}...\\end{equation*}</code></td>\n              <td>Tách riêng một dòng căn giữa nổi bật, không đánh số. <strong>Lưu ý:</strong> <code>equation*</code> và <code>align*</code> yêu cầu <code>\\usepackage{amsmath}</code>!</td>\n            </tr>\n            <tr>\n              <td><strong>Display math có đánh số</strong></td>\n              <td><code>\\begin{equation} ... \\end{equation}</code> hoặc <code>\\begin{align} ... \\end{align}</code></td>\n              <td>Tách dòng riêng và tự động đánh số phương trình <code>(1)</code>, <code>(2)</code> bên lề phải (<code>align</code> cần <code>amsmath</code>).</td>\n            </tr>\n          </tbody>\n        </table>\n        <h4>7.2. Các công thức và ký hiệu toán học bắt buộc thuộc</h4>\n        <ul>\n          <li><strong>Phân số &amp; Căn thức:</strong> <code>\\frac{tử}{mẫu}</code>, căn bậc hai <code>\\sqrt{x^2 + b^2}</code>.</li>\n          <li><strong>Chỉ số dưới &amp; Số mũ:</strong> <code>x_i</code>, <code>x^2</code>. <strong>Quy tắc vàng:</strong> Khi chỉ số dưới hoặc số mũ có <strong>từ 2 ký tự trở lên</strong>, bắt buộc gom trong <code>{ }</code> như <code>x_{10}</code>, <code>x^{n+1}</code>!</li>\n          <li><strong>Tổng, Tích &amp; Tích phân:</strong> <code>\\sum_{i=1}^{n} i</code>, <code>\\prod</code>, <code>\\int_a^b f(x)\\,dx</code>, <code>\\oint</code>.</li>\n          <li><strong>Chữ cái Hy Lạp:</strong> Thường viết thường chữ đầu (<code>\\alpha, \\beta, \\gamma, \\delta, \\epsilon, \\theta, \\lambda, \\mu, \\pi, \\sigma, \\omega</code>); Hoa viết hoa chữ đầu (<code>\\Gamma, \\Delta, \\Theta, \\Lambda, \\Pi, \\Sigma, \\Omega</code> — riêng chữ omicron viết thẳng <code>o</code> và <code>O</code>).</li>\n          <li><strong>Toán tử hàm chuẩn:</strong> Phải có dấu <code>\\</code> phía trước như <code>\\sin(\\beta)</code>, <code>\\cos(\\alpha)</code>, <code>\\log(x)</code> để chữ in đứng thẳng (khác biến số in nghiêng).</li>\n          <li><strong>Phép toán, Quan hệ, Mũi tên &amp; Ký hiệu khác:</strong>\n            <ul>\n              <li>Phép toán: <code>\\times</code> (\\(\\times\\)), <code>\\cdot</code> (\\(\\cdot\\)), <code>\\div</code> (\\(\\div\\)), <code>\\pm</code> (\\(\\pm\\)), <code>\\oplus</code> (\\(\\oplus\\)), <code>\\otimes</code> (\\(\\otimes\\)).</li>\n              <li>Quan hệ &amp; Tập hợp: <code>\\neq</code> (\\(\\neq\\)), <code>\\leq</code> (\\(\\leq\\)), <code>\\geq</code> (\\(\\geq\\)), <code>\\approx</code> (\\(\\approx\\)), <code>\\equiv</code> (\\(\\equiv\\)), <code>\\in</code> (\\(\\in\\)), <code>\\notin</code> (\\(\\notin\\)), <code>\\subset</code> (\\(\\subset\\)), <code>\\subseteq</code> (\\(\\subseteq\\)), <code>\\cup</code> (\\(\\cup\\)), <code>\\cap</code> (\\(\\cap\\)).</li>\n              <li>Mũi tên &amp; Ký hiệu đặc biệt: <code>\\to</code> / <code>\\rightarrow</code> (\\(\\to\\)), <code>\\leftarrow</code> (\\(\\leftarrow\\)), <code>\\leftrightarrow</code> (\\(\\leftrightarrow\\)), <code>\\Rightarrow</code> (\\(\\Rightarrow\\)), <code>\\Leftrightarrow</code> (\\(\\Leftrightarrow\\)), <code>\\mapsto</code> (\\(\\mapsto\\)), <code>\\infty</code> (\\(\\infty\\)), <code>\\forall</code> (\\(\\forall\\)), <code>\\exists</code> (\\(\\exists\\)), <code>\\partial</code> (\\(\\partial\\)), <code>\\nabla</code> (\\(\\nabla\\)), <code>\\emptyset</code> (\\(\\emptyset\\)).</li>\n            </ul>\n          </li>\n        </ul>\n      ",
        "tutorTip": "Bẫy kinh điển nhất phần Toán LaTeX là quên ngoặc nhọn ở chỉ số nhiều ký tự: viết x_10 sẽ ra x₁0 (chỉ số 1 tụt xuống, số 0 văng ra ngoài!), luôn viết x_{10} và x^{n+1}.",
        "examples": [
          {
            "title": "Kết hợp phân số, căn thức, tích phân và môi trường equation*",
            "language": "latex",
            "code": "% Can khai bao \\usepackage{amsmath} o Preamble\n\\begin{equation*}\n  \\int_0^1 \\frac{dx}{e^{2x}} = \\frac{\\sqrt{a^2 + b_{10}^2}}{2\\pi}\n\\end{equation*}",
            "predictionPrompt": "Phương trình trên có được đánh số (1) ở lề phải không, và điều gì xảy ra nếu viết e^2x thay vì e^{2x}?",
            "expectedOutput": "Phương trình hiển thị căn giữa trên dòng riêng, KHÔNG có số thứ tự (nhờ dấu * trong equation*). Nếu viết e^2x không có ngoặc nhọn, kết quả sẽ bị hiểu sai thành (e^2) nhân với x!",
            "stepByStep": [
              "Bước 1: equation* (của gói amsmath) trình bày display math không đánh số, tương đương \\[ ... \\].",
              "Bước 2: \\int_0^1 gắn cận dưới 0 và cận trên 1 cho dấu tích phân.",
              "Bước 3: e^{2x} và b_{10}^2 dùng ngoặc nhọn { } nên giữ trọn cả cụm '2x' ở mũ và '10' ở chỉ số dưới."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên ngoặc nhọn { } khi viết số mũ hoặc chỉ số dưới dài hơn 1 ký tự",
            "wrongCode": "\\( x_10 + 2^n+1 \\)",
            "rightCode": "\\( x_{10} + 2^{n+1} \\)",
            "why": "Toán tử _ và ^ chỉ áp dụng cho ĐÚNG MỘT ký tự hoặc một nhóm {...} ngay liền sau nó."
          },
          {
            "mistake": "Dùng môi trường equation* hoặc align mà quên nạp \\usepackage{amsmath}",
            "wrongCode": "\\documentclass{article}\n\\begin{document}\n\\begin{equation*} E = mc^2 \\end{equation*}\n\\end{document}",
            "rightCode": "\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\n\\begin{equation*} E = mc^2 \\end{equation*}\n\\end{document}",
            "why": "Lớp article cơ bản chỉ có sẵn equation (có số) và \\[...\\]; còn equation*, align, align* thuộc gói amsmath."
          },
          {
            "mistake": "Gõ trực tiếp chữ sin(x), log(x) không có dấu \\ trong chế độ toán",
            "wrongCode": "\\( sin(x) + cos(x) \\)",
            "rightCode": "\\( \\sin(x) + \\cos(x) \\)",
            "why": "Không có dấu \\, LaTeX hiểu s-i-n là tích của 3 biến s * i * n và in nghiêng dính sát nhau sai quy chuẩn toán học."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t7-ex1",
            "type": "mcq",
            "question": "Biểu thức LaTeX nào sau đây hiển thị chính xác công thức phân số có tử số là a + b và mẫu số là căn bậc hai của x_{12}?",
            "code": "",
            "options": [
              "\\frac{a+b}{\\sqrt{x_12}}",
              "\\frac{a+b}{\\sqrt{x_{12}}}",
              "\\frac(a+b)(\\sqrt(x_{12}))",
              "(a+b) / \\sqrt{x_12}"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Lệnh phân số dùng hai cặp ngoặc nhọn \\frac{tử}{mẫu}, không dùng ngoặc tròn.",
              "Gợi ý 2: Chỉ số dưới '12' gồm 2 ký tự nên bắt buộc phải bọc trong ngoặc nhọn."
            ],
            "explanation": "\\frac{a+b}{\\sqrt{x_{12}}} dùng đúng ngoặc nhọn cho \\frac, \\sqrt và gom nhóm chỉ số hai chữ số {12}."
          },
          {
            "id": "lec6-t7-ex2",
            "type": "mcq",
            "question": "Sự khác biệt giữa \\[ E = mc^2 \\] và \\begin{equation} E = mc^2 \\end{equation} là gì?",
            "code": "",
            "options": [
              "\\[ ... \\] là inline math nằm chung dòng văn bản, còn equation tách dòng riêng",
              "Cả hai đều tách dòng riêng (display math), nhưng equation tự động đánh số thứ tự phương trình còn \\[ ... \\] thì không",
              "\\[ ... \\] bắt buộc phải khai báo gói graphicx mới chạy được",
              "equation in chữ nhỏ hơn \\[ ... \\]"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Inline math là \\( ... \\) chứ không phải \\[ ... \\].",
              "Gợi ý 2: Xem bảng so sánh trang 5–6 của Study Guide về Numbered display và Unnumbered display."
            ],
            "explanation": "\\[ ... \\] tạo công thức display không đánh số, còn \\begin{equation}...\\end{equation} tạo công thức display có đánh số tự động."
          }
        ]
      },
      {
        "id": "lec6-t8",
        "title": "8. Ngoặc Co giãn Động (\\left...\\right) & Chỉnh Kích thước Ngoặc Thủ công",
        "theoryHtml": "\n        <h4>8.1. Ngoặc tự động co giãn theo chiều cao biểu thức (<code>\\left</code> &amp; <code>\\right</code>)</h4>\n        <ul>\n          <li>Khi bọc phân số hoặc tích phân cao bằng ngoặc thường <code>( ... )</code>, dấu ngoặc sẽ bị lùn hơn phân số rất xấu. Dùng <code>\\left( ... \\right)</code>, <code>\\left[ ... \\right]</code> hoặc <code>\\left\\{ ... \\right\\}</code> để ngoặc tự phóng to vừa khít biểu thức bên trong.</li>\n          <li><strong>Hai quy tắc bắt buộc (Slide 81–83 USTH — bẫy điểm 8–10!):</strong>\n            <ol>\n              <li>Mọi lệnh <code>\\left</code> <strong>phải đi kèm đúng một lệnh <code>\\right</code> đóng lại</strong> (hai bên không bắt buộc cùng loại ngoặc, ví dụ <code>\\left[ 0, 1 \\right)</code> hoàn toàn hợp lệ!).</li>\n              <li>Trong môi trường nhiều dòng như <code>align</code>, <code>align*</code>, <code>aligned</code>: cặp <code>\\left</code> và <code>\\right</code> <strong>phải cân bằng trên CÙNG MỘT DÒNG và CÙNG MỘT PHÍA của dấu căn lề <code>&amp;</code></strong>! Nếu công thức ngắt xuống dòng thứ 2, phải đóng tạm cuối dòng 1 bằng ngoặc giả vô hình <code>\\right.</code> và mở lại đầu dòng 2 bằng <code>\\left.</code>!</li>\n            </ol>\n          </li>\n        </ul>\n        <h4>8.2. Chỉnh kích thước ngoặc thủ công (Manual sizing)</h4>\n        <p>Khi muốn tự chọn cỡ ngoặc (hoặc biểu thức ngắt nhiều dòng không tiện dùng <code>\\left...\\right</code>), LaTeX cung cấp 4 nấc tăng dần từ nhỏ đến lớn:</p>\n        <ul>\n          <li>Mở ngoặc trái: <code>\\bigl</code> &lt; <code>\\Bigl</code> &lt; <code>\\biggl</code> &lt; <code>\\Biggl</code></li>\n          <li>Đóng ngoặc phải: <code>\\bigr</code> &lt; <code>\\Bigr</code> &lt; <code>\\biggr</code> &lt; <code>\\Biggr</code></li>\n          <li>Áp dụng được cho <code>( )</code>, <code>[ ]</code>, <code>\\{ \\}</code>, ngoặc góc <code>\\langle</code> <code>\\rangle</code>, vạch đứng <code>|</code>, <code>\\|</code>, trần <code>\\lceil</code> <code>\\rceil</code>. Các lệnh thủ công này không bắt buộc phải đối xứng kích thước (ví dụ <code>\\Biggl\\langle 3x+7 \\biggr\\rangle</code> vẫn biên dịch bình thường).</li>\n        </ul>\n      ",
        "tutorTip": "Thấy align* nhiều dòng mà đề bài mở \\left( ở dòng 1 rồi đóng \\right) ở dòng 2 -> Kết luận ngay: LỖI BIÊN DỊCH! Phải cứu bằng cặp ngoặc vô hình \\right. (cuối dòng 1) và \\left. (đầu dòng 2).",
        "examples": [
          {
            "title": "Sửa lỗi \\left...\\right vắt qua hai dòng trong môi trường align*",
            "language": "latex",
            "code": "\\begin{align*}\n  y = 1 + & \\left( \\frac{1}{x} + \\frac{1}{x^2} + \\ldots \\right. \\\\\n          & \\left. \\quad + \\frac{1}{x^{n-1}} + \\frac{1}{x^n} \\right)\n\\end{align*}",
            "predictionPrompt": "Trong đoạn code trên, \\right. ở cuối dòng 1 và \\left. ở đầu dòng 2 có in dấu chấm nào ra màn hình không?",
            "expectedOutput": "KHÔNG in dấu chấm nào! Dấu chấm sau \\right và \\left chỉ báo hiệu 'đóng/mở ngoặc rỗng vô hình' để mỗi dòng và mỗi phía sau dấu & đều cân bằng cặp \\left - \\right.",
            "stepByStep": [
              "Bước 1: Ở dòng 1, sau dấu & có \\left( nên trước khi xuống dòng \\\\ phải đóng lại bằng \\right. (vô hình).",
              "Bước 2: Ở dòng 2, sau dấu & kết thúc bằng \\right) nên phía trước nó phải có \\left. (vô hình) tương ứng.",
              "Bước 3: Nếu thiếu \\right. và \\left. (như ví dụ lỗi ở Slide 83), LaTeX sẽ báo lỗi Extra }, or forgotten \\right."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên dấu gạch chéo ngược \\ trước chữ right",
            "wrongCode": "\\[ F = G \\left( \\frac{m_1 m_2}{r^2} right) \\]",
            "rightCode": "\\[ F = G \\left( \\frac{m_1 m_2}{r^2} \\right) \\]",
            "why": "Viết thiếu dấu \\ ở right) khiến LaTeX hiểu là các biến r*i*g*h*t rồi thiếu lệnh đóng cho \\left(, gây lỗi biên dịch ngay lập tức!"
          },
          {
            "mistake": "Đặt \\left( bên trái dấu & và \\right) bên phải dấu & trong align",
            "wrongCode": "\\begin{align*} \\left( a + b &= c + d \\right) \\end{align*}",
            "rightCode": "\\begin{align*} \\left( a + b \\right. &= \\left. c + d \\right) \\end{align*}",
            "why": "Mỗi ô ngăn cách bởi & trong align là một nhóm toán độc lập, nên \\left và \\right không thể vượt qua ranh giới dấu &."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t8-ex1",
            "type": "mcq",
            "question": "Đoạn mã LaTeX nào sau đây sẽ GÂY LỖI khi biên dịch với gói amsmath?",
            "code": "",
            "options": [
              "\\[ F = G\\left(\\frac{m_1 m_2}{r^2}\\right) \\]",
              "\\[ \\Biggl\\langle 3x + 7 \\biggr\\rangle \\]",
              "\\begin{align*} y &= \\left( \\frac{1}{x} + 1 \\\\ &+ \\frac{1}{x^2} \\right) \\end{align*}",
              "\\[ A = \\left\\{ x \\in R \\mid x > 0 \\right\\} \\]"
            ],
            "correctIndex": 2,
            "hints": [
              "Gợi ý 1: Kiểm tra quy tắc cân bằng của \\left và \\right trong môi trường nhiều dòng align*.",
              "Gợi ý 2: Cặp \\left( và \\right) có được phép nằm ở hai dòng khác nhau mà không có \\right. / \\left. không?"
            ],
            "explanation": "Trong align*, \\left( ở dòng 1 nhưng \\right) ở dòng 2 không cân bằng trên từng dòng nên biên dịch thất bại (cần dùng \\right. ở dòng 1 và \\left. ở dòng 2)."
          },
          {
            "id": "lec6-t8-ex2",
            "type": "mcq",
            "question": "Sắp xếp 4 lệnh chỉnh cỡ ngoặc mở bên trái của LaTeX theo thứ tự kích thước TĂNG DẦN từ nhỏ nhất đến lớn nhất:",
            "code": "",
            "options": [
              "\\bigl, \\biggl, \\Bigl, \\Biggl",
              "\\bigl, \\Bigl, \\biggl, \\Biggl",
              "\\Bigl, \\bigl, \\Biggl, \\biggl",
              "\\biggl, \\bigl, \\Bigl, \\Biggl"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Chữ 'big' (1 chữ g) nhỏ hơn 'bigg' (2 chữ g).",
              "Gợi ý 2: Ở mỗi cấp số lượng chữ g, bản viết thường nhỏ hơn bản viết hoa chữ B."
            ],
            "explanation": "Thứ tự chuẩn trong bảng tham chiếu (Slide 85) từ nhỏ đến lớn là: \\bigl < \\Bigl < \\biggl < \\Biggl."
          }
        ]
      },
      {
        "id": "lec6-t9",
        "title": "9. Đoạn văn, Ngắt dòng, Tóm tắt (abstract) & Phân cấp Đề mục",
        "theoryHtml": "\n        <h4>9.1. Đoạn văn mới (Blank line) vs Ngắt dòng thủ công (<code>\\\\</code>, <code>\\newline</code>)</h4>\n        <ul>\n          <li><strong>Tạo đoạn văn mới (New paragraph):</strong> Nhấn Enter hai lần để chừa <strong>một dòng trống</strong> (<em>blank line</em>) trong mã nguồn. Chỉ xuống dòng đơn 1 lần trong file <code>.tex</code> chỉ được LaTeX coi như một dấu cách!</li>\n          <li><strong>Thụt đầu dòng tự động:</strong> LaTeX tự động thụt lề dòng đầu tiên của các đoạn văn — <strong>ngoại trừ đoạn văn nằm ngay sát bên dưới tiêu đề mục</strong> (như <code>\\section</code>, <code>\\subsection</code>).</li>\n          <li><strong>Ngắt dòng trong cùng đoạn:</strong> Dùng <code>\\\\</code> hoặc <code>\\newline</code> để ép xuống dòng mới nhưng <strong>vẫn thuộc cùng đoạn văn hiện tại</strong> (không thụt lề dòng mới). Không dùng <code>\\\\</code> tràn lan để chia đoạn!</li>\n        </ul>\n        <h4>9.2. Môi trường tóm tắt <code>abstract</code> &amp; Hệ thống đề mục phân cấp</h4>\n        <ul>\n          <li><code>\\begin{abstract} ... \\end{abstract}</code>: Tạo khối tóm tắt bài báo khoa học (có trong <code>article</code>, <code>report</code>).</li>\n          <li><strong>Thứ bậc đề mục từ lớn đến nhỏ:</strong>\n            <code>\\part{...}</code> \\(\\rightarrow\\) <code>\\chapter{...}</code> \\(\\rightarrow\\) <code>\\section{...}</code> \\(\\rightarrow\\) <code>\\subsection{...}</code> \\(\\rightarrow\\) <code>\\subsubsection{...}</code> \\(\\rightarrow\\) <code>\\paragraph{...}</code> \\(\\rightarrow\\) <code>\\subparagraph{...}</code>.</li>\n          <li><strong>Hai quy tắc cực kỳ quan trọng khi thi:</strong>\n            <ol>\n              <li>Lệnh <code>\\part</code> và đặc biệt là <strong><code>\\chapter{...}</code> CHỈ hoạt động trong lớp <code>report</code> và <code>book</code></strong>, <strong>KHÔNG tồn tại trong lớp <code>article</code></strong> (và <code>letter</code> không hỗ trợ lệnh chia mục nào!).</li>\n              <li><strong>Dạng có dấu sao (Starred form):</strong> Ví dụ <code>\\section*{Acknowledgements}</code> tạo tiêu đề mục <strong>không đánh số thứ tự</strong> và <strong>mặc định không đưa vào mục lục tự động</strong> <code>\\tableofcontents</code>.</li>\n            </ol>\n          </li>\n        </ul>\n      ",
        "tutorTip": "Hai cái bẫy kinh điển ở mục này: (1) Nhấn Enter 1 lần KHÔNG tạo đoạn văn mới (phải có dòng trống!); (2) Dùng \\chapter trong \\documentclass{article} sẽ báo lỗi ngay vì article chỉ bắt đầu từ \\section!",
        "examples": [
          {
            "title": "Phân biệt dòng trống tạo đoạn mới, ngắt dòng \\\\ và mục không đánh số \\section*",
            "language": "latex",
            "code": "\\documentclass{article}\n\\begin{document}\n\\begin{abstract}\nShort summary of our experiment.\n\\end{abstract}\n\n\\section{Introduction}\nFirst line of paragraph one.\nStill paragraph one!\n\nSecond paragraph (blank line above, so indented).\nLine A\\\\Line B in the same second paragraph.\n\n\\section*{Acknowledgements}\nUnnumbered heading excluded from TOC.\n\\end{document}",
            "predictionPrompt": "Đoạn văn trên tạo ra mấy đoạn văn bên dưới mục Introduction, và tiêu đề Acknowledgements có số '2' đứng trước không?",
            "expectedOutput": "Dưới '1 Introduction' có 2 đoạn văn: câu 'First line...' và 'Still paragraph one!' nối liền trên cùng đoạn 1; sau dòng trống là đoạn 2 (có thụt đầu dòng), trong đó 'Line B' xuống dòng ngay dưới 'Line A' mà không thụt lề. 'Acknowledgements' in đậm cỡ lớn nhưng KHÔNG có số '2' phía trước.",
            "stepByStep": [
              "Bước 1: Giữa 'First line...' và 'Still paragraph one!' chỉ có 1 lần xuống dòng, không có dòng trống -> gộp chung thành 1 đoạn.",
              "Bước 2: Dòng trống phía trên 'Second paragraph' tạo đoạn văn thứ hai (tự thụt đầu dòng).",
              "Bước 3: \\\\ giữa Line A và Line B chỉ ngắt dòng cục bộ trong đoạn 2.",
              "Bước 4: \\section* bỏ đánh số và loại khỏi \\tableofcontents mặc định."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Dùng lệnh \\chapter{...} bên trong \\documentclass{article}",
            "wrongCode": "\\documentclass{article}\n\\begin{document}\n\\chapter{Introduction}\n\\end{document}",
            "rightCode": "\\documentclass{report} % hoac book; neu giu article thi dung \\section\n\\begin{document}\n\\chapter{Introduction}\n\\end{document}",
            "why": "Lớp article dành cho bài báo ngắn nên không định nghĩa lệnh \\chapter (báo lỗi Undefined control sequence)."
          },
          {
            "mistake": "Tưởng rằng nhấn Enter 1 lần trong file .tex sẽ xuống dòng mới trong file PDF",
            "wrongCode": "Line one\nLine two",
            "rightCode": "Paragraph one\n\nParagraph two",
            "why": "Một lần xuống dòng đơn chỉ tương đương một dấu cách trắng trong PDF; muốn sang đoạn mới phải chừa ít nhất một dòng trống."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t9-ex1",
            "type": "mcq",
            "question": "Chuyện gì xảy ra khi bạn sử dụng lệnh \\chapter{Literature Review} trong một tài liệu khai báo \\documentclass{article}?",
            "code": "",
            "options": [
              "LaTeX tự động chuyển \\chapter thành \\section và đánh số 1",
              "Báo lỗi vì lớp article không hỗ trợ lệnh cấp chương (\\chapter chỉ hỗ trợ trong report hoặc book)",
              "Tạo ra một trang bìa mới in chữ Literature Review căn giữa",
              "Vẫn chạy bình thường nếu thêm dấu sao \\chapter*{...}"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Xem hộp lưu ý 'Class matters' ở cuối trang 7 của Study Guide.",
              "Gợi ý 2: Các lớp nào mới có cấp độ chương (chapter)?"
            ],
            "explanation": "Lớp article không hỗ trợ lệnh \\chapter; khi cần chia chương, bạn phải chọn lớp report hoặc book."
          },
          {
            "id": "lec6-t9-ex2",
            "type": "mcq",
            "question": "Lệnh \\section*{References} khác với \\section{References} ở điểm nào?",
            "code": "",
            "options": [
              "Tiêu đề được in nghiêng thay vì in đậm",
              "Tiêu đề không được đánh số thứ tự và mặc định không xuất hiện trong \\tableofcontents",
              "Tiêu đề chỉ hiển thị trong phần Preamble",
              "Tự động xóa khoảng trắng của tất cả đoạn văn bên dưới"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Nhớ lại ý nghĩa của hậu tố dấu sao * (như trong equation* và section*).",
              "Gợi ý 2: Dấu * luôn tắt việc đánh số tự động."
            ],
            "explanation": "Dạng có dấu sao (\\section*{...}) tạo tiêu đề không đánh số và mặc định không được đưa vào mục lục tự động."
          }
        ]
      },
      {
        "id": "lec6-t10",
        "title": "10. Tạo Bảng (tabular & table), Mục lục & Quy trình Overleaf",
        "theoryHtml": "\n        <h4>10.1. Cú pháp tạo bảng với <code>tabular</code></h4>\n        <pre><code>\\begin{table}[h!]\n  \\centering\n  \\begin{tabular}{|l|c|r|}\n    \\hline\n    Name &amp; Subject &amp; Mark \\\\\n    \\hline\n    An &amp; ICT &amp; 8 \\\\\n    Binh &amp; Math &amp; 9 \\\\\n    \\hline\n  \\end{tabular}\n  \\caption{Student marks.}\n  \\label{tab:marks}\n\\end{table}</code></pre>\n        <ul>\n          <li><strong>Khai báo cột <code>{|l|c|r|}</code>:</strong> <code>l</code> căn trái (<em>left</em>), <code>c</code> căn giữa (<em>center</em>), <code>r</code> căn phải (<em>right</em>); ký tự <code>|</code> vẽ đường kẻ dọc đơn, <code>||</code> vẽ đường kẻ dọc đôi.</li>\n          <li><strong>Bên trong bảng:</strong> <code>&amp;</code> tách các ô trên cùng hàng; <code>\\\\</code> kết thúc hàng (có thể thêm khoảng đệm dọc như <code>\\\\ [0.5ex]</code> hoặc <code>\\\\ [1ex]</code>); <code>\\hline</code> vẽ đường kẻ ngang (<code>\\hline \\hline</code> vẽ đường đôi).</li>\n          <li><strong>Phân biệt <code>tabular</code> và <code>table</code>:</strong> <code>tabular</code> vẽ lưới ô thực sự, còn <code>table</code> là khung trôi (<em>float wrapper</em>, tương tự <code>figure</code>) bao ngoài <code>tabular</code> khi bạn cần gắn <code>\\caption{...}</code> và <code>\\label{tab:...}</code> để tham chiếu bằng <code>Table~\\ref{tab:...}</code>!</li>\n        </ul>\n        <h4>10.2. Mục lục tự động (<code>\\tableofcontents</code>) &amp; Quy trình Overleaf</h4>\n        <ul>\n          <li>Đặt <code>\\tableofcontents</code> trong Body tại nơi muốn in danh sách mục lục. Mục lục được tổng hợp từ các lệnh tiêu đề có đánh số (<code>\\chapter</code>, <code>\\section</code>, <code>\\subsection</code>...).</li>\n          <li><strong>Lưu ý quan trọng:</strong> Sau khi thêm/sửa đề mục hoặc nhãn <code>\\label</code>, cần <strong>Recompile lại (biên dịch 2 lần)</strong> để LaTeX đọc file phụ và cập nhật đúng số mục lục cũng như số tham chiếu.</li>\n          <li><strong>Quy trình chuẩn trên Overleaf (<code>overleaf.com</code>):</strong> Tạo tài khoản / Đăng nhập \\(\\rightarrow\\) <em>New Project</em> (<em>Blank Project</em> hoặc <em>Example Project</em>) \\(\\rightarrow\\) soạn file <code>.tex</code> (có thể chuyển qua lại giữa <em>Code Editor</em> và <em>Visual Editor</em>), tải ảnh lên \\(\\rightarrow\\) bấm <strong>Recompile</strong> (hoặc bật <em>Auto Compile: On</em>) \\(\\rightarrow\\) xem trước PDF bên phải, sửa lỗi \\(\\rightarrow\\) tải file PDF hoàn thiện về máy.</li>\n        </ul>\n      ",
        "tutorTip": "Đếm số cột bảng cực dễ khi đọc đề: đếm tổng số chữ cái l, c, r trong ngoặc nhọn! Ví dụ {||c c c c||} có 4 chữ c -> bảng có 4 cột (mỗi hàng có đúng 3 dấu &), hai biên ngoài kẻ vạch đôi ||, ở giữa các cột không có vạch dọc!",
        "examples": [
          {
            "title": "Đọc hiểu bảng có đường viền đôi từ Slide 58 USTH",
            "language": "latex",
            "code": "\\begin{tabular}{||c c c c||}\n  \\hline\n  Col1 & Col2 & Col3 & Col4 \\\\ [0.5ex]\n  \\hline\\hline\n  1 & 6 & 87837 & 787 \\\\\n  \\hline\n\\end{tabular}",
            "predictionPrompt": "Bảng trên có mấy cột, giữa cột 1 và cột 2 có đường kẻ dọc không, và [0.5ex] có tác dụng gì?",
            "expectedOutput": "Bảng có 4 cột căn giữa. Chỉ có vạch kẻ dọc đôi ở mép trái ngoài cùng và mép phải ngoài cùng (giữa các cột bên trong KHÔNG có vạch dọc). Dưới hàng tiêu đề có đường ngang đôi \\hline\\hline và thêm khoảng đệm cao 0.5ex.",
            "stepByStep": [
              "Bước 1: {||c c c c||} có 4 chữ 'c' -> 4 cột đều căn giữa.",
              "Bước 2: Giữa các chữ 'c' chỉ có khoảng trắng, không có dấu '|' -> không vẽ đường dọc ngăn giữa các cột.",
              "Bước 3: \\\\ [0.5ex] kết thúc hàng và cộng thêm khoảng cách dọc 0.5ex trước đường kẻ đôi \\hline\\hline."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Số dấu & trên một hàng bằng đúng số cột thay vì (số cột - 1)",
            "wrongCode": "\\begin{tabular}{|l|c|r|}\nName & Subject & Mark & \\\\\n\\end{tabular}",
            "rightCode": "\\begin{tabular}{|l|c|r|}\nName & Subject & Mark \\\\\n\\end{tabular}",
            "why": "3 cột chỉ cần 2 dấu & ngăn cách ở giữa; thừa 1 dấu & tức là bạn đang đòi sang cột thứ 4 khiến LaTeX báo lỗi Extra alignment tab has been changed to \\cr."
          },
          {
            "mistake": "Đặt \\caption trực tiếp bên trong hoặc ngay cạnh tabular mà thiếu môi trường table",
            "wrongCode": "\\begin{tabular}{|c|c|}\nA & B \\\\\n\\end{tabular}\n\\caption{My table}",
            "rightCode": "\\begin{table}[h!]\n\\begin{tabular}{|c|c|}\nA & B \\\\\n\\end{tabular}\n\\caption{My table}\n\\label{tab:my}\n\\end{table}",
            "why": "Lệnh \\caption chỉ hợp lệ bên trong các môi trường float như figure hoặc table (Error: \\caption outside float)."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t10-ex1",
            "type": "mcq",
            "question": "Khai báo \\begin{tabular}{|l|c|r|} tạo ra bảng có cấu trúc cột như thế nào?",
            "code": "",
            "options": [
              "3 hàng: hàng trên căn trái, hàng giữa căn giữa, hàng dưới căn phải",
              "3 cột có vạch kẻ dọc ngăn cách: cột 1 căn trái, cột 2 căn giữa, cột 3 căn phải",
              "3 cột đều căn giữa, có đường kẻ ngang ở trên, giữa và dưới",
              "4 cột căn trái vì có 4 ký tự gạch đứng |"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: l, c, r mô tả căn lề cho từng CỘT chứ không phải từng hàng.",
              "Gợi ý 2: l = left, c = center, r = right, còn | là đường kẻ dọc."
            ],
            "explanation": "{|l|c|r|} định nghĩa 3 cột lần lượt căn trái, căn giữa, căn phải và có các đường kẻ dọc | bao quanh."
          },
          {
            "id": "lec6-t10-ex2",
            "type": "fill",
            "question": "Điền tên lệnh LaTeX (bắt đầu bằng \\) dùng để tự động sinh danh sách Mục lục từ các tiêu đề mục trong tài liệu:",
            "code": "",
            "acceptedAnswers": [
              "\\tableofcontents",
              "\\tableofcontents{}"
            ],
            "hints": [
              "Gợi ý 1: Dịch sát cụm từ tiếng Anh 'table of contents' viết liền không dấu cách.",
              "Gợi ý 2: Đặt ngay sau \\maketitle trong phần Body."
            ],
            "explanation": "Lệnh \\tableofcontents tự động quét các tiêu đề mục có đánh số để tạo mục lục (nhớ biên dịch lại khi thay đổi tiêu đề)."
          }
        ]
      }
    ]
  },
  {
    "id": "lec7",
    "number": 7,
    "title": "Lecture 7: Python Fundamentals",
    "viTitle": "Bài 7: Nền tảng Ngôn ngữ Python",
    "summary": "Làm chủ nền tảng Python 3 từ cơ chế thông dịch, Google Colab, quy tắc thụt lề khối lệnh, hàm print(), biến & phạm vi global/local, 8 nhóm kiểu dữ liệu dựng sẵn, ép kiểu số (int/float/complex), đến cắt chuỗi âm, phương thức chuỗi bất biến, f-string và ký tự thoát.",
    "examWeight": "25%",
    "checklist": [
      "Giải thích được vai trò quyết định của thụt lề (indentation) trong Python và khi nào xảy ra IndentationError.",
      "Phân biệt rạch ròi toán tử gán (=) với toán tử so sánh bằng (==), cũng như nối chuỗi (+) với truyền nhiều đối số bằng dấu phẩy trong print().",
      "Thuộc lòng 5 quy tắc đặt tên biến hợp lệ, tính phân biệt hoa/thường và sự khác biệt giữa biến local với từ khóa global.",
      "Nhận diện ngay 8 nhóm kiểu dữ liệu dựng sẵn (str, int, float, complex, list, tuple, range, dict, set, bool, bytes, NoneType) qua hàm type().",
      "Phân biệt ép kiểu cắt phần thập phân int(2.8) -> 2 với làm tròn round(2.8) -> 3, nhớ số phức dùng j và không thể ép sang int/float.",
      "Dự đoán chính xác kết quả đánh chỉ mục dương/âm và cắt chuỗi string[start:stop] (bao gồm start, loại trừ stop).",
      "Hiểu tính bất biến (immutable) của chuỗi và phân biệt cặp phương thức dễ nhầm như find() (trả về -1) với index() (báo lỗi).",
      "Sử dụng thành thạo f-string (kèm định dạng :.2f, biểu thức toán) và các ký tự thoát \\n, \\t, \\\", \\\\."
    ],
    "topics": [
      {
        "id": "lec7-t1",
        "title": "1. Tổng quan Python 3, Trình thông dịch & Google Colaboratory",
        "theoryHtml": "\n        <h4>1.1. Lịch sử, đặc trưng và ứng dụng của Python</h4>\n        <ul>\n          <li><strong> Nguồn gốc:</strong> Python được tạo bởi <strong>Guido van Rossum</strong> và phát hành lần đầu năm <strong>1991</strong>. Môn học ICT1.001 sử dụng phiên bản <strong>Python 3</strong>.</li>\n          <li><strong>Ứng dụng chính:</strong> Phát triển web phía máy chủ (<em>server-side web development</em>), phát triển phần mềm, toán học &amp; dữ liệu lớn (<em>big data / data science</em>), tự động hóa &amp; kịch bản hệ thống (<em>system scripting</em>).</li>\n          <li><strong>Ưu điểm nổi bật:</strong> Đa nền tảng (Windows, macOS, Linux, Raspberry Pi), cú pháp sáng sủa gần với tiếng Anh giúp viết ít dòng lệnh hơn, hỗ trợ cả 3 mô hình lập trình: <strong>thủ tục</strong> (<em>procedural</em>), <strong>hướng đối tượng</strong> (<em>object-oriented</em>) và <strong>hàm</strong> (<em>functional</em>).</li>\n        </ul>\n        <h4>1.2. Cơ chế thông dịch (Interpreter) và môi trường thực thi</h4>\n        <ul>\n          <li>Python chạy trên <strong>hệ thống thông dịch (<em>interpreter system</em>)</strong>: mã nguồn được đọc và thực thi ngay sau khi viết mà không cần bước biên dịch tách rời như C/Java, giúp thử nghiệm ý tưởng (<em>rapid prototyping</em>) cực nhanh.</li>\n          <li><strong>Các cách chạy code Python:</strong>\n            <ol>\n              <li>Viết file <code>.py</code> trong trình soạn thảo hoặc IDE (Thonny, PyCharm, NetBeans, Eclipse) rồi chạy bằng lệnh <code>python hello.py</code> (hoặc <code>py</code> trên Windows).</li>\n              <li>Chạy trực tiếp trên dòng lệnh tương tác (<em>Python Command Line</em> <code>&gt;&gt;&gt;</code>) để thử nhanh vài dòng code; kiểm tra phiên bản bằng <code>python --version</code> hoặc trong code bằng <code>import sys; print(sys.version)</code>.</li>\n              <li><strong>Google Colaboratory (Colab):</strong> Môi trường sổ tay trực tuyến trên trình duyệt chia thành các ô (<em>cells</em>) — không cần cài đặt (<em>zero configuration</em>), miễn phí GPU và dễ chia sẻ bài tập.</li>\n            </ol>\n          </li>\n        </ul>\n      ",
        "tutorTip": "Điểm cần nhớ về Google Colab khi làm bài: các biến đã chạy ở ô (cell) phía trên vẫn còn lưu trong bộ nhớ cho các ô phía dưới dùng tiếp, miễn là runtime chưa bị reset!",
        "examples": [
          {
            "title": "Kiểm tra phiên bản hệ thống Python trong Google Colab",
            "language": "python",
            "code": "import sys\nprint(\"Hello, World!\")\nprint(sys.version)",
            "predictionPrompt": "Lệnh sys.version thuộc thư viện nào và vì sao cần dòng import sys ở đầu?",
            "expectedOutput": "Dòng 1 in ra: Hello, World!\nDòng 2 in chuỗi thông tin phiên bản Python 3 hiện hành (ví dụ: 3.13.15 ...).",
            "stepByStep": [
              "Bước 1: sys là mô-đun dựng sẵn quản lý thông tin hệ thống thông dịch nên cần import sys trước khi gọi.",
              "Bước 2: print(\"Hello, World!\") xuất văn bản chuẩn ra màn hình.",
              "Bước 3: sys.version là thuộc tính chuỗi lưu phiên bản trình thông dịch Python (lưu ý không có dấu ngoặc tròn ()!)."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Gọi sys.version() như một hàm thay vì thuộc tính",
            "wrongCode": "import sys\nprint(sys.version())",
            "rightCode": "import sys\nprint(sys.version)",
            "why": "sys.version là một chuỗi (str), nếu thêm () Python sẽ báo TypeError: 'str' object is not callable."
          },
          {
            "mistake": "Quên chạy lại cell khai báo biến phía trên sau khi khởi động lại Google Colab",
            "wrongCode": "# Mở lại Colab hôm sau và bấm chạy ngay cell số 5 dùng biến x của cell 1",
            "rightCode": "# Chạy tuần tự từ cell 1 xuống (hoặc Runtime -> Run all) sau khi kết nối lại",
            "why": "Khi runtime của Colab ngắt kết nối hoặc reset, toàn bộ biến trong RAM bị xóa nên chạy ngang từ giữa sẽ gặp NameError."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t1-ex1",
            "type": "mcq",
            "question": "Ai là tác giả sáng lập ngôn ngữ Python (năm 1991) và cơ chế chạy mặc định của Python là gì?",
            "code": "",
            "options": [
              "Donald Knuth — hệ thống sắp chữ (typesetting)",
              "Guido van Rossum — hệ thống thông dịch (interpreter system)",
              "Leslie Lamport — trình biên dịch tĩnh sang mã máy",
              "Travis Oliphant — chỉ chạy được duy nhất trong trình duyệt web"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Donald Knuth và Leslie Lamport là tác giả của TeX/LaTeX ở Bài 6.",
              "Gợi ý 2: Python thực thi lệnh trực tiếp qua trình thông dịch (interpreter)."
            ],
            "explanation": "Python do Guido van Rossum tạo ra năm 1991 và chạy trên hệ thống thông dịch (interpreter system)."
          },
          {
            "id": "lec7-t1-ex2",
            "type": "fill",
            "question": "Để kiểm tra phiên bản Python từ cửa sổ dòng lệnh (Command Line / Terminal), ta gõ lệnh: python ________",
            "code": "",
            "acceptedAnswers": [
              "--version",
              "-V"
            ],
            "hints": [
              "Gợi ý 1: Cờ này bắt đầu bằng hai dấu gạch ngang --.",
              "Gợi ý 2: Từ tiếng Anh nghĩa là 'phiên bản'."
            ],
            "explanation": "Lệnh chuẩn trong tài liệu bài giảng trang 3 là python --version."
          }
        ]
      },
      {
        "id": "lec7-t2",
        "title": "2. Cú pháp, Câu lệnh (Statements) & Quy tắc Thụt lề (Indentation)",
        "theoryHtml": "\n        <h4>2.1. Câu lệnh (Statements) và thứ tự thực thi</h4>\n        <ul>\n          <li>Mỗi chỉ thị mà trình thông dịch Python thực thi được gọi là một <strong>statement</strong>. Mặc định, Python đọc và chạy từng câu lệnh <strong>từ trên xuống dưới</strong> theo đúng thứ tự viết.</li>\n          <li>Khác với C hay Java, Python kết thúc câu lệnh bằng <strong>xuống dòng mới</strong>, không cần dấu chấm phẩy <code>;</code>.</li>\n          <li><strong>Quy tắc dấu <code>;</code>:</strong> Dấu <code>;</code> là tùy chọn (hiếm dùng) khi muốn ghép nhiều lệnh trên cùng 1 dòng (ví dụ <code>print(\"A\"); print(\"B\")</code>). Tuy nhiên, nếu đặt 2 lệnh trên cùng 1 dòng mà <strong>không có dấu <code>;</code> ngăn cách</strong> \\(\\rightarrow\\) báo lỗi ngay <strong><code>SyntaxError: invalid syntax</code></strong>!</li>\n        </ul>\n        <h4>2.2. Thụt lề (Indentation) — Luật sống còn trong phòng thi!</h4>\n        <ul>\n          <li>Trong khi nhiều ngôn ngữ dùng ngoặc nhọn <code>{ }</code> để mở khối lệnh, Python dùng <strong>khoảng trắng đầu dòng (<em>indentation</em>) để xác định phạm vi khối lệnh (<em>code block / scope</em>)</strong> của <code>if</code>, vòng lặp, hàm và lớp.</li>\n          <li>Số khoảng trắng tối thiểu là <strong>1</strong> (chuẩn thông dụng nhất là <strong>4 spaces</strong>).</li>\n          <li><strong>Hai trường hợp gây lỗi <code>IndentationError</code> bắt buộc nhớ:</strong>\n            <ol>\n              <li>Bỏ quên thụt lề ngay sau dòng có dấu hai chấm <code>:</code> (như <code>if 5 &gt; 2:</code>) \\(\\rightarrow\\) <code>IndentationError: expected an indented block</code>.</li>\n              <li>Các dòng lệnh nằm trong <strong>cùng một khối</strong> nhưng thụt số khoảng trắng lệch nhau (dòng trên thụt 2 cách, dòng dưới thụt 4 cách) \\(\\rightarrow\\) <code>IndentationError: unexpected indent</code>.</li>\n            </ol>\n          </li>\n        </ul>\n      ",
        "tutorTip": "Khi làm bài dự đoán kết quả (trace code), hãy dùng mắt kẻ một đường thẳng đứng từ đầu dòng xuống: lệnh nào thụt vào trong mới thuộc if/vòng lặp, lệnh nào thẳng lề ngoài sẽ LUÔN chạy bất chấp điều kiện đúng hay sai!",
        "examples": [
          {
            "title": "Thụt lề làm thay đổi hoàn toàn kết quả chạy chương trình",
            "language": "python",
            "code": "x = 1\nif x > 5:\n    print(\"Inside if\")\nprint(\"Outside if\")",
            "predictionPrompt": "Với x = 1 (điều kiện x > 5 bị Sai), màn hình có in ra dòng nào không?",
            "expectedOutput": "Outside if",
            "stepByStep": [
              "Bước 1: x được gán bằng 1. Kiểm tra x > 5 (1 > 5) cho kết quả False.",
              "Bước 2: Dòng print(\"Inside if\") có thụt lề nên thuộc khối if -> bị bỏ qua hoàn toàn.",
              "Bước 3: Dòng print(\"Outside if\") sát lề trái (không thụt lề) nên nằm NGOÀI khối if -> vẫn thực thi bình thường và in ra 'Outside if'!"
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Thụt lề không đồng nhất giữa các câu lệnh trong cùng một khối",
            "wrongCode": "if 5 > 2:\n  print(\"Line 1\")\n      print(\"Line 2\")",
            "rightCode": "if 5 > 2:\n    print(\"Line 1\")\n    print(\"Line 2\")",
            "why": "Dù bạn được tự chọn số dấu cách (ví dụ 2 hoặc 4), mọi câu lệnh cùng cấp trong một khối bắt buộc phải có số khoảng trắng bằng nhau tuyệt đối."
          },
          {
            "mistake": "Viết hai lệnh cạnh nhau trên một dòng mà thiếu dấu chấm phẩy ;",
            "wrongCode": "print(\"Python is fun!\") print(\"Really!\")",
            "rightCode": "print(\"Python is fun!\")\nprint(\"Really!\")",
            "why": "Thiếu xuống dòng hoặc dấu ; khiến Python báo SyntaxError: invalid syntax."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t2-ex1",
            "type": "mcq",
            "question": "Đoạn code Python nào dưới đây sẽ báo lỗi IndentationError?",
            "code": "",
            "options": [
              "if 5 > 2:\n print(\"OK\")",
              "if 5 > 2:\n    print(\"A\")\n  print(\"B\")",
              "print(\"Hello\"); print(\"World\")",
              "if 5 < 2:\n    print(\"No\")\nprint(\"Done\")"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Python cho phép thụt 1 dấu cách (đáp án đầu) hoặc dùng dấu ; ngăn cách trên cùng 1 dòng (đáp án thứ ba).",
              "Gợi ý 2: Kiểm tra số lượng khoảng trắng của hai lệnh print cùng thuộc khối if ở đáp án thứ hai."
            ],
            "explanation": "Ở phương án 2, dòng print(\"A\") thụt 4 khoảng trắng nhưng dòng print(\"B\") ngay dưới lại thụt 2 khoảng trắng (không khớp lề khối ngoài cũng không khớp khối trong), gây lỗi IndentationError."
          },
          {
            "id": "lec7-t2-ex2",
            "type": "fill",
            "question": "Dự đoán chính xác kết quả in ra màn hình của đoạn code sau:",
            "code": "score = 40\nif score >= 50:\n    print(\"Pass\")\nprint(\"Done\")",
            "acceptedAnswers": [
              "done"
            ],
            "hints": [
              "Gợi ý 1: Điều kiện 40 >= 50 là False nên khối thụt lề bên trong if bị bỏ qua.",
              "Gợi ý 2: Chú ý dòng cuối cùng nằm sát lề ngoài!"
            ],
            "explanation": "Vì print(\"Done\") không thụt lề nên nó nằm ngoài câu lệnh if và luôn được thực thi, in ra Done."
          }
        ]
      },
      {
        "id": "lec7-t3",
        "title": "3. Xuất dữ liệu với print() & Ghi chú (Comments)",
        "theoryHtml": "\n        <h4>3.1. Quy tắc sử dụng hàm <code>print()</code></h4>\n        <ul>\n          <li><strong>In văn bản (Text):</strong> Bắt buộc đặt trong cặp nháy kép <code>\"...\"</code> hoặc nháy đơn <code>'...'</code>. Quên dấu nháy (ví dụ <code>print(Hello World)</code>) sẽ gây <code>SyntaxError</code>.</li>\n          <li><strong>In số &amp; phép tính:</strong> Đặt trực tiếp không cần nháy (<code>print(7)</code>, <code>print(3 + 4)</code> \\(\\rightarrow\\) <code>7</code>). Lưu ý: <code>print(\"3 + 4\")</code> có nháy nên in chuỗi chữ <code>3 + 4</code>!</li>\n          <li>Mặc định mỗi lần gọi <code>print()</code> sẽ tự động kết thúc bằng một dấu xuống dòng mới.</li>\n        </ul>\n        <h4>3.2. Kết hợp chữ và số trong <code>print()</code> (Bẫy <code>TypeError</code> kinh điển!)</h4>\n        <table>\n          <thead>\n            <tr>\n              <th>Cách viết</th>\n              <th>Ví dụ (<code>age = 18</code>)</th>\n              <th>Kết quả / Giải thích</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Dùng dấu phẩy <code>,</code></strong></td>\n              <td><code>print(\"Age:\", age)</code></td>\n              <td>Hợp lệ! In <code>Age: 18</code> (tự động chèn 1 dấu cách giữa các đối số và chấp nhận mọi kiểu dữ liệu).</td>\n            </tr>\n            <tr>\n              <td><strong>Dùng dấu <code>+</code> trực tiếp</strong></td>\n              <td><code>print(\"Age: \" + age)</code></td>\n              <td><strong>LỖI <code>TypeError</code>!</strong> Python cấm cộng trực tiếp <code>str</code> với <code>int</code>.</td>\n            </tr>\n            <tr>\n              <td><strong>Ép kiểu <code>str()</code> hoặc f-string</strong></td>\n              <td><code>print(\"Age: \" + str(age))</code> hoặc <code>print(f\"Age: {age}\")</code></td>\n              <td>Hợp lệ! In <code>Age: 18</code>.</td>\n            </tr>\n          </tbody>\n        </table>\n        <h4>3.3. Ghi chú trong Python (<code>#</code> và chuỗi nhiều dòng)</h4>\n        <ul>\n          <li>Ghi chú bắt đầu bằng dấu thăng <code>#</code> (đặt đầu dòng hoặc cuối dòng code). Python bỏ qua mọi nội dung từ dấu <code>#</code> đến hết dòng đó.</li>\n          <li>Ngoài việc giải thích ý nghĩa, <code>#</code> còn dùng để tạm khóa một dòng code khi kiểm thử.</li>\n          <li>Python không có cú pháp comment nhiều dòng chuyên biệt, nhưng bạn có thể đặt <code>#</code> ở từng dòng, hoặc dùng cặp 3 dấu nháy <code>\"\"\"...\"\"\"</code> <strong>không gán cho biến nào</strong> (Python đọc hằng chuỗi rồi bỏ qua).</li>\n        </ul>\n      ",
        "tutorTip": "Nhớ kỹ hai chi tiết nhỏ ăn điểm: (1) print(a, b) dùng dấu phẩy TỰ ĐỘNG thêm 1 dấu cách giữa a và b; (2) print(a + b) dùng dấu cộng KHÔNG tự thêm dấu cách và báo lỗi TypeError ngay nếu một bên là chữ, một bên là số!",
        "examples": [
          {
            "title": "So sánh dấu phẩy , và dấu cộng + trong hàm print()",
            "language": "python",
            "code": "name = \"Mai\"\nage = 18\nprint(\"Name:\", name, \"Age:\", age)\nprint(\"Hello\" + \"World\")\n# print(\"Age: \" + age)  # Dong nay bi khoa boi comment nen khong gay loi",
            "predictionPrompt": "Dòng thứ 3 có bao nhiêu khoảng trắng được tự động chèn, và dòng thứ 4 in ra dính liền hay cách nhau?",
            "expectedOutput": "Name: Mai Age: 18\nHelloWorld",
            "stepByStep": [
              "Bước 1: print(\"Name:\", name, \"Age:\", age) có 4 đối số ngăn bởi dấu phẩy -> tự chèn dấu cách đơn giữa từng cặp, xuất ra 'Name: Mai Age: 18'.",
              "Bước 2: \"Hello\" + \"World\" nối sát hai chuỗi không có khoảng trắng -> xuất ra 'HelloWorld'.",
              "Bước 3: Dòng cuối bắt đầu bằng # nên bị trình thông dịch bỏ qua hoàn toàn."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Dùng toán tử + để ghép trực tiếp chuỗi với số nguyên",
            "wrongCode": "x = 5\ny = \"John\"\nprint(x + y)",
            "rightCode": "x = 5\ny = \"John\"\nprint(x, y)  # hoac print(str(x) + \" \" + y)",
            "why": "Với số + là phép cộng toán học, với chuỗi + là nối chuỗi; ghép int + str gây lỗi TypeError: unsupported operand type(s) for +: 'int' and 'str'."
          },
          {
            "mistake": "Nhầm print(\"3 + 4\") với print(3 + 4)",
            "wrongCode": "print(\"3 + 4\") # Tuong in ra 7",
            "rightCode": "print(3 + 4)   # In ra 7",
            "why": "Mọi thứ đặt trong dấu nháy đơn hoặc nháy kép đều trở thành văn bản thuần (str), Python không tính toán biểu thức bên trong nháy thường."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t3-ex1",
            "type": "mcq",
            "question": "Khi chạy đoạn code sau, kết quả nhận được là gì?",
            "code": "price = 25\nprint(\"Total: \" + price)",
            "options": [
              "Total: 25",
              "Total:25",
              "TypeError vì không thể dùng toán tử + nối trực tiếp chuỗi (str) và số nguyên (int)",
              "SyntaxError vì biến price chưa khai báo kiểu dữ liệu"
            ],
            "correctIndex": 2,
            "hints": [
              "Gợi ý 1: \"Total: \" có kiểu str, còn 25 có kiểu int.",
              "Gợi ý 2: Toán tử + có tự ép số nguyên sang chuỗi trong Python không?"
            ],
            "explanation": "Toán tử + không cho phép nối trực tiếp str và int, dẫn đến lỗi TypeError. Cần dùng dấu phẩy print(\"Total:\", price), str(price) hoặc f-string."
          },
          {
            "id": "lec7-t3-ex2",
            "type": "fill",
            "question": "Dự đoán chính xác dòng chữ in ra màn hình của đoạn lệnh sau:",
            "code": "# print(\"Hello\")\nprint(\"Py\" + \"thon\", 3)",
            "acceptedAnswers": [
              "python 3"
            ],
            "hints": [
              "Gợi ý 1: Dòng đầu tiên bị vô hiệu hóa bởi dấu #.",
              "Gợi ý 2: \"Py\" + \"thon\" nối sát nhau, còn dấu phẩy trước số 3 tự chèn thêm 1 khoảng trắng."
            ],
            "explanation": "\"Py\" + \"thon\" tạo thành \"Python\", sau đó dấu phẩy trong print(\"Python\", 3) in cách ra một khoảng trắng thành: Python 3."
          }
        ]
      },
      {
        "id": "lec7-t4",
        "title": "4. Biến, Quy tắc Đặt tên, Gán Đa biến & Phạm vi Global / Local",
        "theoryHtml": "\n        <h4>4.1. Bản chất của biến và 5 quy tắc đặt tên</h4>\n        <ul>\n          <li>Biến được tạo ngay khoảnh khắc gán giá trị lần đầu bằng dấu <code>=</code> (<strong>phép gán</strong>, không phải so sánh bằng <code>==</code>). Một biến có thể đổi sang kiểu dữ liệu khác khi gán lại (ví dụ <code>x = 4</code> rồi <code>x = \"Sally\"</code>).</li>\n          <li><strong>Bảng kiểm tra tên biến hợp lệ vs không hợp lệ:</strong></li>\n        </ul>\n        <table>\n          <thead>\n            <tr>\n              <th>Hợp lệ (Valid)</th>\n              <th>Không hợp lệ (Invalid)</th>\n              <th>Lý do bị cấm</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><code>student_name</code>, <code>_my_var</code></td>\n              <td><code>student-name</code></td>\n              <td>Chứa dấu gạch ngang <code>-</code> (Python hiểu là phép trừ!).</td>\n            </tr>\n            <tr>\n              <td><code>myvar2</code>, <code>score2</code></td>\n              <td><code>2myvar</code>, <code>2score</code></td>\n              <td>Bắt đầu bằng chữ số (chỉ được bắt đầu bằng chữ cái hoặc <code>_</code>).</td>\n            </tr>\n            <tr>\n              <td><code>myVar</code>, <code>MYVAR</code></td>\n              <td><code>my var</code>, <code>score 2</code></td>\n              <td>Chứa khoảng trắng giữa tên biến.</td>\n            </tr>\n            <tr>\n              <td><code>klass</code>, <code>class_name</code></td>\n              <td><code>class</code>, <code>def</code>, <code>return</code></td>\n              <td>Trùng từ khóa dành riêng (<em>reserved keyword</em>) của Python.</td>\n            </tr>\n          </tbody>\n        </table>\n        <p><strong>Lưu ý:</strong> Tên biến <strong>phân biệt chữ hoa – chữ thường</strong> (<code>score</code>, <code>Score</code> và <code>SCORE</code> là 3 biến độc lập!).</p>\n        <h4>4.2. Gán nhiều biến &amp; Giải nén (Unpacking)</h4>\n        <ul>\n          <li>Gán nhiều giá trị tương ứng: <code>x, y, z = 1, 2, 3</code></li>\n          <li>Gán cùng một giá trị: <code>a = b = c = 10</code></li>\n          <li><strong>Unpacking:</strong> <code>fruits = [\"apple\", \"banana\", \"cherry\"]; first, second, third = fruits</code> (tách từng phần tử vào từng biến theo thứ tự).</li>\n        </ul>\n        <h4>4.3. Biến Toàn cục (Global) vs Biến Cục bộ (Local) &amp; từ khóa <code>global</code></h4>\n        <ul>\n          <li>Biến tạo bên ngoài hàm là <strong>global</strong> (có thể đọc ở mọi nơi).</li>\n          <li>Nếu bên trong hàm bạn gán <code>x = \"fantastic\"</code> (không có khai báo gì thêm), Python tạo một <strong>biến local mới</strong> chỉ sống trong hàm đó; biến <code>x</code> ở ngoài hàm <strong>giữ nguyên giá trị cũ</strong>!</li>\n          <li>Muốn tạo biến global từ trong hàm hoặc <strong>thay đổi trực tiếp biến global bên ngoài</strong>, phải viết <code>global x</code> bên trong hàm trước khi gán.</li>\n        </ul>\n      ",
        "tutorTip": "Gặp bài hàm có biến trùng tên với biến bên ngoài: nhìn ngay xem trong hàm có dòng 'global tên_biến' không! Không có chữ global -> biến bên ngoài BẤT ĐỘNG không đổi giá trị!",
        "examples": [
          {
            "title": "So sánh gán biến cục bộ trùng tên vs dùng từ khóa global",
            "language": "python",
            "code": "x = \"awesome\"\n\ndef func_local():\n    x = \"fantastic\"\n    print(\"Inside local:\", x)\n\ndef func_global():\n    global x\n    x = \"updated\"\n\nfunc_local()\nprint(\"After func_local:\", x)\nfunc_global()\nprint(\"After func_global:\", x)",
            "predictionPrompt": "Sau khi gọi func_local(), biến x ở ngoài in ra 'fantastic' hay vẫn là 'awesome'?",
            "expectedOutput": "Inside local: fantastic\nAfter func_local: awesome\nAfter func_global: updated",
            "stepByStep": [
              "Bước 1: func_local() không có từ khóa global nên x = 'fantastic' chỉ là biến cục bộ tạm thời; kết thúc hàm, x toàn cục vẫn là 'awesome'.",
              "Bước 2: func_global() khai báo global x nên lệnh x = 'updated' ghi đè thẳng lên biến x toàn cục bên ngoài."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Đặt tên biến có dấu gạch ngang - hoặc bắt đầu bằng số",
            "wrongCode": "student-name = \"Lan\"\n2nd_score = 9.0",
            "rightCode": "student_name = \"Lan\"\nsecond_score = 9.0",
            "why": "Python chỉ cho phép ký tự chữ, số và dấu gạch dưới _, và ký tự đầu tiên không được là số."
          },
          {
            "mistake": "Nhầm lẫn giữa phép gán = và phép so sánh ==",
            "wrongCode": "if x = 5:\n    print(\"Equal\")",
            "rightCode": "if x == 5:\n    print(\"Equal\")",
            "why": "Dấu = đơn dùng để gán giá trị cho biến; dùng = trong điều kiện if sẽ gây lỗi SyntaxError."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t4-ex1",
            "type": "mcq",
            "question": "Trong các tên biến sau đây, tên biến nào là HỢP LỆ trong Python?",
            "code": "",
            "options": [
              "2student_id",
              "student-id",
              "_student2",
              "class"
            ],
            "correctIndex": 2,
            "hints": [
              "Gợi ý 1: Loại bỏ ngay tên bắt đầu bằng số, có dấu gạch ngang - hoặc trùng từ khóa Python.",
              "Gợi ý 2: Dấu gạch dưới _ có được phép đứng đầu tên biến không?"
            ],
            "explanation": "_student2 bắt đầu bằng dấu gạch dưới và chỉ chứa chữ cái + chữ số nên hoàn toàn hợp lệ."
          },
          {
            "id": "lec7-t4-ex2",
            "type": "mcq",
            "question": "Dự đoán kết quả in ra của đoạn chương trình sau:",
            "code": "msg = \"outside\"\ndef demo():\n    msg = \"inside\"\ndemo()\nprint(msg)",
            "options": [
              "inside",
              "outside",
              "outside inside",
              "NameError vì msg bị xung đột tên"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Bên trong hàm demo() có sử dụng từ khóa global không?",
              "Gợi ý 2: Biến msg = 'inside' chỉ là biến cục bộ bên trong demo()."
            ],
            "explanation": "Vì không dùng global msg, phép gán bên trong demo() chỉ tạo biến cục bộ riêng, biến msg toàn cục bên ngoài vẫn giữ nguyên giá trị 'outside'."
          }
        ]
      },
      {
        "id": "lec7-t5",
        "title": "5. Hệ thống 8 Nhóm Kiểu Dữ liệu Dựng sẵn & Hàm type()",
        "theoryHtml": "\n        <h4>5.1. Bảng tổng hợp 8 nhóm kiểu dữ liệu dựng sẵn (Built-in Data Types)</h4>\n        <table>\n          <thead>\n            <tr>\n              <th>Nhóm (Category)</th>\n              <th>Tên kiểu (Type)</th>\n              <th>Ví dụ nhận diện nhanh</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Text</strong></td>\n              <td><code>str</code></td>\n              <td><code>\"Hello\"</code>, <code>'Mai'</code></td>\n            </tr>\n            <tr>\n              <td><strong>Numeric</strong></td>\n              <td><code>int</code>, <code>float</code>, <code>complex</code></td>\n              <td><code>12</code>, <code>3.5</code>, <code>2+3j</code></td>\n            </tr>\n            <tr>\n              <td><strong>Sequence</strong></td>\n              <td><code>list</code>, <code>tuple</code>, <code>range</code></td>\n              <td><code>[1, 2]</code> (đổi được), <code>(1, 2)</code> (cố định), <code>range(6)</code></td>\n            </tr>\n            <tr>\n              <td><strong>Mapping</strong></td>\n              <td><code>dict</code></td>\n              <td><code>{\"name\": \"Mai\", \"age\": 19}</code> (cặp <code>key: value</code>)</td>\n            </tr>\n            <tr>\n              <td><strong>Set</strong></td>\n              <td><code>set</code>, <code>frozenset</code></td>\n              <td><code>{\"red\", \"blue\"}</code> (ngoặc nhọn không có dấu <code>:</code>, không trùng lặp)</td>\n            </tr>\n            <tr>\n              <td><strong>Boolean</strong></td>\n              <td><code>bool</code></td>\n              <td><code>True</code>, <code>False</code> (chữ cái đầu bắt buộc viết hoa!)</td>\n            </tr>\n            <tr>\n              <td><strong>Binary</strong></td>\n              <td><code>bytes</code>, <code>bytearray</code>, <code>memoryview</code></td>\n              <td><code>b\"Hello\"</code>, <code>bytes(4)</code></td>\n            </tr>\n            <tr>\n              <td><strong>None</strong></td>\n              <td><code>NoneType</code></td>\n              <td><code>None</code> (biểu thị không có giá trị)</td>\n            </tr>\n          </tbody>\n        </table>\n        <h4>5.2. Kiểm tra kiểu với <code>type()</code> &amp; Hàm khởi tạo (Constructors)</h4>\n        <ul>\n          <li>Gọi <code>type(x)</code> để xem kiểu dữ liệu thực sự mà biến đang lưu trữ (ví dụ <code>&lt;class 'float'&gt;</code>).</li>\n          <li>Có thể chỉ định kiểu tường minh qua hàm khởi tạo: <code>str(20)</code>, <code>list((\"a\", \"b\"))</code> (chú ý <strong>hai cặp ngoặc tròn</strong> khi truyền tuple vào constructor!), <code>dict(name=\"John\", age=36)</code>.</li>\n        </ul>\n      ",
        "tutorTip": "Mẹo nhìn dấu ngoặc đoán ngay kiểu dữ liệu trong 1 giây: [ ] là list, ( ) là tuple, {\"k\": v} có dấu hai chấm là dict, {1, 2} không có dấu hai chấm là set, nhưng chú ý {} rỗng là dict rỗng chứ không phải set!",
        "examples": [
          {
            "title": "Kiểm tra các kiểu dữ liệu hay gây nhầm lẫn bằng type()",
            "language": "python",
            "code": "a = 12\nb = 12.0\nc = \"True\"\nd = True\ne = None\nprint(type(a), type(b))\nprint(type(c), type(d), type(e))",
            "predictionPrompt": "Biến c = \"True\" và d = True có cùng kiểu bool không? Còn b = 12.0 có kiểu int hay float?",
            "expectedOutput": "<class 'int'> <class 'float'>\n<class 'str'> <class 'bool'> <class 'NoneType'>",
            "stepByStep": [
              "Bước 1: 12 không có dấu chấm thập phân -> int; 12.0 có dấu chấm thập phân -> luôn là float dù phần lẻ bằng 0!",
              "Bước 2: \"True\" nằm trong dấu nháy kép nên là văn bản str, còn True không nháy mới là bool.",
              "Bước 3: None có kiểu dữ liệu riêng biệt tên là NoneType."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Viết thường chữ true, false hoặc none giống JavaScript/Java",
            "wrongCode": "passed = true\nempty_val = none",
            "rightCode": "passed = True\nempty_val = None",
            "why": "Python phân biệt hoa thường nghiêm ngặt: chỉ có True, False và None viết hoa chữ cái đầu mới là từ khóa hợp lệ; viết thường sẽ báo NameError."
          },
          {
            "mistake": "Nhầm set {\"a\", \"b\"} với dict {\"a\": 1, \"b\": 2}",
            "wrongCode": "Cứ thấy ngoặc nhọn { } thì kết luận luôn là dictionary.",
            "rightCode": "Có cặp key: value là dict; chỉ liệt kê các phần tử phân cách bằng dấu phẩy là set (trừ {} rỗng là dict).",
            "why": "Cả set và dict đều dùng ngoặc nhọn, điểm phân biệt nằm ở dấu hai chấm ':' ánh xạ khóa - giá trị."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t5-ex1",
            "type": "mcq",
            "question": "Lệnh print(type(None)) trong Python 3 sẽ in ra kết quả nào?",
            "code": "",
            "options": [
              "<class 'None'>",
              "<class 'null'>",
              "<class 'NoneType'>",
              "<class 'bool'>"
            ],
            "correctIndex": 2,
            "hints": [
              "Gợi ý 1: Python không dùng từ khóa null.",
              "Gợi ý 2: Tên kiểu dữ liệu của giá trị None có hậu tố 'Type' phía sau."
            ],
            "explanation": "Giá trị đặc biệt None thuộc kiểu dữ liệu duy nhất là NoneType (<class 'NoneType'>)."
          },
          {
            "id": "lec7-t5-ex2",
            "type": "mcq",
            "question": "Bốn kiểu dữ liệu dùng cho: (1) số nguyên, (2) số thập phân, (3) văn bản, và (4) giá trị đúng/sai trong Python lần lượt là:",
            "code": "",
            "options": [
              "integer, double, string, boolean",
              "int, float, str, bool",
              "num, float, text, bool",
              "int, decimal, char, True"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Đây chính là câu hỏi số 5 Phần A trong đề ôn tập cuối kỳ (Study Guide trang 28).",
              "Gợi ý 2: Python dùng tên viết tắt gọn cho cả 4 kiểu cơ bản này."
            ],
            "explanation": "Bốn tên kiểu chuẩn trong Python lần lượt là int (số nguyên), float (số thực dấu phẩy động), str (chuỗi văn bản) và bool (Boolean)."
          }
        ]
      },
      {
        "id": "lec7-t6",
        "title": "6. Kiểu Số (int, float, complex), Ép kiểu (Casting) & random",
        "theoryHtml": "\n        <h4>6.1. Chi tiết 3 kiểu số: <code>int</code>, <code>float</code> và <code>complex</code></h4>\n        <ul>\n          <li><code>int</code>: Số nguyên dương, âm hoặc <code>0</code>, độ dài chữ số không giới hạn.</li>\n          <li><code>float</code>: Số có dấu chấm thập phân (<code>2.5</code>, <code>-0.75</code>) <strong>hoặc viết dạng ký hiệu khoa học với chữ <code>e</code> / <code>E</code></strong> biểu thị nhân \\(10^n\\) (ví dụ <code>35e3</code> = <code>35000.0</code>, <code>12E4</code> = <code>120000.0</code> — <strong>luôn có kiểu <code>float</code>!</strong>).</li>\n          <li><code>complex</code>: Số phức có phần ảo gắn hậu tố <strong><code>j</code></strong> (không phải <code>i</code>!), ví dụ <code>3 + 5j</code>, <code>5j</code>, <code>-5j</code>. <strong>Luật cấm:</strong> Bạn <strong>không thể ép kiểu một số <code>complex</code> sang <code>int</code> hay <code>float</code></strong> (sẽ báo <code>TypeError</code>)!</li>\n        </ul>\n        <h4>6.2. Ép kiểu (Casting) vs Làm tròn (<code>round</code>) — Bẫy phân hóa 8 điểm!</h4>\n        <ul>\n          <li><code>int(2.8)</code> \\(\\rightarrow\\) <strong><code>2</code></strong> và <code>int(-2.8)</code> \\(\\rightarrow\\) <strong><code>-2</code></strong>: Hàm <code>int()</code> <strong>cắt bỏ thẳng phần thập phân về phía 0</strong> (<em>truncation toward zero</em>), <strong>KHÔNG làm tròn</strong>! Trong khi đó <code>round(2.8)</code> mới cho kết quả <strong><code>3</code></strong>.</li>\n          <li><code>int(\"3\")</code> \\(\\rightarrow\\) <code>3</code>, nhưng <strong><code>int(\"3.5\")</code> báo lỗi <code>ValueError</code></strong> vì chuỗi đưa vào <code>int()</code> phải biểu diễn một số nguyên thuần túy (muốn đổi <code>\"3.5\"</code> phải qua <code>float(\"3.5\")</code> trước!).</li>\n          <li><code>float(7)</code> \\(\\rightarrow\\) <code>7.0</code>; <code>str(3.0)</code> \\(\\rightarrow\\) <code>'3.0'</code>; <code>complex(4)</code> \\(\\rightarrow\\) <code>(4+0j)</code>.</li>\n        </ul>\n        <h4>6.3. Sinh số ngẫu nhiên với mô-đun <code>random</code></h4>\n        <ul>\n          <li>Python không có hàm <code>random()</code> tự do sẵn có mà phải <code>import random</code>.</li>\n          <li>Hàm <code>random.randrange(start, stop)</code> sinh số nguyên ngẫu nhiên từ <strong><code>start</code> (bao gồm)</strong> đến <strong>trước <code>stop</code> (loại trừ <code>stop</code>)</strong>. Ví dụ <code>random.randrange(1, 10)</code> chỉ trả về các số từ <code>1</code> đến <code>9</code>!</li>\n        </ul>\n      ",
        "tutorTip": "Hãy khắc cốt ghi tâm câu thần chú trang 13 Study Guide: 'int(2.8) = 2 (cắt cụt phần lẻ), round(2.8) = 3 (làm tròn)'. Đề thi trắc nghiệm gần như chắc chắn sẽ gài cặp này!",
        "examples": [
          {
            "title": "Kiểm chứng các ca ép kiểu và ký hiệu khoa học dễ sập bẫy",
            "language": "python",
            "code": "import random\n\nx = 35e3\nprint(x, type(x))\nprint(int(2.8), round(2.8))\nprint(float(\"4.2\"), str(3.0))\nprint(complex(4))\nprint(random.randrange(1, 10))  # 1..9",
            "predictionPrompt": "35e3 có kiểu int hay float? Và str(3.0) ra '3' hay '3.0'?",
            "expectedOutput": "35000.0 <class 'float'>\n2 3\n4.2 3.0\n(4+0j)\n(một số nguyên bất kỳ từ 1 đến 9)",
            "stepByStep": [
              "Bước 1: Mọi số viết dưới dạng khoa học có e/E như 35e3 đều mang kiểu float (35000.0).",
              "Bước 2: int(2.8) cắt bỏ .8 còn 2, trong khi round(2.8) làm tròn lên 3.",
              "Bước 3: 3.0 vốn là float nên str(3.0) giữ nguyên chữ '.0' tạo thành chuỗi '3.0'."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Tưởng int(2.8) làm tròn thành 3 hoặc cố ép số phức sang số nguyên",
            "wrongCode": "a = int(2.8)     # nghi a = 3\nb = int(3 + 5j)  # gay TypeError",
            "rightCode": "a = int(2.8)     # a = 2 (cat phan thap phan)\nr = round(2.8)   # r = 3",
            "why": "int(float) chỉ cắt bỏ phần sau dấu chấm; còn complex không có thứ tự trên trục số thực nên không thể ép sang int hay float."
          },
          {
            "mistake": "Truyền chuỗi số thập phân \"2.8\" thẳng vào hàm int()",
            "wrongCode": "n = int(\"2.8\")",
            "rightCode": "n = int(float(\"2.8\"))  # n = 2",
            "why": "int(string) chỉ chấp nhận chuỗi ký tự số nguyên như \"2\" hoặc \"-15\"; gặp dấu chấm trong chuỗi \"2.8\" sẽ ném ValueError."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t6-ex1",
            "type": "mcq",
            "question": "Kết quả của dòng lệnh print(int(7.9), type(3e2)) là gì?",
            "code": "",
            "options": [
              "8 <class 'int'>",
              "7 <class 'float'>",
              "8 <class 'float'>",
              "7 <class 'int'>"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: int(7.9) cắt bỏ phần thập phân chứ không làm tròn lên 8.",
              "Gợi ý 2: Số viết theo ký hiệu khoa học 3e2 luôn thuộc kiểu dữ liệu số nào?"
            ],
            "explanation": "int(7.9) cắt phần lẻ trả về 7, còn 3e2 (= 300.0) là ký hiệu khoa học nên luôn có kiểu <class 'float'>."
          },
          {
            "id": "lec7-t6-ex2",
            "type": "mcq",
            "question": "Lệnh random.randrange(1, 10) có thể trả về giá trị lớn nhất bằng bao nhiêu?",
            "code": "",
            "options": [
              "10",
              "9",
              "11",
              "9.99"
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: randrange chỉ sinh số nguyên.",
              "Gợi ý 2: Giống như range(), giá trị kết thúc (stop = 10) luôn bị loại trừ!"
            ],
            "explanation": "Trong random.randrange(1, 10), tham số bắt đầu 1 được bao gồm nhưng tham số dừng 10 bị loại trừ, nên các giá trị có thể sinh ra là từ 1 đến 9."
          }
        ]
      },
      {
        "id": "lec7-t7",
        "title": "7. Chuỗi Ký tự (str), Đánh chỉ mục, Cắt chuỗi (Slicing) & Tính Bất biến",
        "theoryHtml": "\n        <h4>7.1. Khởi tạo chuỗi và chuỗi nhiều dòng</h4>\n        <ul>\n          <li>Chuỗi nằm trong <code>'...'</code> hoặc <code>\"...\"</code>. Bạn có thể đặt dấu nháy bên trong chuỗi miễn là <strong>khác loại với dấu nháy bao ngoài</strong> (ví dụ <code>\"It's alright\"</code>, <code>'He is called \"Johnny\"'</code>).</li>\n          <li>Chuỗi nhiều dòng bao bởi <code>\"\"\"...\"\"\"</code> hoặc <code>'''...'''</code> sẽ <strong>giữ nguyên các vị trí ngắt dòng</strong> đúng như trong mã nguồn.</li>\n        </ul>\n        <h4>7.2. Đánh chỉ mục (Indexing) dương &amp; âm</h4>\n        <p>Xét chuỗi <code>word = \"PYTHON\"</code> (độ dài 6 ký tự):</p>\n        <table>\n          <thead>\n            <tr>\n              <th>Ký tự</th>\n              <th><code>P</code></th>\n              <th><code>Y</code></th>\n              <th><code>T</code></th>\n              <th><code>H</code></th>\n              <th><code>O</code></th>\n              <th><code>N</code></th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Chỉ mục dương (từ trái qua)</strong></td>\n              <td><code>0</code></td>\n              <td><code>1</code></td>\n              <td><code>2</code></td>\n              <td><code>3</code></td>\n              <td><code>4</code></td>\n              <td><code>5</code></td>\n            </tr>\n            <tr>\n              <td><strong>Chỉ mục âm (từ phải về)</strong></td>\n              <td><code>-6</code></td>\n              <td><code>-5</code></td>\n              <td><code>-4</code></td>\n              <td><code>-3</code></td>\n              <td><code>-2</code></td>\n              <td><code>-1</code></td>\n            </tr>\n          </tbody>\n        </table>\n        <h4>7.3. Cắt chuỗi <code>text[start:stop]</code> &amp; Tính bất biến (Immutability)</h4>\n        <ul>\n          <li><strong>Quy tắc cắt lát:</strong> Lấy từ vị trí <strong><code>start</code> (bao gồm)</strong> đến sát trước <strong><code>stop</code> (KHÔNG bao gồm)</strong>. Độ dài chuỗi con thu được (khi \\(0 \\le \\text{start} \\le \\text{stop} \\le \\text{len}\\)) đúng bằng <strong><code>stop - start</code></strong>!</li>\n          <li>Khuyết <code>start</code> (<code>word[:3]</code> \\(\\rightarrow\\) <code>\"PYT\"</code>): lấy từ đầu chuỗi; khuyết <code>stop</code> (<code>word[3:]</code> \\(\\rightarrow\\) <code>\"HON\"</code>): lấy đến hết chuỗi.</li>\n          <li><strong>Cắt bằng chỉ mục âm:</strong> Với <code>b = \"Hello, World!\"</code>, <code>b[-5:-2]</code> bắt đầu từ ký tự <code>-5</code> (<code>'o'</code> trong <code>World!</code>) và dừng trước <code>-2</code> (<code>'d'</code>) \\(\\rightarrow\\) trả về <code>\"orl\"</code>!</li>\n          <li><strong>Tính bất biến (Immutable):</strong> Chuỗi trong Python <strong>không thể thay đổi ký tự tại chỗ</strong> (<code>word[0] = \"J\"</code> sẽ báo lỗi <code>TypeError: 'str' object does not support item assignment</code>).</li>\n        </ul>\n      ",
        "tutorTip": "Mẹo kiểm tra nhanh kết quả cắt chuỗi word[1:4]: lấy 4 - 1 = 3 ký tự, bắt đầu đếm từ vị trí 1 ('Y' -> 'T' -> 'H' = 'YTH'). Không bao giờ đếm dư sang vị trí thứ 4!",
        "examples": [
          {
            "title": "Thực hành Indexing dương, âm và Slicing trên 'PYTHON' & 'Hello, World!'",
            "language": "python",
            "code": "word = \"PYTHON\"\nprint(word[1], word[-2], word[1:4])\nprint(word[:3], word[3:])\n\nb = \"Hello, World!\"\nprint(b[-5:-2])",
            "predictionPrompt": "Hãy tự viết chỉ mục âm từ -1 ngược về -6 cho chuỗi 'World!' để đoán kết quả b[-5:-2]!",
            "expectedOutput": "Y O YTH\nPYT HON\norl",
            "stepByStep": [
              "Bước 1: Trong 'PYTHON', index 1 là 'Y', index -2 (kế cuối) là 'O', slice [1:4] lấy các vị trí 1, 2, 3 -> 'YTH'.",
              "Bước 2: word[:3] lấy vị trí 0, 1, 2 -> 'PYT'; word[3:] lấy từ 3 đến hết -> 'HON'.",
              "Bước 3: Cuối chuỗi 'Hello, World!' có: '!'(-1), 'd'(-2), 'l'(-3), 'r'(-4), 'o'(-5). Do đó b[-5:-2] lấy -5, -4, -3 -> 'orl'."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Lấy nhầm cả ký tự ở vị trí stop hoặc quên rằng index bắt đầu từ 0",
            "wrongCode": "word = \"PYTHON\"\n# Tuong word[1:4] la \"PYTH\" hoac \"YTHO\"",
            "rightCode": "word = \"PYTHON\"\nprint(word[1:4])  # \"YTH\" (vi tri 1, 2, 3)",
            "why": "Vị trí 0 là 'P', vị trí 1 mới là 'Y', và vị trí stop = 4 ('O') bị loại trừ."
          },
          {
            "mistake": "Cố gán lại một ký tự trong chuỗi bằng chỉ mục",
            "wrongCode": "s = \"cat\"\ns[0] = \"b\"",
            "rightCode": "s = \"cat\"\ns = \"b\" + s[1:]  # hoac s = s.replace(\"c\", \"b\")",
            "why": "Chuỗi Python là immutable (bất biến); muốn đổi nội dung phải tạo chuỗi mới và gán lại cho biến."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t7-ex1",
            "type": "mcq",
            "question": "Với khai báo s = \"INFORMATICS\", biểu thức s[2:6] trả về chuỗi nào?",
            "code": "",
            "options": [
              "\"INFO\"",
              "\"FORM\"",
              "\"FORMA\"",
              "\"NFOR\""
            ],
            "correctIndex": 1,
            "hints": [
              "Gợi ý 1: Số ký tự trả về là 6 - 2 = 4 ký tự (loại ngay đáp án 5 ký tự!).",
              "Gợi ý 2: Đếm từ 0: I(0), N(1), F(2), O(3), R(4), M(5), A(6)."
            ],
            "explanation": "Bắt đầu tại index 2 ('F') và dừng trước index 6 ('A'), ta thu được 4 ký tự ở vị trí 2, 3, 4, 5 là \"FORM\"."
          },
          {
            "id": "lec7-t7-ex2",
            "type": "fill",
            "question": "Cho word = \"PYTHON\". Biểu thức word[-4:-1] trả về chuỗi gồm 3 chữ cái nào?",
            "code": "",
            "acceptedAnswers": [
              "tho",
              "\"tho\"",
              "'tho'"
            ],
            "hints": [
              "Gợi ý 1: Đếm ngược từ cuối: N(-1), O(-2), H(-3), T(-4).",
              "Gợi ý 2: Bao gồm vị trí -4 ('T') nhưng KHÔNG bao gồm vị trí dừng -1 ('N')."
            ],
            "explanation": "Các chỉ mục -4, -3, -2 trong \"PYTHON\" tương ứng với 'T', 'H', 'O' -> kết quả là \"THO\"."
          }
        ]
      },
      {
        "id": "lec7-t8",
        "title": "8. Phương thức Chuỗi, F-Strings (:.2f) & Ký tự Thoát (Escape Characters)",
        "theoryHtml": "\n        <h4>8.1. Bảng phân nhóm các phương thức chuỗi trọng tâm</h4>\n        <p><strong>Nguyên tắc bất di bất dịch:</strong> Mọi phương thức chuỗi đều <strong>trả về một giá trị/chuỗi mới</strong> và <strong>không làm thay đổi chuỗi gốc ban đầu</strong>!</p>\n        <table>\n          <thead>\n            <tr>\n              <th>Nhóm chức năng</th>\n              <th>Phương thức tiêu biểu</th>\n              <th>Điểm cần đặc biệt lưu ý khi đi thi</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Chữ hoa / thường</strong></td>\n              <td><code>upper()</code>, <code>lower()</code>, <code>capitalize()</code>, <code>title()</code>, <code>casefold()</code></td>\n              <td><code>\"hello WORLD\".capitalize()</code> \\(\\rightarrow\\) <code>\"Hello world\"</code> (chữ đầu hoa, <strong>toàn bộ phần sau hạ xuống chữ thường!</strong>).</td>\n            </tr>\n            <tr>\n              <td><strong>Khoảng trắng &amp; căn lề</strong></td>\n              <td><code>strip()</code>, <code>lstrip()</code>, <code>rstrip()</code>, <code>center()</code>, <code>ljust()</code>, <code>rjust()</code></td>\n              <td><code>strip()</code> chỉ xóa khoảng trắng ở <strong>2 đầu</strong>, giữ nguyên khoảng trắng ở giữa câu!</td>\n            </tr>\n            <tr>\n              <td><strong>Thay thế &amp; Tách / Ghép</strong></td>\n              <td><code>replace(old, new)</code>, <code>split(sep)</code>, <code>splitlines()</code>, <code>join()</code></td>\n              <td><code>\"Hello, World!\".split(\",\")</code> trả về một <strong><code>list</code></strong>: <code>['Hello', ' World!']</code> (chú ý dấu cách còn nguyên trước <code>World!</code>).</td>\n            </tr>\n            <tr>\n              <td><strong>Tìm kiếm &amp; Đếm</strong></td>\n              <td><code>find(sub)</code>, <code>index(sub)</code>, <code>count(sub)</code>, <code>startswith()</code>, <code>endswith()</code></td>\n              <td>Khi không tìm thấy: <strong><code>find()</code> trả về <code>-1</code></strong>, còn <strong><code>index()</code> ném lỗi <code>ValueError</code></strong>!</td>\n            </tr>\n            <tr>\n              <td><strong>Kiểm tra ký tự</strong></td>\n              <td><code>isalpha()</code>, <code>isdigit()</code>, <code>isalnum()</code>, <code>isspace()</code>, <code>islower()</code>, <code>isupper()</code>, <code>isidentifier()</code></td>\n              <td>Trả về <code>True</code> / <code>False</code> (ví dụ <code>\"123\".isdigit()</code> là <code>True</code>).</td>\n            </tr>\n          </tbody>\n        </table>\n        <h4>8.2. F-Strings (Python 3.6+) &amp; Bộ định dạng <code>:.2f</code></h4>\n        <ul>\n          <li>Đặt chữ <code>f</code> ngay trước dấu nháy mở và chèn biến hoặc phép tính vào trong <code>{...}</code>: <code>f\"Next year: {age + 1}\"</code>.</li>\n          <li><strong>Định dạng số thập phân cố định:</strong> <code>f\"Price: {price:.2f}\"</code> hiển thị số thực với <strong>đúng 2 chữ số sau dấu chấm thập phân</strong> (ví dụ <code>price = 59</code> \\(\\rightarrow\\) <code>59.00</code>; <code>price = 12.5</code> \\(\\rightarrow\\) <code>12.50</code>).</li>\n        </ul>\n        <h4>8.3. Ký tự thoát (Escape Characters)</h4>\n        <ul>\n          <li>Dùng dấu <code>\\</code> để chèn ký tự đặc biệt vào chuỗi: <code>\\n</code> (xuống dòng mới), <code>\\t</code> (dấu tab), <code>\\\"</code> (nháy kép bên trong chuỗi nháy kép), <code>\\'</code> (nháy đơn), <code>\\\\</code> (một dấu gạch chéo ngược thật).</li>\n        </ul>\n      ",
        "tutorTip": "Ba cái bẫy 'sát thủ' điểm 8–9 ở bài Chuỗi: (1) Gọi s.upper() nhưng không gán s = s.upper() thì s vẫn chữ thường! (2) find('z') trả về -1 còn index('z') văng lỗi! (3) f'{59:.2f}' in ra '59.00' có đủ 2 số không sau dấu chấm!",
        "examples": [
          {
            "title": "Tính bất biến của chuỗi, split(), find() và f-string :.2f",
            "language": "python",
            "code": "text = \"  banana,apple  \"\ncleaned = text.strip()\nprint(text.count(\"a\"), cleaned.find(\"na\"), cleaned.find(\"zzz\"))\nprint(cleaned.split(\",\"))\n\nprice = 12.5\nprint(f\"Cost: {price:.2f} USD\")",
            "predictionPrompt": "Trong 'banana,apple' có mấy chữ 'a'? cleaned.find('na') trả về chỉ mục mấy, và cleaned.find('zzz') trả về gì?",
            "expectedOutput": "4 2 -1\n['banana', 'apple']\nCost: 12.50 USD",
            "stepByStep": [
              "Bước 1: text có 3 chữ 'a' trong 'banana' + 1 chữ 'a' trong 'apple' = 4.",
              "Bước 2: cleaned là 'banana,apple'. Cụm 'na' xuất hiện đầu tiên tại vị trí 2 (b=0, a=1, n=2); 'zzz' không có nên find() trả về -1.",
              "Bước 3: cleaned.split(',') tách theo dấu phẩy trả về list ['banana', 'apple'].",
              "Bước 4: {price:.2f} định dạng 12.5 thành 12.50 với đúng 2 chữ số thập phân."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên gán lại kết quả khi gọi các phương thức biến đổi chuỗi",
            "wrongCode": "s = \"hello\"\ns.upper()\nprint(s)  # Tuong in ra HELLO",
            "rightCode": "s = \"hello\"\ns = s.upper()\nprint(s)  # In ra HELLO",
            "why": "Vì chuỗi là immutable, s.upper() tạo ra chuỗi mới 'HELLO' nhưng không sửa biến s gốc; nếu không gán lại s = s.upper() thì s vẫn là 'hello'!"
          },
          {
            "mistake": "Đặt nháy kép bên trong chuỗi nháy kép mà quên ký tự thoát \\",
            "wrongCode": "txt = \"We are the so-called \"Vikings\" from the north.\"",
            "rightCode": "txt = \"We are the so-called \\\"Vikings\\\" from the north.\"",
            "why": "Dấu \" không escape sẽ đóng chuỗi sớm ngay trước chữ Vikings và gây lỗi SyntaxError."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t8-ex1",
            "type": "mcq",
            "question": "Dự đoán chính xác kết quả in ra của đoạn code sau:",
            "code": "s = \"python\"\ns.upper()\nprint(s, s.find(\"z\"))",
            "options": [
              "PYTHON 0",
              "PYTHON -1",
              "python -1",
              "Báo lỗi ValueError vì chữ 'z' không có trong chuỗi"
            ],
            "correctIndex": 2,
            "hints": [
              "Gợi ý 1: Dòng s.upper() không được gán lại cho s — hãy nhớ chuỗi trong Python là bất biến (immutable)!",
              "Gợi ý 2: Phương thức find() trả về giá trị gì khi không tìm thấy chuỗi con?"
            ],
            "explanation": "s.upper() trả về chuỗi mới nhưng không thay đổi s nên s vẫn là 'python'; s.find('z') không tìm thấy nên trả về -1 (chỉ index() mới báo lỗi)."
          },
          {
            "id": "lec7-t8-ex2",
            "type": "fill",
            "question": "Cho price = 59. Biểu thức f\"{price:.2f}\" tạo ra chuỗi kết quả chính xác là gì? (Chỉ ghi nội dung bên trong chuỗi)",
            "code": "",
            "acceptedAnswers": [
              "59.00"
            ],
            "hints": [
              "Gợi ý 1: Bộ định dạng :.2f biểu diễn số dấu phẩy động cố định (fixed-point).",
              "Gợi ý 2: Có đúng 2 chữ số phía sau dấu chấm thập phân."
            ],
            "explanation": "Ví dụ trang 30 Lecture 7 Colab: với price = 59, {price:.2f} định dạng thành 59.00."
          }
        ]
      }
    ]
  }
];
