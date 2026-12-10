// ICT1.001 Tutor Knowledge Base — Lectures 6 & 7 (Condensed)
window.TUTOR_DATA = window.TUTOR_DATA || {};
window.TUTOR_DATA.lectures67 = [
  {
    "id": "lec6",
    "number": 6,
    "title": "Lecture 6: Scientific Communication with LaTeX",
    "viTitle": "Bài 6: Giao tiếp Khoa học với LaTeX & Overleaf",
    "summary": "Cốt lõi LaTeX2e & Overleaf: cấu trúc Preamble–Body, định dạng chữ, ảnh/bảng tham chiếu chéo, danh sách, công thức toán amsmath và ngoặc co giãn.",
    "examWeight": "25%",
    "checklist": [
      "Phân biệt LaTeX (mô tả cấu trúc) với WYSIWYG (Word) và nhớ LaTeX không tự kiểm tra chính tả.",
      "Phân biệt Preamble (trước \\begin{document}) với Body và vai trò \\documentclass, \\usepackage, \\maketitle.",
      "Nhớ ký tự đặc biệt (\\, {}, %, &, \\\\, ~) và quy tắc đảo chiều của \\emph{} bên trong \\textit{}.",
      "Đặt \\label SAU \\caption trong figure/table; dùng \\ref, \\pageref và phân biệt itemize vs enumerate.",
      "Phân biệt Inline math với Display math (\\[, equation, equation* cần amsmath) và bọc {} cho x_{10}, x^{n+1}.",
      "Cân bằng \\left...\\right trên cùng dòng và cùng phía dấu & trong align*; dùng tabular ({|l|c|r|}) và \\chapter chỉ ở report/book."
    ],
    "topics": [
      {
        "id": "lec6-t1",
        "title": "1. Bản chất, Lịch sử TeX/LaTeX & So sánh với WYSIWYG",
        "theoryHtml": "<p><strong>LaTeX</strong> (phát âm <em>\"lay-tech\"</em> / <em>\"lah-tech\"</em>, phiên bản <code>\\LaTeXe{}</code>) là hệ thống chuẩn bị tài liệu dựa trên <strong>TeX</strong> (Donald Knuth) do Leslie Lamport phát triển.</p>\n      <ul>\n        <li><strong>LaTeX vs WYSIWYG (Word/Google Docs):</strong> LaTeX dùng lệnh đánh dấu mô tả <em>cấu trúc nội dung</em> (what it is: <code>\\section</code>, <code>\\emph</code>, <code>\\frac</code>) để hệ thống tự sắp chữ đồng nhất, thay vì chỉnh tay từng cỡ chữ bằng mắt.</li>\n        <li><strong>Thế mạnh:</strong> Tài liệu dài, công thức toán (<code>AMS-LaTeX</code>), đánh số &amp; tham chiếu tự động, đổi template nhanh.</li>\n        <li><strong>LaTeX KHÔNG tự làm:</strong> Không tự kiểm tra chính tả, không có giao diện kéo-thả GUI mặc định, không tự đảm bảo văn phong hay.</li>\n      </ul>",
        "tutorTip": "Nhớ nhanh: Word chỉnh \"trông ra sao\" (WYSIWYG), còn LaTeX khai báo \"nó là gì\" (Markup) và KHÔNG tự kiểm tra chính tả.",
        "examples": [
          {
            "title": "Minh họa tư duy 'What it is' với lệnh nhấn mạnh và logo hệ thống",
            "language": "latex",
            "code": "The rain in Spain falls \\emph{mainly} on the plain.\n\\LaTeX{} was built on \\TeX{}; the current version is \\LaTeXe{}.",
            "predictionPrompt": "Hãy dự đoán: Từ 'mainly' sẽ hiển thị thế nào, và vì sao sau \\LaTeX phải có cặp ngoặc nhọn rỗng {}?",
            "expectedOutput": "Từ 'mainly' được in nghiêng nhấn mạnh (mainly). Các logo LaTeX, TeX, LaTeX2e được sắp chữ chuẩn khoa học và giữ nguyên khoảng trắng ngay sau chúng.",
            "stepByStep": [
              "\\emph{mainly} báo nhấn mạnh -> tự in nghiêng trong câu thường.",
              "Thêm {} sau \\LaTeX{}, \\TeX{}, \\LaTeXe{} để không bị nuốt khoảng trắng phía sau."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Tưởng LaTeX tự động kiểm tra lỗi chính tả và chất lượng văn viết",
            "wrongCode": "LaTeX automatically guarantees correct spelling and good writing.",
            "rightCode": "LaTeX ensures consistent typesetting/structure, NOT spelling or writing quality.",
            "why": "LaTeX chỉ đảm bảo bố cục sắp chữ đồng nhất, không tích hợp sẵn bộ kiểm tra chính tả."
          },
          {
            "mistake": "Đọc sai tên LaTeX hoặc nhầm tác giả của TeX và LaTeX",
            "wrongCode": "Pronounced 'la-teks'; TeX by Leslie Lamport, LaTeX by Donald Knuth.",
            "rightCode": "Pronounced 'lay-tech'/'lah-tech'; TeX by Donald Knuth, LaTeX by Leslie Lamport.",
            "why": "Donald Knuth tạo TeX, còn Leslie Lamport tạo LaTeX (đề hay đảo tên hai người)."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t1-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết một câu văn LaTeX in đúng logo hệ thống bằng lệnh \\LaTeX{} (có cặp ngoặc nhọn rỗng để không mất khoảng trắng phía sau) và dùng lệnh nhấn mạnh \\emph{...} cho từ \"structure\".",
            "code": "",
            "starterCode": "% Go cau van in logo LaTeX va nhan manh tu \"structure\" o dong duoi:\nIn ",
            "checks": [
              {
                "label": "Sử dụng lệnh \\LaTeX{} kèm cặp ngoặc nhọn rỗng {}",
                "mustMatchAny": [
                  "^[^%\\n]*\\\\LaTeX\\s*\\{\\s*\\}"
                ]
              },
              {
                "label": "Sử dụng lệnh nhấn mạnh \\emph{structure}",
                "mustMatchAny": [
                  "^[^%\\n]*\\\\emph\\s*\\{\\s*structure\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "In \\LaTeX{}, authors focus on document \\emph{structure} rather than manual formatting.",
            "hints": [
              "Gợi ý 1: Viết \\LaTeX{} có cặp {} ngay sau tên lệnh để giữ khoảng trắng trước từ tiếp theo.",
              "Gợi ý 2: Bọc từ structure bên trong cặp ngoặc nhọn của lệnh \\emph{structure}."
            ],
            "explanation": "\\LaTeX{} in logo chuẩn mà không nuốt dấu cách phía sau, còn \\emph{structure} nhấn mạnh ngữ nghĩa của từ structure (tự động in nghiêng trong câu văn thường)."
          },
          {
            "id": "lec6-t1-ex2",
            "type": "code",
            "language": "latex",
            "question": "Viết một dòng mã nguồn LaTeX giới thiệu lịch sử hệ thống có sử dụng đủ cả 3 lệnh logo chuẩn: \\TeX{} (của Donald Knuth), \\LaTeX{} (của Leslie Lamport) và phiên bản hiện hành \\LaTeXe{}.",
            "code": "",
            "starterCode": "% Viet cau LaTeX chua ca 3 lenh logo he thong:\n",
            "checks": [
              {
                "label": "Gọi lệnh logo hệ thống gốc \\TeX{}",
                "mustMatchAny": [
                  "\\\\TeX\\s*\\{\\s*\\}"
                ]
              },
              {
                "label": "Gọi lệnh logo \\LaTeX{}",
                "mustMatchAny": [
                  "\\\\LaTeX\\s*\\{\\s*\\}"
                ]
              },
              {
                "label": "Gọi lệnh logo phiên bản hiện tại \\LaTeXe{}",
                "mustMatchAny": [
                  "\\\\LaTeXe\\s*\\{\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "\\LaTeX{} is built on \\TeX{}, and its current standard version is \\LaTeXe{}.",
            "hints": [
              "Gợi ý 1: Chú ý cách viết hoa/thường chính xác của từng lệnh: \\TeX{}, \\LaTeX{} và \\LaTeXe{}.",
              "Gợi ý 2: Đừng quên thêm {} ngay sau mỗi lệnh để tránh dính chữ."
            ],
            "explanation": "Ba lệnh \\TeX{}, \\LaTeX{} và \\LaTeXe{} phân biệt chữ hoa – chữ thường nghiêm ngặt và đại diện cho hệ sắp chữ gốc, bộ macro LaTeX và chuẩn LaTeX2e hiện hành."
          }
        ]
      },
      {
        "id": "lec6-t2",
        "title": "2. Cấu trúc Tài liệu: Preamble, Body, \\documentclass & \\maketitle",
        "theoryHtml": "<p>Mọi file <code>.tex</code> gồm 2 phần tách nhau tại <code>\\begin{document}</code>:</p>\n      <ul>\n        <li><strong>Preamble (trước <code>\\begin{document}</code>):</strong> Khai báo <code>\\documentclass[12pt, a4paper]{article}</code>, nạp gói <code>\\usepackage{amsmath}</code>, <code>\\usepackage{graphicx}</code> và lưu <code>\\title</code>, <code>\\author{...\\thanks{...}}</code>, <code>\\date{\\today}</code>.</li>\n        <li><strong>Body (giữa <code>\\begin{document}</code> và <code>\\end{document}</code>):</strong> Chứa nội dung hiển thị; bắt buộc gọi <code>\\maketitle</code> ở đây để in tiêu đề.</li>\n        <li><strong>Lớp tài liệu:</strong> <code>article</code> (bài báo, <strong>không có <code>\\chapter</code></strong>), <code>report</code>/<code>book</code> (có <code>\\chapter</code>), <code>letter</code> (thư), <code>beamer</code> (slide).</li>\n      </ul>",
        "tutorTip": "Preamble là phần khai báo cài đặt trước \\begin{document}; muốn in tiêu đề ra trang phải gọi \\maketitle trong Body.",
        "examples": [
          {
            "title": "Một tài liệu LaTeX hoàn chỉnh với Preamble, \\thanks và \\maketitle",
            "language": "latex",
            "code": "\\documentclass[12pt, a4paper]{article}\n\\usepackage{amsmath}\n\\usepackage{graphicx}\n\n\\title{My First Report}\n\\author{Student Name\\thanks{USTH ICT1.001}}\n\\date{\\today}\n\n\\begin{document}\n\\maketitle\n\nHello! This is my first LaTeX document.\n\\end{document}",
            "predictionPrompt": "Nếu bạn xóa dòng \\maketitle trong đoạn code trên rồi nhấn Recompile thì chuyện gì xảy ra?",
            "expectedOutput": "Tài liệu vẫn biên dịch thành công và in ra câu 'Hello! This is my first LaTeX document.', nhưng toàn bộ tiêu đề, tên tác giả, chú thích \\thanks và ngày tháng sẽ KHÔNG xuất hiện trên trang PDF.",
            "stepByStep": [
              "\\documentclass[12pt, a4paper]{article}: tùy chọn trong [ ], tên lớp bắt buộc trong { }.",
              "\\usepackage và \\title/\\author/\\date nằm ở Preamble; \\thanks{} lồng trong \\author{}.",
              "\\maketitle trong Body mới thực sự in khối tiêu đề và footnote ra PDF."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên \\maketitle hoặc đặt \\usepackage bên dưới \\begin{document}",
            "wrongCode": "\\begin{document}\n\\usepackage{amsmath}\n\\title{Report}\nHello!\n\\end{document}",
            "rightCode": "\\documentclass{article}\n\\usepackage{amsmath}\n\\title{Report}\n\\begin{document}\n\\maketitle\nHello!\n\\end{document}",
            "why": "\\usepackage chỉ được phép đặt trong Preamble (trước \\begin{document})."
          },
          {
            "mistake": "Nhầm lẫn vị trí ngoặc vuông [ ] và ngoặc nhọn { } trong \\documentclass",
            "wrongCode": "\\documentclass{12pt, a4paper}[article]",
            "rightCode": "\\documentclass[12pt, a4paper]{article}",
            "why": "Tham số tùy chọn luôn nằm trong [ ] trước, đối số bắt buộc nằm trong { } sau."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t2-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết bộ khung tài liệu LaTeX hoàn chỉnh gồm: khai báo lớp bài báo \\documentclass[12pt, a4paper]{article}, nạp gói toán học amsmath ở Preamble, và mở/đóng môi trường thân tài liệu document chứa một câu lời chào.",
            "code": "",
            "starterCode": "% 1. Preamble (truoc \\begin{document})\n\n\n% 2. Body\n",
            "checks": [
              {
                "label": "Khai báo \\documentclass với tùy chọn [12pt, a4paper] và lớp {article}",
                "mustMatchAny": [
                  "\\\\documentclass\\s*\\[\\s*12pt\\s*,\\s*a4paper\\s*\\]\\s*\\{\\s*article\\s*\\}",
                  "\\\\documentclass\\s*\\[\\s*a4paper\\s*,\\s*12pt\\s*\\]\\s*\\{\\s*article\\s*\\}"
                ]
              },
              {
                "label": "Nạp gói \\usepackage{amsmath} ở phần Preamble (trước \\begin{document})",
                "mustMatchAny": [
                  "\\\\usepackage\\s*\\{\\s*amsmath\\s*\\}[\\s\\S]*\\\\begin\\s*\\{\\s*document\\s*\\}"
                ]
              },
              {
                "label": "Đóng mở đầy đủ cặp \\begin{document} ... \\end{document}",
                "mustMatchAny": [
                  "\\\\begin\\s*\\{\\s*document\\s*\\}[\\s\\S]+\\\\end\\s*\\{\\s*document\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "\\documentclass[12pt, a4paper]{article}\n\\usepackage{amsmath}\n\n\\begin{document}\nHello! This is my first structured LaTeX document.\n\\end{document}",
            "hints": [
              "Gợi ý 1: Tham số phụ [12pt, a4paper] đặt trong ngoặc vuông trước đối số bắt buộc {article}.",
              "Gợi ý 2: Đặt \\usepackage{amsmath} phía trên \\begin{document}, rồi đóng tài liệu bằng \\end{document}."
            ],
            "explanation": "Mọi cài đặt lớp tài liệu và gói mở rộng phải nằm ở Preamble (trước \\begin{document}); phần văn bản hiển thị nằm gọn giữa \\begin{document} và \\end{document}."
          },
          {
            "id": "lec6-t2-ex2",
            "type": "code",
            "language": "latex",
            "question": "Hoàn thiện đoạn mã LaTeX để tạo khối tiêu đề gồm: \\title{...}, \\author{...} có lồng lệnh cảm ơn \\thanks{...} bên trong, ngày tự động \\date{\\today} ở Preamble, và lệnh hiển thị tiêu đề ra trang giấy bên trong Body.",
            "code": "",
            "starterCode": "\\documentclass{article}\n% Khai bao title, author (kem \\thanks), va date o day:\n\n\n\\begin{document}\n% Goi lenh in khoi tieu de o day:\n\nWelcome to ICT1.001!\n\\end{document}",
            "checks": [
              {
                "label": "Khai báo \\title{...} và \\date{\\today}",
                "mustMatchAny": [
                  "\\\\title\\s*\\{[^}]+\\}[\\s\\S]*\\\\date\\s*\\{\\s*\\\\today\\s*\\}",
                  "\\\\date\\s*\\{\\s*\\\\today\\s*\\}[\\s\\S]*\\\\title\\s*\\{[^}]+\\}"
                ]
              },
              {
                "label": "Khai báo \\author{...} có chứa \\thanks{...} bên trong ngoặc nhọn",
                "mustMatchAny": [
                  "\\\\author\\s*\\{[^}]*\\\\thanks\\s*\\{[^}]+\\}[^}]*\\}"
                ]
              },
              {
                "label": "Gọi lệnh \\maketitle bên trong \\begin{document} ... \\end{document}",
                "mustMatchAny": [
                  "\\\\begin\\s*\\{\\s*document\\s*\\}[\\s\\S]*\\\\maketitle[\\s\\S]*\\\\end\\s*\\{\\s*document\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "\\documentclass{article}\n\\title{ICT1.001 Lab Report}\n\\author{Nguyen Mai\\thanks{Supported by USTH}}\n\\date{\\today}\n\n\\begin{document}\n\\maketitle\nWelcome to ICT1.001!\n\\end{document}",
            "hints": [
              "Gợi ý 1: Đặt \\thanks{...} nằm ngay bên trong cặp ngoặc nhọn của \\author{Ten Tac Gia\\thanks{...}}.",
              "Gợi ý 2: Nếu chỉ khai báo ở Preamble mà thiếu \\maketitle sau \\begin{document} thì tiêu đề sẽ không xuất hiện!"
            ],
            "explanation": "\\title, \\author (kèm \\thanks tạo footnote hoa thị) và \\date{\\today} lưu thông tin ở Preamble; lệnh \\maketitle trong Body mới thực sự xuất khối tiêu đề ra trang."
          }
        ]
      },
      {
        "id": "lec6-t3",
        "title": "3. Cú pháp Lệnh, Ghi chú (%), Môi trường & Ký tự Đặc biệt",
        "theoryHtml": "<p>LaTeX nhận diện cấu trúc qua <strong>lệnh</strong> (<code>\\cmd[opt]{arg}</code>), <strong>môi trường</strong> (<code>\\begin{name}...\\end{name}</code>) và các ký tự đặc biệt:</p>\n      <table>\n        <thead><tr><th>Ký tự</th><th>Vai trò trong LaTeX</th><th>In ký tự thật</th></tr></thead>\n        <tbody>\n          <tr><td><code>\\</code> / <code>\\\\</code></td><td>Mở đầu lệnh / Ngắt dòng hoặc kết thúc hàng bảng</td><td><code>\\textbackslash</code></td></tr>\n          <tr><td><code>{ }</code></td><td>Gom nhóm đối số (không hiện ra PDF)</td><td><code>\\{</code> và <code>\\}</code></td></tr>\n          <tr><td><code>%</code></td><td>Bắt đầu ghi chú (bỏ qua phần còn lại của dòng)</td><td><code>\\%</code></td></tr>\n          <tr><td><code>&amp;</code> / <code>~</code></td><td>Tách cột bảng &amp; căn <code>align</code> / Khoảng trắng không ngắt dòng</td><td><code>\\&amp;</code></td></tr>\n        </tbody>\n      </table>",
        "tutorTip": "Đừng nhầm với Python: trong LaTeX dấu % là comment (còn Python dùng #), và muốn in % hay { } phải thêm \\ phía trước.",
        "examples": [
          {
            "title": "Phân tích lệnh, comment và ký tự đặc biệt trong một đoạn mã",
            "language": "latex",
            "code": "% Bang diem tom tat\n\\begin{tabular}{l r}\nName & Score \\\\ % Ket thuc hang tieu de\nAn & 95\\% \\\\\n\\end{tabular}",
            "predictionPrompt": "Có bao nhiêu phần được LaTeX bỏ qua do comment, và tại sao phải viết 95\\% thay vì 95%?",
            "expectedOutput": "Bảng 2 cột gồm dòng tiêu đề 'Name | Score' và dòng dữ liệu 'An | 95%'. Hai phần ghi chú sau dấu % không xuất hiện.",
            "stepByStep": [
              "Dấu % ở dòng 1 và cuối dòng 3 ẩn toàn bộ phần ghi chú phía sau.",
              "Trong bảng: & tách cột, \\\\ kết thúc hàng, 95\\% in ký tự phần trăm thật không làm hỏng \\\\."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên đóng ngoặc nhọn { } hoặc đóng sai tên môi trường",
            "wrongCode": "\\begin{itemize}\n  \\item First point\n\\end{enumerate}",
            "rightCode": "\\begin{itemize}\n  \\item First point\n\\end{itemize}",
            "why": "Tên môi trường trong \\begin{...} và \\end{...} bắt buộc phải khớp nhau tuyệt đối."
          },
          {
            "mistake": "Dùng ngoặc nhọn { } trần trong công thức toán tập hợp",
            "wrongCode": "\\( A = {1, 2, 3} \\)",
            "rightCode": "\\( A = \\{1, 2, 3\\} \\)",
            "why": "Ngoặc nhọn { } trần chỉ gom đối số nên bị ẩn; tập hợp phải viết \\{ và \\}."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t3-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết một đoạn LaTeX gồm: (1) một dòng ghi chú (comment) bắt đầu bằng %, và (2) một dòng văn bản hiển thị câu \"Pass rate: 95%\" sao cho ký hiệu phần trăm không bị LaTeX hiểu nhầm thành comment.",
            "code": "",
            "starterCode": "% Sua dong duoi day de hien thi dung dau phan tram:\nPass rate: 95",
            "checks": [
              {
                "label": "Có ít nhất một dòng ghi chú bắt đầu bằng dấu %",
                "mustMatchAny": [
                  "^\\s*%[^\\n]+"
                ]
              },
              {
                "label": "Escape đúng ký tự phần trăm bằng \\% (95\\%)",
                "mustMatchAny": [
                  "95\\s*\\\\%"
                ]
              }
            ],
            "sampleSolution": "% Thong ke ty le qua mon ICT1.001\nPass rate: 95\\%",
            "hints": [
              "Gợi ý 1: Dấu % trần sẽ biến phần còn lại của dòng thành ghi chú.",
              "Gợi ý 2: Thêm dấu gạch chéo ngược phía trước thành 95\\% để in ký tự % ra tài liệu."
            ],
            "explanation": "Trong LaTeX, % dùng để bắt đầu ghi chú; khi muốn in ký hiệu phần trăm thật ra trang PDF, ta bắt buộc escape bằng \\%."
          },
          {
            "id": "lec6-t3-ex2",
            "type": "code",
            "language": "latex",
            "question": "Viết biểu thức toán nội dòng (inline math dùng \\( ... \\) hoặc $ ... $) biểu diễn tập hợp S = {1, 2, 3} sao cho hai dấu ngoặc nhọn của tập hợp thực sự hiển thị trên trang PDF.",
            "code": "",
            "starterCode": "% Viet cong thuc inline math bieu dien tap hop S = {1, 2, 3}:\n",
            "checks": [
              {
                "label": "Bọc biểu thức trong chế độ toán nội dòng \\( ... \\) hoặc $ ... $",
                "mustMatchAny": [
                  "\\\\\\([\\s\\S]+\\\\\\)",
                  "\\$[^$]+\\$"
                ]
              },
              {
                "label": "Escape cả hai dấu ngoặc nhọn hiển thị bằng \\{ và \\}",
                "mustMatchAny": [
                  "S\\s*=\\s*\\\\\\{\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\\\\\}"
                ]
              }
            ],
            "sampleSolution": "\\( S = \\{1, 2, 3\\} \\)",
            "hints": [
              "Gợi ý 1: Ngoặc nhọn { } trần chỉ dùng để gom đối số cho lệnh và sẽ bị ẩn khi biên dịch.",
              "Gợi ý 2: Viết \\{ và \\} bên trong cặp \\( ... \\) hoặc $ ... $."
            ],
            "explanation": "Vì { } là ký tự đặc biệt gom nhóm đối số trong LaTeX, mọi dấu ngoặc nhọn muốn hiển thị trong công thức toán đều phải viết dưới dạng \\{ và \\}."
          }
        ]
      },
      {
        "id": "lec6-t4",
        "title": "4. Định dạng Văn bản & Quy tắc Ngữ cảnh của \\emph{}",
        "theoryHtml": "<p>Các lệnh định dạng chỉ áp dụng cho văn bản bên trong cặp <code>{ }</code> và có thể lồng nhau (ví dụ <code>\\textbf{\\textit{text}}</code>):</p>\n      <ul>\n        <li><code>\\textbf{...}</code>: <strong>In đậm</strong> &nbsp;|&nbsp; <code>\\textit{...}</code>: <em>In nghiêng</em> &nbsp;|&nbsp; <code>\\underline{...}</code>: <u>Gạch chân</u>.</li>\n        <li><strong><code>\\emph{...}</code> (Bẫy đề thi 8+):</strong> Kiểu hiển thị <em>phụ thuộc ngữ cảnh</em> — đặt trong chữ đứng/đậm sẽ in <strong>nghiêng</strong>, nhưng đặt lồng bên trong <code>\\textit{...}</code> sẽ <strong>đảo ngược về chữ đứng thẳng (upright)</strong>!</li>\n      </ul>",
        "tutorTip": "\\emph là công tắc tương phản: nằm ngoài chữ thường thì nghiêng, nằm trong \\textit{} thì bật ngược về chữ đứng thẳng!",
        "examples": [
          {
            "title": "So sánh trực tiếp 3 ngữ cảnh của \\emph{}",
            "language": "latex",
            "code": "1. Normal: Some \\emph{discoveries} in science.\n2. Inside italic: \\textit{Some \\emph{discoveries} in science.}\n3. Inside bold: \\textbf{Some \\emph{discoveries} in science.}",
            "predictionPrompt": "Ở dòng số 2, từ 'discoveries' sẽ in nghiêng, in đậm hay in chữ đứng thường?",
            "expectedOutput": "Dòng 1: 'discoveries' in nghiêng. Dòng 2: cả câu in nghiêng NGOẠI TRỪ từ 'discoveries' in đứng thẳng (upright). Dòng 3: cả câu in đậm, riêng 'discoveries' vừa đậm vừa nghiêng.",
            "stepByStep": [
              "Nền chữ thường hoặc \\textbf -> \\emph{discoveries} in nghiêng.",
              "Nền đã in nghiêng (\\textit) -> \\emph{discoveries} đảo ngược lại thành chữ đứng thẳng."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Nghĩ rằng \\emph{} bên trong \\textit{} vẫn giữ nguyên chữ in nghiêng",
            "wrongCode": "In \\textit{very \\emph{important} note}, all three words appear italic.",
            "rightCode": "'very' and 'note' are italic, while 'important' becomes upright (roman).",
            "why": "\\emph{} lồng trong \\textit{} tự động chuyển thành chữ đứng thẳng để tạo tương phản."
          },
          {
            "mistake": "Viết nhầm tên lệnh sang kiểu HTML hoặc thiếu hậu tố bf/it",
            "wrongCode": "\\bold{Important} and \\italic{Note}",
            "rightCode": "\\textbf{Important} and \\textit{Note}",
            "why": "LaTeX dùng \\textbf và \\textit (không có lệnh \\bold hay \\italic)."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t4-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết câu LaTeX định dạng từ \"Python\" in đậm, cụm \"scientific computing\" gạch chân, và từ \"fast\" vừa in đậm vừa in nghiêng (lồng hai lệnh định dạng).",
            "code": "",
            "starterCode": "% Dinh dang Python (dam), scientific computing (gach chan), fast (vua dam vua nghieng):\nPython makes scientific computing very fast.",
            "checks": [
              {
                "label": "In đậm từ Python bằng \\textbf{Python}",
                "mustMatchAny": [
                  "\\\\textbf\\s*\\{\\s*Python\\s*\\}"
                ]
              },
              {
                "label": "Gạch chân cụm scientific computing bằng \\underline{scientific computing}",
                "mustMatchAny": [
                  "\\\\underline\\s*\\{\\s*scientific\\s+computing\\s*\\}"
                ]
              },
              {
                "label": "Lồng \\textbf và \\textit cho từ fast",
                "mustMatchAny": [
                  "\\\\textbf\\s*\\{\\s*\\\\textit\\s*\\{\\s*fast\\s*\\}\\s*\\}",
                  "\\\\textit\\s*\\{\\s*\\\\textbf\\s*\\{\\s*fast\\s*\\}\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "\\textbf{Python} makes \\underline{scientific computing} very \\textbf{\\textit{fast}}.",
            "hints": [
              "Gợi ý 1: Ba lệnh định dạng tương ứng là \\textbf{...}, \\underline{...} và \\textit{...}.",
              "Gợi ý 2: Để vừa đậm vừa nghiêng, đặt \\textit{fast} nằm bên trong ngoặc nhọn của \\textbf{...}."
            ],
            "explanation": "Các lệnh \\textbf, \\textit, \\underline chỉ tác động trong phạm vi ngoặc nhọn { } của chúng và có thể lồng nhau như \\textbf{\\textit{fast}}."
          },
          {
            "id": "lec6-t4-ex2",
            "type": "code",
            "language": "latex",
            "question": "Viết một câu LaTeX in nghiêng toàn bộ bằng \\textit{...}, nhưng dùng lệnh nhấn mạnh theo ngữ cảnh \\emph{...} cho riêng từ \"not\" bên trong để từ \"not\" tự động đảo chiều về chữ đứng thẳng (upright).",
            "code": "",
            "starterCode": "% Dung \\textit bao ngoai ca cau va \\emph cho tu \"not\" o ben trong:\nLaTeX is not a WYSIWYG word processor.",
            "checks": [
              {
                "label": "Bao câu văn bằng lệnh in nghiêng \\textit{...}",
                "mustMatchAny": [
                  "\\\\textit\\s*\\{[\\s\\S]+\\}"
                ]
              },
              {
                "label": "Lồng \\emph{not} bên trong phạm vi của \\textit{...}",
                "mustMatchAny": [
                  "\\\\textit\\s*\\{[^}]*\\\\emph\\s*\\{\\s*not\\s*\\}[^}]*\\}"
                ]
              }
            ],
            "sampleSolution": "\\textit{LaTeX is \\emph{not} a WYSIWYG word processor.}",
            "hints": [
              "Gợi ý 1: Mở đầu bằng \\textit{ và đóng } ở cuối câu.",
              "Gợi ý 2: Thay từ not bên trong câu bằng \\emph{not}."
            ],
            "explanation": "Khi nằm bên trong văn bản đang in nghiêng (\\textit), lệnh \\emph{not} tự động đảo ngược kiểu chữ về đứng thẳng (upright) để nổi bật giữa câu."
          }
        ]
      },
      {
        "id": "lec6-t5",
        "title": "5. Chèn Hình ảnh (graphicx), Chú thích, Nhãn & Tham chiếu chéo",
        "theoryHtml": "<p>Cần nạp <code>\\usepackage{graphicx}</code> ở Preamble (có thể đặt thư mục ảnh bằng <code>\\graphicspath{{images/}}</code>).</p>\n      <ul>\n        <li><code>\\begin{figure}[h!]</code>: Khung hình (<code>[h!]</code> gợi ý đặt gần vị trí hiện tại); <code>\\centering</code> căn giữa.</li>\n        <li><code>\\includegraphics[width=0.6\\textwidth]{diagram.png}</code>: Chèn ảnh theo tỷ lệ chiều rộng dòng.</li>\n        <li><code>\\caption{...}</code> tạo chú thích có số tự động; <code>\\label{fig:...}</code> gắn nhãn <strong>(BẮT BUỘC đặt SAU <code>\\caption</code>!)</strong>.</li>\n        <li><code>Figure~\\ref{fig:...}</code> chèn số hình (dấu <code>~</code> chống rớt dòng); <code>\\pageref{fig:...}</code> chèn số trang.</li>\n      </ul>",
        "tutorTip": "Quy tắc vàng: \\caption sinh ra số thứ tự, \\label chụp lấy số đó — luôn đặt \\label ngay SAU \\caption!",
        "examples": [
          {
            "title": "Tham chiếu chéo an toàn khi thêm/bớt hình trong báo cáo dài",
            "language": "latex",
            "code": "\\begin{figure}[h]\n  \\centering\n  \\includegraphics[width=0.5\\textwidth]{mesh}\n  \\caption{A nice plot.}\n  \\label{fig:mesh1}\n\\end{figure}\nSee Figure~\\ref{fig:mesh1} on page~\\pageref{fig:mesh1}.",
            "predictionPrompt": "Tại sao dùng \\ref{fig:mesh1} lại an toàn hơn việc tự gõ tay chữ 'Figure 1'?",
            "expectedOutput": "Hiển thị hình căn giữa rộng bằng 50% chiều rộng dòng chữ, bên dưới có 'Figure 1: A nice plot.', và câu văn hiện 'See Figure 1 on page 1.' (tự động đổi thành Figure 2 nếu chèn thêm hình khác lên trên).",
            "stepByStep": [
              "width=0.5\\textwidth co ảnh bằng 50% độ rộng dòng chữ.",
              "\\caption tăng bộ đếm hình -> \\label{fig:mesh1} đặt ngay sau để gắn đúng số.",
              "\\ref chèn số hình, \\pageref chèn số trang tự động khi Recompile."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Đặt \\label trước \\caption trong figure hoặc table",
            "wrongCode": "\\begin{figure}[h!]\n  \\includegraphics{diagram.png}\n  \\label{fig:system}\n  \\caption{System diagram.}\n\\end{figure}",
            "rightCode": "\\begin{figure}[h!]\n  \\includegraphics{diagram.png}\n  \\caption{System diagram.}\n  \\label{fig:system}\n\\end{figure}",
            "why": "Đặt \\label trước \\caption khiến \\ref tham chiếu nhầm sang số thứ tự của \\section trước đó."
          },
          {
            "mistake": "Quên nạp gói graphicx hoặc viết sai thành \\usepackage{graphics} khi dùng tùy chọn [width=...]",
            "wrongCode": "% Thieu \\usepackage{graphicx}\n\\includegraphics[width=0.6\\textwidth]{diagram.png}",
            "rightCode": "\\usepackage{graphicx} % Trong Preamble\n% ...\n\\includegraphics[width=0.6\\textwidth]{diagram.png}",
            "why": "Thiếu \\usepackage{graphicx} ở Preamble sẽ làm lệnh \\includegraphics[width=...] báo lỗi."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t5-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết môi trường \\begin{figure}[h!] ... \\end{figure} hoàn chỉnh để căn giữa bức ảnh \"diagram.png\" với độ rộng 0.6\\textwidth, đặt chú thích \\caption{System architecture.} và gắn nhãn \\label{fig:arch} đúng thứ tự chuẩn.",
            "code": "",
            "starterCode": "\\begin{figure}[h!]\n  % Hoan thien cac lenh can giua, chen anh, caption va label:\n\n\\end{figure}",
            "checks": [
              {
                "label": "Căn giữa bằng \\centering và chèn ảnh \\includegraphics[width=0.6\\textwidth]{diagram.png}",
                "mustMatchAny": [
                  "\\\\centering[\\s\\S]*\\\\includegraphics\\s*\\[\\s*width\\s*=\\s*0\\.6\\\\textwidth\\s*\\]\\s*\\{\\s*diagram(?:\\.png)?\\s*\\}"
                ]
              },
              {
                "label": "Đặt \\label{fig:arch} nằm PHÍA SAU lệnh \\caption{...}",
                "mustMatchAny": [
                  "\\\\caption\\s*\\{[^}]+\\}\\s*\\\\label\\s*\\{\\s*fig:arch\\s*\\}"
                ]
              },
              {
                "label": "Đóng mở đầy đủ môi trường \\begin{figure} ... \\end{figure}",
                "mustMatchAny": [
                  "\\\\begin\\s*\\{\\s*figure\\s*\\}(?:\\s*\\[[^\\]]*\\])?[\\s\\S]+\\\\end\\s*\\{\\s*figure\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "\\begin{figure}[h!]\n  \\centering\n  \\includegraphics[width=0.6\\textwidth]{diagram.png}\n  \\caption{System architecture.}\n  \\label{fig:arch}\n\\end{figure}",
            "hints": [
              "Gợi ý 1: Cú pháp chèn ảnh có chỉnh kích thước là \\includegraphics[width=0.6\\textwidth]{diagram.png}.",
              "Gợi ý 2: Bắt buộc đặt \\caption{...} trước rồi mới đến \\label{fig:arch} ở dòng kế tiếp!"
            ],
            "explanation": "Trong môi trường figure, \\caption sinh số thứ tự tự động cho hình nên \\label{fig:arch} phải đứng sau \\caption để bắt đúng con số đó."
          },
          {
            "id": "lec6-t5-ex2",
            "type": "code",
            "language": "latex",
            "question": "Viết câu văn tham chiếu chéo đến nhãn fig:arch vừa tạo, hiển thị cả số thứ tự hình (dùng Figure~\\ref{...}) lẫn số trang chứa hình (dùng page~\\pageref{...}).",
            "code": "",
            "starterCode": "% Tham chieu so hinh va so trang cua nhan fig:arch (dung dau ~):\nAs shown in ...",
            "checks": [
              {
                "label": "Tham chiếu số hình kèm dấu ~ không ngắt dòng: Figure~\\ref{fig:arch}",
                "mustMatchAny": [
                  "Figure~\\\\ref\\s*\\{\\s*fig:arch\\s*\\}"
                ]
              },
              {
                "label": "Tham chiếu số trang: \\pageref{fig:arch}",
                "mustMatchAny": [
                  "\\\\pageref\\s*\\{\\s*fig:arch\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "As shown in Figure~\\ref{fig:arch} on page~\\pageref{fig:arch}, the system has three modules.",
            "hints": [
              "Gợi ý 1: Dùng dấu ngã ~ nối giữa chữ Figure và \\ref{fig:arch} để số không bị rớt lẻ xuống đầu dòng sau.",
              "Gợi ý 2: Dùng lệnh \\pageref{fig:arch} để lấy số trang tự động."
            ],
            "explanation": "\\ref{fig:arch} chèn số thứ tự hình, \\pageref{fig:arch} chèn số trang xuất hiện hình, còn dấu ~ giữ chữ và số luôn nằm trên cùng một dòng."
          }
        ]
      },
      {
        "id": "lec6-t6",
        "title": "6. Tạo Danh sách Không thứ tự (itemize) & Có thứ tự (enumerate)",
        "theoryHtml": "<p>Mọi phần tử trong danh sách LaTeX đều bắt đầu bằng lệnh <code>\\item</code>:</p>\n      <ul>\n        <li><code>\\begin{itemize} ... \\end{itemize}</code>: Danh sách <strong>dấu chấm đầu dòng</strong> (unordered / bullet points) khi thứ tự không quan trọng.</li>\n        <li><code>\\begin{enumerate} ... \\end{enumerate}</code>: Danh sách <strong>đánh số tự động</strong> <code>1., 2., 3.</code> (ordered) khi trình tự các bước quan trọng.</li>\n      </ul>",
        "tutorTip": "Nhớ nhanh: itemize = dấu chấm tròn (•), enumerate = đếm số tự động (1, 2, 3), và mọi dòng mục đều mở đầu bằng \\item.",
        "examples": [
          {
            "title": "So sánh itemize và enumerate trên cùng cấu trúc \\item",
            "language": "latex",
            "code": "% Danh sach khong thu tu\n\\begin{itemize}\n  \\item Tea\n  \\item Coffee\n\\end{itemize}\n\n% Quy trinh 3 buoc co thu tu\n\\begin{enumerate}\n  \\item Open the file.\n  \\item Edit the text.\n  \\item Recompile the document.\n\\end{enumerate}",
            "predictionPrompt": "Nếu bạn muốn thêm một bước mới chèn vào giữa bước 1 và bước 2 trong enumerate, bạn có cần sửa lại các con số không?",
            "expectedOutput": "Khối đầu in • Tea, • Coffee. Khối sau tự động in 1. Open the file., 2. Edit the text., 3. Recompile the document. Khi chèn thêm \\item mới vào giữa, LaTeX tự đánh số lại 1, 2, 3, 4.",
            "stepByStep": [
              "Hai môi trường dùng chung cú pháp \\item, chỉ khác tên môi trường bao ngoài.",
              "Không tự gõ tay số \"1.\" sau \\item trong enumerate vì LaTeX tự đánh số."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên lệnh \\item bên trong môi trường danh sách",
            "wrongCode": "\\begin{itemize}\n  Tea\n  Coffee\n\\end{itemize}",
            "rightCode": "\\begin{itemize}\n  \\item Tea\n  \\item Coffee\n\\end{itemize}",
            "why": "Thiếu lệnh \\item đầu mục sẽ gây lỗi biên dịch (missing \\item)."
          },
          {
            "mistake": "Dùng tên thẻ HTML ul / ol thay vì itemize / enumerate",
            "wrongCode": "\\begin{ul} \\item Tea \\end{ul}",
            "rightCode": "\\begin{itemize} \\item Tea \\end{itemize}",
            "why": "LaTeX dùng itemize và enumerate, không dùng thẻ HTML ul/ol."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t6-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết môi trường danh sách KHÔNG thứ tự (bullet points) trong LaTeX liệt kê 3 ngôn ngữ/công cụ: LaTeX, Python, NumPy.",
            "code": "",
            "starterCode": "% Tao danh sach dau cham tron (itemize) gom 3 muc:\n",
            "checks": [
              {
                "label": "Mở và đóng đúng môi trường \\begin{itemize} ... \\end{itemize}",
                "mustMatchAny": [
                  "\\\\begin\\s*\\{\\s*itemize\\s*\\}[\\s\\S]+\\\\end\\s*\\{\\s*itemize\\s*\\}"
                ]
              },
              {
                "label": "Khai báo đủ 3 mục bằng lệnh \\item cho LaTeX, Python và NumPy",
                "mustMatchAny": [
                  "\\\\item\\s+LaTeX[\\s\\S]*\\\\item\\s+Python[\\s\\S]*\\\\item\\s+NumPy"
                ]
              }
            ],
            "sampleSolution": "\\begin{itemize}\n  \\item LaTeX\n  \\item Python\n  \\item NumPy\n\\end{itemize}",
            "hints": [
              "Gợi ý 1: Danh sách không thứ tự sử dụng môi trường itemize.",
              "Gợi ý 2: Mỗi dòng mục con bên trong phải bắt đầu bằng lệnh \\item."
            ],
            "explanation": "Môi trường itemize tạo danh sách dấu chấm tròn (unordered list), trong đó mỗi phần tử bắt buộc mở đầu bằng \\item."
          },
          {
            "id": "lec6-t6-ex2",
            "type": "code",
            "language": "latex",
            "question": "Viết môi trường danh sách CÓ đánh số thứ tự tự động 1, 2, 3 trong LaTeX mô tả quy trình 3 bước trên Overleaf: Edit source, Click Recompile, Download PDF.",
            "code": "",
            "starterCode": "% Tao danh sach danh so tu dong (enumerate) gom 3 buoc:\n",
            "checks": [
              {
                "label": "Mở và đóng đúng môi trường \\begin{enumerate} ... \\end{enumerate}",
                "mustMatchAny": [
                  "\\\\begin\\s*\\{\\s*enumerate\\s*\\}[\\s\\S]+\\\\end\\s*\\{\\s*enumerate\\s*\\}"
                ]
              },
              {
                "label": "Dùng ít nhất 3 lệnh \\item (không tự gõ tay số 1., 2., 3.)",
                "mustMatchAny": [
                  "\\\\item\\s+[A-Za-z][\\s\\S]*\\\\item\\s+[A-Za-z][\\s\\S]*\\\\item\\s+[A-Za-z]"
                ]
              }
            ],
            "sampleSolution": "\\begin{enumerate}\n  \\item Edit source\n  \\item Click Recompile\n  \\item Download PDF\n\\end{enumerate}",
            "hints": [
              "Gợi ý 1: Danh sách đánh số tự động dùng môi trường enumerate.",
              "Gợi ý 2: Chỉ viết \\item rồi đến nội dung chữ, tuyệt đối không gõ thêm số \"1.\" sau \\item."
            ],
            "explanation": "enumerate tự động đánh số 1., 2., 3. cho từng lệnh \\item và tự cập nhật lại số khi bạn chèn hoặc xóa bước."
          }
        ]
      },
      {
        "id": "lec6-t7",
        "title": "7. Soạn thảo Toán học: Chế độ Toán, amsmath & Các ký hiệu chuẩn",
        "theoryHtml": "<p>Hai chế độ toán chính: <strong>Inline</strong> (<code>\\(...\\)</code>, <code>$...$</code>, <code>math</code>) nằm trong dòng văn bản và <strong>Display</strong> (tách riêng dòng căn giữa).</p>\n      <ul>\n        <li><strong>Display không số:</strong> <code>\\[...\\]</code>, <code>displaymath</code>, <code>equation*</code> (cần <code>\\usepackage{amsmath}</code>). <strong>Có số:</strong> <code>equation</code>, <code>align</code> (cần <code>amsmath</code>).</li>\n        <li><strong>Cú pháp cốt lõi:</strong> <code>\\frac{tử}{mẫu}</code>, <code>\\sqrt{x}</code>, <code>\\sum_{i=1}^{n}</code>, <code>\\int_a^b f(x)\\,dx</code>. Chỉ số/số mũ nhiều hơn 1 ký tự <strong>phải bọc <code>{ }</code></strong> (<code>x_{10}</code>, <code>x^{n+1}</code>).</li>\n        <li><strong>Ký hiệu chuẩn:</strong> Chữ Hy Lạp (<code>\\alpha, \\beta, \\pi, \\Delta, \\Omega</code>), hàm chuẩn có <code>\\</code> (<code>\\sin, \\cos, \\log</code>), quan hệ &amp; mũi tên (<code>\\leq, \\geq, \\neq, \\approx, \\in, \\to, \\infty, \\forall, \\exists</code>).</li>\n      </ul>",
        "tutorTip": "Ba bẫy toán hay gặp nhất: quên { } ở x_{10}/x^{n+1}, quên \\usepackage{amsmath} cho equation*/align, và gõ sin(x) thiếu dấu \\.",
        "examples": [
          {
            "title": "Kết hợp phân số, căn thức, tích phân và môi trường equation*",
            "language": "latex",
            "code": "% Can khai bao \\usepackage{amsmath} o Preamble\n\\begin{equation*}\n  \\int_0^1 \\frac{dx}{e^{2x}} = \\frac{\\sqrt{a^2 + b_{10}^2}}{2\\pi}\n\\end{equation*}",
            "predictionPrompt": "Phương trình trên có được đánh số (1) ở lề phải không, và điều gì xảy ra nếu viết e^2x thay vì e^{2x}?",
            "expectedOutput": "Phương trình hiển thị căn giữa trên dòng riêng, KHÔNG có số thứ tự (nhờ dấu * trong equation*). Nếu viết e^2x không có ngoặc nhọn, kết quả sẽ bị hiểu sai thành (e^2) nhân với x!",
            "stepByStep": [
              "equation* (từ amsmath) hiển thị công thức căn giữa không đánh số.",
              "e^{2x} và b_{10}^2 dùng { } để gom đủ cụm nhiều ký tự."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên ngoặc nhọn { } khi viết số mũ hoặc chỉ số dưới dài hơn 1 ký tự",
            "wrongCode": "\\( x_10 + 2^n+1 \\)",
            "rightCode": "\\( x_{10} + 2^{n+1} \\)",
            "why": "Toán tử _ và ^ chỉ áp dụng cho đúng 1 ký tự kế tiếp nếu không bọc ngoặc nhọn { }."
          },
          {
            "mistake": "Dùng môi trường equation* hoặc align mà quên nạp \\usepackage{amsmath}",
            "wrongCode": "\\documentclass{article}\n\\begin{document}\n\\begin{equation*} E = mc^2 \\end{equation*}\n\\end{document}",
            "rightCode": "\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\n\\begin{equation*} E = mc^2 \\end{equation*}\n\\end{document}",
            "why": "Các môi trường equation*, align, align* không có sẵn nếu thiếu \\usepackage{amsmath}."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t7-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết công thức toán Display không đánh số (dùng \\[ ... \\] hoặc equation*) biểu diễn phương trình: x_{10}^2 + y^{n+1} = phân số có tử là căn bậc hai của (a + b) và mẫu là c.",
            "code": "",
            "starterCode": "% Viet cong thuc display khong danh so:\n\\[\n  \n\\]",
            "checks": [
              {
                "label": "Viết đúng chỉ số dưới và số mũ nhiều ký tự có ngoặc nhọn: x_{10}^2 và y^{n+1}",
                "mustMatchAny": [
                  "x_\\{10\\}\\^2\\s*\\+\\s*y\\^\\{n\\+1\\}",
                  "x\\^2_\\{10\\}\\s*\\+\\s*y\\^\\{n\\+1\\}"
                ]
              },
              {
                "label": "Viết đúng phân số \\frac{\\sqrt{a+b}}{c}",
                "mustMatchAny": [
                  "\\\\frac\\s*\\{\\s*\\\\sqrt\\s*\\{\\s*a\\s*\\+\\s*b\\s*\\}\\s*\\}\\s*\\{\\s*c\\s*\\}"
                ]
              },
              {
                "label": "Đặt trong chế độ display không đánh số \\[ ... \\] hoặc equation*",
                "mustMatchAny": [
                  "\\\\\\[[\\s\\S]+\\\\\\]",
                  "\\\\begin\\s*\\{\\s*equation\\*\\s*\\}[\\s\\S]+\\\\end\\s*\\{\\s*equation\\*\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "\\[\n  x_{10}^2 + y^{n+1} = \\frac{\\sqrt{a+b}}{c}\n\\]",
            "hints": [
              "Gợi ý 1: Chỉ số 10 và mũ n+1 đều dài hơn 1 ký tự nên bắt buộc phải bọc trong ngoặc nhọn: x_{10}^2 và y^{n+1}.",
              "Gợi ý 2: Đặt \\sqrt{a+b} vào ngoặc nhọn thứ nhất (tử số) của \\frac{...}{c}."
            ],
            "explanation": "Trong chế độ toán LaTeX, _ và ^ chỉ nhận đúng 1 ký tự hoặc một cụm {...}; \\frac{tử}{mẫu} kết hợp \\sqrt{...} tạo phân số chứa căn thức chuẩn xác."
          },
          {
            "id": "lec6-t7-ex2",
            "type": "code",
            "language": "latex",
            "question": "Viết môi trường phương trình CÓ đánh số tự động (equation) biểu diễn tổng từ i=1 đến n của \\sin(\\alpha_i) cộng với tích phân từ 0 đến \\pi của \\cos(x) dx.",
            "code": "",
            "starterCode": "\\begin{equation}\n  % Viet tong \\sum va tich phan \\int voi \\sin, \\cos dung chuan:\n\n\\end{equation}",
            "checks": [
              {
                "label": "Bao ngoài bằng môi trường đánh số \\begin{equation} ... \\end{equation}",
                "mustMatchAny": [
                  "\\\\begin\\s*\\{\\s*equation\\s*\\}[\\s\\S]+\\\\end\\s*\\{\\s*equation\\s*\\}"
                ]
              },
              {
                "label": "Viết tổng \\sum_{i=1}^{n} (hoặc \\sum_{i=1}^n) kèm hàm \\sin và chữ Hy Lạp \\alpha",
                "mustMatchAny": [
                  "\\\\sum_\\{i=1\\}\\^(?:\\{n\\}|n)\\s*\\\\sin\\s*\\(\\s*\\\\alpha(?:_i|_\\{i\\})?\\s*\\)"
                ]
              },
              {
                "label": "Viết tích phân \\int_0^{\\pi} (hoặc \\int_{0}^{\\pi}) kèm hàm \\cos(x)",
                "mustMatchAny": [
                  "\\\\int_(?:\\{0\\}|0)\\^(?:\\{\\\\pi\\}|\\\\pi)\\s*\\\\cos\\s*\\(\\s*x\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "\\begin{equation}\n  \\sum_{i=1}^{n} \\sin(\\alpha_i) + \\int_0^{\\pi} \\cos(x)\\,dx\n\\end{equation}",
            "hints": [
              "Gợi ý 1: Nhớ đặt dấu \\ trước tên hàm lượng giác (\\sin, \\cos) và chữ cái Hy Lạp (\\alpha, \\pi).",
              "Gợi ý 2: Cận dưới dùng _ và cận trên dùng ^ cho cả \\sum_{i=1}^{n} lẫn \\int_0^{\\pi}."
            ],
            "explanation": "Môi trường equation tự đánh số thứ tự phương trình; \\sin và \\cos có dấu \\ sẽ in chữ đứng chuẩn toán học thay vì in nghiêng như tích các biến rời."
          }
        ]
      },
      {
        "id": "lec6-t8",
        "title": "8. Ngoặc Co giãn Động (\\left...\\right) & Chỉnh Kích thước Ngoặc Thủ công",
        "theoryHtml": "<p>Dùng <code>\\left( ... \\right)</code>, <code>\\left[ ... \\right]</code>, <code>\\left\\{ ... \\right\\}</code> để ngoặc tự phóng to khớp chiều cao phân số/tích phân.</p>\n      <ul>\n        <li><strong>Quy tắc cân bằng (Bẫy 8+):</strong> Mỗi <code>\\left</code> phải có đúng một <code>\\right</code>. Trong <code>align</code>/<code>align*</code>, <code>\\left</code> và <code>\\right</code> <strong>phải cân bằng trên CÙNG MỘT DÒNG và CÙNG PHÍA của <code>&amp;</code></strong> — nếu ngắt dòng phải đóng/mở bằng ngoặc vô hình <code>\\right.</code> và <code>\\left.</code>!</li>\n        <li><strong>Chỉnh cỡ thủ công (tăng dần):</strong> <code>\\bigl</code> &lt; <code>\\Bigl</code> &lt; <code>\\biggl</code> &lt; <code>\\Biggl</code> (trái) và <code>\\bigr</code> &lt; <code>\\Bigr</code> &lt; <code>\\biggr</code> &lt; <code>\\Biggr</code> (phải).</li>\n      </ul>",
        "tutorTip": "Thấy \\left( và \\right) nằm ở hai dòng khác nhau trong align* là lỗi ngay — phải chèn ngoặc vô hình \\right. cuối dòng 1 và \\left. đầu dòng 2.",
        "examples": [
          {
            "title": "Sửa lỗi \\left...\\right vắt qua hai dòng trong môi trường align*",
            "language": "latex",
            "code": "\\begin{align*}\n  y = 1 + & \\left( \\frac{1}{x} + \\frac{1}{x^2} + \\ldots \\right. \\\\\n          & \\left. \\quad + \\frac{1}{x^{n-1}} + \\frac{1}{x^n} \\right)\n\\end{align*}",
            "predictionPrompt": "Trong đoạn code trên, \\right. ở cuối dòng 1 và \\left. ở đầu dòng 2 có in dấu chấm nào ra màn hình không?",
            "expectedOutput": "KHÔNG in dấu chấm nào! Dấu chấm sau \\right và \\left chỉ báo hiệu 'đóng/mở ngoặc rỗng vô hình' để mỗi dòng và mỗi phía sau dấu & đều cân bằng cặp \\left - \\right.",
            "stepByStep": [
              "Dòng 1 có \\left( nên kết thúc bằng \\right. (vô hình) trước \\\\.",
              "Dòng 2 mở lại bằng \\left. sau dấu & để cân bằng với \\right) ở cuối."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên dấu gạch chéo ngược \\ trước chữ right",
            "wrongCode": "\\[ F = G \\left( \\frac{m_1 m_2}{r^2} right) \\]",
            "rightCode": "\\[ F = G \\left( \\frac{m_1 m_2}{r^2} \\right) \\]",
            "why": "Viết thiếu dấu \\ trước right (thành right)) làm mất lệnh đóng của \\left( và gây lỗi biên dịch."
          },
          {
            "mistake": "Đặt \\left( bên trái dấu & và \\right) bên phải dấu & trong align",
            "wrongCode": "\\begin{align*} \\left( a + b &= c + d \\right) \\end{align*}",
            "rightCode": "\\begin{align*} \\left( a + b \\right. &= \\left. c + d \\right) \\end{align*}",
            "why": "Dấu & trong align tách thành hai nhóm độc lập nên \\left và \\right không được nằm hai bên dấu &."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t8-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết công thức định luật vạn vật hấp dẫn F = G * ((m_1 m_2) / r^2) trong chế độ display \\[ ... \\] với cặp ngoặc tròn tự động co giãn chiều cao ôm trọn phân số.",
            "code": "",
            "starterCode": "\\[\n  F = G ...\n\\]",
            "checks": [
              {
                "label": "Dùng đúng cặp ngoặc co giãn động \\left( ... \\right) có đủ dấu \\ ở cả hai bên",
                "mustMatchAny": [
                  "\\\\left\\s*\\([\\s\\S]+\\\\right\\s*\\)"
                ]
              },
              {
                "label": "Viết đúng phân số \\frac{m_1 m_2}{r^2} bên trong cặp ngoặc",
                "mustMatchAny": [
                  "\\\\left\\s*\\(\\s*\\\\frac\\s*\\{\\s*m_1\\s*m_2\\s*\\}\\s*\\{\\s*r\\^2\\s*\\}\\s*\\\\right\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "\\[\n  F = G \\left( \\frac{m_1 m_2}{r^2} \\right)\n\\]",
            "hints": [
              "Gợi ý 1: Dùng \\left( để mở ngoặc và \\right) để đóng ngoặc quanh lệnh \\frac.",
              "Gợi ý 2: Kiểm tra kỹ dấu \\ trước chữ right — viết thiếu thành right) sẽ gây lỗi biên dịch!"
            ],
            "explanation": "\\left( và \\right) tự động phóng to chiều cao dấu ngoặc tròn khớp với phân số \\frac{m_1 m_2}{r^2} bên trong."
          },
          {
            "id": "lec6-t8-ex2",
            "type": "code",
            "language": "latex",
            "question": "Đoạn mã align* dưới đây đang bị LỖI BIÊN DỊCH vì \\left( mở ở dòng 1 nhưng \\right) đóng ở dòng 2. Hãy sửa lại bằng cặp ngoặc giả vô hình (\\right. và \\left.) để mỗi dòng đều cân bằng!",
            "code": "",
            "starterCode": "\\begin{align*}\n  y &= \\left( \\frac{1}{x} + \\frac{1}{x^2} \\\\\n    &\\quad + \\frac{1}{x^3} + \\frac{1}{x^n} \\right)\n\\end{align*}",
            "checks": [
              {
                "label": "Đóng ngoặc giả vô hình \\right. ở cuối dòng 1 trước ký hiệu xuống dòng \\\\",
                "mustMatchAny": [
                  "\\\\left\\s*\\([^\\n]*\\\\right\\.[^\\n]*\\\\\\\\"
                ]
              },
              {
                "label": "Mở ngoặc giả vô hình \\left. ở dòng 2 sau dấu căn lề & và trước \\right)",
                "mustMatchAny": [
                  "&[^\\n]*\\\\left\\.[^\\n]*\\\\right\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "\\begin{align*}\n  y &= \\left( \\frac{1}{x} + \\frac{1}{x^2} \\right. \\\\\n    &\\quad \\left. + \\frac{1}{x^3} + \\frac{1}{x^n} \\right)\n\\end{align*}",
            "hints": [
              "Gợi ý 1: Trong align*, mỗi dòng và mỗi phía của dấu & phải có đủ cặp \\left - \\right riêng.",
              "Gợi ý 2: Thêm \\right. ngay trước \\\\ ở dòng 1, và thêm \\left. ngay sau & (hoặc \\quad) ở dòng 2."
            ],
            "explanation": "Dấu chấm trong \\right. và \\left. tạo ranh giới đóng/mở ngoặc vô hình (không in dấu chấm ra PDF), giúp \\left( ở dòng 1 và \\right) ở dòng 2 cân bằng hợp lệ."
          }
        ]
      },
      {
        "id": "lec6-t9",
        "title": "9. Đoạn văn, Ngắt dòng, Tóm tắt (abstract) & Phân cấp Đề mục",
        "theoryHtml": "<p><strong>Đoạn văn mới:</strong> Chừa ít nhất <strong>1 dòng trống</strong> (Enter 2 lần; Enter 1 lần chỉ thành dấu cách). LaTeX tự thụt đầu dòng trừ đoạn ngay sau tiêu đề. Dùng <code>\\\\</code> hoặc <code>\\newline</code> chỉ để ngắt dòng trong <em>cùng</em> đoạn.</p>\n      <ul>\n        <li><strong>Tóm tắt:</strong> <code>\\begin{abstract} ... \\end{abstract}</code> (hỗ trợ trong <code>article</code>, <code>report</code>).</li>\n        <li><strong>Phân cấp đề mục:</strong> <code>\\part</code> \\(\\to\\) <code>\\chapter</code> \\(\\to\\) <code>\\section</code> \\(\\to\\) <code>\\subsection</code> \\(\\to\\) <code>\\subsubsection</code> \\(\\to\\) <code>\\paragraph</code>.</li>\n        <li><strong>Hai quy tắc bẫy:</strong> (1) <code>\\chapter</code> <strong>chỉ dùng trong <code>report</code>/<code>book</code></strong>, lỗi trong <code>article</code>/<code>letter</code>; (2) dạng dấu sao <code>\\section*{...}</code> không đánh số và mặc định không vào mục lục.</li>\n      </ul>",
        "tutorTip": "Nhớ 2 bẫy lớn: Enter 1 lần không tạo đoạn mới (phải có dòng trống), và \\chapter báo lỗi ngay nếu dùng \\documentclass{article}.",
        "examples": [
          {
            "title": "Phân biệt dòng trống tạo đoạn mới, ngắt dòng \\\\ và mục không đánh số \\section*",
            "language": "latex",
            "code": "\\documentclass{article}\n\\begin{document}\n\\begin{abstract}\nShort summary of our experiment.\n\\end{abstract}\n\n\\section{Introduction}\nFirst line of paragraph one.\nStill paragraph one!\n\nSecond paragraph (blank line above, so indented).\nLine A\\\\Line B in the same second paragraph.\n\n\\section*{Acknowledgements}\nUnnumbered heading excluded from TOC.\n\\end{document}",
            "predictionPrompt": "Đoạn văn trên tạo ra mấy đoạn văn bên dưới mục Introduction, và tiêu đề Acknowledgements có số '2' đứng trước không?",
            "expectedOutput": "Dưới '1 Introduction' có 2 đoạn văn: câu 'First line...' và 'Still paragraph one!' nối liền trên cùng đoạn 1; sau dòng trống là đoạn 2 (có thụt đầu dòng), trong đó 'Line B' xuống dòng ngay dưới 'Line A' mà không thụt lề. 'Acknowledgements' in đậm cỡ lớn nhưng KHÔNG có số '2' phía trước.",
            "stepByStep": [
              "Xuống dòng đơn không tách đoạn; dòng trống tạo đoạn mới có thụt đầu dòng.",
              "\\\\ chỉ ngắt dòng cục bộ, còn \\section* tắt đánh số và không đưa vào mục lục."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Dùng lệnh \\chapter{...} bên trong \\documentclass{article}",
            "wrongCode": "\\documentclass{article}\n\\begin{document}\n\\chapter{Introduction}\n\\end{document}",
            "rightCode": "\\documentclass{report} % hoac book; neu giu article thi dung \\section\n\\begin{document}\n\\chapter{Introduction}\n\\end{document}",
            "why": "Lớp article không định nghĩa lệnh \\chapter; muốn chia chương phải đổi sang report hoặc book."
          },
          {
            "mistake": "Tưởng rằng nhấn Enter 1 lần trong file .tex sẽ xuống dòng mới trong file PDF",
            "wrongCode": "Line one\nLine two",
            "rightCode": "Paragraph one\n\nParagraph two",
            "why": "Một lần xuống dòng trong file .tex chỉ tương đương một dấu cách trắng trên PDF."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t9-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết phần nội dung báo cáo gồm: (1) khối tóm tắt \\begin{abstract}...\\end{abstract}, (2) mục có đánh số \\section{Introduction} chứa 2 đoạn văn riêng biệt (cách nhau bằng dòng trống), và (3) mục cảm ơn KHÔNG đánh số \\section*{Acknowledgements}.",
            "code": "",
            "starterCode": "% 1. Moi truong abstract\n\n% 2. Muc Introduction gom 2 doan van tach biet\n\n% 3. Muc Acknowledgements khong danh so\n",
            "checks": [
              {
                "label": "Sử dụng đúng môi trường \\begin{abstract} ... \\end{abstract}",
                "mustMatchAny": [
                  "\\\\begin\\s*\\{\\s*abstract\\s*\\}[\\s\\S]+\\\\end\\s*\\{\\s*abstract\\s*\\}"
                ]
              },
              {
                "label": "Tạo mục \\section{Introduction} với hai đoạn văn cách nhau bởi ít nhất một dòng trống",
                "mustMatchAny": [
                  "\\\\section\\s*\\{\\s*Introduction\\s*\\}\\s*\\n[^\\n]+\\n\\s*\\n[^\\n]+"
                ]
              },
              {
                "label": "Tạo tiêu đề không đánh số bằng dấu sao: \\section*{Acknowledgements}",
                "mustMatchAny": [
                  "\\\\section\\*\\s*\\{\\s*Acknowledgements\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "\\begin{abstract}\nThis paper summarises our Python and LaTeX experiments.\n\\end{abstract}\n\n\\section{Introduction}\nThis is the first paragraph of the introduction.\n\nThis is the second paragraph, separated by a blank line.\n\n\\section*{Acknowledgements}\nWe thank USTH lecturers for the study materials.",
            "hints": [
              "Gợi ý 1: Nhấn Enter hai lần (để lại một dòng trống hoàn toàn) giữa đoạn văn 1 và đoạn văn 2 dưới mục Introduction.",
              "Gợi ý 2: Dùng hậu tố dấu sao \\section*{Acknowledgements} để tắt đánh số mục."
            ],
            "explanation": "Dòng trống là cách chuẩn để bắt đầu đoạn văn mới trong LaTeX; còn \\section*{...} tạo tiêu đề không đánh số và không tự đưa vào mục lục."
          },
          {
            "id": "lec6-t9-ex2",
            "type": "code",
            "language": "latex",
            "question": "Đoạn mã dưới đây dùng lệnh \\chapter{...} bên trong lớp article nên bị lỗi biên dịch. Hãy đổi lớp tài liệu sang lớp báo cáo dài/sách phù hợp và thêm một mục con \\subsection{Background} bên dưới \\section{Overview}.",
            "code": "",
            "starterCode": "\\documentclass{article}\n\\begin{document}\n\\chapter{First Chapter}\n\\section{Overview}\nMain chapter text.\n\\end{document}",
            "checks": [
              {
                "label": "Đổi \\documentclass sang lớp hỗ trợ \\chapter là {report} hoặc {book}",
                "mustMatchAny": [
                  "\\\\documentclass(?:\\s*\\[[^\\]]*\\])?\\s*\\{\\s*(?:report|book)\\s*\\}"
                ]
              },
              {
                "label": "Giữ lệnh \\chapter{...} và bổ sung \\subsection{Background}",
                "mustMatchAny": [
                  "\\\\chapter\\s*\\{[^}]+\\}[\\s\\S]*\\\\section\\s*\\{\\s*Overview\\s*\\}[\\s\\S]*\\\\subsection\\s*\\{\\s*Background\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "\\documentclass{report}\n\\begin{document}\n\\chapter{First Chapter}\n\\section{Overview}\nMain chapter text.\n\\subsection{Background}\nDetailed background information.\n\\end{document}",
            "hints": [
              "Gợi ý 1: Lớp article không hỗ trợ cấp chương (\\chapter); chỉ có report và book mới hỗ trợ.",
              "Gợi ý 2: Thêm dòng \\subsection{Background} bên dưới mục \\section{Overview}."
            ],
            "explanation": "Lệnh \\chapter chỉ tồn tại trong lớp report hoặc book; phân cấp chuẩn từ lớn xuống nhỏ là \\chapter -> \\section -> \\subsection."
          }
        ]
      },
      {
        "id": "lec6-t10",
        "title": "10. Tạo Bảng (tabular & table), Mục lục & Quy trình Overleaf",
        "theoryHtml": "<p>Môi trường <code>tabular</code> vẽ lưới hàng–cột; muốn có <code>\\caption</code> và <code>\\label</code> phải bọc <code>tabular</code> bên trong <code>\\begin{table}[h!]...\\end{table}</code>.</p>\n      <ul>\n        <li><strong>Khai báo cột <code>{|l|c|r|}</code>:</strong> <code>l</code> trái, <code>c</code> giữa, <code>r</code> phải; <code>|</code> viền dọc đơn, <code>||</code> viền dọc đôi.</li>\n        <li><strong>Hàng &amp; đường kẻ:</strong> <code>&amp;</code> tách cột (N cột có N-1 dấu <code>&amp;</code>), <code>\\\\</code> kết thúc hàng (có thể thêm <code>[0.5ex]</code>), <code>\\hline</code> kẻ ngang.</li>\n        <li><strong>Mục lục &amp; Overleaf:</strong> Đặt <code>\\tableofcontents</code> trong Body và nhấn <strong>Recompile</strong> (2 lần sau khi sửa mục/nhãn) để cập nhật đúng số trang và tham chiếu.</li>\n      </ul>",
        "tutorTip": "Đếm số chữ l/c/r để biết số cột bảng (ví dụ {|l|c|r|} = 3 cột -> mỗi hàng có đúng 2 dấu &), và phải bọc trong table mới dùng được \\caption.",
        "examples": [
          {
            "title": "Đọc hiểu bảng có đường viền đôi từ Slide 58 USTH",
            "language": "latex",
            "code": "\\begin{tabular}{||c c c c||}\n  \\hline\n  Col1 & Col2 & Col3 & Col4 \\\\ [0.5ex]\n  \\hline\\hline\n  1 & 6 & 87837 & 787 \\\\\n  \\hline\n\\end{tabular}",
            "predictionPrompt": "Bảng trên có mấy cột, giữa cột 1 và cột 2 có đường kẻ dọc không, và [0.5ex] có tác dụng gì?",
            "expectedOutput": "Bảng có 4 cột căn giữa. Chỉ có vạch kẻ dọc đôi ở mép trái ngoài cùng và mép phải ngoài cùng (giữa các cột bên trong KHÔNG có vạch dọc). Dưới hàng tiêu đề có đường ngang đôi \\hline\\hline và thêm khoảng đệm cao 0.5ex.",
            "stepByStep": [
              "{||c c c c||} có 4 chữ c (4 cột căn giữa) và viền dọc đôi ở hai mép ngoài.",
              "\\\\ [0.5ex] kết thúc hàng kèm khoảng đệm trước đường ngang đôi \\hline\\hline."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Số dấu & trên một hàng bằng đúng số cột thay vì (số cột - 1)",
            "wrongCode": "\\begin{tabular}{|l|c|r|}\nName & Subject & Mark & \\\\\n\\end{tabular}",
            "rightCode": "\\begin{tabular}{|l|c|r|}\nName & Subject & Mark \\\\\n\\end{tabular}",
            "why": "Bảng 3 cột chỉ có 2 dấu & ngăn cách mỗi hàng; dư dấu & sẽ báo lỗi tràn cột."
          },
          {
            "mistake": "Đặt \\caption trực tiếp bên trong hoặc ngay cạnh tabular mà thiếu môi trường table",
            "wrongCode": "\\begin{tabular}{|c|c|}\nA & B \\\\\n\\end{tabular}\n\\caption{My table}",
            "rightCode": "\\begin{table}[h!]\n\\begin{tabular}{|c|c|}\nA & B \\\\\n\\end{tabular}\n\\caption{My table}\n\\label{tab:my}\n\\end{table}",
            "why": "Lệnh \\caption chỉ hợp lệ bên trong môi trường float (table hoặc figure), không đứng riêng cùng tabular."
          }
        ],
        "miniExercises": [
          {
            "id": "lec6-t10-ex1",
            "type": "code",
            "language": "latex",
            "question": "Viết môi trường bảng \\begin{tabular}{|l|c|r|} ... \\end{tabular} có đường kẻ ngang \\hline, dòng tiêu đề gồm 3 cột \"Name\", \"Subject\", \"Mark\" và ít nhất 1 dòng dữ liệu sinh viên \"An\", \"ICT\", \"9\".",
            "code": "",
            "starterCode": "\\begin{tabular}{|l|c|r|}\n  % Them \\hline, dong tieu de va dong du lieu:\n\n\\end{tabular}",
            "checks": [
              {
                "label": "Khai báo đúng \\begin{tabular}{|l|c|r|} ... \\end{tabular} và kẻ đường ngang \\hline",
                "mustMatchAny": [
                  "\\\\begin\\s*\\{\\s*tabular\\s*\\}\\s*\\{\\s*\\|l\\|c\\|r\\|\\s*\\}[\\s\\S]*\\\\hline[\\s\\S]*\\\\end\\s*\\{\\s*tabular\\s*\\}"
                ]
              },
              {
                "label": "Viết dòng tiêu đề dùng đúng 2 dấu & và kết thúc hàng bằng \\\\",
                "mustMatchAny": [
                  "Name\\s*&\\s*Subject\\s*&\\s*Mark\\s*\\\\\\\\"
                ]
              },
              {
                "label": "Viết dòng dữ liệu An & ICT & 9 \\\\",
                "mustMatchAny": [
                  "An\\s*&\\s*ICT\\s*&\\s*9\\s*\\\\\\\\"
                ]
              }
            ],
            "sampleSolution": "\\begin{tabular}{|l|c|r|}\n  \\hline\n  Name & Subject & Mark \\\\\n  \\hline\n  An & ICT & 9 \\\\\n  \\hline\n\\end{tabular}",
            "hints": [
              "Gợi ý 1: Ba cột ngăn cách nhau bằng đúng 2 dấu & (tuyệt đối không đặt thêm & ở cuối hàng!).",
              "Gợi ý 2: Kết thúc mỗi hàng bằng \\\\ rồi đặt \\hline ở dòng kế tiếp."
            ],
            "explanation": "{|l|c|r|} định nghĩa 3 cột căn trái – giữa – phải có vạch dọc |; mỗi hàng dùng & tách ô, \\\\ xuống hàng và \\hline kẻ đường ngang."
          },
          {
            "id": "lec6-t10-ex2",
            "type": "code",
            "language": "latex",
            "question": "Viết phần thân tài liệu (Body) đặt lệnh sinh Mục lục tự động ở đầu, sau đó bọc bảng tabular 2 cột vào môi trường trôi \\begin{table}[h!] ... \\end{table} có \\caption{...} và \\label{tab:items} đúng thứ tự.",
            "code": "",
            "starterCode": "\\begin{document}\n% 1. Lenh sinh muc luc tu dong:\n\n\\section{Inventory}\n% 2. Moi truong table boc ngoai tabular kem caption va label:\n\\begin{table}[h!]\n  \\centering\n  \\begin{tabular}{|c|c|}\n    \\hline\n    Item & Qty \\\\\n    \\hline\n    Books & 2 \\\\\n    \\hline\n  \\end{tabular}\n  \n\\end{table}\n\\end{document}",
            "checks": [
              {
                "label": "Gọi lệnh \\tableofcontents để sinh mục lục tự động",
                "mustMatchAny": [
                  "\\\\tableofcontents"
                ]
              },
              {
                "label": "Đặt \\caption{...} rồi đến \\label{tab:items} bên trong môi trường table",
                "mustMatchAny": [
                  "\\\\end\\s*\\{\\s*tabular\\s*\\}[\\s\\S]*\\\\caption\\s*\\{[^}]+\\}\\s*\\\\label\\s*\\{\\s*tab:items\\s*\\}[\\s\\S]*\\\\end\\s*\\{\\s*table\\s*\\}"
                ]
              }
            ],
            "sampleSolution": "\\begin{document}\n\\tableofcontents\n\n\\section{Inventory}\n\\begin{table}[h!]\n  \\centering\n  \\begin{tabular}{|c|c|}\n    \\hline\n    Item & Qty \\\\\n    \\hline\n    Books & 2 \\\\\n    \\hline\n  \\end{tabular}\n  \\caption{Items in the study bag.}\n  \\label{tab:items}\n\\end{table}\n\\end{document}",
            "hints": [
              "Gợi ý 1: Lệnh sinh mục lục tự động là \\tableofcontents.",
              "Gợi ý 2: Ngay sau \\end{tabular} (vẫn bên trong \\end{table}), viết \\caption{...} trước rồi mới viết \\label{tab:items}."
            ],
            "explanation": "\\tableofcontents tự tổng hợp mục lục từ các \\section có đánh số; môi trường table cho phép gắn \\caption và \\label{tab:items} cho bảng tabular."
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
    "summary": "Nền tảng Python 3: thụt lề khối lệnh, print() & ghi chú, biến & phạm vi global/local, 8 nhóm kiểu dữ liệu, ép kiểu số, cắt chuỗi âm, phương thức chuỗi và f-string.",
    "examWeight": "25%",
    "checklist": [
      "Hiểu thụt lề xác định khối lệnh (IndentationError) và tách câu lệnh bằng xuống dòng hoặc ;.",
      "Phân biệt print() dùng dấu phẩy (tự cách, trộn kiểu) với dấu + (báo TypeError khi ghép str + int).",
      "Thuộc quy tắc đặt tên biến (phân biệt hoa/thường), unpacking và vai trò từ khóa global.",
      "Nhận diện 8 nhóm kiểu dữ liệu qua type() và phân biệt int(2.8)=2 (cắt lẻ) với round(2.8)=3.",
      "Nhớ số phức dùng j (không ép được sang int/float) và random.randrange(1, 10) loại trừ 10.",
      "Thành thạo indexing âm, slicing [start:stop], tính bất biến của str, find(-1) vs index(lỗi) và f\"{x:.2f}\"."
    ],
    "topics": [
      {
        "id": "lec7-t1",
        "title": "1. Tổng quan Python 3, Trình thông dịch & Google Colaboratory",
        "theoryHtml": "<p><strong>Python 3</strong> là ngôn ngữ bậc cao, đa nền tảng, chạy bằng <strong>trình thông dịch (interpreter)</strong> — thực thi trực tiếp từng lệnh giúp thử nghiệm nhanh.</p>\n      <ul>\n        <li><strong>Cách chạy:</strong> File <code>.py</code> trong IDE (Thonny, PyCharm...), dòng lệnh (<code>python --version</code>, <code>python</code>/<code>py</code>) hoặc <strong>Google Colab</strong> (chạy từng ô cell trên trình duyệt, biến được giữ lại giữa các cell cho tới khi reset runtime).</li>\n        <li><strong>Kiểm tra phiên bản trong code:</strong> <code>import sys</code> rồi <code>print(sys.version)</code> (lưu ý <code>sys.version</code> là thuộc tính chuỗi, không có dấu <code>()</code>).</li>\n      </ul>",
        "tutorTip": "Trên Google Colab, biến khai báo ở cell trên dùng tiếp được ở cell dưới miễn là runtime chưa reset, và sys.version KHÔNG có dấu ngoặc ().",
        "examples": [
          {
            "title": "Kiểm tra phiên bản hệ thống Python trong Google Colab",
            "language": "python",
            "code": "import sys\nprint(\"Hello, World!\")\nprint(sys.version)",
            "predictionPrompt": "Lệnh sys.version thuộc thư viện nào và vì sao cần dòng import sys ở đầu?",
            "expectedOutput": "Dòng 1 in ra: Hello, World!\nDòng 2 in chuỗi thông tin phiên bản Python 3 hiện hành (ví dụ: 3.13.15 ...).",
            "stepByStep": [
              "import sys nạp mô-đun hệ thống dựng sẵn.",
              "print(sys.version) xuất chuỗi thông tin phiên bản Python 3."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Gọi sys.version() như một hàm thay vì thuộc tính",
            "wrongCode": "import sys\nprint(sys.version())",
            "rightCode": "import sys\nprint(sys.version)",
            "why": "sys.version là thuộc tính chuỗi (str), thêm () sẽ gây TypeError."
          },
          {
            "mistake": "Quên chạy lại cell khai báo biến phía trên sau khi khởi động lại Google Colab",
            "wrongCode": "# Mở lại Colab hôm sau và bấm chạy ngay cell số 5 dùng biến x của cell 1",
            "rightCode": "# Chạy tuần tự từ cell 1 xuống (hoặc Runtime -> Run all) sau khi kết nối lại",
            "why": "Khi Colab reset runtime, mọi biến trong RAM bị xóa nên phải chạy lại từ cell đầu."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t1-ex1",
            "type": "code",
            "language": "python",
            "question": "Viết đoạn code Python 3 nạp mô-đun hệ thống sys, in ra lời chào \"Hello, ICT1.001!\" và in chuỗi thông tin phiên bản trình thông dịch Python hiện hành.",
            "code": "",
            "starterCode": "# 1. Nap mo-dun sys\n\n# 2. In \"Hello, ICT1.001!\" va phien ban Python\n",
            "checks": [
              {
                "label": "Nạp mô-đun hệ thống bằng lệnh import sys",
                "mustMatchAny": [
                  "^\\s*import\\s+sys\\b"
                ]
              },
              {
                "label": "In lời chào \"Hello, ICT1.001!\" bằng hàm print()",
                "mustMatchAny": [
                  "print\\s*\\(\\s*['\"]Hello,\\s*ICT1\\.001!['\"]\\s*\\)"
                ]
              },
              {
                "label": "Truy cập đúng thuộc tính sys.version (không có cặp ngoặc gọi hàm ())",
                "mustMatchAny": [
                  "print\\s*\\(\\s*sys\\.version\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "import sys\nprint(\"Hello, ICT1.001!\")\nprint(sys.version)",
            "hints": [
              "Gợi ý 1: Mở đầu bằng dòng import sys.",
              "Gợi ý 2: sys.version là thuộc tính chuỗi (không phải hàm), nên viết print(sys.version) chứ không viết sys.version()."
            ],
            "explanation": "Mô-đun dựng sẵn sys cung cấp thuộc tính chuỗi sys.version để kiểm tra phiên bản trình thông dịch Python 3 đang chạy trên máy hoặc Google Colab."
          },
          {
            "id": "lec7-t1-ex2",
            "type": "code",
            "language": "python",
            "question": "Mô phỏng ô (cell) khởi tạo trên Google Colab: gán biến course = \"ICT1.001\", biến release_year = 1991, và dùng print() in ra số năm phát triển của Python tính từ năm 1991 đến năm 2026 (dùng phép trừ với biến release_year).",
            "code": "",
            "starterCode": "# Khai bao bien course, release_year va in tuoi cua Python:\n",
            "checks": [
              {
                "label": "Gán đúng course = \"ICT1.001\" và release_year = 1991",
                "mustMatchAny": [
                  "course\\s*=\\s*['\"]ICT1\\.001['\"][\\s\\S]*release_year\\s*=\\s*1991",
                  "release_year\\s*=\\s*1991[\\s\\S]*course\\s*=\\s*['\"]ICT1\\.001['\"]"
                ]
              },
              {
                "label": "In kết quả phép tính 2026 - release_year bằng hàm print()",
                "mustMatchAny": [
                  "print\\s*\\([^)]*2026\\s*-\\s*release_year[^)]*\\)"
                ]
              }
            ],
            "sampleSolution": "course = \"ICT1.001\"\nrelease_year = 1991\nprint(course, 2026 - release_year)",
            "hints": [
              "Gợi ý 1: Chuỗi \"ICT1.001\" phải có dấu nháy, còn số nguyên 1991 không có dấu nháy.",
              "Gợi ý 2: Truyền trực tiếp biểu thức 2026 - release_year vào bên trong hàm print()."
            ],
            "explanation": "Trình thông dịch Python thực thi tuần tự từng dòng từ trên xuống dưới và cho phép tính toán biểu thức số học ngay bên trong hàm print()."
          }
        ]
      },
      {
        "id": "lec7-t2",
        "title": "2. Cú pháp, Câu lệnh (Statements) & Quy tắc Thụt lề (Indentation)",
        "theoryHtml": "<p>Python thực thi câu lệnh từ trên xuống dưới, kết thúc mỗi lệnh bằng <strong>xuống dòng</strong> (dấu <code>;</code> chỉ là tùy chọn khi ghép lệnh trên 1 dòng; thiếu <code>;</code> giữa 2 lệnh cùng dòng sẽ báo <code>SyntaxError</code>).</p>\n      <ul>\n        <li><strong>Thụt lề (Indentation):</strong> Khoảng trắng đầu dòng <strong>xác định khối lệnh (scope)</strong> của <code>if</code>, vòng lặp, hàm (tối thiểu 1 dấu cách, chuẩn là <strong>4 spaces</strong>).</li>\n        <li><strong>Hai lỗi <code>IndentationError</code>:</strong> Quên thụt lề sau dòng có dấu <code>:</code>, hoặc thụt số dấu cách lệch nhau trong cùng một khối.</li>\n      </ul>",
        "tutorTip": "Thụt lề trong Python không phải trang trí: lệnh thụt vào mới thuộc khối if/vòng lặp, lệnh sát lề ngoài luôn chạy độc lập.",
        "examples": [
          {
            "title": "Thụt lề làm thay đổi hoàn toàn kết quả chạy chương trình",
            "language": "python",
            "code": "x = 1\nif x > 5:\n    print(\"Inside if\")\nprint(\"Outside if\")",
            "predictionPrompt": "Với x = 1 (điều kiện x > 5 bị Sai), màn hình có in ra dòng nào không?",
            "expectedOutput": "Outside if",
            "stepByStep": [
              "x = 1 nên x > 5 là False -> bỏ qua dòng thụt lề print(\"Inside if\").",
              "print(\"Outside if\") sát lề trái nên nằm ngoài if và luôn chạy."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Thụt lề không đồng nhất giữa các câu lệnh trong cùng một khối",
            "wrongCode": "if 5 > 2:\n  print(\"Line 1\")\n      print(\"Line 2\")",
            "rightCode": "if 5 > 2:\n    print(\"Line 1\")\n    print(\"Line 2\")",
            "why": "Các lệnh cùng cấp trong một khối bắt buộc có số khoảng trắng đầu dòng bằng nhau tuyệt đối."
          },
          {
            "mistake": "Viết hai lệnh cạnh nhau trên một dòng mà thiếu dấu chấm phẩy ;",
            "wrongCode": "print(\"Python is fun!\") print(\"Really!\")",
            "rightCode": "print(\"Python is fun!\")\nprint(\"Really!\")",
            "why": "Đặt 2 câu lệnh trên cùng 1 dòng mà không ngăn bằng dấu ; gây SyntaxError."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t2-ex1",
            "type": "code",
            "language": "python",
            "question": "Đoạn code dưới đây đang thiếu thụt lề khối if nên sẽ báo IndentationError. Hãy sửa lại thụt lề chuẩn (4 khoảng trắng) cho 2 lệnh bên trong if score >= 50:, và giữ dòng print(\"Checked\") nằm NGOÀI khối if để luôn chạy.",
            "code": "",
            "starterCode": "score = 75\nif score >= 50:\nprint(\"Pass\")\nprint(\"Congratulations!\")\nprint(\"Checked\")",
            "checks": [
              {
                "label": "Thụt lề đồng nhất cho cả hai lệnh print(\"Pass\") và print(\"Congratulations!\") bên dưới if",
                "mustMatchAny": [
                  "if\\s+score\\s*>=\\s*50\\s*:\\s*\\n([ \\t]+)print\\s*\\(\\s*['\"]Pass['\"]\\s*\\)\\s*\\n\\1print\\s*\\(\\s*['\"]Congratulations!['\"]\\s*\\)"
                ]
              },
              {
                "label": "Đặt print(\"Checked\") sát lề trái (ngoài khối if)",
                "mustMatchAny": [
                  "\\nprint\\s*\\(\\s*['\"]Checked['\"]\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "score = 75\nif score >= 50:\n    print(\"Pass\")\n    print(\"Congratulations!\")\nprint(\"Checked\")",
            "hints": [
              "Gợi ý 1: Đặt con trỏ đầu dòng print(\"Pass\") và print(\"Congratulations!\"), nhấn phím Tab (4 dấu cách) bằng nhau tuyệt đối.",
              "Gợi ý 2: Giữ dòng print(\"Checked\") ở sát cột đầu tiên (0 dấu cách) để nó nằm ngoài khối if."
            ],
            "explanation": "Trong Python, các câu lệnh có cùng mức thụt lề bên dưới if tạo thành một khối lệnh; câu lệnh trở về sát lề ngoài sẽ nằm ngoài if và luôn thực thi."
          },
          {
            "id": "lec7-t2-ex2",
            "type": "code",
            "language": "python",
            "question": "Sửa lỗi SyntaxError ở dòng dưới đây bằng cách tách thành 3 câu lệnh print() nằm trên 3 dòng riêng biệt theo đúng chuẩn phong cách Python: in \"Hello World!\", \"Have a good day.\" và \"Learning Python is fun!\".",
            "code": "",
            "starterCode": "# Sua loi dinh 2 lenh tren cung 1 dong va bo sung dong thu 3:\nprint(\"Hello World!\") print(\"Have a good day.\")",
            "checks": [
              {
                "label": "Tách print(\"Hello World!\") và print(\"Have a good day.\") xuống hai dòng riêng biệt",
                "mustMatchAny": [
                  "^\\s*print\\s*\\(\\s*['\"]Hello World!['\"]\\s*\\)\\s*\\n\\s*print\\s*\\(\\s*['\"]Have a good day\\.['\"]\\s*\\)"
                ]
              },
              {
                "label": "Viết dòng thứ ba in đúng \"Learning Python is fun!\"",
                "mustMatchAny": [
                  "\\n\\s*print\\s*\\(\\s*['\"]Learning Python is fun!['\"]\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "print(\"Hello World!\")\nprint(\"Have a good day.\")\nprint(\"Learning Python is fun!\")",
            "hints": [
              "Gợi ý 1: Hai lệnh trên cùng một dòng mà không có dấu xuống dòng hay ; sẽ gây SyntaxError.",
              "Gợi ý 2: Đặt mỗi lệnh print(...) trên một dòng độc lập từ trên xuống dưới."
            ],
            "explanation": "Theo chuẩn Python (PEP 8 và Lecture 7 trang 8), mỗi câu lệnh nên đặt trên một dòng riêng biệt để dễ đọc và tránh lỗi SyntaxError."
          }
        ]
      },
      {
        "id": "lec7-t3",
        "title": "3. Xuất dữ liệu với print() & Ghi chú (Comments)",
        "theoryHtml": "<p><code>print()</code> hiển thị dữ liệu và tự xuống dòng sau mỗi lần gọi. Văn bản phải đặt trong <code>\"...\"</code> hoặc <code>'...'</code>; số và phép toán không đặt trong nháy.</p>\n      <ul>\n        <li><strong>Dấu phẩy <code>,</code>:</strong> <code>print(\"Age:\", 18)</code> tự động chèn 1 khoảng trắng và trộn được nhiều kiểu dữ liệu.</li>\n        <li><strong>Dấu cộng <code>+</code>:</strong> Chỉ nối <code>str + str</code> (không tự thêm dấu cách); ghép <code>str + int</code> gây <strong><code>TypeError</code></strong> (phải dùng <code>str(18)</code> hoặc f-string).</li>\n        <li><strong>Ghi chú:</strong> Dùng <code>#</code> để bỏ qua phần còn lại của dòng (hoặc chuỗi <code>\"\"\"...\"\"\"</code> không gán biến cho nhiều dòng).</li>\n      </ul>",
        "tutorTip": "Dấu phẩy trong print() tự thêm 1 dấu cách và trộn được chữ + số; còn dấu + không tự thêm dấu cách và báo TypeError nếu ghép str với int.",
        "examples": [
          {
            "title": "So sánh dấu phẩy , và dấu cộng + trong hàm print()",
            "language": "python",
            "code": "name = \"Mai\"\nage = 18\nprint(\"Name:\", name, \"Age:\", age)\nprint(\"Hello\" + \"World\")\n# print(\"Age: \" + age)  # Dong nay bi khoa boi comment nen khong gay loi",
            "predictionPrompt": "Dòng thứ 3 có bao nhiêu khoảng trắng được tự động chèn, và dòng thứ 4 in ra dính liền hay cách nhau?",
            "expectedOutput": "Name: Mai Age: 18\nHelloWorld",
            "stepByStep": [
              "print(\"Name:\", name, \"Age:\", age) tự chèn dấu cách giữa 4 đối số.",
              "\"Hello\" + \"World\" nối sát thành HelloWorld; dòng có # bị bỏ qua."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Dùng toán tử + để ghép trực tiếp chuỗi với số nguyên",
            "wrongCode": "x = 5\ny = \"John\"\nprint(x + y)",
            "rightCode": "x = 5\ny = \"John\"\nprint(x, y)  # hoac print(str(x) + \" \" + y)",
            "why": "Toán tử + cấm nối trực tiếp str với int (TypeError); cần dùng dấu phẩy, str() hoặc f-string."
          },
          {
            "mistake": "Nhầm print(\"3 + 4\") với print(3 + 4)",
            "wrongCode": "print(\"3 + 4\") # Tuong in ra 7",
            "rightCode": "print(3 + 4)   # In ra 7",
            "why": "print(\"3 + 4\") in nguyên chuỗi chữ 3 + 4 vì nằm trong dấu nháy, không tính ra 7."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t3-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho biến name = \"Mai\" và age = 18. Hãy sửa lỗi TypeError ở dòng print bằng cách truyền nhiều đối số ngăn cách bởi dấu phẩy (,) trong hàm print() để in ra đúng dòng: Name: Mai Age: 18",
            "code": "",
            "starterCode": "name = \"Mai\"\nage = 18\n# Sua dong duoi day (dung dau phay trong print):\nprint(\"Name: \" + name + \" Age: \" + age)",
            "checks": [
              {
                "label": "Giữ khai báo name = \"Mai\" và age = 18",
                "mustMatchAny": [
                  "name\\s*=\\s*['\"]Mai['\"][\\s\\S]*age\\s*=\\s*18"
                ]
              },
              {
                "label": "Dùng dấu phẩy trong print(\"Name:\", name, \"Age:\", age) thay vì cộng trực tiếp chuỗi với age",
                "mustMatchAny": [
                  "print\\s*\\(\\s*['\"]Name:['\"]\\s*,\\s*name\\s*,\\s*['\"]Age:['\"]\\s*,\\s*age\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "name = \"Mai\"\nage = 18\nprint(\"Name:\", name, \"Age:\", age)",
            "hints": [
              "Gợi ý 1: Dấu phẩy trong print() tự động chèn sẵn 1 dấu cách giữa các đối số nên chuỗi nhãn chỉ cần viết \"Name:\" và \"Age:\".",
              "Gợi ý 2: Truyền 4 đối số vào print: \"Name:\", name, \"Age:\", age."
            ],
            "explanation": "print(\"Name:\", name, \"Age:\", age) hỗ trợ in chung nhiều kiểu dữ liệu khác nhau (str và int) và tự động chèn một khoảng trắng giữa các đối số."
          },
          {
            "id": "lec7-t3-ex2",
            "type": "code",
            "language": "python",
            "question": "Thực hành ghi chú và ép kiểu khi nối chuỗi: (1) dùng dấu # để khóa (comment-out) dòng lệnh in nháp print(\"DEBUG\"), và (2) dùng toán tử + kết hợp hàm str(price) để in ra \"Total: 25 USD\" với price = 25.",
            "code": "",
            "starterCode": "price = 25\nprint(\"DEBUG\")\n# Viet lenh print dung + va str(price) de in \"Total: 25 USD\":\n",
            "checks": [
              {
                "label": "Khóa dòng print(\"DEBUG\") bằng ký tự ghi chú # ở đầu dòng",
                "mustMatchAny": [
                  "^\\s*#\\s*print\\s*\\(\\s*['\"]DEBUG['\"]\\s*\\)"
                ]
              },
              {
                "label": "Nối chuỗi bằng dấu + kết hợp ép kiểu str(price)",
                "mustMatchAny": [
                  "print\\s*\\(\\s*['\"]Total:\\s+['\"]\\s*\\+\\s*str\\s*\\(\\s*price\\s*\\)\\s*\\+\\s*['\"]\\s+USD['\"]\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "price = 25\n# print(\"DEBUG\")\nprint(\"Total: \" + str(price) + \" USD\")",
            "hints": [
              "Gợi ý 1: Đặt dấu # ngay đầu dòng print(\"DEBUG\") để Python bỏ qua dòng đó.",
              "Gợi ý 2: Chuyển số nguyên price sang chuỗi bằng str(price) và nhớ chừa dấu cách trong \"Total: \" và \" USD\"."
            ],
            "explanation": "Dấu # giúp vô hiệu hóa nhanh dòng lệnh khi kiểm thử; còn hàm str(price) đổi số 25 thành chuỗi \"25\" để nối an toàn bằng toán tử +."
          }
        ]
      },
      {
        "id": "lec7-t4",
        "title": "4. Biến, Quy tắc Đặt tên, Gán Đa biến & Phạm vi Global / Local",
        "theoryHtml": "<p>Biến được tạo khi gán bằng <code>=</code> (kiểu dữ liệu động) và <strong>phân biệt hoa/thường</strong> (<code>age</code>, <code>Age</code>, <code>AGE</code> khác nhau).</p>\n      <ul>\n        <li><strong>5 luật tên biến:</strong> Bắt đầu bằng chữ cái hoặc <code>_</code>; <strong>không</strong> bắt đầu bằng số; chỉ gồm chữ, số, <code>_</code> (cấm <code>-</code> và khoảng trắng); không trùng từ khóa (<code>class</code>, <code>def</code>...).</li>\n        <li><strong>Gán đa biến &amp; Unpacking:</strong> <code>x, y, z = 1, 2, 3</code>; <code>a = b = 10</code>; <code>x, y, z = [\"a\", \"b\", \"c\"]</code>.</li>\n        <li><strong>Phạm vi (Scope):</strong> Biến gán trong hàm mặc định là <strong>local</strong> (không đổi biến global trùng tên bên ngoài); muốn sửa biến toàn cục từ trong hàm phải khai báo <code>global x</code>.</li>\n      </ul>",
        "tutorTip": "Thấy hàm gán biến trùng tên biến bên ngoài: không có dòng \"global x\" thì biến x toàn cục bên ngoài hoàn toàn không đổi!",
        "examples": [
          {
            "title": "So sánh gán biến cục bộ trùng tên vs dùng từ khóa global",
            "language": "python",
            "code": "x = \"awesome\"\n\ndef func_local():\n    x = \"fantastic\"\n    print(\"Inside local:\", x)\n\ndef func_global():\n    global x\n    x = \"updated\"\n\nfunc_local()\nprint(\"After func_local:\", x)\nfunc_global()\nprint(\"After func_global:\", x)",
            "predictionPrompt": "Sau khi gọi func_local(), biến x ở ngoài in ra 'fantastic' hay vẫn là 'awesome'?",
            "expectedOutput": "Inside local: fantastic\nAfter func_local: awesome\nAfter func_global: updated",
            "stepByStep": [
              "func_local() không có global -> chỉ tạo biến local, x bên ngoài vẫn là \"awesome\".",
              "func_global() có global x -> cập nhật thẳng biến x toàn cục thành \"updated\"."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Đặt tên biến có dấu gạch ngang - hoặc bắt đầu bằng số",
            "wrongCode": "student-name = \"Lan\"\n2nd_score = 9.0",
            "rightCode": "student_name = \"Lan\"\nsecond_score = 9.0",
            "why": "Tên biến cấm dấu gạch ngang (-) và cấm bắt đầu bằng chữ số."
          },
          {
            "mistake": "Nhầm lẫn giữa phép gán = và phép so sánh ==",
            "wrongCode": "if x = 5:\n    print(\"Equal\")",
            "rightCode": "if x == 5:\n    print(\"Equal\")",
            "why": "Dấu = là phép gán, còn so sánh bằng trong điều kiện if phải dùng ==."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t4-ex1",
            "type": "code",
            "language": "python",
            "question": "Viết đoạn code Python thực hiện: (1) gán đa biến trên 1 dòng x, y, z = 10, 20, 30; (2) giải nén (unpack) danh sách fruits = [\"apple\", \"banana\", \"cherry\"] vào 3 biến hợp lệ first_fruit, second_fruit, third_fruit; và (3) in ra second_fruit cùng tổng x + z.",
            "code": "",
            "starterCode": "fruits = [\"apple\", \"banana\", \"cherry\"]\n# 1. Gan x, y, z = 10, 20, 30 tren mot dong\n\n# 2. Unpack fruits vao first_fruit, second_fruit, third_fruit\n\n# 3. In second_fruit va x + z\n",
            "checks": [
              {
                "label": "Gán đa biến trên một dòng: x, y, z = 10, 20, 30",
                "mustMatchAny": [
                  "x\\s*,\\s*y\\s*,\\s*z\\s*=\\s*10\\s*,\\s*20\\s*,\\s*30"
                ]
              },
              {
                "label": "Unpack danh sách fruits vào 3 biến first_fruit, second_fruit, third_fruit",
                "mustMatchAny": [
                  "first_fruit\\s*,\\s*second_fruit\\s*,\\s*third_fruit\\s*=\\s*fruits"
                ]
              },
              {
                "label": "In ra second_fruit và tổng x + z bằng hàm print()",
                "mustMatchAny": [
                  "print\\s*\\(\\s*second_fruit\\s*,\\s*x\\s*\\+\\s*z\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "fruits = [\"apple\", \"banana\", \"cherry\"]\nx, y, z = 10, 20, 30\nfirst_fruit, second_fruit, third_fruit = fruits\nprint(second_fruit, x + z)",
            "hints": [
              "Gợi ý 1: Tên biến hợp lệ dùng dấu gạch dưới _ (như second_fruit), tuyệt đối không dùng dấu gạch ngang -.",
              "Gợi ý 2: Viết first_fruit, second_fruit, third_fruit = fruits rồi print(second_fruit, x + z)."
            ],
            "explanation": "Python hỗ trợ gán nhiều biến trên cùng một dòng và giải nén (unpacking) trực tiếp từng phần tử của list vào các biến tương ứng theo thứ tự."
          },
          {
            "id": "lec7-t4-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho biến toàn cục status = \"draft\". Hãy hoàn thiện hàm publish() sao cho nó cập nhật trực tiếp biến toàn cục status bên ngoài thành \"published\" (thay vì chỉ tạo biến cục bộ), sau đó gọi hàm publish() và in status.",
            "code": "",
            "starterCode": "status = \"draft\"\n\ndef publish():\n    # Khai bao cap quyen sua bien toan cuc status roi gan \"published\":\n    \n\n# Goi ham publish() va in status:\n",
            "checks": [
              {
                "label": "Khai báo từ khóa global status bên trong thân hàm publish()",
                "mustMatchAny": [
                  "def\\s+publish\\s*\\(\\s*\\)\\s*:\\s*\\n[ \\t]+global\\s+status\\b"
                ]
              },
              {
                "label": "Gán status = \"published\" bên trong hàm sau dòng global status",
                "mustMatchAny": [
                  "global\\s+status\\s*\\n[ \\t]+status\\s*=\\s*['\"]published['\"]"
                ]
              },
              {
                "label": "Gọi hàm publish() và in giá trị print(status)",
                "mustMatchAny": [
                  "\\npublish\\s*\\(\\s*\\)[\\s\\S]*print\\s*\\(\\s*status\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "status = \"draft\"\n\ndef publish():\n    global status\n    status = \"published\"\n\npublish()\nprint(status)",
            "hints": [
              "Gợi ý 1: Nếu không có từ khóa global, phép gán status = \"published\" trong hàm chỉ tạo ra một biến local mới.",
              "Gợi ý 2: Thêm dòng global status (thụt lề 4 dấu cách) ngay dòng đầu tiên bên trong def publish():."
            ],
            "explanation": "Từ khóa global status báo cho Python biết mọi phép gán lên status trong hàm sẽ tác động trực tiếp vào biến toàn cục bên ngoài."
          }
        ]
      },
      {
        "id": "lec7-t5",
        "title": "5. Hệ thống 8 Nhóm Kiểu Dữ liệu Dựng sẵn & Hàm type()",
        "theoryHtml": "<p>Dùng <code>type(x)</code> để kiểm tra kiểu dữ liệu thực tế của biến. Python có 8 nhóm kiểu dựng sẵn:</p>\n      <table>\n        <thead><tr><th>Nhóm</th><th>Kiểu dữ liệu</th><th>Ví dụ nhận diện</th></tr></thead>\n        <tbody>\n          <tr><td>Text / Bool / None</td><td><code>str</code>, <code>bool</code>, <code>NoneType</code></td><td><code>\"Hi\"</code>, <code>True</code>/<code>False</code>, <code>None</code></td></tr>\n          <tr><td>Numeric</td><td><code>int</code>, <code>float</code>, <code>complex</code></td><td><code>12</code>, <code>3.5</code>, <code>2+3j</code></td></tr>\n          <tr><td>Sequence</td><td><code>list</code>, <code>tuple</code>, <code>range</code></td><td><code>[1,2]</code>, <code>(1,2)</code>, <code>range(5)</code></td></tr>\n          <tr><td>Mapping / Set / Binary</td><td><code>dict</code>, <code>set</code>, <code>bytes</code></td><td><code>{\"a\":1}</code>, <code>{1,2}</code>, <code>b\"Hi\"</code></td></tr>\n        </tbody>\n      </table>",
        "tutorTip": "Nhìn ngoặc đoán kiểu: [ ] là list, ( ) là tuple, {\"k\": v} có dấu : là dict, {1, 2} là set (riêng {} rỗng là dict), và True/False/None viết hoa chữ đầu.",
        "examples": [
          {
            "title": "Kiểm tra các kiểu dữ liệu hay gây nhầm lẫn bằng type()",
            "language": "python",
            "code": "a = 12\nb = 12.0\nc = \"True\"\nd = True\ne = None\nprint(type(a), type(b))\nprint(type(c), type(d), type(e))",
            "predictionPrompt": "Biến c = \"True\" và d = True có cùng kiểu bool không? Còn b = 12.0 có kiểu int hay float?",
            "expectedOutput": "<class 'int'> <class 'float'>\n<class 'str'> <class 'bool'> <class 'NoneType'>",
            "stepByStep": [
              "12.0 có dấu chấm thập phân nên là float; \"True\" trong nháy là str chứ không phải bool.",
              "None thuộc kiểu riêng <class 'NoneType'>."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Viết thường chữ true, false hoặc none giống JavaScript/Java",
            "wrongCode": "passed = true\nempty_val = none",
            "rightCode": "passed = True\nempty_val = None",
            "why": "Python phân biệt hoa/thường: viết thường true, false, none sẽ báo NameError."
          },
          {
            "mistake": "Nhầm set {\"a\", \"b\"} với dict {\"a\": 1, \"b\": 2}",
            "wrongCode": "Cứ thấy ngoặc nhọn { } thì kết luận luôn là dictionary.",
            "rightCode": "Có cặp key: value là dict; chỉ liệt kê các phần tử phân cách bằng dấu phẩy là set (trừ {} rỗng là dict).",
            "why": "Cả set và dict đều dùng { }, nhưng dict có cặp key: value còn set chỉ liệt kê giá trị."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t5-ex1",
            "type": "code",
            "language": "python",
            "question": "Khởi tạo 4 biến đại diện cho 4 kiểu dữ liệu cơ bản: count = 12 (int), ratio = 3.5 (float), label = \"ICT\" (str), is_valid = True (bool — chú ý viết hoa chữ T!), rồi dùng hàm type() in kiểu của cả 4 biến.",
            "code": "",
            "starterCode": "# Khoi tao count, ratio, label, is_valid va in type() cua chung:\n",
            "checks": [
              {
                "label": "Khởi tạo đúng 4 biến count = 12, ratio = 3.5, label = \"ICT\", is_valid = True",
                "mustMatchAny": [
                  "count\\s*=\\s*12[\\s\\S]*ratio\\s*=\\s*3\\.5[\\s\\S]*label\\s*=\\s*['\"]ICT['\"][\\s\\S]*is_valid\\s*=\\s*True"
                ]
              },
              {
                "label": "Sử dụng hàm type() để in kiểu dữ liệu của các biến",
                "mustMatchAny": [
                  "type\\s*\\(\\s*count\\s*\\)[\\s\\S]*type\\s*\\(\\s*is_valid\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "count = 12\nratio = 3.5\nlabel = \"ICT\"\nis_valid = True\nprint(type(count), type(ratio), type(label), type(is_valid))",
            "hints": [
              "Gợi ý 1: Giá trị Boolean trong Python bắt buộc viết hoa chữ cái đầu: True (không phải true).",
              "Gợi ý 2: Truyền type(count), type(ratio), type(label), type(is_valid) vào hàm print()."
            ],
            "explanation": "Python tự động suy luận kiểu dữ liệu (int, float, str, bool) dựa trên giá trị được gán, và hàm type(x) trả về lớp kiểu thực tế của đối tượng."
          },
          {
            "id": "lec7-t5-ex2",
            "type": "code",
            "language": "python",
            "question": "Viết code khởi tạo: (1) biến items dùng hàm khởi tạo list((\"pen\", \"book\")) (chú ý 2 cặp ngoặc tròn), (2) từ điển student = {\"name\": \"Mai\", \"age\": 19}, và (3) biến result = None, sau đó in type(student) và type(result).",
            "code": "",
            "starterCode": "# 1. Tao items bang constructor list((...))\n\n# 2. Tao dict student va bien result = None\n\n# 3. In type(student) va type(result)\n",
            "checks": [
              {
                "label": "Dùng constructor list((\"pen\", \"book\")) với hai cặp ngoặc tròn",
                "mustMatchAny": [
                  "items\\s*=\\s*list\\s*\\(\\s*\\(\\s*['\"]pen['\"]\\s*,\\s*['\"]book['\"]\\s*\\)\\s*\\)"
                ]
              },
              {
                "label": "Tạo dict student có cặp key: value và gán result = None (viết hoa chữ N)",
                "mustMatchAny": [
                  "student\\s*=\\s*\\{[^}]*['\"]name['\"]\\s*:\\s*['\"]Mai['\"][^}]*\\}[\\s\\S]*result\\s*=\\s*None"
                ]
              },
              {
                "label": "In kiểu dữ liệu bằng type(student) và type(result)",
                "mustMatchAny": [
                  "print\\s*\\([^)]*type\\s*\\(\\s*student\\s*\\)[^)]*type\\s*\\(\\s*result\\s*\\)[^)]*\\)"
                ]
              }
            ],
            "sampleSolution": "items = list((\"pen\", \"book\"))\nstudent = {\"name\": \"Mai\", \"age\": 19}\nresult = None\nprint(type(student), type(result))",
            "hints": [
              "Gợi ý 1: Hàm khởi tạo list() nhận 1 iterable nên khi truyền tuple phải có 2 lớp ngoặc tròn: list((\"pen\", \"book\")).",
              "Gợi ý 2: Từ khóa rỗng trong Python viết là None (kiểu NoneType)."
            ],
            "explanation": "Dấu ngoặc nhọn có dấu hai chấm {\"key\": value} tạo kiểu dict, còn từ khóa None tạo đối tượng duy nhất thuộc kiểu <class 'NoneType'>."
          }
        ]
      },
      {
        "id": "lec7-t6",
        "title": "6. Kiểu Số (int, float, complex), Ép kiểu (Casting) & random",
        "theoryHtml": "<p>Ba kiểu số gồm <code>int</code> (nguyên), <code>float</code> (thập phân hoặc ký hiệu khoa học <code>35e3</code> = <code>35000.0</code>) và <code>complex</code> (phần ảo viết với <strong><code>j</code></strong> như <code>3+5j</code>).</p>\n      <ul>\n        <li><strong>Ép kiểu (Casting) vs Làm tròn (Bẫy 8+):</strong> <code>int(2.8)</code> \\(\\to\\) <strong><code>2</code></strong> và <code>int(-2.8)</code> \\(\\to\\) <strong><code>-2</code></strong> (cắt bỏ phần thập phân về phía 0, <strong>KHÔNG làm tròn</strong> như <code>round(2.8)</code> \\(\\to\\) <code>3</code>).</li>\n        <li><strong>Giới hạn ép kiểu:</strong> <strong>Không thể ép <code>complex</code> sang <code>int</code>/<code>float</code></strong> (<code>TypeError</code>); <code>int(\"3.5\")</code> báo <code>ValueError</code> (phải qua <code>float(\"3.5\")</code> trước).</li>\n        <li><strong>Số ngẫu nhiên:</strong> <code>import random</code> rồi <code>random.randrange(1, 10)</code> sinh số nguyên từ <strong>1 đến 9</strong> (loại trừ <code>stop=10</code>).</li>\n      </ul>",
        "tutorTip": "Khắc cốt ghi tâm: int(2.8) = 2 (cắt cụt phần lẻ), round(2.8) = 3 (làm tròn), và 35e3 luôn là kiểu float!",
        "examples": [
          {
            "title": "Kiểm chứng các ca ép kiểu và ký hiệu khoa học dễ sập bẫy",
            "language": "python",
            "code": "import random\n\nx = 35e3\nprint(x, type(x))\nprint(int(2.8), round(2.8))\nprint(float(\"4.2\"), str(3.0))\nprint(complex(4))\nprint(random.randrange(1, 10))  # 1..9",
            "predictionPrompt": "35e3 có kiểu int hay float? Và str(3.0) ra '3' hay '3.0'?",
            "expectedOutput": "35000.0 <class 'float'>\n2 3\n4.2 3.0\n(4+0j)\n(một số nguyên bất kỳ từ 1 đến 9)",
            "stepByStep": [
              "35e3 có ký hiệu khoa học e -> kiểu float (35000.0).",
              "int(2.8) cắt .8 ra 2, round(2.8) làm tròn ra 3; str(3.0) giữ nguyên \"3.0\"."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Tưởng int(2.8) làm tròn thành 3 hoặc cố ép số phức sang số nguyên",
            "wrongCode": "a = int(2.8)     # nghi a = 3\nb = int(3 + 5j)  # gay TypeError",
            "rightCode": "a = int(2.8)     # a = 2 (cat phan thap phan)\nr = round(2.8)   # r = 3",
            "why": "int() chỉ cắt phần thập phân chứ không làm tròn, và không thể ép kiểu complex sang int/float."
          },
          {
            "mistake": "Truyền chuỗi số thập phân \"2.8\" thẳng vào hàm int()",
            "wrongCode": "n = int(\"2.8\")",
            "rightCode": "n = int(float(\"2.8\"))  # n = 2",
            "why": "int(\"2.8\") báo ValueError vì chuỗi chứa dấu chấm; phải viết int(float(\"2.8\"))."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t6-ex1",
            "type": "code",
            "language": "python",
            "question": "Thực hành ép kiểu số: cho x = 2.8, sci = 35e3 và comp = 3 + 5j. Hãy viết code: (1) in đồng thời int(x) và round(x) để thấy sự khác biệt giữa cắt phần lẻ và làm tròn, (2) chuyển chuỗi số thực \"4.9\" sang số nguyên bằng cách ép qua float() rồi int(), và (3) in type(sci), type(comp).",
            "code": "",
            "starterCode": "x = 2.8\nsci = 35e3\ncomp = 3 + 5j\n# 1. In int(x) va round(x)\n\n# 2. Ep chuoi \"4.9\" sang float roi sang int, luu vao bien n va in n\n\n# 3. In type(sci) va type(comp)\n",
            "checks": [
              {
                "label": "In so sánh trực tiếp int(x) và round(x)",
                "mustMatchAny": [
                  "print\\s*\\(\\s*int\\s*\\(\\s*x\\s*\\)\\s*,\\s*round\\s*\\(\\s*x\\s*\\)\\s*\\)"
                ]
              },
              {
                "label": "Ép chuỗi số thập phân \"4.9\" qua hai bước int(float(\"4.9\")) để tránh ValueError",
                "mustMatchAny": [
                  "int\\s*\\(\\s*float\\s*\\(\\s*['\"]4\\.9['\"]\\s*\\)\\s*\\)"
                ]
              },
              {
                "label": "Kiểm tra kiểu type(sci) và type(comp)",
                "mustMatchAny": [
                  "type\\s*\\(\\s*sci\\s*\\)[\\s\\S]*type\\s*\\(\\s*comp\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "x = 2.8\nsci = 35e3\ncomp = 3 + 5j\nprint(int(x), round(x))\nn = int(float(\"4.9\"))\nprint(n)\nprint(type(sci), type(comp))",
            "hints": [
              "Gợi ý 1: Không thể viết thẳng int(\"4.9\") vì sẽ báo ValueError — hãy bọc float(\"4.9\") ở bên trong int(...).",
              "Gợi ý 2: int(2.8) cắt phần thập phân ra 2, còn round(2.8) làm tròn ra 3; 35e3 có kiểu float và 3 + 5j dùng hậu tố j cho kiểu complex."
            ],
            "explanation": "int(float) cắt cụt phần thập phân về phía 0 thay vì làm tròn; chuỗi chứa dấu chấm thập phân cần chuyển sang float() trước khi gọi int()."
          },
          {
            "id": "lec7-t6-ex2",
            "type": "code",
            "language": "python",
            "question": "Viết chương trình Python nạp mô-đun random và dùng hàm random.randrange(start, stop) để sinh một số nguyên ngẫu nhiên nằm trong đoạn từ 1 đến 9 (bao gồm cả 1 và 9), lưu vào biến lucky_number rồi in ra màn hình.",
            "code": "",
            "starterCode": "# Nap mo-dun random va sinh so nguyen ngau nhien tu 1 den 9:\n",
            "checks": [
              {
                "label": "Nạp mô-đun bằng lệnh import random",
                "mustMatchAny": [
                  "^\\s*import\\s+random\\b"
                ]
              },
              {
                "label": "Gọi đúng random.randrange(1, 10) (vì giá trị stop = 10 bị loại trừ nên trả về 1..9)",
                "mustMatchAny": [
                  "lucky_number\\s*=\\s*random\\.randrange\\s*\\(\\s*1\\s*,\\s*10\\s*\\)"
                ]
              },
              {
                "label": "In biến lucky_number bằng print(lucky_number)",
                "mustMatchAny": [
                  "print\\s*\\(\\s*lucky_number\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "import random\nlucky_number = random.randrange(1, 10)\nprint(lucky_number)",
            "hints": [
              "Gợi ý 1: Python không có hàm random() đứng một mình mà phải gọi qua mô-đun random.",
              "Gợi ý 2: Trong random.randrange(start, stop), giá trị stop KHÔNG được bao gồm — muốn lấy đến 9 thì stop phải là 10!"
            ],
            "explanation": "random.randrange(1, 10) bao gồm cận dưới 1 nhưng loại trừ cận trên 10, do đó sinh ngẫu nhiên một số nguyên từ 1 đến 9."
          }
        ]
      },
      {
        "id": "lec7-t7",
        "title": "7. Chuỗi Ký tự (str), Đánh chỉ mục, Cắt chuỗi (Slicing) & Tính Bất biến",
        "theoryHtml": "<p>Chuỗi (<code>str</code>) đặt trong <code>'...'</code>, <code>\"...\"</code> hoặc <code>\"\"\"...\"\"\"</code> (nhiều dòng). Mỗi ký tự có chỉ mục dương từ <code>0</code> và âm từ <code>-1</code> (ký tự cuối).</p>\n      <ul>\n        <li><strong>Cắt chuỗi <code>s[start:stop]</code>:</strong> Lấy từ <code>start</code> (bao gồm) đến trước <code>stop</code> (<strong>KHÔNG bao gồm</strong>); số ký tự thường bằng <code>stop - start</code>.</li>\n        <li><strong>Khuyết cận &amp; chỉ mục âm:</strong> <code>word[:3]</code> lấy từ đầu đến trước 3; <code>word[3:]</code> từ 3 đến hết; với <code>\"Hello, World!\"</code> thì <code>b[-5:-2]</code> \\(\\to\\) <code>\"orl\"</code>.</li>\n        <li><strong>Tính bất biến (Immutable):</strong> Không thể gán sửa trực tiếp ký tự (<code>s[0] = \"J\"</code> \\(\\to\\) <code>TypeError</code>).</li>\n      </ul>",
        "tutorTip": "Mẹo cắt lát word[1:4]: lấy đúng 4 - 1 = 3 ký tự bắt đầu từ vị trí 1, không bao giờ lấy tới vị trí 4!",
        "examples": [
          {
            "title": "Thực hành Indexing dương, âm và Slicing trên 'PYTHON' & 'Hello, World!'",
            "language": "python",
            "code": "word = \"PYTHON\"\nprint(word[1], word[-2], word[1:4])\nprint(word[:3], word[3:])\n\nb = \"Hello, World!\"\nprint(b[-5:-2])",
            "predictionPrompt": "Hãy tự viết chỉ mục âm từ -1 ngược về -6 cho chuỗi 'World!' để đoán kết quả b[-5:-2]!",
            "expectedOutput": "Y O YTH\nPYT HON\norl",
            "stepByStep": [
              "Trong \"PYTHON\": [1] là 'Y', [-2] là 'O', [1:4] là vị trí 1,2,3 -> \"YTH\".",
              "Trong \"Hello, World!\": 'o'(-5), 'r'(-4), 'l'(-3), 'd'(-2) -> b[-5:-2] là \"orl\"."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Lấy nhầm cả ký tự ở vị trí stop hoặc quên rằng index bắt đầu từ 0",
            "wrongCode": "word = \"PYTHON\"\n# Tuong word[1:4] la \"PYTH\" hoac \"YTHO\"",
            "rightCode": "word = \"PYTHON\"\nprint(word[1:4])  # \"YTH\" (vi tri 1, 2, 3)",
            "why": "Chỉ mục bắt đầu từ 0 và vị trí stop luôn bị loại trừ khi cắt lát."
          },
          {
            "mistake": "Cố gán lại một ký tự trong chuỗi bằng chỉ mục",
            "wrongCode": "s = \"cat\"\ns[0] = \"b\"",
            "rightCode": "s = \"cat\"\ns = \"b\" + s[1:]  # hoac s = s.replace(\"c\", \"b\")",
            "why": "Chuỗi là bất biến (immutable); muốn đổi ký tự phải ghép tạo chuỗi mới."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t7-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho chuỗi word = \"PYTHON\". Hãy viết code in ra: (1) ký tự thứ hai bằng chỉ mục dương, (2) ký tự kế cuối ('O') bằng chỉ mục âm, và (3) chuỗi con \"YTH\" bằng cú pháp cắt lát (slicing).",
            "code": "",
            "starterCode": "word = \"PYTHON\"\n# In word[...] cho ky tu thu 2, ky tu ke cuoi (chi muc am), va lat cat \"YTH\":\n",
            "checks": [
              {
                "label": "Truy cập ký tự thứ hai bằng word[1] (vì chỉ mục bắt đầu từ 0)",
                "mustMatchAny": [
                  "word\\s*\\[\\s*1\\s*\\]"
                ]
              },
              {
                "label": "Truy cập ký tự kế cuối bằng chỉ mục âm word[-2]",
                "mustMatchAny": [
                  "word\\s*\\[\\s*-2\\s*\\]"
                ]
              },
              {
                "label": "Cắt chuỗi con \"YTH\" bằng word[1:4] (bao gồm 1, loại trừ 4)",
                "mustMatchAny": [
                  "word\\s*\\[\\s*1\\s*:\\s*4\\s*\\]"
                ]
              }
            ],
            "sampleSolution": "word = \"PYTHON\"\nprint(word[1])\nprint(word[-2])\nprint(word[1:4])",
            "hints": [
              "Gợi ý 1: P ở vị trí 0 nên Y ở vị trí 1; N ở cuối là -1 nên O kế cuối là -2.",
              "Gợi ý 2: \"YTH\" gồm các vị trí 1, 2, 3 nên điểm dừng stop (bị loại trừ) phải là 4 -> word[1:4]."
            ],
            "explanation": "Chỉ mục chuỗi Python bắt đầu từ 0 (chiều thuận) và -1 (từ cuối lùi về); lát cắt word[1:4] lấy các vị trí 1, 2, 3 (4 - 1 = 3 ký tự)."
          },
          {
            "id": "lec7-t7-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho chuỗi b = \"Hello, World!\". Hãy viết code: (1) in chuỗi con \"orl\" bằng phép cắt lát với chỉ mục âm (negative slicing), và (2) vì chuỗi là bất biến (không gán được b[0] = \"J\"), hãy tạo chuỗi mới greeting = \"J\" + b[1:] rồi in greeting.",
            "code": "",
            "starterCode": "b = \"Hello, World!\"\n# 1. Dung negative slicing tren b de in ra \"orl\"\n\n# 2. Tao greeting = \"J\" + b[1:] va in greeting\n",
            "checks": [
              {
                "label": "Cắt chuỗi bằng chỉ mục âm b[-5:-2] để lấy \"orl\"",
                "mustMatchAny": [
                  "b\\s*\\[\\s*-5\\s*:\\s*-2\\s*\\]"
                ]
              },
              {
                "label": "Tạo chuỗi mới greeting = \"J\" + b[1:] và in ra",
                "mustMatchAny": [
                  "greeting\\s*=\\s*['\"]J['\"]\\s*\\+\\s*b\\s*\\[\\s*1\\s*:\\s*\\][\\s\\S]*print\\s*\\(\\s*greeting\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "b = \"Hello, World!\"\nprint(b[-5:-2])\ngreeting = \"J\" + b[1:]\nprint(greeting)",
            "hints": [
              "Gợi ý 1: Đếm ngược từ cuối chuỗi \"Hello, World!\": '!'(-1), 'd'(-2), 'l'(-3), 'r'(-4), 'o'(-5) -> bắt đầu từ -5 và dừng trước -2.",
              "Gợi ý 2: b[1:] lấy toàn bộ phần \"ello, World!\" từ vị trí 1 đến hết để ghép với \"J\"."
            ],
            "explanation": "b[-5:-2] trích các ký tự ở vị trí -5, -4, -3 (\"orl\"); vì str là immutable, ta tạo chuỗi mới bằng cách nối \"J\" với lát cắt b[1:]."
          }
        ]
      },
      {
        "id": "lec7-t8",
        "title": "8. Phương thức Chuỗi, F-Strings (:.2f) & Ký tự Thoát (Escape Characters)",
        "theoryHtml": "<p>Mọi phương thức chuỗi đều <strong>trả về chuỗi/giá trị mới</strong> và giữ nguyên chuỗi gốc (do chuỗi bất biến).</p>\n      <ul>\n        <li><strong>Biến đổi &amp; tách:</strong> <code>upper()</code>, <code>lower()</code>, <code>capitalize()</code> (chữ đầu hoa, phần sau hạ thường), <code>strip()</code> (xóa khoảng trắng 2 đầu), <code>replace(old, new)</code>, <code>split(sep)</code> (trả về <code>list</code>), <code>join()</code>.</li>\n        <li><strong>Tìm kiếm (Bẫy 8+):</strong> Khi không thấy, <strong><code>find()</code> trả về <code>-1</code></strong> còn <strong><code>index()</code> báo lỗi <code>ValueError</code></strong>; <code>count()</code> đếm số lần không chồng lấp.</li>\n        <li><strong>F-String &amp; Escape:</strong> <code>f\"{price:.2f}\"</code> luôn hiện đúng 2 chữ số thập phân (<code>59</code> \\(\\to\\) <code>59.00</code>); ký tự thoát: <code>\\n</code>, <code>\\t</code>, <code>\\\"</code>, <code>\\\\</code>.</li>\n      </ul>",
        "tutorTip": "Nhớ 3 bẫy chuỗi: gọi s.upper() mà không gán lại thì s không đổi; find() trả -1 còn index() báo lỗi; f\"{59:.2f}\" ra \"59.00\".",
        "examples": [
          {
            "title": "Tính bất biến của chuỗi, split(), find() và f-string :.2f",
            "language": "python",
            "code": "text = \"  banana,apple  \"\ncleaned = text.strip()\nprint(text.count(\"a\"), cleaned.find(\"na\"), cleaned.find(\"zzz\"))\nprint(cleaned.split(\",\"))\n\nprice = 12.5\nprint(f\"Cost: {price:.2f} USD\")",
            "predictionPrompt": "Trong 'banana,apple' có mấy chữ 'a'? cleaned.find('na') trả về chỉ mục mấy, và cleaned.find('zzz') trả về gì?",
            "expectedOutput": "4 2 -1\n['banana', 'apple']\nCost: 12.50 USD",
            "stepByStep": [
              "text.strip() xóa khoảng trắng 2 đầu; split(\",\") trả về list các phần tử.",
              "find(\"zzz\") không thấy trả -1; {price:.2f} định dạng 12.5 thành 12.50."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên gán lại kết quả khi gọi các phương thức biến đổi chuỗi",
            "wrongCode": "s = \"hello\"\ns.upper()\nprint(s)  # Tuong in ra HELLO",
            "rightCode": "s = \"hello\"\ns = s.upper()\nprint(s)  # In ra HELLO",
            "why": "Chuỗi bất biến nên s.upper() không tự thay đổi s nếu không gán lại s = s.upper()."
          },
          {
            "mistake": "Đặt nháy kép bên trong chuỗi nháy kép mà quên ký tự thoát \\",
            "wrongCode": "txt = \"We are the so-called \"Vikings\" from the north.\"",
            "rightCode": "txt = \"We are the so-called \\\"Vikings\\\" from the north.\"",
            "why": "Đặt dấu \" bên trong chuỗi \"...\" mà không escape bằng \\\" sẽ gây SyntaxError."
          }
        ],
        "miniExercises": [
          {
            "id": "lec7-t8-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho chuỗi raw = \"  banana,apple  \". Vì chuỗi bất biến nên mọi phương thức đều trả về giá trị mới — hãy viết code: (1) xóa khoảng trắng hai đầu bằng .strip() và đổi thành chữ in hoa bằng .upper(), gán kết quả vào biến clean; (2) in danh sách tách theo dấu phẩy clean.split(\",\"); và (3) in kết quả tìm chuỗi con \"ZZZ\" bằng phương thức không gây lỗi (trả về -1).",
            "code": "",
            "starterCode": "raw = \"  banana,apple  \"\n# 1. Xoa khoang trang 2 dau va chuyen sang chu HOA, luu vao bien clean\n\n# 2. In danh sach tach theo dau phay \",\"\n\n# 3. Tim vi tri \"ZZZ\" ma khong gay ValueError (tra ve -1)\n",
            "checks": [
              {
                "label": "Gán biến clean kết hợp .strip() và .upper()",
                "mustMatchAny": [
                  "clean\\s*=\\s*raw\\.strip\\s*\\(\\s*\\)\\.upper\\s*\\(\\s*\\)",
                  "clean\\s*=\\s*raw\\.upper\\s*\\(\\s*\\)\\.strip\\s*\\(\\s*\\)",
                  "clean\\s*=\\s*raw\\.strip\\s*\\(\\s*\\)[\\s\\S]*clean\\s*=\\s*clean\\.upper\\s*\\(\\s*\\)"
                ]
              },
              {
                "label": "Tách chuỗi thành list bằng clean.split(\",\")",
                "mustMatchAny": [
                  "clean\\.split\\s*\\(\\s*['\"],['\"]\\s*\\)"
                ]
              },
              {
                "label": "Dùng phương thức .find(\"ZZZ\") (trả về -1 thay vì .index() gây lỗi)",
                "mustMatchAny": [
                  "clean\\.find\\s*\\(\\s*['\"]ZZZ['\"]\\s*\\)",
                  "raw\\.find\\s*\\(\\s*['\"]ZZZ['\"]\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "raw = \"  banana,apple  \"\nclean = raw.strip().upper()\nprint(clean.split(\",\"))\nprint(clean.find(\"ZZZ\"))",
            "hints": [
              "Gợi ý 1: Có thể nối chuỗi phương thức clean = raw.strip().upper() để vừa cắt khoảng trắng hai đầu vừa viết hoa.",
              "Gợi ý 2: Dùng .find(\"ZZZ\") để nhận -1 khi không tìm thấy (nếu dùng .index(\"ZZZ\") chương trình sẽ văng lỗi ValueError!)."
            ],
            "explanation": "strip() xóa khoảng trắng hai đầu, upper() tạo chuỗi chữ hoa mới, split(\",\") trả về list ['BANANA', 'APPLE'], và find() trả về -1 an toàn khi không tìm thấy."
          },
          {
            "id": "lec7-t8-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho item = \"Notebook\", qty = 3 và price = 12.5. Hãy viết lệnh print() sử dụng f-string kết hợp ký tự thoát xuống dòng \\n hoặc nháy kép \\\" để hiển thị tên mặt hàng và tổng tiền (qty * price) được định dạng cố định đúng 2 chữ số thập phân (:.2f).",
            "code": "",
            "starterCode": "item = \"Notebook\"\nqty = 3\nprice = 12.5\n# Viet f-string co escape (\\n hoac \\\") va dinh dang {qty * price:.2f}:\n",
            "checks": [
              {
                "label": "Sử dụng f-string (f\"...\" hoặc f'...') chèn biến {item}",
                "mustMatchAny": [
                  "\\bf['\"][^\\n]*\\{\\s*item\\s*\\}[^\\n]*['\"]"
                ]
              },
              {
                "label": "Tính tổng tiền và định dạng đúng 2 chữ số thập phân {qty * price:.2f} (hoặc qua biến trung gian :.2f)",
                "mustMatchAny": [
                  "\\{\\s*(?:qty\\s*\\*\\s*price|price\\s*\\*\\s*qty)\\s*:\\s*\\.2f\\s*\\}",
                  "total\\s*=\\s*(?:qty\\s*\\*\\s*price|price\\s*\\*\\s*qty)[\\s\\S]*\\{\\s*total\\s*:\\s*\\.2f\\s*\\}"
                ]
              },
              {
                "label": "Sử dụng ít nhất một ký tự thoát (\\n, \\t hoặc \\\") trong chuỗi",
                "mustMatchAny": [
                  "\\\\[nt\"']"
                ]
              }
            ],
            "sampleSolution": "item = \"Notebook\"\nqty = 3\nprice = 12.5\nprint(f\"Item: \\\"{item}\\\"\\nTotal: {qty * price:.2f} USD\")",
            "hints": [
              "Gợi ý 1: Bên trong ngoặc nhọn của f-string, đặt biểu thức toán trước dấu hai chấm rồi đến bộ định dạng: {qty * price:.2f}.",
              "Gợi ý 2: Chèn \\n để xuống dòng hoặc \\\" quanh \"{item}\" để luyện ký tự thoát."
            ],
            "explanation": "F-string cho phép tính trực tiếp biểu thức {qty * price:.2f} (37.5 -> 37.50) ngay trong chuỗi, kết hợp \\\" và \\n để in dấu nháy kép và ngắt dòng gọn gàng."
          }
        ]
      }
    ]
  }
];
