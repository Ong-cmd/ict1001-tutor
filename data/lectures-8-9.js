window.TUTOR_DATA = window.TUTOR_DATA || {};

window.TUTOR_DATA.lectures89 = [
  {
    "id": "lec8",
    "number": 8,
    "title": "Lecture 8: Booleans, Operators, Lists, Conditions, and Loops",
    "viTitle": "Bài 8: Boolean, Toán tử, List, Rẽ nhánh & Vòng lặp",
    "summary": "Nắm chắc Truthy/Falsy, 7 nhóm toán tử, thao tác list, cấu trúc if/elif/else và trace vòng lặp while/for.",
    "examWeight": "25%",
    "checklist": [
      "Đánh giá đúng bool(x) cho giá trị Falsy và Truthy (kể cả \"False\", -3, [0]).",
      "Phân biệt /, //, %, ** và thứ tự ưu tiên logic: not -> and -> or.",
      "Phân biệt = (gán), == (giá trị) và is (cùng đối tượng trong bộ nhớ).",
      "So sánh 4 kiểu collection: list, tuple, set, dict.",
      "Phân biệt append vs extend, sort vs reverse, và b = a vs a.copy().",
      "Trace chính xác if/elif/else, while/for, break, continue, pass và loop else."
    ],
    "topics": [
      {
        "id": "lec8-t1",
        "title": "1. Giá trị Boolean & Truthy / Falsy (bool())",
        "theoryHtml": "<p>Kiểu <code>bool</code> chỉ có 2 giá trị viết hoa: <code>True</code> và <code>False</code>. Hàm <code>bool(x)</code> kiểm tra tính đúng/sai của mọi đối tượng:</p>\n<table><thead><tr><th>Kết quả</th><th>Giá trị tiêu biểu</th><th>Quy tắc</th></tr></thead><tbody>\n<tr><td><strong>Falsy (<code>False</code>)</strong></td><td><code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, <code>\"\"</code>, <code>()</code>, <code>[]</code>, <code>{}</code>, <code>set()</code></td><td>Rỗng hoặc bằng 0.</td></tr>\n<tr><td><strong>Truthy (<code>True</code>)</strong></td><td><code>\"ICT\"</code>, <code>\"False\"</code>, <code>\"0\"</code>, <code>-3</code>, <code>[0]</code>, <code>{\"a\": 1}</code></td><td>Khác 0 hoặc có ít nhất 1 ký tự/phần tử.</td></tr>\n</tbody></table>\n<ul><li>Có thể dùng trực tiếp biến trong điều kiện: <code>if cart:</code> (tương đương kiểm tra Truthy).</li></ul>",
        "tutorTip": "Chuỗi \"False\" có 5 ký tự (không rỗng) nên bool(\"False\") là True; chỉ chuỗi rỗng \"\" mới là False.",
        "examples": [
          {
            "title": "Đánh giá bool() trên nhiều kiểu dữ liệu",
            "language": "python",
            "code": "print(10 > 9)\nprint(bool(\"False\"))\nprint(bool(\"\"))\nprint(bool(-3))\nprint(bool([]))",
            "predictionPrompt": "Dự đoán 5 dòng True/False (chú ý \"False\" và -3).",
            "expectedOutput": "True\nTrue\nFalse\nTrue\nFalse",
            "stepByStep": [
              "10 > 9 đúng -> True.",
              "\"False\" không rỗng -> True; \"\" rỗng -> False.",
              "-3 khác 0 -> True; [] rỗng -> False."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Viết thường true / false",
            "wrongCode": "passed = true",
            "rightCode": "passed = True",
            "why": "Python phân biệt hoa-thường nên viết thường gây NameError."
          },
          {
            "mistake": "Tưởng \"False\" hoặc [0] là Falsy",
            "wrongCode": "bool(\"False\")  # Nghĩ là False",
            "rightCode": "bool(\"False\")  # True\nbool(\"\")       # False",
            "why": "Mọi chuỗi hay danh sách khác rỗng đều trả về True."
          }
        ],
        "miniExercises": [
          {
            "id": "lec8-t1-ex1",
            "type": "code",
            "language": "python",
            "question": "Viết đoạn code tạo biến `empty_tuple = ()` và `text_flag = \"False\"`, sau đó dùng `print()` kết hợp `bool()` để in giá trị logic của từng biến.",
            "code": "",
            "starterCode": "# Tạo empty_tuple = () và text_flag = \"False\", rồi in bool() của từng biến\nempty_tuple = ()\n",
            "checks": [
              {
                "label": "Khởi tạo đúng `empty_tuple = ()` và `text_flag = \"False\"`",
                "mustMatchAny": [
                  "empty_tuple\\s*=\\s*\\(\\s*\\)[\\s\\S]*text_flag\\s*=\\s*['\"]False['\"]",
                  "text_flag\\s*=\\s*['\"]False['\"][\\s\\S]*empty_tuple\\s*=\\s*\\(\\s*\\)"
                ]
              },
              {
                "label": "Gọi `bool(empty_tuple)` và `bool(text_flag)` bên trong `print()`",
                "mustMatchAny": [
                  "print\\s*\\([\\s\\S]*bool\\s*\\(\\s*empty_tuple\\s*\\)[\\s\\S]*bool\\s*\\(\\s*text_flag\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "empty_tuple = ()\ntext_flag = \"False\"\nprint(bool(empty_tuple))\nprint(bool(text_flag))",
            "hints": [
              "Gợi ý 1: Chuỗi `\"False\"` có 5 ký tự (khác rỗng) nên thuộc nhóm Truthy, còn `()` là tuple rỗng nên thuộc nhóm Falsy.",
              "Gợi ý 2: Gọi `print(bool(empty_tuple))` và `print(bool(text_flag))` để đối chiếu `False` và `True`."
            ],
            "explanation": "`()` là tuple rỗng nên `bool(empty_tuple)` in `False`; còn `\"False\"` là chuỗi không rỗng (dài 5 ký tự) nên `bool(text_flag)` in `True`."
          },
          {
            "id": "lec8-t1-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho sẵn `cart = [\"book\"]`. Hãy viết câu lệnh `if cart:` (kiểm tra trực tiếp tính Truthy của danh sách, không dùng `len()` hay `==`) để in `\"Checkout ready\"`, ngược lại (`else:`) in `\"Empty cart\"`.",
            "code": "cart = [\"book\"]",
            "starterCode": "cart = [\"book\"]\n# Viết cấu trúc if / else kiểm tra trực tiếp biến cart\n",
            "checks": [
              {
                "label": "Dùng trực tiếp `if cart:` làm điều kiện kiểm tra Truthy/Falsy",
                "mustMatchAny": [
                  "^\\s*if\\s+cart\\s*:"
                ]
              },
              {
                "label": "Có đầy đủ nhánh `else:` và in đúng `\"Checkout ready\"` / `\"Empty cart\"`",
                "mustMatchAny": [
                  "print\\s*\\(\\s*['\"]Checkout ready['\"]\\s*\\)[\\s\\S]*^\\s*else\\s*:[\\s\\S]*print\\s*\\(\\s*['\"]Empty cart['\"]\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "cart = [\"book\"]\nif cart:\n    print(\"Checkout ready\")\nelse:\n    print(\"Empty cart\")",
            "hints": [
              "Gợi ý 1: Trong Python, danh sách khác rỗng tự động mang giá trị `True` khi đặt ngay sau từ khóa `if`.",
              "Gợi ý 2: Thụt lề 4 dấu cách cho lệnh `print(...)` bên dưới `if cart:` và `else:`."
            ],
            "explanation": "Danh sách `cart` có 1 phần tử nên là Truthy; viết `if cart:` gọn và chuẩn Pythonic hơn `if len(cart) > 0:`, kết quả in ra `Checkout ready`."
          }
        ]
      },
      {
        "id": "lec8-t2",
        "title": "2. Toán tử Python (/, //, %, Logic, in & is)",
        "theoryHtml": "<p>Các nhóm toán tử trọng tâm trong đề thi ICT1.001:</p>\n<table><thead><tr><th>Nhóm</th><th>Toán tử &amp; Quy tắc cốt lõi</th></tr></thead><tbody>\n<tr><td><strong>Số học</strong></td><td><code>/</code> luôn trả về <code>float</code> (<code>15/4=3.75</code>, <code>8/2=4.0</code>); <code>//</code> chia lấy nguyên dưới (<code>15//4=3</code>); <code>%</code> lấy dư (<code>15%4=3</code>); <code>**</code> lũy thừa.</td></tr>\n<tr><td><strong>Gán &amp; So sánh</strong></td><td><code>+=, -=, *=, /=, //=, %=</code>, walrus <code>:=</code>; so sánh chuỗi nối tiếp <code>0 &lt; x &lt;= 10</code>.</td></tr>\n<tr><td><strong>Logic</strong></td><td>Thứ tự ưu tiên: <strong><code>not</code> &rarr; <code>and</code> &rarr; <code>or</code></strong>. Dùng <code>()</code> để tránh nhầm lẫn.</td></tr>\n<tr><td><strong><code>in</code> &amp; <code>is</code></strong></td><td><code>in</code> / <code>not in</code> kiểm tra phần tử hoặc chuỗi con (phân biệt hoa-thường). <code>==</code> so sánh <strong>giá trị</strong>; <code>is</code> so sánh <strong>cùng đối tượng trong bộ nhớ</strong>.</td></tr>\n</tbody></table>",
        "tutorTip": "Nhớ thứ tự ưu tiên logic \"NOT trước, AND giữa, OR cuối\", và hai list [1,2] riêng biệt có == là True nhưng is là False.",
        "examples": [
          {
            "title": "Phép chia, ưu tiên logic và == vs is",
            "language": "python",
            "code": "print(15 / 4, 15 // 4, 15 % 4)\nprint(not True or False and True)\na, b = [1, 2], [1, 2]\nprint(a == b, a is b)",
            "predictionPrompt": "Dự đoán 3 dòng kết quả (chú ý ưu tiên not -> and -> or).",
            "expectedOutput": "3.75 3 3\nFalse\nTrue False",
            "stepByStep": [
              "15/4=3.75 (float), 15//4=3, 15%4=3.",
              "not True -> False; False and True -> False; False or False -> False.",
              "a và b cùng giá trị (== True) nhưng khác đối tượng (is False)."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Tưởng 10 / 2 trả về int 5",
            "wrongCode": "print(10 / 2)   # Nghĩ ra 5",
            "rightCode": "print(10 / 2)   # 5.0 (float)\nprint(10 // 2)  # 5 (int)",
            "why": "Toán tử / trong Python 3 luôn trả về float kể cả khi chia hết."
          },
          {
            "mistake": "Viết if day == \"Sat\" or \"Sun\":",
            "wrongCode": "if day == \"Sat\" or \"Sun\":",
            "rightCode": "if day == \"Sat\" or day == \"Sun\":",
            "why": "Chuỗi \"Sun\" luôn Truthy nên điều kiện sai lúc nào cũng thành True."
          }
        ],
        "miniExercises": [
          {
            "id": "lec8-t2-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho `x = 17` và `y = 5`. Hãy viết code tính và in ra kết quả của 3 phép toán: chia thực (`/`), chia lấy thương nguyên dưới (`//`), và chia lấy số dư (`%`) của `x` cho `y`.",
            "code": "",
            "starterCode": "x = 17\ny = 5\n# In kết quả của x / y, x // y và x % y\n",
            "checks": [
              {
                "label": "Tính phép chia thực `x / y` và chia lấy nguyên `x // y`",
                "mustMatchAny": [
                  "x\\s*/\\s*y[\\s\\S]*x\\s*//\\s*y",
                  "x\\s*//\\s*y[\\s\\S]*x\\s*/\\s*y"
                ]
              },
              {
                "label": "Tính phép chia lấy số dư `x % y` và in ra bằng `print()`",
                "mustMatchAny": [
                  "print\\s*\\([\\s\\S]*x\\s*%\\s*y"
                ]
              }
            ],
            "sampleSolution": "x = 17\ny = 5\nprint(x / y)\nprint(x // y)\nprint(x % y)",
            "hints": [
              "Gợi ý 1: Toán tử `/` luôn trả về `float` (`3.4`), còn `//` làm tròn xuống số nguyên (`3`).",
              "Gợi ý 2: Toán tử `%` lấy phần dư của phép chia (`17 = 5 * 3 + 2` nên dư `2`)."
            ],
            "explanation": "Với `x = 17, y = 5`: `x / y` ra `3.4` (`float`), `x // y` ra `3` (`int`), và `x % y` ra `2`."
          },
          {
            "id": "lec8-t2-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho `score = 82`, `banned_users = [\"guest\", \"bot\"]` và `user = \"student\"`. Hãy viết biểu thức gán `is_valid` bằng `True` khi `score` nằm trong đoạn `0` đến `100` **và** `user` **không nằm trong** `banned_users` (`not in`), sau đó `print(is_valid)`.",
            "code": "",
            "starterCode": "score = 82\nbanned_users = [\"guest\", \"bot\"]\nuser = \"student\"\n# Gán biểu thức logic cho is_valid rồi print(is_valid)\n",
            "checks": [
              {
                "label": "Kiểm tra `score` thuộc đoạn `[0, 100]` bằng so sánh chuỗi hoặc `and`",
                "mustMatchAny": [
                  "0\\s*<=\\s*score\\s*<=\\s*100",
                  "score\\s*>=\\s*0\\s+and\\s+score\\s*<=\\s*100"
                ]
              },
              {
                "label": "Kết hợp `and` với `user not in banned_users` và `print(is_valid)`",
                "mustMatchAny": [
                  "is_valid\\s*=[\\s\\S]*user\\s+not\\s+in\\s+banned_users[\\s\\S]*print\\s*\\(\\s*is_valid\\s*\\)",
                  "is_valid\\s*=[\\s\\S]*not\\s*\\(\\s*user\\s+in\\s+banned_users\\s*\\)[\\s\\S]*print\\s*\\(\\s*is_valid\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "score = 82\nbanned_users = [\"guest\", \"bot\"]\nuser = \"student\"\nis_valid = (0 <= score <= 100) and (user not in banned_users)\nprint(is_valid)",
            "hints": [
              "Gợi ý 1: Bạn có thể dùng so sánh chuỗi gọn của Python: `0 <= score <= 100`.",
              "Gợi ý 2: Nối với điều kiện thứ hai bằng `and (user not in banned_users)`."
            ],
            "explanation": "`0 <= score <= 100` là `True` (`82` hợp lệ) và `\"student\" not in [\"guest\", \"bot\"]` là `True`, nên `is_valid` nhận `True`."
          }
        ]
      },
      {
        "id": "lec8-t3",
        "title": "3. Bốn Kiểu Collection & Indexing / Slicing trên List",
        "theoryHtml": "<p>So sánh 4 kiểu tập hợp cơ bản trong Python:</p>\n<table><thead><tr><th>Kiểu</th><th>Thứ tự</th><th>Đổi được</th><th>Trùng lặp</th><th>Cú pháp</th></tr></thead><tbody>\n<tr><td><code>list</code></td><td>Có</td><td><strong>Có</strong></td><td>Có</td><td><code>[1, 2, 2]</code></td></tr>\n<tr><td><code>tuple</code></td><td>Có</td><td><strong>Không</strong></td><td>Có</td><td><code>(1, 2, 2)</code></td></tr>\n<tr><td><code>set</code></td><td>Không</td><td>Thêm/xóa</td><td><strong>Không</strong></td><td><code>{1, 2, 3}</code></td></tr>\n<tr><td><code>dict</code></td><td>Có</td><td>Có</td><td>Key duy nhất</td><td><code>{\"a\": 1}</code></td></tr>\n</tbody></table>\n<ul>\n<li><strong>Index</strong>: từ <code>0</code> đầu list; <code>-1</code> là phần tử cuối. Constructor: <code>list((\"a\", \"b\"))</code>.</li>\n<li><strong>Slice <code>lst[start:stop]</code></strong>: <strong>lấy <code>start</code>, bỏ <code>stop</code></strong>, trả về list mới. Bỏ <code>start</code> (<code>[:4]</code>) tính từ đầu; bỏ <code>stop</code> (<code>[2:]</code>) tới hết.</li>\n</ul>",
        "tutorTip": "Mọi lát cắt [start:stop] đều theo quy tắc \"Đầu lấy - Đuôi bỏ\" và độ dài bằng stop - start khi cùng dấu.",
        "examples": [
          {
            "title": "Indexing âm và Slicing trên list",
            "language": "python",
            "code": "fruits = [\"apple\", \"banana\", \"cherry\", \"orange\", \"kiwi\", \"melon\", \"mango\"]\nprint(fruits[0], fruits[-1])\nprint(fruits[2:5])\nprint(fruits[-4:-1])",
            "predictionPrompt": "Xác định các phần tử của [2:5] và [-4:-1].",
            "expectedOutput": "apple mango\n['cherry', 'orange', 'kiwi']\n['orange', 'kiwi', 'melon']",
            "stepByStep": [
              "Index 0 là apple, index -1 là mango.",
              "fruits[2:5] lấy index 2, 3, 4 (bỏ 5).",
              "fruits[-4:-1] lấy từ -4 (orange) đến trước -1 (mango)."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Lấy cả phần tử tại vị trí stop khi slicing",
            "wrongCode": "items = [\"a\", \"b\", \"c\", \"d\"]\nitems[1:3]  # Tưởng gồm cả \"d\"",
            "rightCode": "items[1:3]  # [\"b\", \"c\"] (dừng trước index 3)",
            "why": "Chỉ số stop luôn bị loại trừ trong mọi phép cắt lát."
          },
          {
            "mistake": "Tạo set rỗng bằng {} hoặc truy cập s[0]",
            "wrongCode": "s = {}  # Đây là dict rỗng!",
            "rightCode": "s = set()",
            "why": "{} tạo dict rỗng, và set không có chỉ số nên không dùng s[0]."
          }
        ],
        "miniExercises": [
          {
            "id": "lec8-t3-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho danh sách có phần tử trùng `raw_marks = [8, 7, 9, 7]`. Hãy chuyển nó sang một `tuple` tên `marks_tuple` và một `set` tên `unique_marks`, rồi in độ dài `len()` của cả hai để thấy sự khác biệt.",
            "code": "",
            "starterCode": "raw_marks = [8, 7, 9, 7]\n# Tạo marks_tuple, unique_marks và in len() của từng tập hợp\n",
            "checks": [
              {
                "label": "Tạo đúng `marks_tuple` kiểu `tuple`",
                "mustMatchAny": [
                  "marks_tuple\\s*=\\s*tuple\\s*\\(\\s*raw_marks\\s*\\)",
                  "marks_tuple\\s*=\\s*\\(\\s*8\\s*,\\s*7\\s*,\\s*9\\s*,\\s*7\\s*\\)"
                ]
              },
              {
                "label": "Tạo `unique_marks` kiểu `set` và gọi `len()` cho cả hai",
                "mustMatchAny": [
                  "unique_marks\\s*=\\s*(set\\s*\\(\\s*raw_marks\\s*\\)|\\{[0-9,\\s]+\\})[\\s\\S]*len\\s*\\(\\s*marks_tuple\\s*\\)[\\s\\S]*len\\s*\\(\\s*unique_marks\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "raw_marks = [8, 7, 9, 7]\nmarks_tuple = tuple(raw_marks)\nunique_marks = set(raw_marks)\nprint(len(marks_tuple), len(unique_marks))",
            "hints": [
              "Gợi ý 1: Dùng hàm tạo `tuple(raw_marks)` và `set(raw_marks)`.",
              "Gợi ý 2: `tuple` giữ nguyên phần tử trùng (độ dài `4`), còn `set` tự động gộp trùng còn `{8, 7, 9}` (độ dài `3`)."
            ],
            "explanation": "`tuple` có thứ tự, bất biến và giữ phần tử trùng (`len = 4`), trong khi `set` tự động loại bỏ giá trị `7` bị lặp (`len = 3`)."
          },
          {
            "id": "lec8-t3-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho `items = [\"pen\", \"book\", \"ruler\", \"bag\", \"map\"]`. Hãy viết lệnh in ra phần tử cuối cùng bằng chỉ số âm (`-1`) và in lát cắt lấy đúng `[\"book\", \"ruler\"]` bằng cặp chỉ số âm `[-4:-2]`.",
            "code": "",
            "starterCode": "items = [\"pen\", \"book\", \"ruler\", \"bag\", \"map\"]\n# In phần tử cuối bằng index -1 và lát cắt [-4:-2]\n",
            "checks": [
              {
                "label": "Truy cập phần tử cuối bằng chỉ số âm `items[-1]`",
                "mustMatchAny": [
                  "items\\s*\\[\\s*-1\\s*\\]"
                ]
              },
              {
                "label": "Cắt lát lấy `[\"book\", \"ruler\"]` bằng `items[-4:-2]`",
                "mustMatchAny": [
                  "items\\s*\\[\\s*-4\\s*:\\s*-2\\s*\\]"
                ]
              }
            ],
            "sampleSolution": "items = [\"pen\", \"book\", \"ruler\", \"bag\", \"map\"]\nprint(items[-1])\nprint(items[-4:-2])",
            "hints": [
              "Gợi ý 1: Đếm ngược từ cuối danh sách: `\"map\"` là `-1`, `\"bag\"` là `-2`, `\"ruler\"` là `-3`, `\"book\"` là `-4`.",
              "Gợi ý 2: Quy tắc `[start:stop]` lấy `start` (`-4`) và dừng trước `stop` (`-2`)."
            ],
            "explanation": "`items[-1]` trả về `\"map\"`, còn `items[-4:-2]` lấy các vị trí `-4` và `-3` là `[\"book\", \"ruler\"]`."
          }
        ]
      },
      {
        "id": "lec8-t4",
        "title": "4. Sửa, Gán theo Slice & Thêm / Xóa phần tử List",
        "theoryHtml": "<p>Các thao tác thay đổi trực tiếp danh sách (<code>list</code> là kiểu mutable):</p>\n<table><thead><tr><th>Thao tác</th><th>Cú pháp</th><th>Hành vi</th></tr></thead><tbody>\n<tr><td><strong>Sửa / Slice</strong></td><td><code>a[1] = \"x\"</code> / <code>a[1:2] = [\"x\", \"y\"]</code></td><td>Gán slice có thể làm tăng hoặc giảm độ dài list.</td></tr>\n<tr><td><code>append(x)</code></td><td><code>a.append([3, 4])</code></td><td>Thêm <code>x</code> như <strong>1 phần tử duy nhất</strong> (tạo list lồng).</td></tr>\n<tr><td><code>extend(it)</code></td><td><code>a.extend([3, 4])</code></td><td>Nối <strong>từng phần tử</strong> của iterable (list, tuple...) vào cuối.</td></tr>\n<tr><td><code>insert(i, x)</code></td><td><code>a.insert(1, \"m\")</code></td><td>Chèn <code>x</code> tại index <code>i</code>, đẩy phần sau sang phải.</td></tr>\n<tr><td><code>remove(x)</code></td><td><code>a.remove(\"b\")</code></td><td>Xóa <strong>lần xuất hiện ĐẦU TIÊN</strong> có giá trị <code>x</code>.</td></tr>\n<tr><td><code>pop(i)</code> / <code>pop()</code></td><td><code>v = a.pop()</code></td><td>Xóa <strong>và trả về</strong> phần tử tại <code>i</code> (mặc định cuối list).</td></tr>\n<tr><td><code>del</code> / <code>clear()</code></td><td><code>del a[0]</code> / <code>a.clear()</code></td><td><code>del a</code> xóa luôn biến; <code>clear()</code> giữ lại <code>[]</code>.</td></tr>\n</tbody></table>",
        "tutorTip": "append([3, 4]) nhét nguyên cả list con thành 1 phần tử (len tăng 1), còn extend([3, 4]) nối rời số 3 và số 4 (len tăng 2).",
        "examples": [
          {
            "title": "Phân biệt append() vs extend() và chuỗi thao tác list",
            "language": "python",
            "code": "a = [1, 2]; a.append([3, 4])\nb = [1, 2]; b.extend((3, 4))\nprint(a, len(a))\nprint(b, len(b))",
            "predictionPrompt": "So sánh cấu trúc và độ dài của a và b.",
            "expectedOutput": "[1, 2, [3, 4]] 3\n[1, 2, 3, 4] 4",
            "stepByStep": [
              "a.append([3, 4]) thêm 1 phần tử là list [3, 4] -> len(a) = 3.",
              "b.extend((3, 4)) tách từng phần tử 3, 4 nối vào cuối -> len(b) = 4."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Tưởng remove(x) xóa hết mọi phần tử bằng x",
            "wrongCode": "nums = [1, 2, 3, 2]; nums.remove(2) # Tưởng ra [1, 3]",
            "rightCode": "nums = [1, 2, 3, 2]; nums.remove(2) # Ra [1, 3, 2]",
            "why": "remove(x) chỉ xóa phần tử khớp giá trị đầu tiên từ trái sang phải."
          },
          {
            "mistake": "Truyền giá trị thay vì index vào pop()",
            "wrongCode": "items.pop(\"book\")  # TypeError",
            "rightCode": "items.pop(1)  # Hoặc items.remove(\"book\")",
            "why": "pop() nhận chỉ số nguyên, còn remove() nhận giá trị phần tử."
          }
        ],
        "miniExercises": [
          {
            "id": "lec8-t4-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho `fruits = [\"apple\", \"banana\", \"cherry\"]`. Hãy dùng phép gán theo slice `fruits[1:2] = ...` để thay `\"banana\"` bằng hai phần tử `\"kiwi\"` và `\"mango\"`, sau đó dùng `.insert()` để chèn `\"orange\"` vào đầu danh sách (index `0`) và `print(fruits)`.",
            "code": "",
            "starterCode": "fruits = [\"apple\", \"banana\", \"cherry\"]\n# 1. Gán slice fruits[1:2]  2. insert \"orange\" vào index 0  3. print(fruits)\n",
            "checks": [
              {
                "label": "Gán theo slice `fruits[1:2] = [\"kiwi\", \"mango\"]`",
                "mustMatchAny": [
                  "fruits\\s*\\[\\s*1\\s*:\\s*2\\s*\\]\\s*=\\s*\\[\\s*['\"]kiwi['\"]\\s*,\\s*['\"]mango['\"]\\s*\\]"
                ]
              },
              {
                "label": "Chèn `\"orange\"` vào vị trí `0` bằng `fruits.insert(0, \"orange\")` và `print(fruits)`",
                "mustMatchAny": [
                  "fruits\\.insert\\s*\\(\\s*0\\s*,\\s*['\"]orange['\"]\\s*\\)[\\s\\S]*print\\s*\\(\\s*fruits\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "fruits = [\"apple\", \"banana\", \"cherry\"]\nfruits[1:2] = [\"kiwi\", \"mango\"]\nfruits.insert(0, \"orange\")\nprint(fruits)",
            "hints": [
              "Gợi ý 1: Thay 1 phần tử ở `fruits[1:2]` bằng danh sách 2 phần tử sẽ làm độ dài list tự động tăng lên 4.",
              "Gợi ý 2: Cú pháp chèn vào vị trí bất kỳ là `list.insert(index, value)`."
            ],
            "explanation": "Sau `fruits[1:2] = [\"kiwi\", \"mango\"]`, danh sách là `[\"apple\", \"kiwi\", \"mango\", \"cherry\"]`; thêm `insert(0, \"orange\")` được `[\"orange\", \"apple\", \"kiwi\", \"mango\", \"cherry\"]`."
          },
          {
            "id": "lec8-t4-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho `nums = [10, 20, 30, 20]`. Hãy lần lượt: (1) xóa giá trị `20` đầu tiên bằng `.remove(20)`, (2) nối rời từng phần tử của `[40, 50]` vào cuối bằng `.extend(...)`, (3) lấy phần tử cuối ra gán vào biến `last` bằng `.pop()`, rồi `print(nums, last)`.",
            "code": "",
            "starterCode": "nums = [10, 20, 30, 20]\n# Thực hiện remove(20), extend([40, 50]), last = nums.pop() và in kết quả\n",
            "checks": [
              {
                "label": "Gọi `nums.remove(20)` và `nums.extend([40, 50])` (không nhầm với `append`)",
                "mustMatchAny": [
                  "nums\\.remove\\s*\\(\\s*20\\s*\\)[\\s\\S]*nums\\.extend\\s*\\(\\s*[\\[(]\\s*40\\s*,\\s*50\\s*[\\])]\\s*\\)"
                ]
              },
              {
                "label": "Lấy phần tử cuối bằng `last = nums.pop()` và gọi `print()`",
                "mustMatchAny": [
                  "last\\s*=\\s*nums\\.pop\\s*\\(\\s*\\)[\\s\\S]*print\\s*\\("
                ]
              }
            ],
            "sampleSolution": "nums = [10, 20, 30, 20]\nnums.remove(20)\nnums.extend([40, 50])\nlast = nums.pop()\nprint(nums, last)",
            "hints": [
              "Gợi ý 1: `remove(20)` chỉ xóa số `20` xuất hiện đầu tiên, nên trong list vẫn còn `[10, 30, 20]`.",
              "Gợi ý 2: `extend([40, 50])` biến list thành `[10, 30, 20, 40, 50]`, sau đó `pop()` lấy `50` ra cho biến `last`."
            ],
            "explanation": "Sau `remove(20)` -> `[10, 30, 20]`; sau `extend([40, 50])` -> `[10, 30, 20, 40, 50]`; `pop()` trả về `50` nên `nums` còn `[10, 30, 20, 40]` và `last = 50`."
          }
        ]
      },
      {
        "id": "lec8-t5",
        "title": "5. Sắp xếp, Đảo ngược, Sao chép (copy) & Nối List",
        "theoryHtml": "<p>Các phép toán sắp xếp, sao chép và nối danh sách dễ gặp bẫy trong đề thi:</p>\n<ul>\n<li><strong><code>sort()</code> vs <code>reverse()</code></strong>: <code>lst.sort()</code> sắp xếp tăng dần <strong>tại chỗ</strong> (trả về <code>None</code>; chữ HOA đứng trước chữ thường); <code>lst.sort(reverse=True)</code> sắp xếp giảm dần; còn <code>lst.reverse()</code> chỉ <strong>lật ngược thứ tự hiện tại</strong> chứ không sắp xếp!</li>\n<li><strong>Bẫy tham chiếu (Aliasing)</strong>: <code>b = a</code> <strong>KHÔNG sao chép</strong> — cả hai cùng trỏ một list. Muốn bản sao độc lập (shallow copy), dùng <code>a.copy()</code>, <code>list(a)</code> hoặc <code>a[:]</code>.</li>\n<li><strong>Nối &amp; Tra cứu</strong>: Nối bằng <code>list1 + list2</code> (tạo list mới) hoặc <code>extend()</code>; đếm bằng <code>count(val)</code>, tìm vị trí bằng <code>index(val)</code>.</li>\n</ul>",
        "tutorTip": "Không bao giờ viết a = a.sort() vì sort() sửa tại chỗ và trả về None làm mất sạch danh sách!",
        "examples": [
          {
            "title": "Aliasing b = a so với bản sao độc lập c = a.copy()",
            "language": "python",
            "code": "a = [1, 2, 3]\nb = a\nc = a.copy()\nb.append(4)\nc.append(99)\nprint(a, c)",
            "predictionPrompt": "Danh sách a nhận thêm số nào sau khi chạy?",
            "expectedOutput": "[1, 2, 3, 4] [1, 2, 3, 99]",
            "stepByStep": [
              "b = a cùng trỏ tới danh sách gốc của a; c = a.copy() tạo bản sao riêng.",
              "b.append(4) làm a đổi thành [1, 2, 3, 4].",
              "c.append(99) chỉ sửa c -> [1, 2, 3, 99], không ảnh hưởng a."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Gán lại kết quả của .sort() vào biến",
            "wrongCode": "nums = nums.sort()  # nums thành None!",
            "rightCode": "nums.sort()\nprint(nums)",
            "why": "sort() và reverse() thay đổi list tại chỗ và trả về None."
          },
          {
            "mistake": "Nhầm reverse() là sắp xếp giảm dần",
            "wrongCode": "[4, 9, 2].reverse()  # Ra [2, 9, 4]",
            "rightCode": "nums.sort(reverse=True)  # Ra [9, 4, 2]",
            "why": "reverse() chỉ đảo vị trí đầu-cuối, muốn xếp giảm dần phải dùng sort(reverse=True)."
          }
        ],
        "miniExercises": [
          {
            "id": "lec8-t5-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho `scores = [5, 2, 9]`. Hãy tạo bản sao độc lập tên `backup` (dùng `.copy()`, `list(scores)` hoặc `scores[:]`), sau đó thêm `7` vào cuối `scores` và sắp xếp `scores` **giảm dần** tại chỗ (`.sort(reverse=True)`). Cuối cùng in cả `scores` và `backup`.",
            "code": "",
            "starterCode": "scores = [5, 2, 9]\n# Tạo bản sao backup trước, rồi append(7) và sort giảm dần trên scores\n",
            "checks": [
              {
                "label": "Tạo bản sao độc lập `backup` bằng `.copy()`, `list(scores)` hoặc `scores[:]`",
                "mustMatchAny": [
                  "backup\\s*=\\s*(scores\\.copy\\s*\\(\\s*\\)|list\\s*\\(\\s*scores\\s*\\)|scores\\s*\\[\\s*:\\s*\\])"
                ]
              },
              {
                "label": "Gọi `scores.append(7)` và `scores.sort(reverse=True)` trên dòng riêng (không gán `= scores.sort(...)`)",
                "mustMatchAny": [
                  "scores\\.append\\s*\\(\\s*7\\s*\\)[\\s\\S]*^\\s*scores\\.sort\\s*\\(\\s*reverse\\s*=\\s*True\\s*\\)"
                ]
              },
              {
                "label": "In cả hai danh sách `scores` và `backup`",
                "mustMatchAny": [
                  "print\\s*\\([\\s\\S]*scores[\\s\\S]*backup"
                ]
              }
            ],
            "sampleSolution": "scores = [5, 2, 9]\nbackup = scores.copy()\nscores.append(7)\nscores.sort(reverse=True)\nprint(scores)\nprint(backup)",
            "hints": [
              "Gợi ý 1: Đừng viết `backup = scores` vì cả hai sẽ cùng trỏ vào một list!",
              "Gợi ý 2: `.sort(reverse=True)` trả về `None` nên tuyệt đối không viết `scores = scores.sort(reverse=True)`."
            ],
            "explanation": "`scores` sau khi thêm `7` và sắp xếp giảm dần sẽ là `[9, 7, 5, 2]`, trong khi bản sao độc lập `backup` vẫn giữ nguyên `[5, 2, 9]`."
          },
          {
            "id": "lec8-t5-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho `group_a = [\"An\", \"Binh\"]` và `group_b = [\"An\", \"Chi\"]`. Hãy nối hai danh sách thành `all_students` bằng toán tử `+`, rồi in ra số lần `\"An\"` xuất hiện bằng phương thức `.count(...)`.",
            "code": "",
            "starterCode": "group_a = [\"An\", \"Binh\"]\ngroup_b = [\"An\", \"Chi\"]\n# Nối thành all_students và in số lần xuất hiện của \"An\"\n",
            "checks": [
              {
                "label": "Nối hai danh sách bằng toán tử `+`: `all_students = group_a + group_b`",
                "mustMatchAny": [
                  "all_students\\s*=\\s*group_a\\s*\\+\\s*group_b"
                ]
              },
              {
                "label": "Đếm và in tần suất xuất hiện bằng `all_students.count(\"An\")`",
                "mustMatchAny": [
                  "print\\s*\\([\\s\\S]*all_students\\.count\\s*\\(\\s*['\"]An['\"]\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "group_a = [\"An\", \"Binh\"]\ngroup_b = [\"An\", \"Chi\"]\nall_students = group_a + group_b\nprint(all_students.count(\"An\"))",
            "hints": [
              "Gợi ý 1: Toán tử `+` giữa hai `list` tạo ra một danh sách mới chứa toàn bộ phần tử của cả hai.",
              "Gợi ý 2: Dùng `all_students.count(\"An\")` để đếm số phần tử khớp chính xác `\"An\"`."
            ],
            "explanation": "`all_students` là `[\"An\", \"Binh\", \"An\", \"Chi\"]`, do đó `all_students.count(\"An\")` trả về `2`."
          }
        ]
      },
      {
        "id": "lec8-t6",
        "title": "6. Câu lệnh Điều kiện (if, elif, else & Ternary)",
        "theoryHtml": "<p>Cấu trúc rẽ nhánh <code>if - elif - else</code> kiểm tra điều kiện từ trên xuống dưới:</p>\n<ul>\n<li><strong>Nhánh đúng đầu tiên</strong>: Ngay khi gặp điều kiện đầu tiên là <code>True</code>, Python chạy khối lệnh thụt lề tương ứng và <strong>bỏ qua toàn bộ các nhánh <code>elif</code>/<code>else</code> còn lại</strong>.</li>\n<li><strong><code>else:</code></strong> phải đặt cuối cùng và không kèm điều kiện. Các dòng trong cùng khối phải thụt lề thẳng cột.</li>\n<li><strong>Biểu thức 1 dòng (Ternary)</strong>: <code>res = \"Pass\" if mark &gt;= 50 else \"Fail\"</code> (không có dấu <code>:</code>).</li>\n<li><strong>Nested <code>if</code></strong>: <code>if</code> trong chỉ chạy khi <code>if</code> ngoài đúng; dùng khi nhánh trong có logic hoặc thông báo riêng.</li>\n</ul>",
        "tutorTip": "Hai lệnh if độc lập có thể chạy CẢ HAI, còn if...elif chỉ chạy tối đa MỘT nhánh đúng đầu tiên.",
        "examples": [
          {
            "title": "Khác biệt giữa if/elif và hai lệnh if độc lập",
            "language": "python",
            "code": "score = 85\nif score >= 80:\n    print(\"B\")\nelif score >= 70:\n    print(\"C\")\nif score >= 70:\n    print(\"Pass\")",
            "predictionPrompt": "Có mấy dòng được in ra khi score = 85?",
            "expectedOutput": "B\nPass",
            "stepByStep": [
              "Cụm đầu: 85 >= 80 đúng -> in \"B\" và bỏ qua elif score >= 70.",
              "Lệnh if cuối đứng độc lập: 85 >= 70 đúng -> in thêm \"Pass\"."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Đặt điều kiện rộng (>= 50) trước điều kiện chặt (>= 80)",
            "wrongCode": "if mark >= 50: print(\"Pass\")\nelif mark >= 80: print(\"Good\")",
            "rightCode": "if mark >= 80: print(\"Good\")\nelif mark >= 50: print(\"Pass\")",
            "why": "Với mark = 85, nhánh >= 50 bắt ngay từ đầu khiến nhánh >= 80 không bao giờ chạy."
          },
          {
            "mistake": "Viết thêm điều kiện ngay sau từ khóa else",
            "wrongCode": "else x <= 0:  # SyntaxError",
            "rightCode": "else:",
            "why": "Chỉ if và elif mới có biểu thức điều kiện, else luôn đứng một mình."
          }
        ],
        "miniExercises": [
          {
            "id": "lec8-t6-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho `mark = 76`. Hãy viết chuỗi điều kiện `if - elif - else` theo thứ tự từ chặt đến rộng: nếu `mark >= 80` in `\"Very good\"`, nếu `mark >= 50` in `\"Pass\"`, ngược lại in `\"Try again\"`.",
            "code": "",
            "starterCode": "mark = 76\n# Viết chuỗi if / elif / else phân loại kết quả học tập\n",
            "checks": [
              {
                "label": "Kiểm tra `if mark >= 80:` trước rồi mới đến `elif mark >= 50:`",
                "mustMatchAny": [
                  "if\\s+mark\\s*>=\\s*80\\s*:[\\s\\S]*elif\\s+mark\\s*>=\\s*50\\s*:"
                ]
              },
              {
                "label": "Có nhánh dự phòng `else:` cuối cùng in `\"Try again\"`",
                "mustMatchAny": [
                  "^\\s*else\\s*:[\\s\\S]*print\\s*\\(\\s*['\"]Try again['\"]\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "mark = 76\nif mark >= 80:\n    print(\"Very good\")\nelif mark >= 50:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")",
            "hints": [
              "Gợi ý 1: Phải kiểm tra mốc cao `>= 80` trước mốc `>= 50`, vì Python dừng ngay ở nhánh `True` đầu tiên.",
              "Gợi ý 2: Từ khóa `else:` đứng cuối cùng và không có biểu thức điều kiện đi kèm."
            ],
            "explanation": "Với `mark = 76`, `76 >= 80` là `False`, sang nhánh `elif mark >= 50` là `True` nên chương trình in `\"Pass\"` và bỏ qua `else`."
          },
          {
            "id": "lec8-t6-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho `age = 20`. Hãy viết **một dòng** biểu thức điều kiện (ternary expression `... if ... else ...`) để gán `ticket_type` bằng `\"Adult\"` nếu `age >= 18`, ngược lại bằng `\"Child\"`, rồi `print(ticket_type)`.",
            "code": "",
            "starterCode": "age = 20\n# Gán ticket_type bằng biểu thức điều kiện 1 dòng rồi in kết quả\n",
            "checks": [
              {
                "label": "Sử dụng đúng cú pháp 1 dòng `ticket_type = \"Adult\" if age >= 18 else \"Child\"`",
                "mustMatchAny": [
                  "ticket_type\\s*=\\s*['\"]Adult['\"]\\s+if\\s+age\\s*>=\\s*18\\s+else\\s+['\"]Child['\"]"
                ]
              },
              {
                "label": "In giá trị biến `ticket_type` ra màn hình",
                "mustMatchAny": [
                  "print\\s*\\(\\s*ticket_type\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "age = 20\nticket_type = \"Adult\" if age >= 18 else \"Child\"\nprint(ticket_type)",
            "hints": [
              "Gợi ý 1: Mẫu biểu thức điều kiện 1 dòng là `bien = gia_tri_dung if dieu_kien else gia_tri_sai`.",
              "Gợi ý 2: Trong biểu thức 1 dòng gán giá trị này KHÔNG có dấu hai chấm `:`."
            ],
            "explanation": "Vì `20 >= 18` là `True`, biểu thức điều kiện trả về `\"Adult\"` gán vào `ticket_type`."
          }
        ]
      },
      {
        "id": "lec8-t7",
        "title": "7. Vòng lặp while & break, continue, while...else",
        "theoryHtml": "<p>Vòng lặp <code>while</code> lặp chừng nào điều kiện còn <code>True</code> (nhớ khởi tạo và cập nhật biến đếm để tránh vòng lặp vô hạn).</p>\n<table><thead><tr><th>Lệnh</th><th>Tác dụng chính xác</th></tr></thead><tbody>\n<tr><td><code>break</code></td><td>Thoát <strong>ngay lập tức</strong> khỏi vòng lặp gần nhất.</td></tr>\n<tr><td><code>continue</code></td><td>Bỏ qua phần còn lại của <strong>lượt hiện tại</strong>, nhảy lên kiểm tra điều kiện lượt tiếp theo.</td></tr>\n<tr><td><code>else:</code> (trên vòng lặp)</td><td>Chỉ chạy khi vòng lặp kết thúc bình thường; <strong>BỊ BỎ QUA nếu thoát bằng <code>break</code></strong>.</td></tr>\n</tbody></table>",
        "tutorTip": "Trong vòng while có continue, lệnh tăng biến đếm (n += 1) PHẢI đặt TRƯỚC continue để tránh treo vô hạn.",
        "examples": [
          {
            "title": "Trace while với continue và while...else khi gặp break",
            "language": "python",
            "code": "n = 0\nwhile n < 5:\n    n += 1\n    if n == 3:\n        continue\n    print(n, end=\" \")",
            "predictionPrompt": "Các số nào được in ra trên cùng một dòng?",
            "expectedOutput": "1 2 4 5",
            "stepByStep": [
              "n tăng từ 0 lên 1, 2 -> in 1 2.",
              "Khi n tăng lên 3 -> gặp continue, bỏ qua print(n).",
              "n tăng lên 4, 5 -> in 4 5, sau đó 5 < 5 sai nên dừng."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Đặt biến tăng i += 1 phía dưới continue",
            "wrongCode": "while i < 5:\n    if i == 3: continue\n    i += 1  # Treo vô hạn!",
            "rightCode": "while i < 5:\n    i += 1\n    if i == 3: continue",
            "why": "Khi i == 3, continue bỏ qua i += 1 khiến điều kiện lặp mãi mãi True."
          },
          {
            "mistake": "Tưởng khối else của vòng lặp vẫn chạy sau break",
            "wrongCode": "# Nghĩ else luôn chạy giống finally",
            "rightCode": "# else chỉ chạy khi vòng lặp KHÔNG gặp break",
            "why": "Trong Python, loop-else có nghĩa là \"chạy nếu vòng lặp hoàn thành tự nhiên không bị break\"."
          }
        ],
        "miniExercises": [
          {
            "id": "lec8-t7-ex1",
            "type": "code",
            "language": "python",
            "question": "Khởi tạo `n = 0`. Hãy viết vòng lặp `while n < 5:` tăng `n += 1` ở đầu mỗi lượt, dùng `continue` để bỏ qua không in khi `n == 3`, và in các giá trị còn lại (`1, 2, 4, 5`).",
            "code": "",
            "starterCode": "n = 0\n# Viết vòng lặp while n < 5 dùng continue để bỏ qua n == 3\n",
            "checks": [
              {
                "label": "Tăng `n` TRƯỚC khi kiểm tra `if n == 3: continue` (tránh treo vòng lặp vô hạn)",
                "mustMatchAny": [
                  "while\\s+n\\s*<\\s*5\\s*:[\\s\\S]*(n\\s*\\+=\\s*1|n\\s*=\\s*n\\s*\\+\\s*1)[\\s\\S]*if\\s+n\\s*==\\s*3\\s*:[\\s\\S]*continue"
                ]
              },
              {
                "label": "Gọi `print(n)` phía sau khối `if`",
                "mustMatchAny": [
                  "continue[\\s\\S]*print\\s*\\(\\s*n"
                ]
              }
            ],
            "sampleSolution": "n = 0\nwhile n < 5:\n    n += 1\n    if n == 3:\n        continue\n    print(n)",
            "hints": [
              "Gợi ý 1: Luôn đặt `n += 1` ngay dòng đầu tiên trong thân `while` trước câu lệnh `if`.",
              "Gợi ý 2: Khi `n == 3`, `continue` sẽ nhảy qua dòng `print(n)` để lên lượt kế tiếp."
            ],
            "explanation": "Nhờ `n += 1` nằm trên `continue`, biến `n` vẫn tiến đều từ `1` tới `5` và chỉ bỏ qua lệnh `print(n)` tại `n = 3`."
          },
          {
            "id": "lec8-t7-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho `prices = [12, 25, -1, 40]`, `i = 0`, `total = 0`. Hãy viết vòng lặp `while i < len(prices):` cộng dồn giá vào `total`, nhưng nếu gặp số âm (`prices[i] < 0`) thì thoát vòng lặp ngay bằng `break`. Cuối cùng `print(total)` ở ngoài vòng lặp.",
            "code": "",
            "starterCode": "prices = [12, 25, -1, 40]\ni = 0\ntotal = 0\n# Viết vòng while cộng dồn và break ngay khi gặp giá trị âm\n",
            "checks": [
              {
                "label": "Dùng `while i < len(prices):` và `break` khi `prices[i] < 0`",
                "mustMatchAny": [
                  "while\\s+i\\s*<\\s*len\\s*\\(\\s*prices\\s*\\)\\s*:[\\s\\S]*prices\\s*\\[\\s*i\\s*\\]\\s*<\\s*0[\\s\\S]*break"
                ]
              },
              {
                "label": "Cộng dồn `total += prices[i]`, tăng `i += 1` và `print(total)`",
                "mustMatchAny": [
                  "total\\s*(\\+=|=\\s*total\\s*\\+)\\s*prices\\s*\\[\\s*i\\s*\\][\\s\\S]*(i\\s*\\+=\\s*1|i\\s*=\\s*i\\s*\\+\\s*1)[\\s\\S]*print\\s*\\(\\s*total\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "prices = [12, 25, -1, 40]\ni = 0\ntotal = 0\nwhile i < len(prices):\n    if prices[i] < 0:\n        break\n    total += prices[i]\n    i += 1\nprint(total)",
            "hints": [
              "Gợi ý 1: Kiểm tra `if prices[i] < 0: break` TRƯỚC khi cộng `prices[i]` vào `total` để không cộng nhầm `-1`!",
              "Gợi ý 2: Đừng quên tăng chỉ số `i += 1` ở cuối thân vòng lặp."
            ],
            "explanation": "Vòng lặp cộng `12 + 25 = 37`; tới `i = 2` gặp `-1 < 0` nên `break` thoát ngay và in ra `37`."
          }
        ]
      },
      {
        "id": "lec8-t8",
        "title": "8. Vòng lặp for, Nested Loops, pass & 5 bước Trace Code",
        "theoryHtml": "<p>Vòng lặp <code>for</code> duyệt lần lượt từng phần tử của <code>list</code>, <code>str</code>, <code>range()</code> mà không cần biến đếm thủ công:</p>\n<ul>\n<li><strong>2 kiểu duyệt</strong>: theo giá trị (<code>for x in lst:</code>) hoặc theo chỉ số (<code>for i in range(len(lst)):</code>). Hỗ trợ <code>for ... else</code> (bỏ qua nếu gặp <code>break</code>).</li>\n<li><strong>Nested loops</strong>: mỗi 1 lượt vòng ngoài chạy trọn toàn bộ vòng trong; <code>break</code> chỉ thoát vòng lặp <strong>gần nhất</strong>.</li>\n<li><strong><code>pass</code></strong>: lệnh giữ chỗ không làm gì cả để tránh lỗi khối rỗng (khác hoàn toàn <code>continue</code>!).</li>\n<li><strong>5 bước Trace Code</strong>: (1) Liệt kê biến &rarr; (2) Đọc từ trên xuống &rarr; (3) Ghi bảng vết mỗi phép gán &rarr; (4) Soi cột thụt lề <code>print</code> trong/ngoài vòng lặp &rarr; (5) Kiểm tra biên <code>0</code> và <code>stop</code> bị bỏ.</li>\n</ul>",
        "tutorTip": "pass KHÔNG bỏ qua lượt lặp như continue — các lệnh phía sau if...pass trong vòng lặp vẫn chạy bình thường.",
        "examples": [
          {
            "title": "break trong vòng lặp lồng nhau",
            "language": "python",
            "code": "pairs = []\nfor r in range(2):\n    for c in range(3):\n        if c == 2:\n            break\n        pairs.append((r, c))\nprint(len(pairs), pairs)",
            "predictionPrompt": "break thoát vòng trong hay thoát luôn cả hai vòng?",
            "expectedOutput": "4 [(0, 0), (0, 1), (1, 0), (1, 1)]",
            "stepByStep": [
              "break chỉ thoát vòng trong (for c).",
              "r=0: thêm (0,0), (0,1), gặp c=2 thì break vòng c.",
              "r=1: vòng c chạy lại, thêm (1,0), (1,1), gặp c=2 thì break -> tổng 4 cặp."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Nhầm pass với continue",
            "wrongCode": "if x == 2: pass\nprint(x)  # Vẫn in số 2!",
            "rightCode": "if x == 2: continue\nprint(x)  # Bỏ qua số 2",
            "why": "pass không làm gì cả nên câu lệnh ngay sau nó vẫn thực thi."
          },
          {
            "mistake": "Đặt print(total) thụt vào trong vòng for khi chỉ cần tổng cuối",
            "wrongCode": "for n in range(1, 4):\n    total += n\n    print(total)  # In 3 dòng!",
            "rightCode": "for n in range(1, 4):\n    total += n\nprint(total)      # Chỉ in 6",
            "why": "Thụt lề quyết định lệnh print chạy mỗi lượt lặp hay chỉ chạy 1 lần sau cùng."
          }
        ],
        "miniExercises": [
          {
            "id": "lec8-t8-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho `nums = [4, 7, 2, 9, 6]` và `total = 0`. Hãy viết vòng lặp `for` kết hợp `if` (không dùng `sum()` hay list comprehension) để tính tổng các phần tử **lớn hơn 5**, rồi `print(total)` đúng 1 lần sau khi vòng lặp kết thúc.",
            "code": "",
            "starterCode": "nums = [4, 7, 2, 9, 6]\ntotal = 0\n# Duyệt nums bằng vòng lặp for và cộng các số > 5 vào total\n",
            "checks": [
              {
                "label": "Duyệt trực tiếp `for ... in nums:` và lọc điều kiện `> 5`",
                "mustMatchAny": [
                  "for\\s+(\\w+)\\s+in\\s+nums\\s*:[\\s\\S]*if\\s+\\1\\s*>\\s*5\\s*:"
                ]
              },
              {
                "label": "Cộng dồn vào `total` và đặt `print(total)` thẳng cột ngoài vòng lặp",
                "mustMatchAny": [
                  "total\\s*(\\+=|=\\s*total\\s*\\+)\\s*\\w+[\\s\\S]*^print\\s*\\(\\s*total\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "nums = [4, 7, 2, 9, 6]\ntotal = 0\nfor x in nums:\n    if x > 5:\n        total += x\nprint(total)",
            "hints": [
              "Gợi ý 1: Các số lớn hơn 5 trong danh sách là `7`, `9` và `6` (`7 + 9 + 6 = 22`).",
              "Gợi ý 2: Đặt `print(total)` sát lề trái (không thụt vào trong `for`) để chỉ in kết quả cuối cùng."
            ],
            "explanation": "Vòng `for` cộng lần lượt `7`, `9`, `6` vào `total`, kết thúc vòng lặp in ra một dòng duy nhất là `22`."
          },
          {
            "id": "lec8-t8-ex2",
            "type": "code",
            "language": "python",
            "question": "Viết hai vòng lặp `for` lồng nhau với `row in range(2)` và `col in range(3)`. Bên trong, nếu `row == col` thì dùng câu lệnh giữ chỗ `pass`, ngược lại (`else:`) in cặp tọa độ `print(row, col)`.",
            "code": "",
            "starterCode": "# Viết 2 vòng lặp for lồng nhau với row in range(2) và col in range(3)\n",
            "checks": [
              {
                "label": "Khai báo đúng vòng lặp lồng nhau `for row in range(2):` và `for col in range(3):`",
                "mustMatchAny": [
                  "for\\s+row\\s+in\\s+range\\s*\\(\\s*2\\s*\\)\\s*:[\\s\\S]*for\\s+col\\s+in\\s+range\\s*\\(\\s*3\\s*\\)\\s*:"
                ]
              },
              {
                "label": "Dùng `pass` trong nhánh `if row == col:` và `print(row, col)` trong nhánh `else:`",
                "mustMatchAny": [
                  "if\\s+row\\s*==\\s*col\\s*:[\\s\\S]*\\bpass\\b[\\s\\S]*else\\s*:[\\s\\S]*print\\s*\\(\\s*row\\s*,\\s*col\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "for row in range(2):\n    for col in range(3):\n        if row == col:\n            pass\n        else:\n            print(row, col)",
            "hints": [
              "Gợi ý 1: Vòng lặp `for col` phải thụt lề vào bên trong vòng lặp `for row`.",
              "Gợi ý 2: `pass` giữ chỗ hợp lệ cho nhánh `if row == col:` để chương trình chỉ in ở nhánh `else:`."
            ],
            "explanation": "Tổng cộng có `2 x 3 = 6` cặp `(row, col)`, trừ đi 2 cặp trên đường chéo `(0, 0)` và `(1, 1)` rơi vào nhánh `pass`, còn 4 cặp được in ra."
          }
        ]
      }
    ]
  },
  {
    "id": "lec9",
    "number": 9,
    "title": "Lecture 9: Range, Functions, Math, NumPy, and Matplotlib",
    "viTitle": "Bài 9: Range, Hàm, Math, NumPy & Matplotlib",
    "summary": "Thành thạo Colab, range(), hàm (def/return), module math, mảng đa chiều NumPy và trực quan hóa Matplotlib.",
    "examWeight": "25%",
    "checklist": [
      "Viết đúng range(start, stop, step) với cả step dương và âm; nhớ stop bị loại trừ.",
      "Phân biệt parameter vs argument, positional/keyword/default, và return vs print() (None).",
      "Phân biệt built-in (min, max, abs, pow) với module math (sqrt trả float, ceil, floor, pi).",
      "Xác định .ndim (0-D đến 3-D), giải thích locality of reference và truy cập arr[r, c] / arr[d, r, c].",
      "Phân biệt concatenate(axis=0/1), stack, hstack, vstack và dstack.",
      "Giải mã fmt (vd: \"o:r\"), chọn đúng plot/scatter/bar/hist/pie và dùng subplot() đánh số từ 1."
    ],
    "topics": [
      {
        "id": "lec9-t1",
        "title": "1. Google Colab, Runtime State & Quy tắc Checkpoint (ID A–E)",
        "theoryHtml": "<p><strong>Google Colab</strong> chạy code Python theo từng ô (cells) dùng chung một bộ nhớ phiên làm việc (runtime):</p>\n<ul>\n<li><strong>Trạng thái runtime</strong>: Biến tạo ở ô trước vẫn giữ nguyên giá trị cho các ô chạy sau cho tới khi runtime bị reset. Chạy lặp lại 1 ô sẽ cập nhật tiếp trên giá trị cũ.</li>\n<li><strong>Rule 1 (Checkpoint ID)</strong>: Khai báo 5 chữ số cuối Student ID thành 5 biến <code>int</code> tên <code>A, B, C, D, E</code> ở ô đầu tiên (vd: <code>2674319</code> &rarr; <code>A=7, B=4, C=3, D=1, E=9</code>).</li>\n<li><strong>Rule 2 (Giới hạn cú pháp)</strong>: Khi đề bài Checkpoint giới hạn cú pháp Lecture 8 (không <code>def</code>, không list comprehension, không <code>import</code>), phải viết vòng <code>for</code> + <code>if</code> thuần.</li>\n</ul>",
        "tutorTip": "Chạy lại một ô có lệnh x += 5 hai lần trên Colab sẽ cộng 5 tới hai lần vì biến vẫn lưu trong runtime.",
        "examples": [
          {
            "title": "Biến lưu giữ giữa các Cell trên Colab",
            "language": "python",
            "code": "# Cell 1:\nA, B, C, D, E = 7, 4, 3, 1, 9\n# Cell 2 (chạy 2 lần liên tiếp):\nA = A + B\nprint(A)",
            "predictionPrompt": "Lần chạy thứ hai của Cell 2 in ra bao nhiêu?",
            "expectedOutput": "Lần 1: 11\nLần 2: 15",
            "stepByStep": [
              "Sau Cell 1: A = 7, B = 4.",
              "Chạy Cell 2 lần 1: A = 7 + 4 = 11.",
              "Chạy lại Cell 2 lần 2: A đang là 11 nên A = 11 + 4 = 15."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Khai báo chữ số ID thành chuỗi \"7\" thay vì số nguyên 7",
            "wrongCode": "A = \"7\"; B = \"4\"; print(A + B)  # Ra \"74\"!",
            "rightCode": "A = 7; B = 4; print(A + B)      # Ra 11",
            "why": "Đặt dấu nháy biến thành str làm phép + trở thành nối chuỗi."
          },
          {
            "mistake": "Chạy ô bên dưới trước khi chạy ô khai báo/import phía trên",
            "wrongCode": "arr = np.array([1, 2])  # Chưa chạy ô import numpy as np",
            "rightCode": "import numpy as np\narr = np.array([1, 2])",
            "why": "Runtime mới chưa có tên biến/thư viện nên lập tức báo NameError."
          }
        ],
        "miniExercises": [
          {
            "id": "lec9-t1-ex1",
            "type": "code",
            "language": "python",
            "question": "Theo đúng Rule 1 khi nộp Checkpoint trên Google Colab: với mã sinh viên `Student_ID = 2674319`, hãy khai báo 5 biến số nguyên `A, B, C, D, E` tương ứng 5 chữ số cuối (`7, 4, 3, 1, 9`), rồi tính và in tổng `A + B + C + D + E`.",
            "code": "",
            "starterCode": "Student_ID = 2674319\n# Khai báo A, B, C, D, E kiểu số nguyên (int) và in tổng của chúng\n",
            "checks": [
              {
                "label": "Khai báo `A, B, C, D, E` là các số nguyên `7, 4, 3, 1, 9` (không đặt trong dấu nháy chuỗi)",
                "mustMatchAny": [
                  "A\\s*,\\s*B\\s*,\\s*C\\s*,\\s*D\\s*,\\s*E\\s*=\\s*7\\s*,\\s*4\\s*,\\s*3\\s*,\\s*1\\s*,\\s*9",
                  "A\\s*=\\s*7[\\s\\S]*B\\s*=\\s*4[\\s\\S]*C\\s*=\\s*3[\\s\\S]*D\\s*=\\s*1[\\s\\S]*E\\s*=\\s*9"
                ]
              },
              {
                "label": "Tính và in tổng `A + B + C + D + E` bằng `print()`",
                "mustMatchAny": [
                  "A\\s*\\+\\s*B\\s*\\+\\s*C\\s*\\+\\s*D\\s*\\+\\s*E[\\s\\S]*print|print\\s*\\([\\s\\S]*A\\s*\\+\\s*B\\s*\\+\\s*C\\s*\\+\\s*D\\s*\\+\\s*E"
                ]
              }
            ],
            "sampleSolution": "Student_ID = 2674319\nA, B, C, D, E = 7, 4, 3, 1, 9\nprint(A + B + C + D + E)",
            "hints": [
              "Gợi ý 1: Có thể gán nhiều biến trên 1 dòng `A, B, C, D, E = 7, 4, 3, 1, 9` hoặc gán từng dòng riêng.",
              "Gợi ý 2: Đảm bảo không có dấu nháy `\"7\"` để phép `+` là cộng số nguyên (kết quả `24`)."
            ],
            "explanation": "Các biến `A..E` lưu kiểu `int` trong bộ nhớ runtime của Colab và tổng `7 + 4 + 3 + 1 + 9` in ra `24`."
          },
          {
            "id": "lec9-t1-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho `digits = [7, 4, 3, 1, 9]`. Tuân thủ Rule 2 của bài Checkpoint (chỉ dùng cú pháp Lecture 8: vòng `for`, `if` và `.append()`, không dùng list comprehension), hãy lọc các chữ số **lẻ** đưa vào `odds` rồi `print(odds)`.",
            "code": "",
            "starterCode": "digits = [7, 4, 3, 1, 9]\nodds = []\n# Dùng vòng lặp for, if và odds.append(...) để lọc các số lẻ\n",
            "checks": [
              {
                "label": "Dùng vòng lặp `for ... in digits:` và kiểm tra số lẻ bằng `% 2 != 0` (hoặc `% 2 == 1`)",
                "mustMatchAny": [
                  "for\\s+(\\w+)\\s+in\\s+digits\\s*:[\\s\\S]*\\1\\s*%\\s*2\\s*(!=\\s*0|==\\s*1)"
                ]
              },
              {
                "label": "Thêm phần tử bằng `odds.append(...)` và `print(odds)`",
                "mustMatchAny": [
                  "odds\\.append\\s*\\(\\s*\\w+\\s*\\)[\\s\\S]*print\\s*\\(\\s*odds\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "digits = [7, 4, 3, 1, 9]\nodds = []\nfor d in digits:\n    if d % 2 != 0:\n        odds.append(d)\nprint(odds)",
            "hints": [
              "Gợi ý 1: Một số nguyên `d` là số lẻ khi chia cho `2` dư `1` (`d % 2 != 0`).",
              "Gợi ý 2: Mỗi khi thỏa điều kiện, gọi `odds.append(d)` để thêm vào danh sách kết quả."
            ],
            "explanation": "Cách viết bằng `for` + `if` + `append` tuân thủ hoàn toàn ràng buộc cú pháp Checkpoint và in ra `[7, 3, 1, 9]`."
          }
        ]
      },
      {
        "id": "lec9-t2",
        "title": "2. Hàm range() (1, 2, 3 đối số, step âm, Slicing, in & len)",
        "theoryHtml": "<p><code>range()</code> tạo dãy số nguyên <strong>bất biến (immutable)</strong>; <strong><code>stop</code> luôn bị loại trừ</strong>:</p>\n<table><thead><tr><th>Cú pháp</th><th>Kết quả <code>list(...)</code></th></tr></thead><tbody>\n<tr><td><code>range(stop)</code></td><td><code>range(5)</code> &rarr; <code>[0, 1, 2, 3, 4]</code></td></tr>\n<tr><td><code>range(start, stop)</code></td><td><code>range(2, 6)</code> &rarr; <code>[2, 3, 4, 5]</code></td></tr>\n<tr><td><code>range(start, stop, step)</code></td><td><code>range(2, 10, 2)</code> &rarr; <code>[2, 4, 6, 8]</code>; <code>range(5, 0, -1)</code> &rarr; <code>[5, 4, 3, 2, 1]</code></td></tr>\n</tbody></table>\n<ul>\n<li><code>step = 0</code> gây <code>ValueError</code>; <code>step</code> ngược chiều (vd <code>range(1, 5, -1)</code>) trả về dãy rỗng <code>[]</code>.</li>\n<li>Hỗ trợ <code>r[2]</code>, <code>6 in r</code>, <code>len(r)</code>; đặc biệt <strong><code>r[:3]</code> trả về đối tượng <code>range</code> mới</strong> (muốn in danh sách phải bọc <code>list()</code>).</li>\n</ul>",
        "tutorTip": "Muốn duyệt từ 1 đến 10 phải viết range(1, 11); muốn đếm ngược từ 5 về 1 phải thêm step âm: range(5, 0, -1).",
        "examples": [
          {
            "title": "Đếm tiến, đếm lùi và thao tác trực tiếp trên range",
            "language": "python",
            "code": "r = range(0, 10, 2)\nprint(list(range(5, 0, -2)))\nprint(6 in r, len(r))\nprint(r[:3])",
            "predictionPrompt": "Dòng cuối print(r[:3]) in ra list hay đối tượng range?",
            "expectedOutput": "[5, 3, 1]\nTrue 5\nrange(0, 6, 2)",
            "stepByStep": [
              "range(5, 0, -2) đếm lùi bước -2 lớn hơn 0 -> [5, 3, 1].",
              "r gồm 0, 2, 4, 6, 8 -> 6 in r là True, len(r) là 5.",
              "Slicing trên range trả về một range mới: range(0, 6, 2)."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Viết range(1, 10) khi cần in từ 1 đến 10",
            "wrongCode": "for i in range(1, 10): print(i)  # Thiếu 10!",
            "rightCode": "for i in range(1, 11): print(i)",
            "why": "Giá trị stop luôn bị loại trừ nên cần truyền N + 1."
          },
          {
            "mistake": "Quên step = -1 khi đếm ngược từ lớn về nhỏ",
            "wrongCode": "list(range(5, 0))      # Ra [] rỗng!",
            "rightCode": "list(range(5, 0, -1))  # [5, 4, 3, 2, 1]",
            "why": "Mặc định step = +1 nên đi từ 5 đến 0 không có phần tử nào."
          }
        ],
        "miniExercises": [
          {
            "id": "lec9-t2-ex1",
            "type": "code",
            "language": "python",
            "question": "Hãy viết: (1) vòng lặp `for` kết hợp `range()` để in các số từ `1` đến `5` (lấy cả `5` — Câu 21 Đề mẫu), và (2) lệnh `print(list(range(...)))` để tạo danh sách đếm lùi `[10, 7, 4]`.",
            "code": "",
            "starterCode": "# 1. Dùng vòng for và range() in các số từ 1 đến 5\n\n# 2. In danh sách đếm lùi [10, 7, 4] bằng list(range(...))\n",
            "checks": [
              {
                "label": "Sử dụng đúng `range(1, 6)` trong vòng lặp `for` (vì `stop = 6` bị loại trừ)",
                "mustMatchAny": [
                  "for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*1\\s*,\\s*6\\s*\\)\\s*:"
                ]
              },
              {
                "label": "Tạo danh sách đếm lùi `[10, 7, 4]` bằng `list(range(10, 2, -3))` (hoặc `stop` là `1`, `2`, `3`)",
                "mustMatchAny": [
                  "list\\s*\\(\\s*range\\s*\\(\\s*10\\s*,\\s*[123]\\s*,\\s*-3\\s*\\)\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "for number in range(1, 6):\n    print(number)\n\nprint(list(range(10, 2, -3)))",
            "hints": [
              "Gợi ý 1: Muốn in tới `5` thì đối số `stop` của `range` phải là `6`: `range(1, 6)`.",
              "Gợi ý 2: Đếm lùi từ `10` mỗi bước giảm `3` nên `step = -3`, và dừng trước `1` (có thể chọn `stop` là `3`, `2`, hoặc `1`)."
            ],
            "explanation": "`range(1, 6)` sinh `1, 2, 3, 4, 5`; còn `list(range(10, 2, -3))` giảm dần mỗi bước `3` và dừng trước `2` nên thu được `[10, 7, 4]`."
          },
          {
            "id": "lec9-t2-ex2",
            "type": "code",
            "language": "python",
            "question": "Tạo đối tượng `r = range(3, 15, 3)`. Hãy viết lệnh in ra: kết quả kiểm tra `9 in r`, tổng số phần tử `len(r)`, và danh sách của 2 phần tử đầu tiên bằng `list(r[:2])`.",
            "code": "",
            "starterCode": "r = range(3, 15, 3)\n# In ra: kiểm tra thành viên số 9, độ dài, và 2 phần tử đầu\n",
            "checks": [
              {
                "label": "Kiểm tra thành viên `9 in r` và độ dài `len(r)`",
                "mustMatchAny": [
                  "9\\s+in\\s+r[\\s\\S]*len\\s*\\(\\s*r\\s*\\)",
                  "len\\s*\\(\\s*r\\s*\\)[\\s\\S]*9\\s+in\\s+r"
                ]
              },
              {
                "label": "Cắt lát `r[:2]` và bọc trong `list(...)` để hiển thị thành danh sách",
                "mustMatchAny": [
                  "list\\s*\\(\\s*r\\s*\\[\\s*0?\\s*:\\s*2\\s*\\]\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "r = range(3, 15, 3)\nprint(9 in r, len(r), list(r[:2]))",
            "hints": [
              "Gợi ý 1: `r` đại diện cho dãy `3, 6, 9, 12` (4 phần tử).",
              "Gợi ý 2: Vì `r[:2]` trả về một đối tượng `range` mới, cần bọc `list(r[:2])` để in ra `[3, 6]`."
            ],
            "explanation": "Với `r = range(3, 15, 3)`: `9 in r` là `True`, `len(r)` là `4`, và `list(r[:2])` là `[3, 6]`."
          }
        ]
      },
      {
        "id": "lec9-t3",
        "title": "3. Định nghĩa & Gọi Hàm (def, Parameters vs Arguments)",
        "theoryHtml": "<p>Hàm khai báo bằng <code>def ten_ham(tham_so):</code> và chỉ thực thi khi được gọi kèm dấu ngoặc <code>()</code>:</p>\n<ul>\n<li><strong>Parameter vs Argument</strong>: <strong>Parameter</strong> là tên biến trong định nghĩa <code>def f(name):</code>; <strong>Argument</strong> là giá trị thực truyền vào khi gọi <code>f(\"Mai\")</code>. Truyền sai số lượng đối số bắt buộc gây <code>TypeError</code>.</li>\n<li><strong>Positional</strong>: khớp theo thứ tự vị trí (đổi chỗ làm sai nghĩa).</li>\n<li><strong>Keyword</strong>: truyền dạng <code>animal=\"bird\", name=\"Lan\"</code> nên đảo thứ tự thoải mái.</li>\n<li><strong>Default</strong>: gán sẵn <code>def f(name, animal=\"cat\"):</code> — tham số có mặc định bắt buộc đặt <strong>sau</strong> tham số bắt buộc.</li>\n</ul>",
        "tutorTip": "Nhớ mẹo P-A: Parameter nằm ở định nghĩa def (Placeholder), Argument là giá trị thật lúc gọi (Actual value).",
        "examples": [
          {
            "title": "Default, Positional và Keyword Arguments",
            "language": "python",
            "code": "def describe(name, animal=\"cat\"):\n    print(name, \"has a\", animal)\n\ndescribe(\"Mai\")\ndescribe(animal=\"bird\", name=\"Lan\")",
            "predictionPrompt": "Dự đoán 2 dòng output khi gọi bằng default và keyword.",
            "expectedOutput": "Mai has a cat\nLan has a bird",
            "stepByStep": [
              "describe(\"Mai\") dùng giá trị mặc định animal=\"cat\".",
              "describe(animal=\"bird\", name=\"Lan\") gắn đúng theo tên tham số dù đảo thứ tự."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Đặt tham số mặc định trước tham số bắt buộc",
            "wrongCode": "def greet(msg=\"Hi\", name):  # SyntaxError",
            "rightCode": "def greet(name, msg=\"Hi\"):",
            "why": "Mọi tham số bắt buộc phải đứng trước tham số có giá trị mặc định."
          },
          {
            "mistake": "Quên dấu () khi gọi hàm không tham số",
            "wrongCode": "say_hi    # Không chạy thân hàm",
            "rightCode": "say_hi()",
            "why": "Không có () thì Python chỉ tham chiếu đối tượng hàm chứ không gọi thực thi."
          }
        ],
        "miniExercises": [
          {
            "id": "lec9-t3-ex1",
            "type": "code",
            "language": "python",
            "question": "Định nghĩa hàm `describe(name, animal=\"cat\")` in ra `print(name, \"has a\", animal)`. Sau đó gọi hàm 2 lần: (1) truyền `\"Mai\"` để dùng giá trị mặc định, và (2) dùng **keyword arguments** với `animal=\"bird\"` viết trước `name=\"Lan\"`.",
            "code": "",
            "starterCode": "# Định nghĩa hàm describe(name, animal=\"cat\") rồi gọi 2 lần theo yêu cầu\n",
            "checks": [
              {
                "label": "Định nghĩa đúng `def describe(name, animal=\"cat\"):` (tham số mặc định đặt sau)",
                "mustMatchAny": [
                  "def\\s+describe\\s*\\(\\s*name\\s*,\\s*animal\\s*=\\s*['\"]cat['\"]\\s*\\)\\s*:"
                ]
              },
              {
                "label": "Gọi `describe(\"Mai\")` và gọi keyword `describe(animal=\"bird\", name=\"Lan\")`",
                "mustMatchAny": [
                  "describe\\s*\\(\\s*['\"]Mai['\"]\\s*\\)[\\s\\S]*describe\\s*\\(\\s*animal\\s*=\\s*['\"]bird['\"]\\s*,\\s*name\\s*=\\s*['\"]Lan['\"]\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "def describe(name, animal=\"cat\"):\n    print(name, \"has a\", animal)\n\ndescribe(\"Mai\")\ndescribe(animal=\"bird\", name=\"Lan\")",
            "hints": [
              "Gợi ý 1: Tham số bắt buộc `name` luôn phải đứng trước tham số có mặc định `animal=\"cat\"`.",
              "Gợi ý 2: Khi dùng cú pháp `key=value` cho tất cả đối số, bạn có thể viết `animal=\"bird\"` trước `name=\"Lan\"` hoàn toàn hợp lệ."
            ],
            "explanation": "Lần gọi đầu dùng giá trị mặc định in `Mai has a cat`; lần gọi hai gắn theo tên khóa nên vẫn in chuẩn `Lan has a bird`."
          },
          {
            "id": "lec9-t3-ex2",
            "type": "code",
            "language": "python",
            "question": "Định nghĩa hàm tái sử dụng `fahrenheit_to_celsius(f)` nhận nhiệt độ `f` và **trả về (`return`)** nhiệt độ C theo công thức `(f - 32) * 5 / 9`. Sau đó gọi và in kết quả cho `77` độ F.",
            "code": "",
            "starterCode": "# Định nghĩa hàm fahrenheit_to_celsius(f) và in kết quả với f = 77\n",
            "checks": [
              {
                "label": "Định nghĩa `def fahrenheit_to_celsius(...)` và `return` công thức `(f - 32) * 5 / 9`",
                "mustMatchAny": [
                  "def\\s+fahrenheit_to_celsius\\s*\\(\\s*(\\w+)\\s*\\)\\s*:[\\s\\S]*return\\s+\\(\\s*\\1\\s*-\\s*32\\s*\\)\\s*\\*\\s*5\\s*/\\s*9"
                ]
              },
              {
                "label": "Gọi `print(fahrenheit_to_celsius(77))`",
                "mustMatchAny": [
                  "fahrenheit_to_celsius\\s*\\(\\s*77\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "def fahrenheit_to_celsius(f):\n    return (f - 32) * 5 / 9\n\nprint(fahrenheit_to_celsius(77))",
            "hints": [
              "Gợi ý 1: Đừng quên dấu ngoặc tròn bao quanh `(f - 32)` trước khi nhân với `5 / 9`!",
              "Gợi ý 2: Với `f = 77`, `(77 - 32) * 5 / 9 = 45 * 5 / 9 = 25.0`."
            ],
            "explanation": "Nhờ đóng gói công thức vào hàm có `return`, bạn có thể gọi lại cho bất kỳ mức nhiệt độ nào mà không cần viết lặp biểu thức."
          }
        ]
      },
      {
        "id": "lec9-t4",
        "title": "4. return vs print(), Mặc định None & Tuple Unpacking",
        "theoryHtml": "<p>Phân biệt <code>print()</code> và <code>return</code> là câu hỏi kinh điển ở mức điểm 8:</p>\n<table><thead><tr><th>Đặc điểm</th><th><code>print(x)</code></th><th><code>return x</code></th></tr></thead><tbody>\n<tr><td><strong>Chức năng</strong></td><td>Chỉ hiển thị ra màn hình.</td><td>Trả giá trị về nơi gọi hàm để lưu biến/tính tiếp.</td></tr>\n<tr><td><strong>Luồng chạy</strong></td><td>Chạy tiếp dòng dưới.</td><td><strong>Thoát hàm ngay lập tức</strong> (code phía dưới bị bỏ qua).</td></tr>\n<tr><td><strong>Mặc định</strong></td><td>Hàm không có <code>return</code> luôn trả về <strong><code>None</code></strong>!</td><td>Trả được số, chuỗi, list, tuple (vd <code>x, y = coords()</code>).</td></tr>\n</tbody></table>",
        "tutorTip": "Hàm chỉ có print() mà không có return sẽ trả về None — nếu gán res = f() rồi cộng thêm 1 sẽ nổ ngay TypeError!",
        "examples": [
          {
            "title": "Bẫy hàm chỉ gọi print() trả về None",
            "language": "python",
            "code": "def show(n): print(n * 2)\ndef calc(n): return n * 2\n\na = show(5)\nb = calc(5) + 1\nprint(a, b)",
            "predictionPrompt": "Chương trình in ra mấy dòng và a bằng gì?",
            "expectedOutput": "10\nNone 11",
            "stepByStep": [
              "show(5) in ra 10 nhưng không có return -> a = None.",
              "calc(5) trả về 10 -> b = 10 + 1 = 11.",
              "Dòng cuối in: None 11."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Dùng print() thay cho return khi đề yêu cầu hàm trả về giá trị",
            "wrongCode": "def is_even(n): print(n % 2 == 0)",
            "rightCode": "def is_even(n): return n % 2 == 0",
            "why": "Hàm không có return sẽ trả về None nên không tái sử dụng kết quả được."
          },
          {
            "mistake": "Đặt return False trong nhánh else bên trong vòng for",
            "wrongCode": "for x in nums:\n    if x % 2 == 0: return True\n    else: return False  # Dừng ngay phần tử đầu!",
            "rightCode": "for x in nums:\n    if x % 2 == 0: return True\nreturn False",
            "why": "return thoát hàm ngay lập tức nên đặt trong else sẽ không duyệt hết danh sách."
          }
        ],
        "miniExercises": [
          {
            "id": "lec9-t4-ex1",
            "type": "code",
            "language": "python",
            "question": "Chuẩn Câu 19 Đề mẫu ICT1.001: Viết hàm `is_even(number)` **trả về (`return`)** `True` khi `number` là số chẵn và `False` khi lẻ (không dùng `print` trong thân hàm). Bên ngoài hàm, gọi `print(is_even(8), is_even(7))`.",
            "code": "",
            "starterCode": "# Viết hàm is_even(number) dùng return rồi kiểm tra với 8 và 7\n",
            "checks": [
              {
                "label": "Định nghĩa `def is_even(number):` dùng `return` kiểm tra chia hết cho 2 (`% 2 == 0`)",
                "mustMatchAny": [
                  "def\\s+is_even\\s*\\(\\s*(\\w+)\\s*\\)\\s*:[\\s\\S]*return\\s+\\(?\\s*\\1\\s*%\\s*2\\s*==\\s*0",
                  "def\\s+is_even\\s*\\(\\s*(\\w+)\\s*\\)\\s*:[\\s\\S]*if\\s+\\1\\s*%\\s*2\\s*==\\s*0\\s*:[\\s\\S]*return\\s+True[\\s\\S]*return\\s+False"
                ]
              },
              {
                "label": "Gọi kiểm tra `is_even(8)` và `is_even(7)` ở bên ngoài hàm",
                "mustMatchAny": [
                  "is_even\\s*\\(\\s*8\\s*\\)[\\s\\S]*is_even\\s*\\(\\s*7\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "def is_even(number):\n    return number % 2 == 0\n\nprint(is_even(8), is_even(7))",
            "hints": [
              "Gợi ý 1: Biểu thức so sánh `number % 2 == 0` tự thân đã trả về `True` hoặc `False` nên chỉ cần `return number % 2 == 0`.",
              "Gợi ý 2: Nếu viết dạng `if / else`, vẫn phải dùng `return True` và `return False` chứ không dùng `print()`."
            ],
            "explanation": "`return number % 2 == 0` ngắn gọn, chính xác và trả giá trị `bool` trực tiếp về nơi gọi hàm (`True False`)."
          },
          {
            "id": "lec9-t4-ex2",
            "type": "code",
            "language": "python",
            "question": "Viết hàm `min_and_max(values)` trả về một `tuple` gồm `(min(values), max(values))`. Sau đó gọi hàm với `[12, 4, 19, 7]`, giải nén (unpack) kết quả vào hai biến `lowest, highest` và `print(lowest, highest)`.",
            "code": "",
            "starterCode": "# Định nghĩa min_and_max(values) và giải nén kết quả ra lowest, highest\n",
            "checks": [
              {
                "label": "Định nghĩa `def min_and_max(...)` trả về cặp `min(...)` và `max(...)`",
                "mustMatchAny": [
                  "def\\s+min_and_max\\s*\\(\\s*(\\w+)\\s*\\)\\s*:[\\s\\S]*return\\s+\\(?\\s*min\\s*\\(\\s*\\1\\s*\\)\\s*,\\s*max\\s*\\(\\s*\\1\\s*\\)\\s*\\)?"
                ]
              },
              {
                "label": "Giải nén tuple `lowest, highest = min_and_max(...)` và in ra màn hình",
                "mustMatchAny": [
                  "lowest\\s*,\\s*highest\\s*=\\s*min_and_max\\s*\\([\\s\\S]*print\\s*\\("
                ]
              }
            ],
            "sampleSolution": "def min_and_max(values):\n    return (min(values), max(values))\n\nlowest, highest = min_and_max([12, 4, 19, 7])\nprint(lowest, highest)",
            "hints": [
              "Gợi ý 1: `min()` và `max()` là hàm built-in nên dùng trực tiếp trên danh sách `values` mà không cần `import`.",
              "Gợi ý 2: Cú pháp giải nén hai giá trị trả về từ tuple là `lowest, highest = min_and_max(...)`."
            ],
            "explanation": "Hàm trả về tuple `(4, 19)`, sau đó phép unpacking gán `lowest = 4` và `highest = 19`."
          }
        ]
      },
      {
        "id": "lec9-t5",
        "title": "5. Hàm Toán học Built-in (min/max/abs/pow) & Module math",
        "theoryHtml": "<p>Phân biệt hàm tích hợp sẵn (không cần <code>import</code>) với module <code>math</code> (bắt buộc <code>import math</code> và tiền tố <code>math.</code>):</p>\n<table><thead><tr><th>Hàm / Hằng</th><th>Import?</th><th>Kết quả mẫu</th></tr></thead><tbody>\n<tr><td><code>min()</code>, <code>max()</code>, <code>abs()</code>, <code>pow(x, y)</code></td><td>Không</td><td><code>abs(-7.25)=7.25</code>, <code>pow(4, 3)=64</code></td></tr>\n<tr><td><code>math.sqrt(x)</code></td><td><strong>Có</strong></td><td><code>math.sqrt(64)=8.0</code> (<strong>luôn là <code>float</code>!</strong>)</td></tr>\n<tr><td><code>math.ceil(x)</code> / <code>math.floor(x)</code></td><td><strong>Có</strong></td><td><code>ceil(1.4)=2</code> (lên), <code>floor(2.9)=2</code> (xuống)</td></tr>\n<tr><td><code>math.pi</code></td><td><strong>Có</strong></td><td>Hằng số <code>3.14159...</code> (không có <code>()</code>)</td></tr>\n</tbody></table>\n<ul><li>Lưu ý số âm: <code>int(-2.9) = -2</code> (cắt phần lẻ về 0), nhưng <code>math.floor(-2.9) = -3</code> (làm tròn xuống).</li></ul>",
        "tutorTip": "Nhớ 2 bẫy: math.sqrt(81) trả về float 9.0 (không phải int 9) và math.pi là hằng số nên không có dấu ().",
        "examples": [
          {
            "title": "So sánh int(), floor(), ceil() và sqrt()",
            "language": "python",
            "code": "import math\nprint(math.sqrt(81), math.ceil(2.1), math.floor(2.9))\nprint(int(-2.9), math.floor(-2.9))",
            "predictionPrompt": "Chú ý kiểu float của sqrt(81) và sự khác nhau của int(-2.9) vs floor(-2.9).",
            "expectedOutput": "9.0 3 2\n-2 -3",
            "stepByStep": [
              "math.sqrt(81) -> 9.0 (float); ceil(2.1) -> 3; floor(2.9) -> 2.",
              "int(-2.9) bỏ phần .9 -> -2; floor(-2.9) hạ xuống số nguyên nhỏ hơn -> -3."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Gọi math.pi() có dấu ngoặc tròn",
            "wrongCode": "area = math.pi() * 25  # TypeError",
            "rightCode": "area = math.pi * 25",
            "why": "math.pi là hằng số kiểu float, không phải hàm."
          },
          {
            "mistake": "Quên tiền tố math. sau khi import math",
            "wrongCode": "import math\nprint(sqrt(64))  # NameError",
            "rightCode": "import math\nprint(math.sqrt(64))",
            "why": "Sau lệnh import math, mọi hàm trong module phải gọi qua math.ten_ham."
          }
        ],
        "miniExercises": [
          {
            "id": "lec9-t5-ex1",
            "type": "code",
            "language": "python",
            "question": "Hãy `import math`, cho bán kính `r = 5`. Viết code tính diện tích hình tròn `area = math.pi * pow(r, 2)` (nhớ `math.pi` là hằng số không có `()`) và căn bậc hai `root = math.sqrt(81)`, rồi in cả hai giá trị.",
            "code": "",
            "starterCode": "r = 5\n# Nạp module math, tính area và root = math.sqrt(81), rồi in kết quả\n",
            "checks": [
              {
                "label": "Nạp `import math` và tính diện tích với hằng số `math.pi` (không gọi `math.pi()`)",
                "mustMatchAny": [
                  "import\\s+math[\\s\\S]*math\\.pi\\s*\\*\\s*(pow\\s*\\(\\s*r\\s*,\\s*2\\s*\\)|r\\s*\\*\\*\\s*2|r\\s*\\*\\s*r)"
                ]
              },
              {
                "label": "Gọi `math.sqrt(81)` và in kết quả bằng `print()`",
                "mustMatchAny": [
                  "math\\.sqrt\\s*\\(\\s*81\\s*\\)[\\s\\S]*print|print\\s*\\([\\s\\S]*math\\.sqrt\\s*\\(\\s*81\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "import math\n\nr = 5\narea = math.pi * pow(r, 2)\nroot = math.sqrt(81)\nprint(area, root)",
            "hints": [
              "Gợi ý 1: `pow(r, 2)` là hàm tích hợp sẵn tính bình phương, còn `math.pi` và `math.sqrt()` cần dòng `import math`.",
              "Gợi ý 2: `math.sqrt(81)` sẽ trả về số thực `9.0`."
            ],
            "explanation": "`area` xấp xỉ `78.5398...` và `math.sqrt(81)` trả về `9.0` (`float`)."
          },
          {
            "id": "lec9-t5-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho `x = -4.3`. Hãy nạp `import math`, dùng hàm tích hợp `abs()` để lấy giá trị dương `pos = abs(x)`, sau đó in ra kết quả làm tròn lên `math.ceil(pos)` và làm tròn xuống `math.floor(pos)`.",
            "code": "",
            "starterCode": "x = -4.3\n# Nạp math, lấy pos = abs(x), rồi in math.ceil(pos) và math.floor(pos)\n",
            "checks": [
              {
                "label": "Nạp `import math` và dùng hàm built-in `pos = abs(x)`",
                "mustMatchAny": [
                  "import\\s+math[\\s\\S]*pos\\s*=\\s*abs\\s*\\(\\s*x\\s*\\)",
                  "pos\\s*=\\s*abs\\s*\\(\\s*x\\s*\\)[\\s\\S]*import\\s+math"
                ]
              },
              {
                "label": "Gọi `math.ceil(pos)` và `math.floor(pos)` trong lệnh `print()`",
                "mustMatchAny": [
                  "math\\.ceil\\s*\\(\\s*pos\\s*\\)[\\s\\S]*math\\.floor\\s*\\(\\s*pos\\s*\\)",
                  "math\\.floor\\s*\\(\\s*pos\\s*\\)[\\s\\S]*math\\.ceil\\s*\\(\\s*pos\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "import math\n\nx = -4.3\npos = abs(x)\nprint(math.ceil(pos), math.floor(pos))",
            "hints": [
              "Gợi ý 1: `abs(-4.3)` là hàm built-in (không viết `math.abs`), trả về `4.3`.",
              "Gợi ý 2: Với `pos = 4.3`, `math.ceil(pos)` làm tròn lên thành `5` và `math.floor(pos)` làm tròn xuống thành `4`."
            ],
            "explanation": "`abs(-4.3)` cho `4.3`; `math.ceil(4.3)` bằng `5` và `math.floor(4.3)` bằng `4`."
          }
        ]
      },
      {
        "id": "lec9-t6",
        "title": "6. NumPy ndarray, Locality of Reference & Số chiều (.ndim)",
        "theoryHtml": "<p><strong>NumPy</strong> (<code>import numpy as np</code>) cung cấp mảng <strong><code>ndarray</code></strong> nhanh hơn Python <code>list</code> tới 50 lần nhờ lưu trữ tại <strong>một vùng nhớ liên tục (locality of reference)</strong> và lõi tính toán viết bằng C/C++.</p>\n<table><thead><tr><th>Số chiều</th><th>Tên gọi</th><th>Ví dụ <code>np.array(...)</code></th><th><code>.ndim</code></th></tr></thead><tbody>\n<tr><td><strong>0-D</strong></td><td>Scalar</td><td><code>np.array(42)</code></td><td><code>0</code></td></tr>\n<tr><td><strong>1-D</strong></td><td>Vector</td><td><code>np.array([1, 2, 3])</code></td><td><code>1</code></td></tr>\n<tr><td><strong>2-D</strong></td><td>Matrix</td><td><code>np.array([[1, 2], [3, 4]])</code></td><td><code>2</code></td></tr>\n<tr><td><strong>3-D</strong></td><td>3D Tensor</td><td><code>np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])</code></td><td><code>3</code></td></tr>\n</tbody></table>\n<ul><li>Tạo từ <code>list</code> hoặc <code>tuple</code>; khi in không có dấu phẩy (<code>[1 2 3]</code>); <code>arr.ndim</code> là thuộc tính (không có <code>()</code>).</li></ul>",
        "tutorTip": "Đếm nhanh .ndim bằng số dấu ngoặc vuông mở \"[\" liên tiếp ở đầu np.array(...), và không bao giờ viết .ndim()!",
        "examples": [
          {
            "title": "Kiểm tra .ndim từ 0-D đến 3-D và phép + trên ndarray",
            "language": "python",
            "code": "import numpy as np\na = np.array(42)\nb = np.array([[1, 2], [3, 4]])\nprint(a.ndim, b.ndim)\nprint(np.array([1, 2]) + np.array([3, 4]))",
            "predictionPrompt": "a.ndim, b.ndim bằng mấy và phép + hai mảng NumPy ra gì?",
            "expectedOutput": "0 2\n[4 6]",
            "stepByStep": [
              "a không có ngoặc vuông -> 0-D; b có 2 cấp ngoặc [[...]] -> 2-D.",
              "Toán tử + trên ndarray cộng từng phần tử tương ứng -> [4 6] (không nối đuôi như list)."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Gọi arr.ndim() như một hàm",
            "wrongCode": "print(arr.ndim())  # TypeError",
            "rightCode": "print(arr.ndim)",
            "why": "ndim là thuộc tính (attribute) lưu số nguyên chứ không phải phương thức."
          },
          {
            "mistake": "Truyền rời rạc 2 hàng vào np.array() thiếu ngoặc ngoài",
            "wrongCode": "np.array([1, 2], [3, 4])  # TypeError",
            "rightCode": "np.array([[1, 2], [3, 4]])",
            "why": "Các hàng của mảng 2-D phải bọc chung trong một list ngoài cùng."
          }
        ],
        "miniExercises": [
          {
            "id": "lec9-t6-ex1",
            "type": "code",
            "language": "python",
            "question": "Nạp thư viện NumPy với bí danh chuẩn `import numpy as np`. Hãy tạo mảng vô hướng 0-D `s = np.array(42)` và ma trận 2-D `m = np.array([[1, 2, 3], [4, 5, 6]])`, rồi in thuộc tính `.ndim` của cả hai mảng.",
            "code": "",
            "starterCode": "# Nạp numpy as np, tạo mảng 0-D s, mảng 2-D m và in s.ndim, m.ndim\n",
            "checks": [
              {
                "label": "Nạp `import numpy as np` và khởi tạo đúng `s = np.array(42)` cùng ma trận 2-D `m`",
                "mustMatchAny": [
                  "import\\s+numpy\\s+as\\s+np[\\s\\S]*s\\s*=\\s*np\\.array\\s*\\(\\s*42\\s*\\)[\\s\\S]*m\\s*=\\s*np\\.array\\s*\\(\\s*\\[\\s*\\[\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\]\\s*,\\s*\\[\\s*4\\s*,\\s*5\\s*,\\s*6\\s*\\]\\s*\\]\\s*\\)"
                ]
              },
              {
                "label": "Truy cập đúng thuộc tính `s.ndim` và `m.ndim` (không có dấu ngoặc `()`)",
                "mustMatchAny": [
                  "s\\.ndim(?!\\s*\\()[\\s\\S]*m\\.ndim(?!\\s*\\()"
                ]
              }
            ],
            "sampleSolution": "import numpy as np\n\ns = np.array(42)\nm = np.array([[1, 2, 3], [4, 5, 6]])\nprint(s.ndim, m.ndim)",
            "hints": [
              "Gợi ý 1: Mảng 0-D truyền trực tiếp số `42` không có ngoặc vuông; mảng 2-D bọc danh sách các hàng trong một cặp ngoặc vuông ngoài `[[...], [...]]`.",
              "Gợi ý 2: `.ndim` là thuộc tính số nguyên nên viết `s.ndim`, `m.ndim`."
            ],
            "explanation": "`s` là vô hướng 0 chiều (`s.ndim == 0`), còn `m` có 2 hàng 3 cột nên là mảng 2 chiều (`m.ndim == 2`)."
          },
          {
            "id": "lec9-t6-ex2",
            "type": "code",
            "language": "python",
            "question": "Nạp `import numpy as np` và tạo mảng **3 chiều** `tensor` gồm hai bảng 2-D: `[[1, 2], [3, 4]]` và `[[5, 6], [7, 8]]`. In ra `type(tensor)` và `tensor.ndim`.",
            "code": "",
            "starterCode": "import numpy as np\n# Tạo mảng 3-D tensor và in type(tensor), tensor.ndim\n",
            "checks": [
              {
                "label": "Khởi tạo đúng mảng 3-D `tensor` với 3 cấp ngoặc vuông `[[[...]]]`",
                "mustMatchAny": [
                  "tensor\\s*=\\s*np\\.array\\s*\\(\\s*\\[\\s*\\[\\s*\\[\\s*1\\s*,\\s*2\\s*\\]\\s*,\\s*\\[\\s*3\\s*,\\s*4\\s*\\]\\s*\\]\\s*,\\s*\\[\\s*\\[\\s*5\\s*,\\s*6\\s*\\]\\s*,\\s*\\[\\s*7\\s*,\\s*8\\s*\\]\\s*\\]\\s*\\]\\s*\\)"
                ]
              },
              {
                "label": "In `type(tensor)` và `tensor.ndim`",
                "mustMatchAny": [
                  "type\\s*\\(\\s*tensor\\s*\\)[\\s\\S]*tensor\\.ndim(?!\\s*\\()",
                  "tensor\\.ndim(?!\\s*\\()[\\s\\S]*type\\s*\\(\\s*tensor\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "import numpy as np\n\ntensor = np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])\nprint(type(tensor), tensor.ndim)",
            "hints": [
              "Gợi ý 1: Gói hai ma trận 2x2 vào trong một danh sách ngoài cùng `[matrix1, matrix2]` rồi truyền vào `np.array(...)`.",
              "Gợi ý 2: Đếm ở đầu sẽ thấy 3 dấu ngoặc mở `[[[`, tương ứng `tensor.ndim == 3`."
            ],
            "explanation": "`type(tensor)` in ra `<class 'numpy.ndarray'>` và `tensor.ndim` in ra `3`."
          }
        ]
      },
      {
        "id": "lec9-t7",
        "title": "7. Indexing Mảng Đa chiều & Ghép / Xếp chồng (concatenate vs stack)",
        "theoryHtml": "<p><strong>Indexing</strong> (bắt đầu từ <code>0</code>, hỗ trợ chỉ số âm): 2-D dùng <code>arr[row, col]</code>; 3-D dùng <code>arr[block, row, col]</code> (đọc từng lớp từ ngoài vào trong).</p>\n<table><thead><tr><th>Hàm (nhớ cặp ngoặc <code>((a, b))</code>)</th><th>Cơ chế trục</th><th>Ví dụ 1-D <code>[1,2]</code> &amp; <code>[3,4]</code></th></tr></thead><tbody>\n<tr><td><code>np.concatenate((a, b), axis=0)</code></td><td>Nối dọc <strong>trục có sẵn</strong> (2-D: <code>axis=0</code> thêm hàng, <code>axis=1</code> thêm cột).</td><td><code>[1 2 3 4]</code> (1-D)</td></tr>\n<tr><td><code>np.stack((a, b), axis=0/1)</code></td><td>Xếp dọc <strong>trục MỚI</strong> (tăng <code>.ndim</code> thêm 1).</td><td><code>axis=1</code> &rarr; <code>[[1,3],[2,4]]</code> (2-D)</td></tr>\n<tr><td><code>np.hstack((a, b))</code> / <code>vstack</code></td><td>Nối ngang (1-D) / Xếp dọc thành nhiều hàng (2-D).</td><td><code>hstack</code>: 1-D; <code>vstack</code>: 2-D</td></tr>\n<tr><td><code>np.dstack((a, b))</code></td><td>Xếp theo chiều sâu (tạo mảng <strong>3-D</strong>).</td><td><code>[[[1,3],[2,4]]]</code> (3-D)</td></tr>\n</tbody></table>",
        "tutorTip": "Với mảng 2-D, axis=0 chồng thêm hàng dọc xuống dưới, còn axis=1 ghép thêm cột ngang sang bên cạnh.",
        "examples": [
          {
            "title": "Indexing 3-D và concatenate(axis=1) vs stack(axis=1)",
            "language": "python",
            "code": "import numpy as np\narr = np.array([[[1, 2, 3], [4, 5, 6]], [[7, 8, 9], [10, 11, 12]]])\nprint(arr[0, 1, 2])\na, b = np.array([1, 2]), np.array([3, 4])\nprint(np.vstack((a, b)).ndim, np.dstack((a, b)).ndim)",
            "predictionPrompt": "Tìm giá trị arr[0, 1, 2] và số chiều của vstack vs dstack.",
            "expectedOutput": "6\n2 3",
            "stepByStep": [
              "arr[0, 1, 2]: khối 0 -> hàng 1 ([4,5,6]) -> phần tử 2 là 6.",
              "vstack xếp 2 mảng 1-D thành ma trận 2-D (ndim=2).",
              "dstack xếp theo chiều sâu tạo mảng 3-D (ndim=3)."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Quên cặp ngoặc tuple bao quanh (a, b) trong concatenate/vstack",
            "wrongCode": "np.concatenate(a, b)  # TypeError",
            "rightCode": "np.concatenate((a, b))",
            "why": "Đối số đầu tiên của concatenate/stack phải là một tuple chứa các mảng."
          },
          {
            "mistake": "Đếm hàng/cột từ 1 thay vì 0 (hàng 2 cột 1 viết arr[2, 1])",
            "wrongCode": "arr[2, 1]  # IndexError trên mảng 2x2!",
            "rightCode": "arr[1, 0]  # Hàng thứ 2 (1), cột thứ 1 (0)",
            "why": "Mọi chiều của NumPy đều đánh chỉ số bắt đầu từ 0."
          }
        ],
        "miniExercises": [
          {
            "id": "lec9-t7-ex1",
            "type": "code",
            "language": "python",
            "question": "Chuẩn Câu 22 Đề mẫu ICT1.001: Nạp `import numpy as np`, tạo mảng 2-D `arr` gồm hai hàng `[1, 2]` và `[3, 4]`. Hãy in ra giá trị ở **hàng thứ hai, cột thứ nhất** bằng cú pháp `[row, col]`, và giá trị **cuối cùng của hàng thứ nhất** bằng chỉ số âm.",
            "code": "",
            "starterCode": "import numpy as np\n# Tạo mảng 2-D arr, rồi in phần tử (hàng 2, cột 1) và phần tử cuối của hàng 1\n",
            "checks": [
              {
                "label": "Tạo đúng mảng 2-D `arr = np.array([[1, 2], [3, 4]])`",
                "mustMatchAny": [
                  "arr\\s*=\\s*np\\.array\\s*\\(\\s*\\[\\s*\\[\\s*1\\s*,\\s*2\\s*\\]\\s*,\\s*\\[\\s*3\\s*,\\s*4\\s*\\]\\s*\\]\\s*\\)"
                ]
              },
              {
                "label": "Truy cập đúng `arr[1, 0]` (hàng 2, cột 1) và `arr[0, -1]` (cuối hàng 1)",
                "mustMatchAny": [
                  "arr\\s*\\[\\s*1\\s*,\\s*0\\s*\\][\\s\\S]*arr\\s*\\[\\s*0\\s*,\\s*-1\\s*\\]"
                ]
              }
            ],
            "sampleSolution": "import numpy as np\n\narr = np.array([[1, 2], [3, 4]])\nprint(arr[1, 0])\nprint(arr[0, -1])",
            "hints": [
              "Gợi ý 1: Vì chỉ số bắt đầu từ `0`, hàng thứ hai có `row = 1` và cột thứ nhất có `col = 0` -> `arr[1, 0]`.",
              "Gợi ý 2: Hàng thứ nhất có `row = 0`, phần tử cuối cùng dùng chỉ số cột âm `-1` -> `arr[0, -1]`."
            ],
            "explanation": "`arr[1, 0]` lấy phần tử `3` (hàng 2, cột 1), còn `arr[0, -1]` lấy phần tử `2` (cuối hàng 1)."
          },
          {
            "id": "lec9-t7-ex2",
            "type": "code",
            "language": "python",
            "question": "Cho hai mảng 1-D `a = np.array([1, 2, 3])` và `b = np.array([4, 5, 6])`. Hãy: (1) xếp dọc `a` và `b` thành ma trận 2 hàng `mat` bằng `np.vstack(...)`, và (2) ghép hai ma trận `mat` cạnh nhau theo chiều cột bằng `np.concatenate(..., axis=1)` rồi in kết quả.",
            "code": "",
            "starterCode": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\n# 1. Tạo mat bằng np.vstack  2. Ghép ngang 2 ma trận mat theo axis=1 và in ra\n",
            "checks": [
              {
                "label": "Xếp dọc thành ma trận 2-D bằng `mat = np.vstack((a, b))` (đúng cặp ngoặc tuple)",
                "mustMatchAny": [
                  "mat\\s*=\\s*np\\.vstack\\s*\\(\\s*[\\[(]\\s*a\\s*,\\s*b\\s*[\\])]\\s*\\)"
                ]
              },
              {
                "label": "Ghép ngang theo cột bằng `np.concatenate((mat, mat), axis=1)` và in ra",
                "mustMatchAny": [
                  "np\\.concatenate\\s*\\(\\s*[\\[(]\\s*mat\\s*,\\s*mat\\s*[\\])]\\s*,\\s*axis\\s*=\\s*1\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "import numpy as np\n\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nmat = np.vstack((a, b))\nwide = np.concatenate((mat, mat), axis=1)\nprint(wide)",
            "hints": [
              "Gợi ý 1: Cả `vstack` lẫn `concatenate` đều nhận đối số đầu tiên là một tuple chứa các mảng: `((a, b))` và `((mat, mat))`.",
              "Gợi ý 2: Với mảng 2-D, `axis=1` ghép thêm cột sang bên cạnh tạo ma trận `2 x 6`."
            ],
            "explanation": "`np.vstack((a, b))` tạo ma trận `2 x 3` `[[1, 2, 3], [4, 5, 6]]`; sau đó `np.concatenate((mat, mat), axis=1)` nối ngang theo cột thành ma trận `2 x 6`."
          }
        ]
      },
      {
        "id": "lec9-t8",
        "title": "8. Matplotlib (plot, fmt, scatter, bar, hist, pie & subplot)",
        "theoryHtml": "<p>Nạp chuẩn <code>import matplotlib.pyplot as plt</code> và hiển thị bằng <code>plt.show()</code>. Nếu <code>plt.plot(y)</code> chỉ có 1 mảng, trục <code>x</code> mặc định là <code>0, 1, 2...</code>. Chuỗi tắt <code>fmt = 'marker|line|color'</code> (vd <code>'o:r'</code> = tròn, chấm, đỏ; đường <code>- : -- -.</code>; màu <code>r g b c m y k w</code> — <strong><code>'k'</code> là đen</strong>; cỡ điểm <code>ms=20</code>).</p>\n<table><thead><tr><th>Hàm vẽ</th><th>Mục đích sử dụng chuẩn đề thi</th></tr></thead><tbody>\n<tr><td><code>plt.plot(x, y)</code></td><td>Xu hướng (trend) theo trục x có thứ tự (thời gian).</td></tr>\n<tr><td><code>plt.scatter(x, y)</code></td><td>Mối tương quan giữa <strong>2 biến số</strong> (cùng độ dài).</td></tr>\n<tr><td><code>plt.bar()</code> / <code>barh()</code></td><td>So sánh giữa các <strong>danh mục rời rạc</strong> (A, B, C).</td></tr>\n<tr><td><code>plt.hist(scores)</code></td><td><strong>Phân phối tần suất</strong> của 1 mảng số theo khoảng (bins).</td></tr>\n<tr><td><code>plt.pie(y, labels=...)</code></td><td>Tỷ trọng các phần trong một tổng thể.</td></tr>\n</tbody></table>\n<ul><li><strong><code>plt.subplot(rows, cols, index)</code></strong>: chia lưới nhiều hình — <strong><code>index</code> BẮT ĐẦU TỪ <code>1</code></strong> (<code>(1,2,1)</code> xếp ngang, <code>(2,1,1)</code> xếp dọc).</li></ul>",
        "tutorTip": "Phân biệt nhanh: bar() so sánh danh mục A/B/C (2 mảng), hist() đo tần suất khoảng số (1 mảng), và subplot() đánh số từ 1!",
        "examples": [
          {
            "title": "Giải mã fmt và chia lưới subplot(2, 1, index)",
            "language": "python",
            "code": "import matplotlib.pyplot as plt\nimport numpy as np\nx = np.array([1, 2, 3])\nplt.subplot(2, 1, 1)\nplt.plot(x, [2, 5, 3], \"s--k\", ms=8)\nplt.subplot(2, 1, 2)\nplt.bar([\"A\", \"B\", \"C\"], [2, 5, 3], color=\"red\")\nplt.show()",
            "predictionPrompt": "Mô tả bố cục 2 hình (ngang/dọc) và kiểu đường \"s--k\".",
            "expectedOutput": "2 hàng x 1 cột (xếp dọc):\n- Ô trên (1): điểm vuông (s), nét đứt (--), màu đen (k), cỡ 8.\n- Ô dưới (2): biểu đồ cột đứng màu đỏ cho A, B, C.",
            "stepByStep": [
              "subplot(2, 1, 1) chia 2 hàng 1 cột và vẽ ô trên cùng (index 1).",
              "\"s--k\" = marker vuông s, đường nét đứt --, màu đen k; ms=8 đặt cỡ điểm.",
              "subplot(2, 1, 2) chọn ô dưới vẽ plt.bar(), rồi plt.show() hiển thị."
            ]
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Truyền index = 0 vào plt.subplot(1, 2, 0)",
            "wrongCode": "plt.subplot(1, 2, 0)  # ValueError!",
            "rightCode": "plt.subplot(1, 2, 1)",
            "why": "Khác với Python indexing, subplot() bắt đầu đếm từ 1."
          },
          {
            "mistake": "Nhầm plt.hist() với plt.bar() hoặc mã màu đen \"b\" với \"k\"",
            "wrongCode": "plt.hist([\"A\", \"B\"], [4, 7])  # Sai loại biểu đồ!",
            "rightCode": "plt.bar([\"A\", \"B\"], [4, 7])   # Danh mục dùng bar; màu đen là \"k\"",
            "why": "bar() so sánh nhóm rời rạc còn hist() thống kê tần suất 1 mảng số; \"b\" là blue, \"k\" mới là black."
          }
        ],
        "miniExercises": [
          {
            "id": "lec9-t8-ex1",
            "type": "code",
            "language": "python",
            "question": "Cho `x = np.array([1, 2, 3, 4])` và `y = np.array([2, 5, 3, 8])`. Hãy gọi `plt.plot(...)` với chuỗi định dạng tắt `fmt` cho **điểm đánh dấu hình tròn, đường chấm (dotted), màu đỏ (`'o:r'`)** cùng kích thước điểm `ms=10`, rồi gọi `plt.show()`.",
            "code": "",
            "starterCode": "import matplotlib.pyplot as plt\nimport numpy as np\nx = np.array([1, 2, 3, 4])\ny = np.array([2, 5, 3, 8])\n# Vẽ đường biểu diễn với fmt 'o:r', ms=10 và hiển thị biểu đồ\n",
            "checks": [
              {
                "label": "Gọi `plt.plot(x, y, 'o:r', ms=10)` (hoặc `markersize=10`)",
                "mustMatchAny": [
                  "plt\\.plot\\s*\\(\\s*x\\s*,\\s*y\\s*,\\s*['\"]o:r['\"]\\s*,\\s*(ms|markersize)\\s*=\\s*10\\s*\\)"
                ]
              },
              {
                "label": "Gọi `plt.show()` ở cuối để hiển thị biểu đồ",
                "mustMatchAny": [
                  "plt\\.show\\s*\\(\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "import matplotlib.pyplot as plt\nimport numpy as np\n\nx = np.array([1, 2, 3, 4])\ny = np.array([2, 5, 3, 8])\nplt.plot(x, y, 'o:r', ms=10)\nplt.show()",
            "hints": [
              "Gợi ý 1: Cấu trúc chuỗi `fmt` là `marker|line|color`: tròn là `o`, đường chấm là `:`, màu đỏ là `r` -> `'o:r'`.",
              "Gợi ý 2: Thêm tham số `ms=10` vào `plt.plot(...)` rồi kết thúc bằng `plt.show()`."
            ],
            "explanation": "Chuỗi `fmt` `'o:r'` giúp khai báo gọn cả kiểu marker tròn, nét chấm và màu đỏ trong một đối số duy nhất."
          },
          {
            "id": "lec9-t8-ex3",
            "type": "code",
            "language": "python",
            "question": "Cho sẵn các mảng `x`, `y` và `scores`. Hãy dùng `plt.subplot(rows, cols, index)` để chia figure thành **1 hàng, 2 cột**: ở ô bên trái (`index = 1`) vẽ biểu đồ phân tán `plt.scatter(x, y)`, ở ô bên phải (`index = 2`) vẽ biểu đồ tần suất `plt.hist(scores)`, rồi gọi `plt.show()`.",
            "code": "",
            "starterCode": "import matplotlib.pyplot as plt\nimport numpy as np\nx = np.array([1, 2, 3])\ny = np.array([4, 5, 6])\nscores = np.array([60, 70, 72, 85, 90])\n# Dùng plt.subplot(1, 2, ...) để vẽ scatter ở ô 1, hist ở ô 2, rồi plt.show()\n",
            "checks": [
              {
                "label": "Chọn ô đầu tiên bằng `plt.subplot(1, 2, 1)` (đánh số từ 1!) và vẽ `plt.scatter(x, y)`",
                "mustMatchAny": [
                  "plt\\.subplot\\s*\\(\\s*1\\s*,\\s*2\\s*,\\s*1\\s*\\)[\\s\\S]*plt\\.scatter\\s*\\(\\s*x\\s*,\\s*y\\s*\\)"
                ]
              },
              {
                "label": "Chọn ô thứ hai bằng `plt.subplot(1, 2, 2)`, vẽ `plt.hist(scores)` và gọi `plt.show()`",
                "mustMatchAny": [
                  "plt\\.subplot\\s*\\(\\s*1\\s*,\\s*2\\s*,\\s*2\\s*\\)[\\s\\S]*plt\\.hist\\s*\\(\\s*scores\\s*\\)[\\s\\S]*plt\\.show\\s*\\(\\s*\\)"
                ]
              }
            ],
            "sampleSolution": "import matplotlib.pyplot as plt\nimport numpy as np\n\nx = np.array([1, 2, 3])\ny = np.array([4, 5, 6])\nscores = np.array([60, 70, 72, 85, 90])\n\nplt.subplot(1, 2, 1)\nplt.scatter(x, y)\n\nplt.subplot(1, 2, 2)\nplt.hist(scores)\n\nplt.show()",
            "hints": [
              "Gợi ý 1: Lưới 1 hàng, 2 cột có 2 vị trí chỉ số là `1` và `2` (tuyệt đối không truyền `0`!).",
              "Gợi ý 2: Gọi `plt.subplot(1, 2, 1)` ngay trước `plt.scatter(x, y)` và `plt.subplot(1, 2, 2)` ngay trước `plt.hist(scores)`."
            ],
            "explanation": "`plt.subplot(1, 2, 1)` và `plt.subplot(1, 2, 2)` đặt hai biểu đồ nằm cạnh nhau trên cùng một figure trước khi `plt.show()` hiển thị tất cả."
          }
        ]
      }
    ]
  }
];
