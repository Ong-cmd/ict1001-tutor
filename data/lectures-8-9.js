window.TUTOR_DATA = window.TUTOR_DATA || {};

window.TUTOR_DATA.lectures89 = [
  {
    id: "lec8",
    number: 8,
    title: "Lecture 8: Booleans, Operators, Lists, Conditions, and Loops",
    viTitle: "Bài 8: Boolean, Toán tử, List, Rẽ nhánh & Vòng lặp",
    summary: "Làm chủ tư duy logic trong Python: giá trị đúng/sai (Truthy/Falsy), 7 nhóm toán tử, thao tác danh sách (list) chuyên sâu, cấu trúc rẽ nhánh if/elif/else và kỹ năng lập bảng vết (trace) vòng lặp while/for.",
    examWeight: "25%",
    checklist: [
      "Đánh giá chính xác bool(x) cho mọi giá trị rỗng (Falsy) và khác rỗng (Truthy, kể cả chuỗi 'False' hay số âm).",
      "Phân biệt rõ /, //, %, ** và thứ tự ưu tiên logic: not -> and -> or.",
      "Không nhầm lẫn giữa = (gán), == (so sánh giá trị) và is (so sánh định danh đối tượng trong bộ nhớ).",
      "So sánh 4 kiểu tập hợp (list, tuple, set, dict) về thứ tự, khả năng thay đổi và phần tử trùng lặp.",
      "Thành thạo truy cập, cắt lát (slicing), gán theo slice, append vs extend, sort vs reverse và sao chép độc lập (copy) trên list.",
      "Lập bảng trace chính xác luồng chạy của if/elif/else, while, for cùng break, continue, pass và mệnh đề else của vòng lặp."
    ],
    topics: [
      {
        id: "lec8-t1",
        title: "1. Giá trị Boolean & Kiểm tra tính đúng/sai (bool(), Truthy & Falsy)",
        theoryHtml: `
          <h4>1.1. Kiểu dữ liệu <code>bool</code></h4>
          <p>Trong Python, kiểu logic (<code>bool</code>) chỉ có đúng <strong>hai giá trị</strong> viết hoa chữ cái đầu: <code>True</code> và <code>False</code>. Mọi phép so sánh như <code>10 &gt; 9</code> hoặc <code>10 == 9</code> đều trả về một giá trị <code>bool</code> để câu lệnh <code>if</code> hoặc <code>while</code> quyết định nhánh code nào được chạy.</p>
          <h4>1.2. Hàm <code>bool()</code> và quy tắc Truthy / Falsy</h4>
          <p>Hàm tích hợp <code>bool(value)</code> cho phép kiểm tra giá trị logic của <em>bất kỳ đối tượng nào</em> trong Python. Quy tắc cốt lõi cần nhớ là: <strong>hầu hết mọi giá trị có nội dung đều là <code>True</code> (Truthy); chỉ các giá trị rỗng, số 0, <code>None</code> và <code>False</code> mới là <code>False</code> (Falsy)</strong>.</p>
          <table>
            <thead>
              <tr>
                <th>Nhóm kết quả</th>
                <th>Các giá trị tiêu biểu</th>
                <th>Giải thích bản chất</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Falsy (<code>False</code>)</strong></td>
                <td><code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, <code>0j</code>, <code>""</code>, <code>()</code>, <code>[]</code>, <code>{}</code>, <code>set()</code>, <code>range(0)</code></td>
                <td>Không có dữ liệu, rỗng hoặc bằng không.</td>
              </tr>
              <tr>
                <td><strong>Truthy (<code>True</code>)</strong></td>
                <td><code>"ICT"</code>, <code>" "</code>, <code>"False"</code>, <code>"0"</code>, <code>5</code>, <code>-3</code>, <code>[0]</code>, <code>(1, 2)</code>, <code>{"a": 1}</code></td>
                <td>Chuỗi có ít nhất 1 ký tự, số khác 0 (kể cả số âm), tập hợp có ít nhất 1 phần tử.</td>
              </tr>
            </tbody>
          </table>
          <h4>1.3. Dùng biến trực tiếp làm điều kiện</h4>
          <p>Trong điều kiện <code>if username:</code>, Python tự động xét tính Truthy/Falsy của <code>username</code> mà không bắt buộc viết <code>if len(username) &gt; 0:</code> hay <code>if is_logged_in == True:</code>.</p>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Khi gặp câu hỏi bool(x), đừng đọc nội dung chữ bên trong chuỗi! Hãy đếm độ dài: chuỗi \"False\" dài 5 ký tự (khác rỗng) nên bool(\"False\") là True; danh sách [0] có 1 phần tử nên bool([0]) cũng là True!",
        examples: [
          {
            title: "So sánh trực tiếp và hàm bool() trên nhiều kiểu dữ liệu",
            language: "python",
            code: `print(10 > 9)\nprint(bool("False"))\nprint(bool(""))\nprint(bool(-3))\nprint(bool([]))`,
            predictionPrompt: "Hãy dự đoán 5 dòng kết quả True/False trước khi bấm xem lời giải (chú ý dòng 2 và dòng 4!).",
            expectedOutput: `True\nTrue\nFalse\nTrue\nFalse`,
            stepByStep: [
              "Bước 1: 10 > 9 là phép so sánh đúng -> in ra True.",
              "Bước 2: \"False\" là chuỗi có 5 ký tự (không rỗng), nên bool(\"False\") -> True.",
              "Bước 3: \"\" là chuỗi rỗng (0 ký tự) -> False.",
              "Bước 4: -3 là số nguyên khác 0 (chỉ số 0 mới Falsy, số âm vẫn Truthy) -> True.",
              "Bước 5: [] là danh sách rỗng -> False."
            ]
          },
          {
            title: "Kiểm tra đăng nhập ngắn gọn bằng Truthy/Falsy",
            language: "python",
            code: `username = "Tobias"\npassword = ""\nis_verified = True\n\nif username and password and is_verified:\n    print("Login successful")\nelse:\n    print("Login failed")`,
            predictionPrompt: "Chương trình sẽ in ra thông báo nào và tại sao?",
            expectedOutput: `Login failed`,
            stepByStep: [
              "Bước 1: username = \"Tobias\" khác rỗng -> Truthy (True).",
              "Bước 2: password = \"\" là chuỗi rỗng -> Falsy (False).",
              "Bước 3: Toán tử and yêu cầu TẤT CẢ điều kiện đều True; vì password Falsy nên biểu thức chung False.",
              "Bước 4: Python bỏ qua khối if và chạy khối else -> in ra Login failed."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Viết thường true / false như C++/Java/JavaScript",
            wrongCode: `passed = true\nif passed:\n    print("OK")`,
            rightCode: `passed = True\nif passed:\n    print("OK")`,
            why: "Python phân biệt chữ hoa chữ thường (case-sensitive). Viết thường true sẽ gây lỗi NameError vì Python tưởng đó là tên biến chưa khai báo."
          },
          {
            mistake: "Tưởng chuỗi \"False\" hoặc \"0\" mang giá trị False",
            wrongCode: `# Nghĩ rằng lệnh dưới không in gì:\nif "False":\n    print("Chạy!")`,
            rightCode: `text = ""\nif text:\n    print("Chỉ chạy khi chuỗi không rỗng")`,
            why: "Mọi chuỗi str có độ dài >= 1 (kể cả \"False\", \"0\", hoặc một dấu cách \" \") đều là Truthy (True). Chỉ duy nhất chuỗi rỗng \"\" mới là False."
          },
          {
            mistake: "Tưởng số âm hoặc list chứa số 0 ([0]) là False",
            wrongCode: `# Nghĩ rằng bool(-5) == False và bool([0]) == False`,
            rightCode: `print(bool(-5))   # True (vì -5 != 0)\nprint(bool([0]))  # True (vì list có 1 phần tử)`,
            why: "Với số, chỉ 0 / 0.0 / 0j mới False. Với tập hợp (list, tuple, set, dict), chỉ tập hợp rỗng không có phần tử nào mới False."
          }
        ],
        miniExercises: [
          {
            id: "lec8-t1-ex1",
            type: "mcq",
            question: "Biểu thức nào dưới đây trả về giá trị False trong Python?",
            code: "",
            options: [
              "bool(\"0\")",
              "bool([False])",
              "bool(())",
              "bool(-1)"
            ],
            correctIndex: 2,
            hints: [
              "Gợi ý 1: Hãy kiểm tra đối tượng bên trong bool(...) có thực sự rỗng hay bằng 0 không.",
              "Gợi ý 2: \"0\" là chuỗi 1 ký tự, [False] là list 1 phần tử, -1 khác 0, còn () là một tuple rỗng."
            ],
            explanation: "() là một tuple rỗng nên bool(()) trả về False. Ngược lại, \"0\" (chuỗi khác rỗng), [False] (list có 1 phần tử) và -1 (số khác 0) đều trả về True."
          },
          {
            id: "lec8-t1-ex2",
            type: "fill",
            question: "Đoạn code sau in ra giá trị gì?",
            code: `items = []\nprint(bool(items))`,
            acceptedAnswers: ["False"],
            hints: [
              "Gợi ý 1: items là một danh sách rỗng không chứa phần tử nào.",
              "Gợi ý 2: Giá trị Boolean trong Python phải viết hoa chữ cái đầu."
            ],
            explanation: "Danh sách rỗng [] thuộc nhóm Falsy nên bool(items) in ra chính xác chữ False (viết hoa chữ F)."
          }
        ]
      },
      {
        id: "lec8-t2",
        title: "2. Hệ thống Toán tử Python (Số học, Gán, So sánh, Logic, Membership & Identity)",
        theoryHtml: `
          <h4>2.1. Toán tử Số học (Arithmetic Operators) — Bẫy phép chia</h4>
          <table>
            <thead>
              <tr>
                <th>Toán tử</th>
                <th>Ý nghĩa</th>
                <th>Ví dụ (<code>x = 15, y = 4</code>)</th>
                <th>Kết quả &amp; Kiểu</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>+</code>, <code>-</code>, <code>*</code></td><td>Cộng, Trừ, Nhân</td><td><code>x + y</code>, <code>x - y</code>, <code>x * y</code></td><td><code>19</code>, <code>11</code>, <code>60</code></td></tr>
              <tr><td><code>/</code></td><td><strong>True division</strong> (chia thực)</td><td><code>15 / 4</code> (hoặc <code>8 / 2</code>)</td><td><code>3.75</code> (luôn trả về <code>float</code>, kể cả <code>4.0</code>!)</td></tr>
              <tr><td><code>//</code></td><td><strong>Floor division</strong> (chia lấy nguyên dưới)</td><td><code>15 // 4</code></td><td><code>3</code> (làm tròn XUỐNG số nguyên gần nhất)</td></tr>
              <tr><td><code>%</code></td><td><strong>Modulus</strong> (chia lấy số dư)</td><td><code>15 % 4</code></td><td><code>3</code> (vì <code>15 = 4 * 3 + 3</code>)</td></tr>
              <tr><td><code>**</code></td><td><strong>Exponentiation</strong> (lũy thừa)</td><td><code>x ** 2</code></td><td><code>225</code></td></tr>
            </tbody>
          </table>
          <h4>2.2. Toán tử Gán (Assignment) &amp; So sánh (Comparison)</h4>
          <ul>
            <li><strong>Gán rút gọn</strong>: <code>x += 3</code> tương đương <code>x = x + 3</code>; tương tự cho <code>-=</code>, <code>*=</code>, <code>/=</code> (biến <code>x</code> thành <code>float</code>!), <code>//=</code>, <code>%=</code>, <code>**=</code>. Python còn có toán tử walrus <code>:=</code> vừa gán vừa trả về giá trị (ví dụ <code>print(x := 3)</code>).</li>
            <li><strong>So sánh</strong>: <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>. Python hỗ trợ <strong>so sánh chuỗi nối tiếp (chained comparison)</strong>: <code>0 &lt; score &lt;= 10</code> tương đương <code>0 &lt; score and score &lt;= 10</code>.</li>
          </ul>
          <h4>2.3. Toán tử Logic &amp; Thứ tự ưu tiên</h4>
          <p>Ba toán tử logic là <code>not</code> (đảo ngược), <code>and</code> (đúng khi cả hai đều đúng), <code>or</code> (đúng khi ít nhất một vế đúng). <strong>Thứ tự ưu tiên khi không có ngoặc: <code>not</code> &rarr; <code>and</code> &rarr; <code>or</code></strong>. Luôn khuyên dùng dấu ngoặc tròn <code>()</code> để làm rõ ý đồ.</p>
          <h4>2.4. Membership (<code>in</code>, <code>not in</code>) &amp; Identity (<code>is</code> vs <code>==</code>)</h4>
          <ul>
            <li><code>in</code> / <code>not in</code>: kiểm tra sự tồn tại phần tử trong <code>list</code>, <code>tuple</code>, <code>set</code>, <code>range</code> hoặc chuỗi con trong <code>str</code> (có phân biệt hoa-thường!).</li>
            <li><strong>Phân biệt 3 dấu cực dễ nhầm</strong>: <code>=</code> dùng để <strong>gán</strong>; <code>==</code> so sánh <strong>giá trị bằng nhau</strong>; <code>is</code> kiểm tra hai biến có trỏ tới <strong>cùng một đối tượng trong bộ nhớ</strong> hay không.</li>
          </ul>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Nhớ câu thần chú thứ tự ưu tiên logic: 'NOT trước, AND giữa, OR cuối' (giống dấu âm -> phép nhân -> phép cộng trong đại số). Và nhớ: hai list a = [1, 2], b = [1, 2] có cùng nội dung nên a == b là True, nhưng là 2 hộp riêng biệt nên a is b là False!",
        examples: [
          {
            title: "Phân biệt /, //, % và thứ tự ưu tiên not - and - or",
            language: "python",
            code: `x = 15\ny = 4\nprint(x / y, x // y, x % y)\n\nage = 25\nis_student = False\nhas_code = True\nprint((age < 18 or age > 65) and not is_student or has_code)`,
            predictionPrompt: "Dự đoán 2 dòng output (hãy tính biểu thức logic theo đúng thứ tự ngoặc -> not -> and -> or).",
            expectedOutput: `3.75 3 3\nTrue`,
            stepByStep: [
              "Bước 1: 15 / 4 = 3.75 (float); 15 // 4 = 3 (thương nguyên); 15 % 4 = 3 (số dư). Dòng 1 in: 3.75 3 3.",
              "Bước 2: Tính ngoặc (25 < 18 or 25 > 65) -> (False or False) -> False.",
              "Bước 3: Tính not is_student -> not False -> True.",
              "Bước 4: Tính phép and trước or: False and True -> False.",
              "Bước 5: Tính phép or cuối cùng: False or has_code -> False or True -> True."
            ]
          },
          {
            title: "So sánh giá trị (==) khác với định danh đối tượng (is)",
            language: "python",
            code: `a = [1, 2]\nb = [1, 2]\nc = a\nprint(a == b)\nprint(a is b)\nprint(a is c)`,
            predictionPrompt: "Ba lệnh print lần lượt in ra True hay False?",
            expectedOutput: `True\nFalse\nTrue`,
            stepByStep: [
              "Bước 1: a và b là hai đối tượng list được tạo độc lập nhưng chứa cùng giá trị [1, 2].",
              "Bước 2: a == b so sánh nội dung bên trong -> True.",
              "Bước 3: a is b kiểm tra có cùng vùng nhớ không -> False (hai đối tượng khác nhau).",
              "Bước 4: c = a gán tham chiếu cùng đối tượng, nên a is c -> True."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Quên rằng phép chia / luôn trả về số thực (float) kể cả khi chia hết",
            wrongCode: `# Tưởng print(10 / 2) sẽ in ra 5`,
            rightCode: `print(10 / 2)   # 5.0 (float)\nprint(10 // 2)  # 5 (int)`,
            why: "Trong Python 3, toán tử / là true division nên luôn tạo kiểu float (5.0). Muốn nhận thương nguyên int khi chia hết, phải dùng //."
          },
          {
            mistake: "Dùng dấu = thay vì == trong câu lệnh điều kiện if",
            wrongCode: `if x = 5:\n    print("Equal")`,
            rightCode: `if x == 5:\n    print("Equal")`,
            why: "Một dấu = là phép gán biến, không phải phép so sánh nên gây lỗi SyntaxError ngay lập tức."
          },
          {
            mistake: "Viết sai biểu thức kiểm tra nhiều giá trị với or",
            wrongCode: `day = "Mon"\nif day == "Sat" or "Sun":\n    print("Weekend!") # Chạy SAI vì \"Sun\" luôn Truthy!`,
            rightCode: `day = "Mon"\nif day == "Sat" or day == "Sun": # Hoặc: if day in ["Sat", "Sun"]:\n    print("Weekend!")`,
            why: "Python hiểu day == \"Sat\" or \"Sun\" là (day == \"Sat\") or bool(\"Sun\"). Vì \"Sun\" khác rỗng nên luôn True, khiến điều kiện lúc nào cũng đúng!"
          }
        ],
        miniExercises: [
          {
            id: "lec8-t2-ex1",
            type: "mcq",
            question: "Kết quả của biểu thức `not True or False and True` trong Python là gì?",
            code: "",
            options: [
              "True",
              "False",
              "None",
              "SyntaxError"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Áp dụng đúng thứ tự ưu tiên: `not` trước, rồi đến `and`, cuối cùng mới tính `or`.",
              "Gợi ý 2: `not True` thành `False`; `False and True` thành `False`; cuối cùng lấy hai kết quả `or` với nhau."
            ],
            explanation: "Theo thứ tự ưu tiên: (1) `not True` -> `False`; (2) `False and True` -> `False`; (3) `False or False` -> `False`."
          },
          {
            id: "lec8-t2-ex2",
            type: "mcq",
            question: "Cho `text = \"Hello World\"`. Dòng lệnh `print(\"hello\" in text, 17 // 5, 17 % 5)` in ra kết quả nào?",
            code: "",
            options: [
              "True 3.4 2",
              "False 3 2",
              "True 3 2",
              "False 3 3"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Toán tử `in` trên chuỗi có phân biệt chữ hoa và chữ thường (`'h'` vs `'H'`).",
              "Gợi ý 2: `17 = 5 * 3 + 2`, vậy thương nguyên `//` là 3 và số dư `%` là 2."
            ],
            explanation: "`\"hello\"` chữ thường không nằm trong `\"Hello World\"` (chữ H hoa) -> `False`. `17 // 5` bằng `3`, `17 % 5` dư `2`. Kết quả: `False 3 2`."
          }
        ]
      },
      {
        id: "lec8-t3",
        title: "3. Bốn Kiểu Tập hợp (Collections) & Truy cập, Cắt lát Danh sách (List Indexing & Slicing)",
        theoryHtml: `
          <h4>3.1. Bảng đối chiếu 4 kiểu Collection cốt lõi trong đề thi</h4>
          <table>
            <thead>
              <tr>
                <th>Kiểu</th>
                <th>Có thứ tự (Ordered)?</th>
                <th>Thay đổi được (Changeable)?</th>
                <th>Cho phép trùng (Duplicates)?</th>
                <th>Cú pháp nhận diện</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>list</code></td><td>Có (đánh index từ 0)</td><td><strong>Có</strong> (thêm/sửa/xóa)</td><td>Có</td><td>Ngoặc vuông: <code>[1, 2, 2]</code></td></tr>
              <tr><td><code>tuple</code></td><td>Có (đánh index từ 0)</td><td><strong>Không</strong> (immutable)</td><td>Có</td><td>Ngoặc tròn: <code>(1, 2, 2)</code></td></tr>
              <tr><td><code>set</code></td><td>Không thứ tự cố định / không index</td><td>Không sửa phần tử, nhưng thêm/xóa được</td><td><strong>Không</strong> (tự gộp trùng)</td><td>Ngoặc nhọn: <code>{1, 2, 3}</code></td></tr>
              <tr><td><code>dict</code></td><td>Có (theo thứ tự chèn)</td><td>Có</td><td><strong>Key không trùng</strong></td><td>Cặp <code>key: value</code>: <code>{"name": "Mai", "age": 19}</code></td></tr>
            </tbody>
          </table>
          <p><strong>Lưu ý hàm tạo <code>list()</code></strong>: Khi chuyển một tuple sang list bằng constructor, nhớ có <strong>hai lớp ngoặc tròn</strong>: <code>thislist = list(("apple", "banana"))</code>, và <code>type(thislist)</code> trả về <code>&lt;class 'list'&gt;</code>.</p>
          <h4>3.2. Indexing &amp; Slicing trên <code>list</code></h4>
          <ul>
            <li><strong>Chỉ số dương</strong> bắt đầu từ <code>0</code> (phần tử đầu tiên) đến <code>len(lst) - 1</code>.</li>
            <li><strong>Chỉ số âm</strong> đếm ngược từ cuối: <code>-1</code> là phần tử cuối cùng, <code>-2</code> là kế cuối.</li>
            <li><strong>Cắt lát <code>lst[start:stop]</code></strong>: trả về một <strong>list mới</strong> gồm các phần tử từ vị trí <code>start</code> (<strong>lấy</strong>) đến trước <code>stop</code> (<strong>không lấy</strong>). Bỏ trống <code>start</code> (<code>lst[:4]</code>) tính từ đầu; bỏ trống <code>stop</code> (<code>lst[2:]</code>) lấy tới hết danh sách.</li>
          </ul>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Quy tắc vàng của mọi phép cắt [start:stop] (cả trên str, list lẫn range): 'Đầu lấy - Đuôi bỏ', và số phần tử thu được khi cùng dấu luôn bằng (stop - start). Ví dụ items[1:3] lấy đúng 3 - 1 = 2 phần tử ở index 1 và 2!",
        examples: [
          {
            title: "Cắt lát với chỉ số dương và chỉ số âm",
            language: "python",
            code: `fruits = ["apple", "banana", "cherry", "orange", "kiwi", "melon", "mango"]\nprint(fruits[0], fruits[-1])\nprint(fruits[2:5])\nprint(fruits[-4:-1])`,
            predictionPrompt: "Xác định chính xác từng phần tử nằm trong lát cắt [2:5] và [-4:-1].",
            expectedOutput: `apple mango\n['cherry', 'orange', 'kiwi']\n['orange', 'kiwi', 'melon']`,
            stepByStep: [
              "Bước 1: fruits có 7 phần tử (index dương 0..6, index âm -7..-1). fruits[0] = 'apple', fruits[-1] = 'mango'.",
              "Bước 2: fruits[2:5] lấy index 2, 3, 4 (dừng trước 5) -> ['cherry', 'orange', 'kiwi'].",
              "Bước 3: Đếm ngược từ cuối: -1 là 'mango', -2 là 'melon', -3 là 'kiwi', -4 là 'orange'.",
              "Bước 4: fruits[-4:-1] bắt đầu từ -4 ('orange') và dừng TRƯỚC -1 ('mango') -> ['orange', 'kiwi', 'melon']."
            ]
          },
          {
            title: "Sự tự động loại bỏ trùng lặp của set so với list và tuple",
            language: "python",
            code: `marks_list = [8, 7, 9, 7]\nmarks_set = {8, 7, 9, 7}\nprint(len(marks_list))\nprint(len(marks_set))`,
            predictionPrompt: "Độ dài len() của hai tập hợp trên khác nhau thế nào?",
            expectedOutput: `4\n3`,
            stepByStep: [
              "Bước 1: list cho phép phần tử trùng lặp nên [8, 7, 9, 7] giữ nguyên 4 phần tử -> len = 4.",
              "Bước 2: set không chứa phần tử trùng nên giá trị 7 bị lặp tự động gộp lại còn {8, 7, 9} -> len = 3."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Đếm vị trí phần tử bắt đầu từ 1 thay vì 0 hoặc lấy nhầm cả vị trí stop",
            wrongCode: `items = ["pen", "book", "ruler", "bag"]\n# Muốn lấy phần tử thứ 2 (\"book\") lại viết items[2]`,
            rightCode: `items = ["pen", "book", "ruler", "bag"]\nprint(items[1])    # \"book\"\nprint(items[1:3])  # [\"book\", \"ruler\"] (không lấy index 3)`,
            why: "Index đầu tiên luôn là 0 nên phần tử thứ 2 nằm ở index 1; và trong slice [1:3], index 3 ('bag') bị loại trừ."
          },
          {
            mistake: "Truy cập phần tử của set bằng chỉ số vuông s[0] hoặc tạo set rỗng bằng {}",
            wrongCode: `empty_set = {}      # Đây là dict rỗng, KHÔNG phải set!\ns = {10, 20}\nprint(s[0])         # Lỗi TypeError!`,
            rightCode: `empty_set = set()\ns = {10, 20}\nprint(10 in s)      # Dùng toán tử in với set`,
            why: "Cặp ngoặc nhọn rỗng {} tạo ra một dict rỗng; còn set không có thứ tự chỉ số nên không thể truy cập bằng s[0]."
          },
          {
            mistake: "Quên ngoặc kép khi gọi constructor list() từ nhiều giá trị",
            wrongCode: `mylist = list("apple", "banana") # TypeError: list expected at most 1 argument`,
            rightCode: `mylist = list(("apple", "banana")) # Truyền 1 tuple vào list()`,
            why: "Hàm list() chỉ nhận tối đa 1 đối tượng khả lặp (iterable), do đó phải bọc các giá trị thành một tuple bên trong."
          }
        ],
        miniExercises: [
          {
            id: "lec8-t3-ex1",
            type: "mcq",
            question: "Kiểu tập hợp nào trong Python vừa CÓ THỨ TỰ (ordered), vừa KHÔNG THỂ THAY ĐỔI (unchangeable) sau khi tạo và cho phép phần tử trùng lặp?",
            code: "",
            options: [
              "list",
              "tuple",
              "set",
              "dict"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Loại bỏ `list` và `dict` vì cả hai đều thay đổi được (changeable).",
              "Gợi ý 2: Giữa `tuple` và `set`, kiểu nào giữ nguyên thứ tự và cho phép trùng lặp như `(1, 2, 2)`?"
            ],
            explanation: "`tuple` (nhận diện bằng ngoặc tròn) có thứ tự, cho phép phần tử trùng lặp nhưng bất biến (unchangeable / immutable)."
          },
          {
            id: "lec8-t3-ex2",
            type: "mcq",
            question: "Cho `items = [\"pen\", \"book\", \"ruler\", \"bag\", \"map\"]`. Kết quả của `items[-4:-2]` là gì?",
            code: "",
            options: [
              "[\"book\", \"ruler\"]",
              "[\"book\", \"ruler\", \"bag\"]",
              "[\"ruler\", \"bag\"]",
              "[\"pen\", \"book\"]"
            ],
            correctIndex: 0,
            hints: [
              "Gợi ý 1: Đánh chỉ số âm từ cuối lên: `map`(-1), `bag`(-2), `ruler`(-3), `book`(-4), `pen`(-5).",
              "Gợi ý 2: Lát cắt `[-4:-2]` lấy vị trí `-4` và `-3`, dừng trước `-2`."
            ],
            explanation: "Vị trí `-4` là `\"book\"`, `-3` là `\"ruler\"`, còn `-2` (`\"bag\"`) là điểm dừng bị loại trừ. Kết quả trả về `[\"book\", \"ruler\"]`."
          }
        ]
      },
      {
        id: "lec8-t4",
        title: "4. Thay đổi Phần tử, Gán theo Slice & Các Phương thức Thêm / Xóa trên List",
        theoryHtml: `
          <h4>4.1. Sửa theo Index &amp; Gán theo Slice (Thay đổi độ dài danh sách!)</h4>
          <ul>
            <li><strong>Sửa 1 phần tử</strong>: <code>items[1] = "notebook"</code> ghi đè giá trị tại vị trí <code>1</code>.</li>
            <li><strong>Gán theo khoảng chỉ số (Slice assignment)</strong>: Nếu số phần tử chèn vào <em>nhiều hơn</em> hoặc <em>ít hơn</em> đoạn bị thay thế, độ dài <code>list</code> sẽ tự động co giãn và dồn các phần tử phía sau:
              <pre><code>a = ["apple", "banana", "cherry"]
a[1:2] = ["blackcurrant", "watermelon"]  # Thay 1 phần tử bằng 2 -> len tăng lên 4!
# Kết quả: ['apple', 'blackcurrant', 'watermelon', 'cherry']</code></pre>
            </li>
          </ul>
          <h4>4.2. Phân biệt các lệnh Thêm &amp; Xóa phần tử (Trọng tâm đề thi!)</h4>
          <table>
            <thead>
              <tr>
                <th>Thao tác</th>
                <th>Ví dụ cú pháp</th>
                <th>Hành vi chính xác</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>append(x)</code></td><td><code>lst.append([3, 4])</code></td><td>Thêm <code>x</code> như <strong>một phần tử duy nhất</strong> vào cuối list (tạo list lồng <code>[..., [3, 4]]</code>).</td></tr>
              <tr><td><code>extend(iterable)</code></td><td><code>lst.extend([3, 4])</code></td><td>Tách từng phần tử của iterable (list, tuple, set...) nối nối tiếp vào cuối list (<code>[..., 3, 4]</code>).</td></tr>
              <tr><td><code>insert(i, x)</code></td><td><code>lst.insert(1, "map")</code></td><td>Chèn <code>x</code> vào vị trí <code>i</code>, đẩy các phần tử từ <code>i</code> trở đi sang phải (không xóa ai).</td></tr>
              <tr><td><code>remove(x)</code></td><td><code>lst.remove("banana")</code></td><td>Xóa <strong>lần xuất hiện ĐẦU TIÊN</strong> có giá trị bằng <code>x</code> (lỗi nếu không có).</td></tr>
              <tr><td><code>pop(i)</code> / <code>pop()</code></td><td><code>v = lst.pop(1)</code></td><td>Xóa <strong>và trả về</strong> phần tử tại <code>i</code> (nếu bỏ trống <code>i</code> thì xóa phần tử <strong>cuối cùng</strong>).</td></tr>
              <tr><td><code>del lst[i]</code> vs <code>del lst</code></td><td><code>del lst[0]</code></td><td><code>del lst[0]</code> xóa theo index; còn <code>del lst</code> xóa sổ hoàn toàn biến <code>lst</code> khỏi bộ nhớ!</td></tr>
              <tr><td><code>clear()</code></td><td><code>lst.clear()</code></td><td>Làm rỗng toàn bộ phần tử nhưng vẫn giữ lại đối tượng danh sách rỗng <code>[]</code>.</td></tr>
            </tbody>
          </table>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Bẫy kinh điển nhất trong đề thi ICT1.001 là append([\"d\", \"e\"]) so với extend([\"d\", \"e\"]). Hãy hình dung append nhét nguyên cả chiếc hộp con vào cuối danh sách (tăng len đúng 1 đơn vị!), còn extend dốc từng món đồ trong hộp ra bỏ vào danh sách!",
        examples: [
          {
            title: "Đối chiếu trực tiếp append() và extend() (Câu 15 Đề mẫu)",
            language: "python",
            code: `a = [1, 2]\na.append([3, 4])\n\nb = [1, 2]\nb.extend((3, 4))\n\nprint(a, len(a))\nprint(b, len(b))`,
            predictionPrompt: "So sánh cấu trúc và độ dài len() của a và b sau khi thực thi.",
            expectedOutput: `[1, 2, [3, 4]] 3\n[1, 2, 3, 4] 4`,
            stepByStep: [
              "Bước 1: a.append([3, 4]) coi cả danh sách [3, 4] là 1 phần tử mới ở index 2 -> a thành [1, 2, [3, 4]], độ dài là 3.",
              "Bước 2: b.extend((3, 4)) nhận một tuple (iterable bất kỳ) và nối từng phần tử 3 rồi 4 vào cuối -> b thành [1, 2, 3, 4], độ dài là 4."
            ]
          },
          {
            title: "Trace chuỗi thao tác hỗn hợp trên List (Trang 18 Study Guide)",
            language: "python",
            code: `items = ["pen", "book"]\nitems.append("ruler")\nitems.insert(1, "map")\nitems[0] = "pencil"\nitems.remove("book")\nlast_item = items.pop()\nprint(items)\nprint(last_item)`,
            predictionPrompt: "Hãy viết nháp trạng thái của items sau từng dòng lệnh trước khi mở đáp án!",
            expectedOutput: `['pencil', 'map']\nruler`,
            stepByStep: [
              "Bước 1: Khởi tạo items = ['pen', 'book'].",
              "Bước 2: append('ruler') -> ['pen', 'book', 'ruler'].",
              "Bước 3: insert(1, 'map') chèn vào index 1 -> ['pen', 'map', 'book', 'ruler'].",
              "Bước 4: items[0] = 'pencil' -> ['pencil', 'map', 'book', 'ruler'].",
              "Bước 5: remove('book') xóa giá trị 'book' -> ['pencil', 'map', 'ruler'].",
              "Bước 6: pop() lấy phần tử cuối 'ruler' gán vào last_item; items còn lại ['pencil', 'map']."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Tưởng remove(x) xóa tất cả các phần tử trùng giá trị x trong list",
            wrongCode: `nums = [1, 2, 3, 2, 4]\nnums.remove(2)\n# Tưởng kết quả là [1, 3, 4]`,
            rightCode: `nums = [1, 2, 3, 2, 4]\nnums.remove(2)\nprint(nums) # [1, 3, 2, 4] (chỉ xóa số 2 đầu tiên!)`,
            why: "Phương thức remove(x) chỉ xóa phần tử đầu tiên khớp giá trị x từ trái sang phải."
          },
          {
            mistake: "Nhầm đối số của pop() (nhận index) với remove() (nhận giá trị)",
            wrongCode: `items = ["a", "b", "c"]\nitems.pop("b")   # Lỗi TypeError: 'str' object cannot be interpreted as an integer`,
            rightCode: `items = ["a", "b", "c"]\nitems.pop(1)     # Xóa theo index 1\n# Hoặc: items.remove("b")`,
            why: "pop(i) nhận chỉ số nguyên i (hoặc không truyền gì để lấy cuối), còn remove(val) nhận giá trị phần tử cần xóa."
          },
          {
            mistake: "Nhầm del thislist với thislist.clear()",
            wrongCode: `thislist = [1, 2]\ndel thislist\nprint(thislist)  # Lỗi NameError vì biến đã bị xóa hẳn!`,
            rightCode: `thislist = [1, 2]\nthislist.clear()\nprint(thislist)  # In ra [] an toàn`,
            why: "clear() giữ lại biến danh sách rỗng [], trong khi del thislist hủy hoàn toàn tên biến khỏi không gian tên."
          }
        ],
        miniExercises: [
          {
            id: "lec8-t4-ex1",
            type: "mcq",
            question: "Đoạn code sau in ra kết quả nào?",
            code: `lst = ["apple", "banana", "cherry"]\nlst[1:2] = ["kiwi", "mango"]\nprint(len(lst), lst[2])`,
            options: [
              "3 mango",
              "4 mango",
              "4 cherry",
              "3 kiwi"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Lát cắt `lst[1:2]` chỉ chứa 1 phần tử (`\"banana\"`), nhưng được thay bằng danh sách gồm 2 phần tử.",
              "Gợi ý 2: Viết danh sách mới ra giấy: `[\"apple\", \"kiwi\", \"mango\", \"cherry\"]` rồi kiểm tra `len` và `lst[2]`."
            ],
            explanation: "Thay lát cắt `[1:2]` (`\"banana\"`) bằng 2 phần tử tạo ra `[\"apple\", \"kiwi\", \"mango\", \"cherry\"]` (độ dài `4`, phần tử ở index `2` là `\"mango\"`)."
          },
          {
            id: "lec8-t4-ex2",
            type: "mcq",
            question: "Sau khi chạy đoạn code dưới đây, `print(nums)` hiển thị gì?",
            code: `nums = [10, 20, 30, 20]\nnums.remove(20)\nnums.append([40, 50])\nprint(nums)`,
            options: [
              "[10, 30, 40, 50]",
              "[10, 30, [40, 50]]",
              "[10, 30, 20, [40, 50]]",
              "[10, 30, 20, 40, 50]"
            ],
            correctIndex: 2,
            hints: [
              "Gợi ý 1: `remove(20)` chỉ xóa số `20` đầu tiên ở index 1, số `20` ở cuối vẫn còn!",
              "Gợi ý 2: `append([40, 50])` thêm cả list con như một phần tử duy nhất."
            ],
            explanation: "Bước 1: `remove(20)` xóa số `20` đầu tiên -> `[10, 30, 20]`. Bước 2: `append([40, 50])` thêm list con vào cuối -> `[10, 30, 20, [40, 50]]`."
          }
        ]
      },
      {
        id: "lec8-t5",
        title: "5. Sắp xếp, Đảo ngược, Sao chép Độc lập & Nối Danh sách",
        theoryHtml: `
          <h4>5.1. Sắp xếp (<code>sort</code>) vs Đảo ngược thứ tự hiện tại (<code>reverse</code>)</h4>
          <ul>
            <li><code>lst.sort()</code>: Sắp xếp danh sách <strong>tại chỗ (in-place)</strong> tăng dần (số từ nhỏ đến lớn; chữ theo bảng chữ cái ASCII — lưu ý chữ IN HOA đứng trước chữ thường như <code>"Kiwi"</code>, <code>"Orange"</code> trước <code>"banana"</code>!). Phương thức này làm thay đổi <code>lst</code> và trả về <code>None</code>.</li>
            <li><code>lst.sort(reverse=True)</code>: Sắp xếp giảm dần tại chỗ.</li>
            <li><code>lst.reverse()</code>: Chỉ <strong>lật ngược thứ tự hiện tại</strong> của các phần tử từ cuối lên đầu, hoàn toàn <em>không sắp xếp</em> lớn-nhỏ hay A-Z!</li>
          </ul>
          <h4>5.2. Bẫy Tham chiếu (Aliasing) vs Sao chép nông (Shallow Copy)</h4>
          <p>Viết <code>list2 = list1</code> <strong>KHÔNG tạo bản sao mới</strong>! Cả hai tên biến cùng trỏ tới một danh sách duy nhất trong bộ nhớ — sửa qua <code>list2</code> sẽ làm <code>list1</code> bị đổi theo. Để tạo bản sao độc lập (shallow copy), dùng 1 trong 3 cách chuẩn:</p>
          <ol>
            <li><code>list2 = list1.copy()</code></li>
            <li><code>list2 = list(list1)</code></li>
            <li><code>list2 = list1[:]</code> (dùng toán tử slice toàn phần)</li>
          </ol>
          <h4>5.3. Ba cách nối hai danh sách &amp; Các phương thức tra cứu khác</h4>
          <ul>
            <li>Nối bằng toán tử <code>+</code>: <code>list3 = list1 + list2</code> (tạo list mới).</li>
            <li>Dùng vòng lặp <code>for x in list2: list1.append(x)</code> hoặc gọn hơn <code>list1.extend(list2)</code>.</li>
            <li>Hai phương thức đếm/tìm: <code>lst.count(val)</code> đếm số lần <code>val</code> xuất hiện; <code>lst.index(val)</code> trả về vị trí đầu tiên của <code>val</code>.</li>
          </ul>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Rất nhiều bạn viết `b = nums.sort()` rồi in `b` và ngỡ ngàng thấy `None`! Hãy nhớ: `.sort()` và `.reverse()` sửa trực tiếp chiếc hộp gốc và trả về `None`, nên luôn gọi `nums.sort()` trên một dòng riêng rồi mới `print(nums)`!",
        examples: [
          {
            title: "Sự khác biệt giữa reverse() và sort(reverse=True)",
            language: "python",
            code: `nums = [8, 3, 10, 1]\nnums.reverse()\nprint("After reverse:", nums)\n\nnums.sort(reverse=True)\nprint("After sort desc:", nums)`,
            predictionPrompt: "Dự đoán kết quả của hai dòng print để thấy rõ reverse() không hề sắp xếp!",
            expectedOutput: `After reverse: [1, 10, 3, 8]\nAfter sort desc: [10, 8, 3, 1]`,
            stepByStep: [
              "Bước 1: Ban đầu nums = [8, 3, 10, 1]. Lệnh nums.reverse() chỉ lật ngược thứ tự đang có -> [1, 10, 3, 8].",
              "Bước 2: Lệnh nums.sort(reverse=True) mới thực sự sắp xếp giá trị giảm dần -> [10, 8, 3, 1]."
            ]
          },
          {
            title: "Bẫy tham chiếu b = a so với bản sao c = a.copy()",
            language: "python",
            code: `a = [1, 2, 3]\nb = a\nc = a[:]\nb.append(4)\nc.append(99)\nprint("a =", a)\nprint("c =", c)`,
            predictionPrompt: "Danh sách a có bị dính số 4 hay số 99 không?",
            expectedOutput: `a = [1, 2, 3, 4]\nc = [1, 2, 3, 99]`,
            stepByStep: [
              "Bước 1: b = a chỉ gắn thêm nhãn tên b vào cùng danh sách với a.",
              "Bước 2: c = a[:] cắt toàn bộ phần tử để tạo một danh sách độc lập mới.",
              "Bước 3: b.append(4) sửa trực tiếp vào danh sách chung của a và b -> a trở thành [1, 2, 3, 4].",
              "Bước 4: c.append(99) chỉ tác động lên bản sao c -> c là [1, 2, 3, 99], a không bị ảnh hưởng."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Gán kết quả của .sort() vào biến: nums = nums.sort()",
            wrongCode: `nums = [5, 2, 9]\nnums = nums.sort()\nprint(nums)  # In ra None, mất sạch dữ liệu!`,
            rightCode: `nums = [5, 2, 9]\nnums.sort()\nprint(nums)  # [2, 5, 9]`,
            why: "nums.sort() sắp xếp tại chỗ (in-place) và trả về giá trị None. Gán ngược lại vào nums sẽ ghi đè danh sách bằng None."
          },
          {
            mistake: "Dùng list2 = list1 khi cần sao chép độc lập",
            wrongCode: `backup = scores\nscores.clear()\n# backup cũng bị xóa trắng thành []!`,
            rightCode: `backup = scores.copy() # Hoặc list(scores) hoặc scores[:]\nscores.clear()\n# backup vẫn an toàn`,
            why: "Phép gán = chỉ sao chép tham chiếu tới cùng một đối tượng list trong bộ nhớ."
          },
          {
            mistake: "Tưởng reverse() sắp xếp giảm dần",
            wrongCode: `data = [4, 9, 2]\ndata.reverse() # Ra [2, 9, 4], KHÔNG phải [9, 4, 2]!`,
            rightCode: `data = [4, 9, 2]\ndata.sort(reverse=True) # [9, 4, 2]`,
            why: "reverse() chỉ đảo ngược vị trí đầu-cuối; muốn sắp xếp giảm dần phải dùng sort(reverse=True)."
          }
        ],
        miniExercises: [
          {
            id: "lec8-t5-ex1",
            type: "mcq",
            question: "Đoạn chương trình sau in ra gì?",
            code: `x = [1, 2]\ny = x\nz = x.copy()\ny.append(3)\nz.append(4)\nprint(len(x), len(z))`,
            options: [
              "2 3",
              "3 3",
              "4 3",
              "3 4"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: `y = x` cùng trỏ tới một list, còn `z = x.copy()` tạo bản sao riêng tại thời điểm `x` đang là `[1, 2]`.",
              "Gợi ý 2: `y.append(3)` làm `x` thành `[1, 2, 3]`, còn `z.append(4)` làm `z` thành `[1, 2, 4]`."
            ],
            explanation: "`x` và `y` là cùng một đối tượng nên sau `y.append(3)`, `x` là `[1, 2, 3]` (`len(x) = 3`). `z` là bản sao độc lập `[1, 2]` thêm `4` thành `[1, 2, 4]` (`len(z) = 3`). Kết quả: `3 3`."
          },
          {
            id: "lec8-t5-ex2",
            type: "fill",
            question: "Cho `a = [3, 1, 4]`. Giá trị được in ra của lệnh `print(a.sort())` là gì?",
            code: `a = [3, 1, 4]\nprint(a.sort())`,
            acceptedAnswers: ["None"],
            hints: [
              "Gợi ý 1: Hãy cẩn thận! Đề bài in trực tiếp giá trị trả về của lời gọi `a.sort()`, không phải `print(a)` sau khi sort.",
              "Gợi ý 2: Các phương thức sửa đổi list tại chỗ như `sort()` và `reverse()` luôn trả về đối tượng đặc biệt nào?"
            ],
            explanation: "`a.sort()` sắp xếp danh sách `a` thành `[1, 3, 4]` tại chỗ nhưng bản thân hàm `sort()` trả về `None`. Do đó `print(a.sort())` in ra `None`."
          }
        ]
      },
      {
        id: "lec8-t6",
        title: "6. Câu lệnh Điều kiện: if, elif, else, Toán tử 3 ngôi & if lồng nhau",
        theoryHtml: `
          <h4>6.1. Cơ chế chuỗi <code>if - elif - else</code> (Quy tắc Nhánh Đúng Đầu Tiên)</h4>
          <p>Python kiểm tra các điều kiện theo thứ tự <strong>từ trên xuống dưới</strong>:</p>
          <ul>
            <li>Ngay khi gặp <strong>điều kiện đầu tiên đúng (<code>True</code>)</strong>, Python thực thi khối lệnh thụt lề tương ứng và <strong>bỏ qua toàn bộ các nhánh <code>elif</code> / <code>else</code> phía dưới</strong> (dù các nhánh dưới cũng có điều kiện đúng!).</li>
            <li><code>else</code> không có điều kiện đi kèm, phải nằm <strong>cuối cùng</strong> (không được viết <code>elif</code> sau <code>else</code>) và đóng vai trò nhánh dự phòng (fallback) khi mọi điều kiện trên đều <code>False</code>.</li>
            <li>Mọi câu lệnh trong cùng một khối phải có <strong>cùng mức thụt lề (indentation)</strong>.</li>
          </ul>
          <h4>6.2. Viết rút gọn trên 1 dòng (Shorthand &amp; Conditional Expression)</h4>
          <ul>
            <li><strong>Shorthand <code>if</code></strong>: <code>if a &gt; b: print("a lon hon b")</code> (vẫn bắt buộc có dấu hai chấm <code>:</code>).</li>
            <li><strong>Biểu thức điều kiện 1 dòng (Ternary operator)</strong>:
              <pre><code>result = "Pass" if mark &gt;= 50 else "Fail"</code></pre>
              Cú pháp chuẩn: <code>gia_tri_neu_dung if dieu_kien else gia_tri_neu_sai</code> (không có dấu <code>:</code>!).</li>
          </ul>
          <h4>6.3. <code>if</code> lồng nhau (Nested <code>if</code>) vs Toán tử <code>and</code></h4>
          <p><code>if</code> bên trong chỉ được xét khi <code>if</code> bên ngoài đã <code>True</code>. Khi cả hai điều kiện đơn giản và ngang hàng, có thể rút gọn bằng <code>and</code>; nhưng khi cần thông báo lỗi riêng cho từng tầng kiểm tra (ví dụ kiểm tra <code>age &gt;= 18</code> rồi mới kiểm tra <code>has_license</code> để in thông báo khác nhau), <code>nested if</code> rõ ràng hơn hẳn.</p>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Đề thi rất thích bẫy chuỗi `if ... if ...` so với `if ... elif ...`! Nếu viết 2 chữ `if` rời nhau, CẢ HAI khối đều có thể chạy; còn nếu viết `if ... elif ...`, tối đa CHỈ MỘT nhánh đầu tiên thỏa mãn được chạy!",
        examples: [
          {
            title: "So sánh chuỗi if - elif - else với nhiều lệnh if độc lập",
            language: "python",
            code: `score = 85\nif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\n\nif score >= 80:\n    print("High")\nif score >= 70:\n    print("Pass")`,
            predictionPrompt: "Đếm chính xác có bao nhiêu dòng được in ra khi score = 85!",
            expectedOutput: `B\nHigh\nPass`,
            stepByStep: [
              "Bước 1: Ở cụm đầu (if/elif): score >= 80 là True -> in 'B', sau đó NHẢY QUA nhánh elif score >= 70.",
              "Bước 2: Ở cụm hai (2 lệnh if độc lập): lệnh if thứ nhất score >= 80 là True -> in 'High'.",
              "Bước 3: Lệnh if thứ hai không phải elif nên được xét độc lập: 85 >= 70 cũng True -> in thêm 'Pass'."
            ]
          },
          {
            title: "Trace Nested if 3 tầng kết hợp else (Trang 22 Lecture 8)",
            language: "python",
            code: `score = 92\nextra_credit = 0\n\nif score >= 90:\n    if extra_credit > 0:\n        print("A+ grade")\n    else:\n        print("A grade")\nelif score >= 80:\n    print("B grade")\nelse:\n    print("C grade or below")`,
            predictionPrompt: "Chú ý mức thụt lề của từng chữ else: chương trình in ra hạng điểm nào?",
            expectedOutput: `A grade`,
            stepByStep: [
              "Bước 1: Xét if ngoài: score >= 90 (92 >= 90) -> True, đi vào bên trong khối if đầu.",
              "Bước 2: Xét if trong: extra_credit > 0 (0 > 0) -> False.",
              "Bước 3: Chạy else cùng cột thụt lề với if trong -> in 'A grade'.",
              "Bước 4: Thoát khỏi toàn bộ cụm if/elif/else ngoài."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Sắp xếp thứ tự điều kiện từ dễ đến khó trong chuỗi if - elif",
            wrongCode: `mark = 85\nif mark >= 50:\n    print("Pass")      # Bị bắt ngay ở đây!\nelif mark >= 80:\n    print("Very good") # Không bao giờ tới lượt chạy!`,
            rightCode: `mark = 85\nif mark >= 80:\n    print("Very good")\nelif mark >= 50:\n    print("Pass")`,
            why: "Vì chỉ nhánh đúng đầu tiên chạy, điều kiện chặt hơn (>= 80) phải đặt TRƯỚC điều kiện rộng hơn (>= 50)."
          },
          {
            mistake: "Thêm điều kiện sau từ khóa else hoặc đặt elif sau else",
            wrongCode: `if x > 0:\n    print("Pos")\nelse x <= 0:  # SyntaxError!`,
            rightCode: `if x > 0:\n    print("Pos")\nelse:\n    print("Non-positive")`,
            why: "Từ khóa else bắt mọi trường hợp còn lại nên tuyệt đối không đi kèm biểu thức điều kiện; chỉ if và elif mới có điều kiện."
          },
          {
            mistake: "Thụt lề lệch nhau giữa các dòng trong cùng một khối if",
            wrongCode: `if age >= 18:\n  print("Adult")\n    print("Can vote") # IndentationError!`,
            rightCode: `if age >= 18:\n    print("Adult")\n    print("Can vote")`,
            why: "Python cho phép chọn số dấu cách (thường là 4), nhưng mọi câu lệnh trong cùng một khối bắt buộc phải thẳng cột."
          }
        ],
        miniExercises: [
          {
            id: "lec8-t6-ex1",
            type: "mcq",
            question: "Với `mark = 76`, đoạn code sau in ra gì?",
            code: `mark = 76\nstatus = "Distinction" if mark >= 80 else "Pass" if mark >= 50 else "Fail"\nprint(status)`,
            options: [
              "Distinction",
              "Pass",
              "Fail",
              "SyntaxError"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Đây là biểu thức điều kiện 1 dòng nối tiếp hợp lệ trong Python.",
              "Gợi ý 2: `mark >= 80` là `False`, nên Python xét phần sau `else` đầu tiên: `\"Pass\" if mark >= 50 else \"Fail\"`."
            ],
            explanation: "Do `76 >= 80` là `False`, Python chuyển sang nhánh `else` thứ nhất và kiểm tra `76 >= 50` (`True`), trả về `\"Pass\"`."
          },
          {
            id: "lec8-t6-ex2",
            type: "fill",
            question: "Đoạn code dưới đây in ra chính xác chuỗi nào?",
            code: `temp = 25\nif temp > 10:\n    print("Cool")\nelif temp > 20:\n    print("Warm")`,
            acceptedAnswers: ["Cool"],
            hints: [
              "Gợi ý 1: Nhớ quy tắc kiểm tra từ trên xuống dưới của `if - elif`.",
              "Gợi ý 2: Điều kiện đầu tiên `25 > 10` đã là `True` ngay lập tức!"
            ],
            explanation: "Mặc dù `25 > 20` cũng đúng, nhưng điều kiện đứng trước `temp > 10` đã `True` nên Python in `Cool` và bỏ qua nhánh `elif`."
          }
        ]
      },
      {
        id: "lec8-t7",
        title: "7. Vòng lặp while & Điều khiển luồng (break, continue, while ... else)",
        theoryHtml: `
          <h4>7.1. Cấu trúc vòng lặp <code>while</code></h4>
          <p>Vòng lặp <code>while</code> lặp lại khối lệnh chừng nào điều kiện còn là <code>True</code>. Một vòng <code>while</code> an toàn luôn cần đủ 3 thành phần: (1) <strong>Khởi tạo biến lặp</strong> trước vòng lặp, (2) <strong>Điều kiện dừng</strong>, và (3) <strong>Cập nhật biến lặp</strong> bên trong thân vòng lặp để tránh vòng lặp vô hạn (infinite loop).</p>
          <h4>7.2. Bộ ba điều khiển <code>break</code>, <code>continue</code> và <code>else</code> trên vòng lặp</h4>
          <table>
            <thead>
              <tr>
                <th>Câu lệnh</th>
                <th>Tác dụng chính xác</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>break</code></td><td>Thoát <strong>ngay lập tức</strong> khỏi vòng lặp gần nhất chứa nó (bất kể điều kiện lặp vẫn còn <code>True</code>).</td></tr>
              <tr><td><code>continue</code></td><td>Bỏ qua các câu lệnh còn lại của <strong>lượt lặp hiện tại</strong> và quay lên kiểm tra điều kiện cho lượt tiếp theo.</td></tr>
              <tr><td><code>else:</code> (của vòng lặp)</td><td>Chạy đúng 1 lần khi vòng lặp kết thúc bình thường (điều kiện thành <code>False</code>). <strong>KHÔNG chạy nếu vòng lặp bị dừng bởi <code>break</code>!</strong></td></tr>
            </tbody>
          </table>
          <p><strong>Chú ý vị trí <code>print()</code> so với <code>break</code> / <code>continue</code></strong>: Đặt <code>break</code> trước <code>print(i)</code> sẽ không in giá trị tại điểm dừng; đặt <code>break</code> sau <code>print(i)</code> vẫn in giá trị đó rồi mới thoát.</p>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Khi dùng `continue` trong vòng `while`, biến đếm `n += 1` PHẢI nằm TRƯỚC `if ...: continue`. Nếu đặt `n += 1` ở dưới `continue`, khi gặp `continue` chương trình nhảy vọt lên đầu mà không tăng `n`, gây treo vòng lặp vô hạn ngay!",
        examples: [
          {
            title: "Trace vòng lặp while có continue (Trang 20 Study Guide)",
            language: "python",
            code: `n = 0\nwhile n < 5:\n    n += 1\n    if n == 3:\n        continue\n    print(n)`,
            predictionPrompt: "Liệt kê các số được in ra và giá trị cuối cùng của n khi vòng lặp dừng.",
            expectedOutput: `1\n2\n4\n5`,
            stepByStep: [
              "Lượt 1: n=0 < 5 -> n tăng lên 1 -> 1 != 3 -> in 1.",
              "Lượt 2: n=1 < 5 -> n tăng lên 2 -> 2 != 3 -> in 2.",
              "Lượt 3: n=2 < 5 -> n tăng lên 3 -> n == 3 khớp! continue bỏ qua lệnh print(n) và quay lên đầu.",
              "Lượt 4: n=3 < 5 -> n tăng lên 4 -> in 4.",
              "Lượt 5: n=4 < 5 -> n tăng lên 5 -> in 5. Lượt kế: 5 < 5 là False -> kết thúc."
            ]
          },
          {
            title: "Sự khác biệt khi while gặp break đối với khối else",
            language: "python",
            code: `i = 1\nwhile i < 5:\n    if i == 3:\n        break\n    print(i)\n    i += 1\nelse:\n    print("Done")`,
            predictionPrompt: "Chữ 'Done' có được in ra không?",
            expectedOutput: `1\n2`,
            stepByStep: [
              "Lượt 1: i=1 < 5, 1 != 3 -> in 1, i thành 2.",
              "Lượt 2: i=2 < 5, 2 != 3 -> in 2, i thành 3.",
              "Lượt 3: i=3 < 5, gặp i == 3 -> thực thi break, thoát vòng lặp ngay trước lệnh print(3).",
              "Do vòng lặp bị ngắt bởi break (không kết thúc tự nhiên), khối else bị BỎ QUA hoàn toàn -> không in 'Done'."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Đặt lệnh tăng biến đếm phía dưới continue trong while",
            wrongCode: `i = 1\nwhile i < 5:\n    if i == 3:\n        continue  # Treo vô hạn tại i = 3!\n    print(i)\n    i += 1`,
            rightCode: `i = 0\nwhile i < 5:\n    i += 1\n    if i == 3:\n        continue\n    print(i)`,
            why: "Khi i == 3, lệnh continue bỏ qua dòng i += 1 bên dưới nên i mãi mãi bằng 3 ở mọi lượt kế tiếp."
          },
          {
            mistake: "Tưởng khối else của vòng lặp luôn luôn chạy giống finally",
            wrongCode: `# Nghĩ rằng cứ hết vòng lặp (kể cả do break) thì else đều chạy`,
            rightCode: `# Nhớ: else của while/for nghĩa là \"nếu KHÔNG gặp break\"`,
            why: "Trong Python, else gắn với while/for chỉ chạy khi vòng lặp đi hết điều kiện/phần tử mà không bị break cắt ngang."
          },
          {
            mistake: "Sai lệch 1 lượt (Off-by-one) giữa < và <=",
            wrongCode: `count = 1\nwhile count < 3: # Chỉ chạy với 1, 2 (2 lần), thiếu 3!\n    print(count)\n    count += 1`,
            rightCode: `count = 1\nwhile count <= 3: # Chạy với 1, 2, 3 (đủ 3 lần)\n    print(count)\n    count += 1`,
            why: "Khi bắt đầu từ 1, điều kiện count < 3 dừng ngay khi count vừa lên 3."
          }
        ],
        miniExercises: [
          {
            id: "lec8-t7-ex1",
            type: "mcq",
            question: "Đoạn chương trình sau in ra các giá trị nào?",
            code: `i = 1\nwhile i < 6:\n    print(i, end=" ")\n    if i == 3:\n        break\n    i += 1`,
            options: [
              "1 2",
              "1 2 3",
              "1 2 4 5",
              "1 2 3 4 5"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Quan sát kỹ thứ tự dòng: `print(i, ...)` nằm TRƯỚC hay SAU `if i == 3: break`?",
              "Gợi ý 2: Khi `i = 3`, chương trình in `3` ra trước rồi mới kiểm tra `if i == 3:` và `break`."
            ],
            explanation: "Vì `print(i, end=\" \")` đặt phía trên `if i == 3: break`, khi `i` bằng `3`, số `3` vẫn được in ra trước khi `break` thoát khỏi vòng lặp. Kết quả: `1 2 3`."
          },
          {
            id: "lec8-t7-ex2",
            type: "fill",
            question: "Sau khi đoạn code sau chạy xong, tổng `total` được in ra bằng bao nhiêu?",
            code: `i = 0\ntotal = 0\nwhile i < 4:\n    i += 1\n    if i % 2 == 0:\n        continue\n    total += i\nprint(total)`,
            acceptedAnswers: ["4"],
            hints: [
              "Gợi ý 1: Lập bảng vết với `i` lần lượt tăng lên 1, 2, 3, 4.",
              "Gợi ý 2: Khi `i` chẵn (`2`, `4`), `continue` bỏ qua dòng cộng `total += i`; vậy chỉ các số lẻ nào được cộng?"
            ],
            explanation: "`i` nhận các giá trị 1, 2, 3, 4. Khi `i = 2` và `i = 4`, `i % 2 == 0` đúng nên bị `continue` bỏ qua. Chỉ `i = 1` và `i = 3` được cộng vào `total`: `1 + 3 = 4`."
          }
        ]
      },
      {
        id: "lec8-t8",
        title: "8. Vòng lặp for, Vòng lặp lồng nhau, pass & Quy trình 5 bước Trace Code",
        theoryHtml: `
          <h4>8.1. Vòng lặp <code>for</code> trên Chuỗi, Danh sách và <code>range()</code></h4>
          <p>Khác với <code>while</code>, vòng lặp <code>for</code> lấy lần lượt từng phần tử từ một đối tượng khả lặp (<code>list</code>, <code>tuple</code>, <code>str</code>, <code>set</code>, <code>dict</code>, <code>range</code>) mà không cần khởi tạo biến chỉ số thủ công:</p>
          <ul>
            <li>Duyệt trực tiếp giá trị: <code>for fruit in fruits:</code> (gọn nhất khi chỉ cần giá trị).</li>
            <li>Duyệt qua chỉ số vị trí: <code>for i in range(len(fruits)):</code> (dùng khi cần biết hoặc cập nhật theo vị trí <code>i</code>).</li>
            <li>Duyệt từng ký tự chuỗi: <code>for ch in "CAT":</code> lần lượt lấy <code>'C'</code>, <code>'A'</code>, <code>'T'</code>.</li>
          </ul>
          <h4>8.2. Vòng lặp lồng nhau (Nested Loops) &amp; Câu lệnh <code>pass</code></h4>
          <ul>
            <li><strong>Nested loops</strong>: Với <em>mỗi 1 lượt</em> của vòng lặp ngoài (outer loop), vòng lặp trong (inner loop) phải <strong>chạy trọn vẹn tất cả các lượt của nó</strong>. Ví dụ ngoài chạy 2 lượt, trong chạy 3 lượt &rarr; thân trong chạy <code>2 &times; 3 = 6</code> lần.</li>
            <li><strong>Câu lệnh <code>pass</code></strong>: Cú pháp Python không cho phép thân vòng lặp, <code>if</code> hay hàm để trống rỗng. <code>pass</code> là lệnh giữ chỗ (placeholder) không làm gì cả để tránh <code>IndentationError</code> khi chưa viết logic.</li>
            <li><strong>List Comprehension (Nhận diện trong Lecture 8)</strong>: Cú pháp rút gọn <code>[bieu_thuc for x in iterable]</code>, nhưng lưu ý trong bài nộp Checkpoint Colab nếu đề cấm list comprehension thì phải viết vòng <code>for</code> chuẩn!</li>
          </ul>
          <h4>8.3. Quy trình 5 bước Trace Code chuẩn phòng thi (Trang 2 &amp; 31 Study Guide)</h4>
          <ol>
            <li><strong>Xác định dữ liệu</strong>: Liệt kê các biến đang có, kiểu dữ liệu và giá trị khởi tạo.</li>
            <li><strong>Đọc từ trên xuống dưới</strong>: Bám sát luồng điều khiển khi gặp <code>if</code> hoặc vòng lặp.</li>
            <li><strong>Ghi nhận mọi phép gán mới</strong>: Kẻ bảng vết (Trace Table) gồm cột <em>Lượt/Dòng</em>, <em>Giá trị từng biến</em>, và <em>Output</em>.</li>
            <li><strong>Canh chuẩn cột thụt lề (Indentation)</strong>: Xác định rõ lệnh nào nằm <em>trong</em> vòng lặp (chạy nhiều lần) và lệnh nào nằm <em>ngoài</em> vòng lặp (chỉ chạy 1 lần sau khi lặp xong!).</li>
            <li><strong>Kiểm tra biên (Boundaries)</strong>: Index tính từ <code>0</code>; giá trị <code>stop</code> trong <code>range()</code> và <code>slice</code> luôn bị loại trừ.</li>
          </ol>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Bẫy thụt lề hay gặp nhất trong bài Trace vòng `for`: hãy nhìn kỹ chữ `print(total)` thẳng cột với chữ `for` (chỉ in 1 dòng kết quả cuối cùng) hay thụt vào trong `for` (in ở từng bước cộng dồn)!",
        examples: [
          {
            title: "Trace vòng lặp lồng nhau và for ... else",
            language: "python",
            code: `pairs = []\nfor row in range(2):\n    for col in range(3):\n        if col == 2:\n            break\n        pairs.append((row, col))\nprint(len(pairs), pairs)`,
            predictionPrompt: "Lệnh break bên trong thoát vòng lặp col hay thoát luôn cả vòng lặp row?",
            expectedOutput: `4 [(0, 0), (0, 1), (1, 0), (1, 1)]`,
            stepByStep: [
              "Bước 1: break chỉ thoát khỏi vòng lặp GẦN NHẤT chứa nó (tức vòng lặp trong `for col`).",
              "Bước 2: Khi row = 0: col = 0 -> thêm (0,0); col = 1 -> thêm (0,1); col = 2 -> break vòng col.",
              "Bước 3: Vòng ngoài sang row = 1: vòng col chạy lại từ đầu! col = 0 -> thêm (1,0); col = 1 -> thêm (1,1); col = 2 -> break vòng col.",
              "Bước 4: Kết thúc, pairs có 4 cặp: [(0, 0), (0, 1), (1, 0), (1, 1)]."
            ]
          },
          {
            title: "So sánh thụt lề print(total) trong và ngoài vòng for",
            language: "python",
            code: `total = 0\nfor n in range(1, 4):\n    total += n\nprint(total)`,
            predictionPrompt: "Chương trình in ra mấy dòng và giá trị là bao nhiêu?",
            expectedOutput: `6`,
            stepByStep: [
              "Bước 1: range(1, 4) sinh ra các số 1, 2, 3 (loại trừ 4).",
              "Bước 2: Lượt n=1 -> total = 1; lượt n=2 -> total = 3; lượt n=3 -> total = 6.",
              "Bước 3: Dòng print(total) thẳng cột với chữ for (nằm NGOÀI vòng lặp) nên chỉ in 1 lần duy nhất số 6."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Tưởng break trong vòng lặp trong sẽ thoát toàn bộ các vòng lặp bên ngoài",
            wrongCode: `# Tưởng rằng gặp break ở vòng col thì vòng row cũng dừng ngay`,
            rightCode: `# break chỉ thoát vòng lặp gần nhất (inner loop); outer loop vẫn sang lượt kế tiếp`,
            why: "Theo chuẩn Python, break chỉ kết thúc vòng lặp trực tiếp bao quanh nó."
          },
          {
            mistake: "Nhầm lẫn giữa pass và continue",
            wrongCode: `for n in [1, 2, 3]:\n    if n == 2:\n        pass\n    print(n) # Vẫn in cả 1, 2, 3!`,
            rightCode: `for n in [1, 2, 3]:\n    if n == 2:\n        continue\n    print(n) # Chỉ in 1, 3 (bỏ qua 2)`,
            why: "pass hoàn toàn KHÔNG làm gì cả nên dòng print(n) ngay sau khối if vẫn chạy bình thường; muốn bỏ qua phần còn lại của lượt lặp phải dùng continue."
          },
          {
            mistake: "Để trống thân vòng lặp mà quên viết pass",
            wrongCode: `for x in range(3):\n# TODO: viết code sau -> Lỗi IndentationError!`,
            rightCode: `for x in range(3):\n    pass # Hợp lệ`,
            why: "Bình luận # bị Python bỏ qua nên khối lệnh sau dấu : bị coi là rỗng, gây lỗi cú pháp thụt lề."
          }
        ],
        miniExercises: [
          {
            id: "lec8-t8-ex1",
            type: "mcq",
            question: "Đoạn code sau đây sẽ in ra bao nhiêu dòng output?",
            code: `for x in ["A", "B"]:\n    for y in [1, 2, 3]:\n        if y == 2:\n            continue\n        print(x, y)\nelse:\n    print("End")`,
            options: [
              "4 dòng",
              "5 dòng",
              "6 dòng",
              "7 dòng"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Với mỗi `x` (2 giá trị), `y` chạy qua `[1, 2, 3]` nhưng bỏ qua `y == 2` nên in 2 dòng mỗi lượt `x`.",
              "Gợi ý 2: Đừng quên khối `else:` gắn với vòng `for x` ngoài cùng — vòng ngoài có bị `break` không?"
            ],
            explanation: "Với `x=\"A\"` in 2 dòng (`A 1`, `A 3`); với `x=\"B\"` in 2 dòng (`B 1`, `B 3`) -> 4 dòng. Sau đó vòng `for x` kết thúc bình thường (không có `break`) nên khối `else:` chạy thêm 1 dòng `End` -> tổng cộng **5 dòng**."
          },
          {
            id: "lec8-t8-ex2",
            type: "fill",
            question: "Kết quả in ra màn hình của đoạn chương trình sau là số mấy?",
            code: `nums = [4, 7, 2, 9]\ncount = 0\nfor x in nums:\n    if x > 5:\n        pass\n    count += 1\nprint(count)`,
            acceptedAnswers: ["4"],
            hints: [
              "Gợi ý 1: Nhớ lại tác dụng thực sự của lệnh `pass`!",
              "Gợi ý 2: `pass` không bỏ qua lượt lặp như `continue`, nên `count += 1` chạy ở mọi phần tử của `nums`."
            ],
            explanation: "Lệnh `pass` không làm gì cả và không nhảy qua lượt lặp. Vì vậy với cả 4 phần tử trong `nums`, dòng `count += 1` đều thực thi, kết quả in ra `4`."
          }
        ]
      }
    ]
  },
  {
    id: "lec9",
    number: 9,
    title: "Lecture 9: Range, Functions, Math, NumPy, and Matplotlib",
    viTitle: "Bài 9: Range, Hàm, Toán học, NumPy & Trực quan hóa Matplotlib",
    summary: "Tổ chức chương trình chuyên nghiệp và xử lý dữ liệu khoa học: quy tắc Google Colab, dãy số bất biến range(), hàm tái sử dụng (def/return), thư viện math, mảng nhiều chiều NumPy ndarray và các biểu đồ chuẩn trong Matplotlib.",
    examWeight: "25%",
    checklist: [
      "Viết và dự đoán chính xác range() với 1, 2 hoặc 3 đối số (cả step dương và âm), giải thích tại sao stop bị loại trừ.",
      "Phân biệt rõ tham số (parameter) với đối số (argument), đối số vị trí / từ khóa / mặc định, và return khác print() ở điểm nào.",
      "Sử dụng đúng các hàm tích hợp min(), max(), abs(), pow() và các hàm/hằng cần import math: sqrt(), ceil(), floor(), pi.",
      "Nhận diện mảng 0-D, 1-D, 2-D, 3-D qua .ndim, giải thích vì sao NumPy nhanh hơn list (locality of reference) và truy cập phần tử arr[r, c] / arr[d, r, c].",
      "Phân biệt rạch ròi concatenate (axis=0/1), stack, hstack, vstack và dstack cả về số chiều lẫn hình dạng kết quả.",
      "Chọn đúng loại biểu đồ Matplotlib (plot, scatter, bar/barh, hist, pie), giải mã chuỗi fmt 'o:r' và dùng đúng subplot(rows, cols, index) đánh số từ 1."
    ],
    topics: [
      {
        id: "lec9-t1",
        title: "1. Google Colaboratory, Trạng thái Runtime & Quy tắc Checkpoint (ID A–E)",
        theoryHtml: `
          <h4>1.1. Cơ chế hoạt động của Google Colab (Notebook Cells)</h4>
          <p><strong>Google Colaboratory (Colab)</strong> là môi trường Jupyter Notebook chạy trực tiếp trên trình duyệt (không cần cài đặt, miễn phí, chia sẻ dễ dàng). Tài liệu được chia thành các ô văn bản và <strong>ô mã lệnh (code cells)</strong>:</p>
          <ul>
            <li>Khi bạn chạy một ô code, các biến và hàm được tạo ra <strong>vẫn tồn tại trong bộ nhớ cho các ô chạy sau</strong> — miễn là phiên làm việc (runtime) chưa bị khởi động lại (reset/disconnect).</li>
            <li><strong>Hệ quả quan trọng</strong>: Thứ tự kết quả phụ thuộc vào <em>thứ tự bạn bấm chạy ô</em>, không chỉ thứ tự từ trên xuống trên màn hình!</li>
          </ul>
          <h4>1.2. Quy tắc nộp bài Checkpoint thực hành trên lớp</h4>
          <p>Trong notebook Lecture 8 &amp; Lecture 9 của học phần ICT1.001, sinh viên cần nắm quy tắc kiểm tra chuyên cần (Checkpoint rules):</p>
          <ul>
            <li><strong>Rule 1 (Khai báo chữ số Mã sinh viên)</strong>: Ngay ở ô đầu tiên, khai báo 5 chữ số cuối của Student ID thành các biến số nguyên <code>A, B, C, D, E</code> (ví dụ ID <code>2674319</code> &rarr; <code>A = 7, B = 4, C = 3, D = 1, E = 9</code>).</li>
            <li><strong>Rule 2 (Giới hạn cú pháp theo yêu cầu bài nộp)</strong>: Một số bài Checkpoint kiểm tra tư duy vòng lặp cơ bản sẽ yêu cầu <em>chỉ dùng cú pháp đã học tới Lecture 8</em> (không dùng <code>def</code>, không dùng list comprehension, không <code>import</code>). Trong đề thi cuối kỳ (Final Exam), bạn được dùng đầy đủ kiến thức toàn khóa trừ khi câu hỏi ghi rõ ràng buộc riêng!</li>
          </ul>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Khi làm bài trên Colab hoặc đọc đề cho nhiều ô code liên tiếp, hãy nhớ biến ở ô 1 vẫn sống sang ô 2! Nhưng nếu bạn mở lại notebook sau khi Runtime Reset mà bấm chạy thẳng ô 2 thì sẽ dính lỗi `NameError` ngay vì ô 1 chưa được chạy lại!",
        examples: [
          {
            title: "Trạng thái biến lưu giữ qua nhiều Cell trong Google Colab",
            language: "python",
            code: `# --- Cell 1 ---\nStudent_ID = 2674319\nA, B, C, D, E = 7, 4, 3, 1, 9\n\n# --- Cell 2 (chạy sau Cell 1) ---\nA = A + B\nprint("New A:", A, "| Sum C+D+E:", C + D + E)`,
            predictionPrompt: "Nếu chạy Cell 1 một lần rồi bấm chạy Cell 2 HAI lần liên tiếp, lần thứ hai Cell 2 in ra New A bằng bao nhiêu?",
            expectedOutput: `Lần 1 chạy Cell 2 -> New A: 11 | Sum C+D+E: 13\nLần 2 chạy Cell 2 -> New A: 15 | Sum C+D+E: 13`,
            stepByStep: [
              "Bước 1: Sau Cell 1, trong bộ nhớ runtime có A=7, B=4, C=3, D=1, E=9.",
              "Bước 2: Chạy Cell 2 lần 1: A = 7 + 4 = 11 -> in New A: 11.",
              "Bước 3: Chạy lại riêng Cell 2 lần 2 (không chạy lại Cell 1): A đang là 11 nên A = 11 + 4 = 15!"
            ]
          },
          {
            title: "Viết code tuân thủ quy tắc không dùng list comprehension khi đề yêu cầu",
            language: "python",
            code: `digits = [7, 4, 3, 1, 9]\nevens = []\nfor d in digits:\n    if d % 2 == 0:\n        evens.append(d)\nprint(evens)`,
            predictionPrompt: "Đoạn code trên lọc ra danh sách nào?",
            expectedOutput: `[4]`,
            stepByStep: [
              "Bước 1: Khởi tạo danh sách rỗng evens = [].",
              "Bước 2: Duyệt từng chữ số d trong digits; chỉ 4 chia hết cho 2 (4 % 2 == 0).",
              "Bước 3: Kết thúc vòng lặp, evens chứa [4]."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Khai báo các chữ số ID dưới dạng chuỗi thay vì số nguyên (int)",
            wrongCode: `A = "7"\nB = "4"\nprint(A + B) # Ra \"74\" (nối chuỗi) thay vì 11!`,
            rightCode: `A = 7\nB = 4\nprint(A + B) # 11 (cộng số nguyên)`,
            why: "Đặt số trong dấu nháy biến chúng thành kiểu str, làm phép + trở thành nối chuỗi thay vì tính toán số học."
          },
          {
            mistake: "Chạy ô bên dưới trước khi chạy ô khai báo biến/import thư viện ở trên",
            wrongCode: `# Chạy thẳng ô: arr = np.array([1, 2]) khi chưa chạy ô import numpy as np`,
            rightCode: `# Luôn chạy các ô theo thứ tự từ trên xuống (Run All) sau khi mở lại Colab`,
            why: "Sau khi runtime khởi động mới, bộ nhớ trống hoàn toàn nên gọi np sẽ báo NameError: name 'np' is not defined."
          },
          {
            mistake: "Dùng hàm cấm khi đề bài giới hạn rõ phạm vi cú pháp",
            wrongCode: `# Đề ghi \"Do not use custom functions or list comprehensions\" nhưng vẫn viết [x for x in a]`,
            rightCode: `# Đọc kỹ yêu cầu ràng buộc của câu tự luận (ví dụ: dùng vòng lặp for và range())`,
            why: "Trong các bài chấm tự động hoặc tự luận có ràng buộc công cụ, dùng sai cấu trúc yêu cầu sẽ mất điểm quy trình dù kết quả đúng."
          }
        ],
        miniExercises: [
          {
            id: "lec9-t1-ex1",
            type: "mcq",
            question: "Trong Google Colab, điều gì xảy ra với một biến toàn cục được tạo ở Cell 1 sau khi Cell 1 chạy xong?",
            code: "",
            options: [
              "Biến tự động bị xóa ngay khi Cell 1 kết thúc",
              "Biến vẫn tồn tại cho các Cell chạy sau miễn là runtime chưa bị reset",
              "Biến chỉ đọc được ở Cell 2 nhưng không thể gán lại giá trị mới",
              "Phải dùng từ khóa import để lấy biến từ Cell 1 sang Cell 2"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Tất cả các ô trong cùng một notebook Colab chia sẻ chung một tiến trình Python (runtime).",
              "Gợi ý 2: Khi nào runtime bị reset hoặc disconnect thì bộ nhớ mới mất."
            ],
            explanation: "Các ô trong cùng notebook dùng chung bộ nhớ runtime, nên biến tạo ở Cell 1 vẫn dùng được ở các Cell chạy sau cho tới khi runtime bị reset."
          },
          {
            id: "lec9-t1-ex2",
            type: "fill",
            question: "Nếu Cell 1 chạy `x = 10`, sau đó bạn bấm chạy Cell 2 có lệnh `x += 5` tổng cộng 2 lần rồi `print(x)`, số in ra là bao nhiêu?",
            code: `# Cell 1 (chạy 1 lần): x = 10\n# Cell 2 (chạy 2 lần): x += 5\nprint(x)`,
            acceptedAnswers: ["20"],
            hints: [
              "Gợi ý 1: Sau Cell 1, `x` là 10. Chạy Cell 2 lần thứ nhất làm `x` tăng lên bao nhiêu?",
              "Gợi ý 2: Lần chạy thứ hai của Cell 2 cộng tiếp 5 vào giá trị đang lưu trong bộ nhớ!"
            ],
            explanation: "Lần 1 chạy Cell 2: `x = 10 + 5 = 15`. Lần 2 chạy Cell 2: `x = 15 + 5 = 20`."
          }
        ]
      },
      {
        id: "lec9-t2",
        title: "2. Hàm range() Toàn tập (1, 2, 3 đối số, step âm, Slicing, in & len)",
        theoryHtml: `
          <h4>2.1. Ba dạng gọi <code>range()</code> &amp; Bản chất kiểu <code>range</code></h4>
          <p><code>range()</code> trả về một dãy số nguyên <strong>bất biến (immutable)</strong> thuộc kiểu dữ liệu riêng tên là <code>range</code>. Quy tắc số 1: <strong>giá trị <code>stop</code> luôn luôn KHÔNG được tính (excluded)!</strong></p>
          <table>
            <thead>
              <tr>
                <th>Cú pháp</th>
                <th>Ý nghĩa các đối số</th>
                <th>Ví dụ &rarr; <code>list(...)</code></th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>range(stop)</code></td><td><code>start = 0</code>, <code>step = 1</code>, dừng trước <code>stop</code></td><td><code>range(5)</code> &rarr; <code>[0, 1, 2, 3, 4]</code></td></tr>
              <tr><td><code>range(start, stop)</code></td><td>Từ <code>start</code>, <code>step = 1</code>, dừng trước <code>stop</code></td><td><code>range(2, 6)</code> &rarr; <code>[2, 3, 4, 5]</code></td></tr>
              <tr><td><code>range(start, stop, step)</code></td><td>Nhảy mỗi bước <code>step</code> (dương tiến, âm lùi)</td><td><code>range(2, 10, 2)</code> &rarr; <code>[2, 4, 6, 8]</code><br/><code>range(5, 0, -1)</code> &rarr; <code>[5, 4, 3, 2, 1]</code></td></tr>
            </tbody>
          </table>
          <p><strong>Lưu ý đặc biệt</strong>: <code>step = 0</code> không hợp lệ (gây lỗi <code>ValueError</code>). Nếu hướng của <code>step</code> ngược chiều đi từ <code>start</code> tới <code>stop</code> (ví dụ <code>range(5, 1)</code> hoặc <code>range(1, 5, -1)</code>), kết quả là dãy rỗng <code>[]</code> (không báo lỗi!).</p>
          <h4>2.2. Các phép toán trực tiếp trên đối tượng <code>range</code></h4>
          <ul>
            <li><strong>Hiển thị</strong>: <code>print(range(5))</code> chỉ in chữ <code>range(0, 5)</code>; muốn thấy từng số phải ép kiểu <code>print(list(range(5)))</code>.</li>
            <li><strong>Indexing &amp; Slicing</strong>: <code>r = range(10)</code> cho <code>r[2] == 2</code>, còn <strong>cắt lát <code>r[:3]</code> trả về một đối tượng <code>range(0, 3)</code> mới</strong> (không phải <code>list</code>!).</li>
            <li><strong>Kiểm tra phần tử &amp; Độ dài</strong>: Hỗ trợ <code>6 in range(0, 10, 2)</code> (<code>True</code>), <code>7 in range(0, 10, 2)</code> (<code>False</code>) và <code>len(range(0, 10, 2))</code> (<code>5</code>).</li>
          </ul>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Muốn in từ 1 đến 10 thì phải viết `range(1, 11)` chứ KHÔNG phải `range(1, 10)`! Và khi đếm ngược từ `n` về `1`, công thức chuẩn luôn là `range(n, 0, -1)` (dừng trước 0 tức là dừng ở 1)!",
        examples: [
          {
            title: "Đếm tiến, đếm lùi và bẫy điểm dừng stop",
            language: "python",
            code: `print(list(range(2, 9, 2)))\nprint(list(range(5, 0, -2)))\nprint(list(range(1, 5, -1)))`,
            predictionPrompt: "Dự đoán 3 danh sách được in ra (chú ý dòng thứ 3 khi step bị ngược chiều!).",
            expectedOutput: `[2, 4, 6, 8]\n[5, 3, 1]\n[]`,
            stepByStep: [
              "Bước 1: range(2, 9, 2) bắt đầu từ 2, cộng 2 liên tiếp nhưng nhỏ hơn 9 -> [2, 4, 6, 8].",
              "Bước 2: range(5, 0, -2) bắt đầu từ 5, trừ 2 liên tiếp nhưng lớn hơn 0 -> [5, 3, 1].",
              "Bước 3: range(1, 5, -1) bắt đầu ở 1 mà bước nhảy -1 đi lùi nên không thể tiến tới 5 -> trả về list rỗng []."
            ]
          },
          {
            title: "Thao tác in, len(), indexing và slicing trên đối tượng range",
            language: "python",
            code: `r = range(0, 10, 2)\nprint(6 in r, 7 in r)\nprint(len(r), r[-1])\nprint(r[:3])`,
            predictionPrompt: "Dòng cuối print(r[:3]) in ra [0, 2, 4] hay in ra đối tượng range?",
            expectedOutput: `True False\n5 8\nrange(0, 6, 2)`,
            stepByStep: [
              "Bước 1: r đại diện cho dãy 0, 2, 4, 6, 8 -> 6 có mặt (True), 7 không có mặt (False).",
              "Bước 2: Dãy có 5 phần tử (len = 5) và phần tử cuối r[-1] là 8.",
              "Bước 3: Slicing một range trả về một ĐỐI TƯỢNG range mới (range(0, 6, 2)), chỉ khi bọc list(r[:3]) mới ra [0, 2, 4]!"
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Viết range(1, 10) khi đề yêu cầu duyệt các số từ 1 đến 10",
            wrongCode: `for i in range(1, 10):\n    print(i) # Chỉ in 1..9, thiếu số 10!`,
            rightCode: `for i in range(1, 11):\n    print(i) # In đủ 1..10`,
            why: "Đối số stop luôn bị loại trừ, nên muốn lấy tới số N (tăng dần) phải truyền stop = N + 1."
          },
          {
            mistake: "Cố thay đổi phần tử của range hoặc truyền step = 0",
            wrongCode: `r = range(5)\nr[0] = 10          # TypeError: 'range' object does not support item assignment\nr2 = range(0, 5, 0) # ValueError: range() arg 3 must not be zero`,
            rightCode: `lst = list(range(5))\nlst[0] = 10`,
            why: "Đối tượng range là bất biến (immutable) và bước nhảy bằng 0 sẽ đứng yên mãi mãi nên bị cấm."
          },
          {
            mistake: "Quên step = -1 khi muốn đếm ngược từ lớn về nhỏ",
            wrongCode: `print(list(range(5, 0))) # Ra [] rỗng vì mặc định step = +1!`,
            rightCode: `print(list(range(5, 0, -1))) # [5, 4, 3, 2, 1]`,
            why: "Khi bỏ trống đối số thứ ba, Python luôn mặc định step = 1 (tăng dần)."
          }
        ],
        miniExercises: [
          {
            id: "lec9-t2-ex1",
            type: "mcq",
            question: "Lệnh `list(range(10, 2, -3))` tạo ra danh sách nào sau đây?",
            code: "",
            options: [
              "[10, 7, 4]",
              "[10, 7, 4, 1]",
              "[10, 7, 4, 2]",
              "[7, 4]"
            ],
            correctIndex: 0,
            hints: [
              "Gợi ý 1: Bắt đầu tại `10`, mỗi lần giảm đi `3`: `10 -> 7 -> 4 -> 1`.",
              "Gợi ý 2: Điểm dừng là `2` (đếm lùi nên chỉ giữ các số LỚN HƠN `2`)."
            ],
            explanation: "Bắt đầu ở `10`, trừ `3` được `7`, trừ `3` được `4`. Bước tiếp theo là `1` đã nhỏ hơn `stop = 2` nên dừng lại. Kết quả: `[10, 7, 4]`."
          },
          {
            id: "lec9-t2-ex2",
            type: "fill",
            question: "Giá trị của `len(range(3, 15, 3))` bằng bao nhiêu?",
            code: `r = range(3, 15, 3)\nprint(len(r))`,
            acceptedAnswers: ["4"],
            hints: [
              "Gợi ý 1: Liệt kê các số bắt đầu từ `3`, cộng thêm `3` mỗi bước: `3, 6, 9, 12, 15...`.",
              "Gợi ý 2: Nhớ rằng giá trị `stop = 15` KHÔNG được tính!"
            ],
            explanation: "`range(3, 15, 3)` gồm các số `3, 6, 9, 12` (dừng trước `15`), nên có tổng cộng `4` phần tử."
          }
        ]
      },
      {
        id: "lec9-t3",
        title: "3. Định nghĩa & Gọi Hàm (def, Parameters vs Arguments, Positional, Keyword & Default)",
        theoryHtml: `
          <h4>3.1. Cú pháp định nghĩa (<code>def</code>) và cơ chế gọi hàm</h4>
          <p>Hàm (function) là khối mã có tên dùng để tránh lặp lại code (ví dụ công thức đổi độ F sang độ C <code>(fahrenheit - 32) * 5 / 9</code>) và tổ chức chương trình mạch lạc:</p>
          <ul>
            <li>Khai báo bằng từ khóa <code>def ten_ham(tham_so):</code> và thân hàm bắt buộc thụt lề.</li>
            <li>Tên hàm tuân theo đúng quy tắc đặt tên biến (bắt đầu bằng chữ cái hoặc <code>_</code>, chỉ gồm chữ, số, <code>_</code>, phân biệt hoa-thường).</li>
            <li><strong>Hàm KHÔNG tự chạy khi khai báo</strong>; nó chỉ thực thi khi được gọi kèm dấu ngoặc tròn <code>ten_ham(...)</code>.</li>
          </ul>
          <h4>3.2. Phân biệt Parameter (Tham số) và Argument (Đối số)</h4>
          <ul>
            <li><strong>Parameter (Tham số hình thức)</strong>: Tên biến viết trong dấu ngoặc ở dòng định nghĩa <code>def greet(name):</code>.</li>
            <li><strong>Argument (Đối số thực sự)</strong>: Giá trị thực tế truyền vào khi gọi hàm <code>greet("Mai")</code>.</li>
            <li>Nếu hàm yêu cầu 2 tham số bắt buộc mà gọi thiếu hoặc thừa đối số, Python lập tức báo lỗi <strong><code>TypeError</code></strong>.</li>
          </ul>
          <h4>3.3. Ba cách truyền đối số: Positional, Keyword và Default</h4>
          <table>
            <thead>
              <tr>
                <th>Loại</th>
                <th>Ví dụ với <code>def describe(name, animal="cat"):</code></th>
                <th>Quy tắc cần nhớ</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Positional</strong> (Theo vị trí)</td><td><code>describe("An", "dog")</code></td><td>Khớp theo <strong>đúng thứ tự</strong> khai báo; đảo thứ tự sẽ làm sai nghĩa kết quả!</td></tr>
              <tr><td><strong>Keyword</strong> (Theo tên khóa)</td><td><code>describe(animal="bird", name="Lan")</code></td><td>Chỉ rõ <code>ten=gia_tri</code> nên <strong>được phép đảo thứ tự</strong> tùy ý.</td></tr>
              <tr><td><strong>Default</strong> (Giá trị mặc định)</td><td><code>describe("Mai")</code> &rarr; <code>animal</code> tự nhận <code>"cat"</code></td><td>Tham số có mặc định phải đặt <strong>SAU</strong> các tham số không có mặc định khi viết <code>def</code>.</td></tr>
            </tbody>
          </table>
          <p>Khi truyền một kiểu dữ liệu bất kỳ (như <code>list</code> hay <code>dict</code>) vào hàm, kiểu dữ liệu đó được giữ nguyên bên trong thân hàm.</p>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Cách nhớ cực nhanh Parameter vs Argument cho phần tự luận khái niệm (Part A): **P**arameter nằm ở **P**laceholder (chỗ giữ tên trong `def`), còn **A**rgument là **A**ctual value (giá trị thật truyền vào lúc gọi)!",
        examples: [
          {
            title: "Kết hợp Default, Positional và Keyword Arguments",
            language: "python",
            code: `def describe(name, animal="cat"):\n    print(name, "has a", animal)\n\ndescribe("Mai")\ndescribe("dog", "An")\ndescribe(animal="bird", name="Lan")`,
            predictionPrompt: "Chú ý dòng gọi thứ 2 describe(\"dog\", \"An\") — kết quả in ra có bị ngược không?",
            expectedOutput: `Mai has a cat\ndog has a An\nLan has a bird`,
            stepByStep: [
              "Bước 1: describe('Mai') thiếu đối số thứ 2 nên dùng mặc định animal='cat' -> 'Mai has a cat'.",
              "Bước 2: describe('dog', 'An') truyền theo vị trí nên name='dog', animal='An' -> in 'dog has a An' (minh họa rõ thứ tự vị trí quan trọng thế nào!).",
              "Bước 3: describe(animal='bird', name='Lan') dùng keyword nên dù viết ngược thứ tự vẫn gắn đúng name='Lan', animal='bird'."
            ]
          },
          {
            title: "Truyền một danh sách (list) vào hàm để xử lý",
            language: "python",
            code: `def count_passing(marks, threshold=50):\n    passed = 0\n    for m in marks:\n        if m >= threshold:\n            passed += 1\n    return passed\n\nscores = [45, 78, 50, 90]\nprint(count_passing(scores))\nprint(count_passing(scores, 80))`,
            predictionPrompt: "Hai lời gọi hàm lần lượt trả về số lượng bao nhiêu?",
            expectedOutput: `3\n1`,
            stepByStep: [
              "Bước 1: Lần gọi đầu dùng threshold mặc định = 50 -> các điểm >= 50 là 78, 50, 90 (3 điểm).",
              "Bước 2: Lần gọi hai ghi đè threshold = 80 -> chỉ có 90 >= 80 (1 điểm)."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Đặt tham số có giá trị mặc định đứng TRƯỚC tham số bắt buộc",
            wrongCode: `def greet(msg="Hello", name): # SyntaxError: non-default argument follows default argument\n    print(msg, name)`,
            rightCode: `def greet(name, msg="Hello"):\n    print(msg, name)`,
            why: "Python bắt buộc mọi tham số bắt buộc phải đứng trước các tham số có giá trị mặc định."
          },
          {
            mistake: "Truyền đối số vị trí (positional) đứng SAU đối số từ khóa (keyword) lúc gọi hàm",
            wrongCode: `describe(name="Mai", "dog") # SyntaxError: positional argument follows keyword argument`,
            rightCode: `describe("Mai", animal="dog")`,
            why: "Khi gọi hàm, tất cả đối số theo vị trí phải viết trước các đối số có dạng key=value."
          },
          {
            mistake: "Quên dấu ngoặc tròn () khi gọi hàm không có tham số",
            wrongCode: `def say_hi():\n    print("Hi!")\n\nsay_hi  # Không in ra gì cả!`,
            rightCode: `say_hi() # Phải có () mới thực thi thân hàm`,
            why: "Viết tên hàm không kèm () chỉ tham chiếu tới đối tượng hàm chứ không kích hoạt lời gọi."
          }
        ],
        miniExercises: [
          {
            id: "lec9-t3-ex1",
            type: "mcq",
            question: "Trong đoạn code `def calc(x, y=2): return x ** y` và lời gọi `calc(3)`, đâu là parameter và đâu là argument?",
            code: "",
            options: [
              "`3` là parameter; `x` và `y` là arguments",
              "`x` và `y` là parameters; `3` là argument",
              "`x` là argument; `y=2` là parameter duy nhất",
              "Cả `x`, `y` và `3` đều chỉ gọi là arguments"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Nhìn vào dòng `def calc(x, y=2):` — các biến khai báo trong ngoặc ở định nghĩa hàm gọi là gì?",
              "Gợi ý 2: Giá trị thực tế `3` được truyền vào lúc gọi `calc(3)` gọi là gì?"
            ],
            explanation: "`x` và `y` nằm trong phần định nghĩa hàm `def` nên là **parameters** (tham số); `3` là giá trị thực truyền vào khi gọi hàm nên là **argument** (đối số)."
          },
          {
            id: "lec9-t3-ex2",
            type: "mcq",
            question: "Kết quả của đoạn code dưới đây là gì?",
            code: `def Tag(label, bracket="["):\n    return bracket + label\n\nprint(Tag(bracket="<", label="p"), Tag("div"))`,
            options: [
              "<p [div",
              "p< [div",
              "SyntaxError",
              "TypeError"
            ],
            correctIndex: 0,
            hints: [
              "Gợi ý 1: Lời gọi đầu dùng keyword arguments nên thứ tự đảo ngược vẫn hợp lệ.",
              "Gợi ý 2: Lời gọi thứ hai bỏ qua `bracket` nên dùng giá trị mặc định `\"[\"`."
            ],
            explanation: "`Tag(bracket=\"<\", label=\"p\")` trả về `\"<p\"`; `Tag(\"div\")` dùng mặc định `bracket=\"[\"` trả về `\"[div\"`. Hai chuỗi cách nhau bởi dấu phẩy trong `print()` nên in ra `<p [div`."
          }
        ]
      },
      {
        id: "lec9-t4",
        title: "4. Giá trị Trả về: return vs print(), Mặc định None & Giải nén Tuple",
        theoryHtml: `
          <h4>4.1. Sự khác nhau cốt tử giữa <code>return</code> và <code>print()</code></h4>
          <table>
            <thead>
              <tr>
                <th>Tiêu chí</th>
                <th><code>print(x)</code></th>
                <th><code>return x</code></th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Mục đích</strong></td><td>Chỉ hiển thị văn bản ra màn hình cho con người đọc.</td><td>Gửi giá trị kết quả <strong>trả ngược về nơi đã gọi hàm</strong> để lưu vào biến hoặc tính toán tiếp.</td></tr>
              <tr><td><strong>Luồng chạy</strong></td><td>In xong hàm vẫn chạy tiếp các dòng dưới.</td><td><strong>Thoát khỏi hàm NGAY LẬP TỨC</strong>; mọi dòng code phía sau <code>return</code> trong khối đó đều bị bỏ qua!</td></tr>
              <tr><td><strong>Khi thiếu <code>return</code></strong></td><td>Hàm chỉ có <code>print()</code> mà không có <code>return</code> sẽ tự động trả về <strong><code>None</code></strong>!</td><td>Có thể trả về bất kỳ kiểu nào: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>list</code>, <code>tuple</code>, <code>dict</code>...</td></tr>
            </tbody>
          </table>
          <h4>4.2. Trả về nhiều giá trị bằng Tuple &amp; Unpacking</h4>
          <p>Một hàm có thể trả về một danh sách <code>return [10, 20, 30]</code> hoặc trả về nhiều giá trị gói trong một <code>tuple</code> để giải nén trực tiếp ra nhiều biến:</p>
          <pre><code>def coordinates():
    return (4, 7)

x, y = coordinates()  # x = 4, y = 7</code></pre>
          <h4>4.3. Checklist 4 bước Trace Hàm trong phòng thi (Trang 24 Study Guide)</h4>
          <ol>
            <li>Gắn các đối số lúc gọi vào đúng tên tham số của hàm.</li>
            <li>Chạy tuần tự các dòng thụt lề bên trong thân hàm.</li>
            <li><strong>Dừng ngay lập tức</strong> tại câu lệnh <code>return</code> đầu tiên được thực thi.</li>
            <li>Thay thế toàn bộ biểu thức gọi hàm bằng giá trị vừa <code>return</code> rồi tính tiếp biểu thức bên ngoài (ví dụ <code>double(6) + 1</code> &rarr; <code>12 + 1 = 13</code>).</li>
          </ol>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Nếu đề bài viết `x = show_sum(3, 4)` mà bên trong `show_sum` chỉ có `print(a + b)` chứ không có chữ `return`, thì màn hình vẫn hiện số `7` lúc gọi hàm, nhưng biến `x` nhận giá trị `None`! Đem `x + 1` là ăn ngay lỗi `TypeError`!",
        examples: [
          {
            title: "Bẫy hàm chỉ có print() mà không có return",
            language: "python",
            code: `def show_double(n):\n    print(n * 2)\n\ndef get_double(n):\n    return n * 2\n\na = show_double(5)\nb = get_double(5) + 1\nprint("a =", a, "| b =", b)`,
            predictionPrompt: "Màn hình sẽ in ra tổng cộng mấy dòng và giá trị của a, b là gì?",
            expectedOutput: `10\na = None | b = 11`,
            stepByStep: [
              "Bước 1: Gọi show_double(5) -> bên trong hàm chạy print(10) nên dòng đầu tiên in 10.",
              "Bước 2: Vì show_double không có lệnh return, nó trả về None -> biến a nhận giá trị None.",
              "Bước 3: Gọi get_double(5) -> trả về số 10 (không tự in), sau đó b = 10 + 1 = 11.",
              "Bước 4: Lệnh print cuối cùng in ra: a = None | b = 11."
            ]
          },
          {
            title: "return thoát hàm ngay lập tức bên trong vòng lặp",
            language: "python",
            code: `def first_even(nums):\n    for x in nums:\n        if x % 2 == 0:\n            return x\n    return -1\n\nprint(first_even([3, 7, 8, 10]))\nprint(first_even([1, 5, 9]))`,
            predictionPrompt: "Tại sao first_even([3, 7, 8, 10]) không kiểm tra tiếp số 10?",
            expectedOutput: `8\n-1`,
            stepByStep: [
              "Bước 1: Với [3, 7, 8, 10]: x=3 lẻ, x=7 lẻ, đến x=8 chẵn -> gặp `return 8` lập tức thoát cả vòng lặp lẫn hàm, trả về 8.",
              "Bước 2: Với [1, 5, 9]: hết cả vòng for không số nào chẵn -> chạy tiếp dòng `return -1` bên ngoài vòng for."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Đặt return bên trong nhánh else quá sớm khi duyệt vòng lặp",
            wrongCode: `def has_even(nums):\n    for x in nums:\n        if x % 2 == 0:\n            return True\n        else:\n            return False # SAI: mới xét phần tử đầu tiên đã thoát hàm!`,
            rightCode: `def has_even(nums):\n    for x in nums:\n        if x % 2 == 0:\n            return True\n    return False # Chỉ kết luận False sau khi đã kiểm tra HẾT danh sách!`,
            why: "Vì return thoát hàm ngay lập tức, đặt return False trong else bên trong vòng for sẽ khiến hàm dừng ngay ở phần tử đầu tiên."
          },
          {
            mistake: "Viết lệnh tính toán hoặc print ở phía dưới return trong cùng khối",
            wrongCode: `def square(x):\n    return x * x\n    print("Calculated!") # Không bao giờ được thực thi!`,
            rightCode: `def square(x):\n    print("Calculating...")\n    return x * x`,
            why: "Mọi câu lệnh đặt sau return trong cùng một khối điều khiển đều là dead code (mã chết)."
          },
          {
            mistake: "Dùng print() thay cho return khi đề bài yêu cầu 'Write a function that returns...'",
            wrongCode: `def is_even(number):\n    print(number % 2 == 0) # Sai yêu cầu đề thi!`,
            rightCode: `def is_even(number):\n    return number % 2 == 0`,
            why: "Trong câu 19 đề mẫu ICT1.001 ('returns True when the number is even'), chấm bài sẽ gọi print(is_even(8)) hoặc kiểm tra giá trị trả về; dùng print bên trong sẽ trả ra None."
          }
        ],
        miniExercises: [
          {
            id: "lec9-t4-ex1",
            type: "mcq",
            question: "Đoạn chương trình dưới đây in ra kết quả nào?",
            code: `def mystery(a, b):\n    if a > b:\n        return a - b\n    print("Equal or smaller")\n\nres = mystery(3, 5)\nprint(res)`,
            options: [
              "Equal or smaller rồi dòng dưới in 0",
              "Equal or smaller rồi dòng dưới in None",
              "Chỉ in -2",
              "Chỉ in Equal or smaller"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Với `a=3, b=5`, điều kiện `a > b` là `False` nên hàm bỏ qua `return a - b` và chạy `print(\"Equal or smaller\")`.",
              "Gợi ý 2: Sau dòng `print` đó hàm kết thúc mà không gặp lệnh `return` nào — vậy `res` nhận giá trị gì?"
            ],
            explanation: "Khi `a=3, b=5`, nhánh `if` không chạy. Hàm in ra `Equal or smaller`, sau đó kết thúc không có `return` nên trả mặc định `None` cho `res`. Dòng cuối `print(res)` in ra `None`."
          },
          {
            id: "lec9-t4-ex2",
            type: "fill",
            question: "Giá trị được in ra của đoạn code sau là số mấy?",
            code: `def calc(n):\n    return (n + 1, n * 3)\n\nx, y = calc(4)\nprint(x + y)`,
            acceptedAnswers: ["17"],
            hints: [
              "Gợi ý 1: `calc(4)` trả về tuple `(5, 12)`.",
              "Gợi ý 2: Giải nén tuple gán `x = 5` và `y = 12`, sau đó cộng `x + y`."
            ],
            explanation: "`calc(4)` trả về `(4 + 1, 4 * 3) = (5, 12)`. Giải nén được `x = 5, y = 12`, nên `x + y = 17`."
          }
        ]
      },
      {
        id: "lec9-t5",
        title: "5. Hàm Toán học Tích hợp sẵn (min, max, abs, pow) & Module math",
        theoryHtml: `
          <h4>5.1. Nhóm hàm Built-in (Dùng ngay KHÔNG cần <code>import</code>) vs Module <code>math</code></h4>
          <p>Đề thi thường kiểm tra xem bạn có phân biệt được hàm nào có sẵn trong Python và hàm/hằng nào bắt buộc phải <code>import math</code> rồi gọi kèm tiền tố <code>math.</code>:</p>
          <table>
            <thead>
              <tr>
                <th>Hàm / Hằng số</th>
                <th>Cần <code>import math</code>?</th>
                <th>Công dụng</th>
                <th>Ví dụ &amp; Kiểu kết quả</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>min(...)</code> / <code>max(...)</code></td><td>Không</td><td>Tìm giá trị nhỏ nhất / lớn nhất</td><td><code>min(5, 10, 25)</code> &rarr; <code>5</code>; <code>max([5, 10, 25])</code> &rarr; <code>25</code></td></tr>
              <tr><td><code>abs(x)</code></td><td>Không</td><td>Giá trị tuyệt đối (khoảng cách tới 0)</td><td><code>abs(-7.25)</code> &rarr; <code>7.25</code></td></tr>
              <tr><td><code>pow(x, y)</code></td><td>Không</td><td>Tính lũy thừa \(x^y\)</td><td><code>pow(4, 3)</code> &rarr; <code>64</code> (<code>int</code> khi <code>x, y</code> nguyên dương)</td></tr>
              <tr><td><code>math.sqrt(x)</code></td><td><strong>Có</strong></td><td>Căn bậc hai của <code>x</code> (\(x \ge 0\))</td><td><code>math.sqrt(64)</code> &rarr; <strong><code>8.0</code> (luôn là <code>float</code>!)</strong></td></tr>
              <tr><td><code>math.ceil(x)</code></td><td><strong>Có</strong></td><td>Làm tròn <strong>LÊN</strong> số nguyên gần nhất</td><td><code>math.ceil(1.4)</code> &rarr; <code>2</code> (<code>int</code>)</td></tr>
              <tr><td><code>math.floor(x)</code></td><td><strong>Có</strong></td><td>Làm tròn <strong>XUỐNG</strong> số nguyên gần nhất</td><td><code>math.floor(2.9)</code> &rarr; <code>2</code> (<code>int</code>)</td></tr>
              <tr><td><code>math.pi</code></td><td><strong>Có</strong></td><td>Hằng số số Pi (\(\pi\))</td><td><code>math.pi</code> &rarr; <code>3.141592653589793</code> (hằng số, không có <code>()</code>!)</td></tr>
            </tbody>
          </table>
          <h4>5.2. So sánh tinh tế: <code>int(x)</code> vs <code>round(x)</code> vs <code>math.floor(x)</code> vs <code>math.ceil(x)</code></h4>
          <ul>
            <li>Với số dương <code>2.8</code>: <code>int(2.8) = 2</code> (cắt phần thập phân về 0), <code>math.floor(2.8) = 2</code>, <code>round(2.8) = 3</code>, <code>math.ceil(2.8) = 3</code>.</li>
            <li>Với số âm <code>-1.4</code>: <code>int(-1.4) = -1</code> (cắt về phía 0), <code>math.ceil(-1.4) = -1</code> (lớn hơn), nhưng <code>math.floor(-1.4) = -2</code> (nhỏ hơn)!</li>
          </ul>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Nhớ hai bẫy nhỏ lấy điểm 8+: (1) `math.sqrt(81)` ra `9.0` (kiểu `float`), KHÔNG phải `9`; (2) `math.pi` là hằng số nên viết `math.pi`, ai viết `math.pi()` có dấu ngoặc sẽ bị lỗi `TypeError: 'float' object is not callable`!",
        examples: [
          {
            title: "Kết hợp hàm toán học tích hợp và module math",
            language: "python",
            code: `import math\n\na = abs(-7.5)\nb = math.sqrt(81)\nc = math.ceil(2.1)\nd = math.floor(2.9)\nprint(a, b, c, d)\nprint(pow(2, c) + d)`,
            predictionPrompt: "Chú ý chữ số thập phân ở kết quả của math.sqrt(81)!",
            expectedOutput: `7.5 9.0 3 2\n10`,
            stepByStep: [
              "Bước 1: abs(-7.5) = 7.5; math.sqrt(81) luôn trả float = 9.0.",
              "Bước 2: math.ceil(2.1) làm tròn lên = 3; math.floor(2.9) làm tròn xuống = 2.",
              "Bước 3: pow(2, 3) + 2 = 8 + 2 = 10."
            ]
          },
          {
            title: "Đối chiếu int(), floor() và ceil() trên cả số dương lẫn số âm",
            language: "python",
            code: `import math\n\nprint(int(2.9), math.floor(2.9), math.ceil(2.1))\nprint(int(-2.9), math.floor(-2.9), math.ceil(-2.9))`,
            predictionPrompt: "Ở dòng số âm -2.9, giá trị nào ra -2 và giá trị nào ra -3?",
            expectedOutput: `2 2 3\n-2 -3 -2`,
            stepByStep: [
              "Bước 1: Với số dương: int(2.9)=2, floor(2.9)=2, ceil(2.1)=3.",
              "Bước 2: Với -2.9: int(-2.9) vứt bỏ phần .9 về phía 0 -> -2; floor(-2.9) hạ xuống số nguyên nhỏ hơn -> -3; ceil(-2.9) nâng lên số nguyên lớn hơn -> -2."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Gọi sqrt(64) mà quên import math hoặc quên tiền tố math.",
            wrongCode: `import math\nprint(sqrt(64)) # NameError: name 'sqrt' is not defined`,
            rightCode: `import math\nprint(math.sqrt(64)) # 8.0`,
            why: "Khi dùng `import math`, mọi hàm và hằng trong module phải truy cập qua không gian tên `math.`."
          },
          {
            mistake: "Thêm dấu ngoặc tròn () vào sau hằng số math.pi",
            wrongCode: `import math\narea = math.pi() * 5 ** 2 # TypeError: 'float' object is not callable`,
            rightCode: `import math\narea = math.pi * 5 ** 2`,
            why: "math.pi là một biến hằng kiểu float lưu giá trị 3.14159..., không phải hàm."
          },
          {
            mistake: "Nhầm math.sqrt(x) trả về kiểu int khi căn chẵn",
            wrongCode: `# Tưởng print(math.sqrt(25)) in ra 5`,
            rightCode: `import math\nprint(math.sqrt(25)) # In ra 5.0 (float)`,
            why: "Hàm math.sqrt() luôn trả về kiểu float trong mọi trường hợp hợp lệ."
          }
        ],
        miniExercises: [
          {
            id: "lec9-t5-ex1",
            type: "mcq",
            question: "Hàm nào dưới đây có thể gọi TRỰC TIẾP trong Python mà KHÔNG cần `import math`?",
            code: "",
            options: [
              "sqrt(16)",
              "ceil(3.2)",
              "abs(-12)",
              "floor(4.8)"
            ],
            correctIndex: 2,
            hints: [
              "Gợi ý 1: Có 4 hàm toán học built-in trong bài học: `min()`, `max()`, `abs()`, `pow()`.",
              "Gợi ý 2: `sqrt`, `ceil`, `floor` đều nằm trong module `math`."
            ],
            explanation: "`abs()`, `min()`, `max()`, `pow()` là các hàm tích hợp sẵn (built-in) của Python; còn `sqrt`, `ceil`, `floor` thuộc module `math`."
          },
          {
            id: "lec9-t5-ex2",
            type: "mcq",
            question: "Đoạn code `import math; print(math.sqrt(16), math.ceil(4.01), math.floor(4.99))` in ra dòng nào?",
            code: "",
            options: [
              "4 5 4",
              "4.0 5 4",
              "4.0 4 4",
              "4 5.0 4.0"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Kiểm tra kiểu dữ liệu trả về của `math.sqrt(16)` (`4` hay `4.0`?).",
              "Gợi ý 2: `ceil(4.01)` đẩy lên số nguyên kế tiếp là `5`; `floor(4.99)` hạ xuống là `4`."
            ],
            explanation: "`math.sqrt(16)` trả về `4.0` (float); `math.ceil(4.01)` trả về số nguyên `5`; `math.floor(4.99)` trả về số nguyên `4`."
          }
        ]
      },
      {
        id: "lec9-t6",
        title: "6. Thư viện NumPy, Kiến trúc ndarray (Locality of Reference) & Số chiều 0-D đến 3-D",
        theoryHtml: `
          <h4>6.1. Bản chất NumPy &amp; Tại sao nhanh gấp ~50 lần Python <code>list</code>?</h4>
          <ul>
            <li><strong>NumPy (Numerical Python)</strong> do Travis Oliphant tạo năm 2005, là thư viện mã nguồn mở chuẩn cho tính toán mảng số, đại số tuyến tính, biến đổi Fourier và ma trận (có cả module con <code>numpy.mat</code>).</li>
            <li><strong>Ngôn ngữ cài đặt</strong>: Viết một phần bằng Python, nhưng hầu hết các lõi tính toán tốc độ cao được viết bằng <strong>C và C++</strong>.</li>
            <li><strong>Locality of Reference (Tính cục bộ tham chiếu)</strong>: Khác với Python <code>list</code> lưu con trỏ phân tán khắp bộ nhớ, các phần tử của mảng NumPy (<strong><code>ndarray</code></strong>) được lưu tại <strong>một vùng nhớ liên tục duy nhất</strong> và tối ưu cho kiến trúc CPU hiện đại — nhờ đó nhanh hơn tới 50 lần!</li>
            <li><strong>Quy ước import &amp; Khởi tạo</strong>: <code>import numpy as np</code> (<code>np</code> là bí danh <em>alias</em>). Tạo mảng bằng <code>np.array(...)</code> từ một <code>list</code> hoặc <code>tuple</code>. Khi <code>print(arr)</code>, mảng NumPy hiển thị các phần tử cách nhau bằng khoảng trắng <code>[1 2 3]</code> (không có dấu phẩy như list!), và <code>type(arr)</code> là <code>&lt;class 'numpy.ndarray'&gt;</code>.</li>
          </ul>
          <h4>6.2. Cấp độ Số chiều (Dimensions) và Thuộc tính <code>.ndim</code></h4>
          <p>Một chiều (dimension) là một cấp độ lồng nhau của mảng (nested arrays). Thuộc tính <strong><code>arr.ndim</code></strong> (không có dấu ngoặc <code>()</code>!) trả về số nguyên cho biết mảng có bao nhiêu chiều:</p>
          <table>
            <thead>
              <tr>
                <th>Số chiều</th>
                <th>Tên gọi &amp; Hình dung</th>
                <th>Ví dụ khởi tạo</th>
                <th><code>.ndim</code></th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>0-D</strong></td><td>Scalar (một giá trị vô hướng đơn lẻ)</td><td><code>np.array(42)</code></td><td><code>0</code></td></tr>
              <tr><td><strong>1-D</strong></td><td>Uni-dimensional (một hàng giá trị)</td><td><code>np.array([1, 2, 3])</code></td><td><code>1</code></td></tr>
              <tr><td><strong>2-D</strong></td><td>Matrix / Tensor bậc 2 (bảng gồm hàng &amp; cột)</td><td><code>np.array([[1, 2, 3], [4, 5, 6]])</code></td><td><code>2</code></td></tr>
              <tr><td><strong>3-D</strong></td><td>Tensor bậc 3 (chồng các bảng 2-D)</td><td><code>np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])</code></td><td><code>3</code></td></tr>
            </tbody>
          </table>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Mẹo đếm `.ndim` trong 2 giây khi làm trắc nghiệm: nhìn ngay đầu biểu thức `np.array(...)` và đếm số dấu ngoặc vuông mở `[` liên tiếp! Không có `[` nào (`np.array(42)`) -> `0`; `[` -> `1`; `[[` -> `2`; `[[[` -> `3`! Và nhớ `.ndim` là thuộc tính (attribute), KHÔNG viết `.ndim()`!",
        examples: [
          {
            title: "Kiểm tra .ndim và kiểu dữ liệu từ 0-D đến 3-D",
            language: "python",
            code: `import numpy as np\n\na = np.array(42)\nb = np.array((1, 2, 3, 4, 5))\nc = np.array([[1, 2, 3], [4, 5, 6]])\nd = np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])\n\nprint(a.ndim, b.ndim, c.ndim, d.ndim)\nprint(b)`,
            predictionPrompt: "Chú ý biến b được tạo từ một tuple (1, 2, 3, 4, 5) — b.ndim bằng mấy và print(b) hiển thị thế nào?",
            expectedOutput: `0 1 2 3\n[1 2 3 4 5]`,
            stepByStep: [
              "Bước 1: a chứa 1 giá trị vô hướng 42 -> a.ndim = 0.",
              "Bước 2: np.array((1, 2, 3, 4, 5)) chuyển tuple 1 cấp sang ndarray 1 chiều -> b.ndim = 1.",
              "Bước 3: c có 2 lớp ngoặc vuông [[...]] -> c.ndim = 2; d có 3 lớp [[[...]]] -> d.ndim = 3.",
              "Bước 4: print(b) in theo định dạng đặc trưng của ndarray (không có dấu phẩy): [1 2 3 4 5]."
            ]
          },
          {
            title: "Sự khác nhau khi dùng toán tử + trên Python list và NumPy ndarray",
            language: "python",
            code: `import numpy as np\n\nlst = [1, 2, 3]\narr = np.array([1, 2, 3])\nprint(lst + lst)\nprint(arr + arr)`,
            predictionPrompt: "So sánh phép + giữa hai list với phép + giữa hai mảng NumPy!",
            expectedOutput: `[1, 2, 3, 1, 2, 3]\n[2 4 6]`,
            stepByStep: [
              "Bước 1: Với Python list, toán tử + nối hai danh sách thành danh sách dài gấp đôi: [1, 2, 3, 1, 2, 3].",
              "Bước 2: Với NumPy ndarray (thiết kế cho tính toán số học), arr + arr cộng từng cặp phần tử tương ứng: [2 4 6]."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Gọi arr.ndim() như một phương thức có dấu ngoặc tròn",
            wrongCode: `arr = np.array([[1, 2], [3, 4]])\nprint(arr.ndim()) # TypeError: 'int' object is not callable`,
            rightCode: `arr = np.array([[1, 2], [3, 4]])\nprint(arr.ndim)   # 2`,
            why: "ndim là một thuộc tính (attribute) lưu số nguyên, không phải phương thức (method)."
          },
          {
            mistake: "Truyền rời rạc nhiều danh sách vào np.array() mà quên bọc trong 1 list ngoài",
            wrongCode: `arr = np.array([1, 2, 3], [4, 5, 6]) # TypeError!`,
            rightCode: `arr = np.array([[1, 2, 3], [4, 5, 6]]) # Bọc thành 1 list chứa 2 hàng`,
            why: "Đối số thứ hai của np.array(object, dtype=...) được hiểu là kiểu dữ liệu dtype chứ không phải hàng thứ hai!"
          },
          {
            mistake: "Nhầm np.array(42) là mảng 1 chiều",
            wrongCode: `# Nghĩ rằng mọi mảng NumPy ít nhất đều có 1 chiều`,
            rightCode: `print(np.array(42).ndim)   # 0 (0-D scalar)\nprint(np.array([42]).ndim) # 1 (1-D array có 1 phần tử)`,
            why: "Không có ngoặc vuông bao quanh thì 42 là mảng vô hướng 0 chiều (0-D); có một cặp [42] mới là 1-D."
          }
        ],
        miniExercises: [
          {
            id: "lec9-t6-ex1",
            type: "mcq",
            question: "Khái niệm khoa học máy tính nào giải thích lý do chính giúp mảng NumPy (`ndarray`) truy xuất và tính toán nhanh hơn nhiều so với Python `list`?",
            code: "",
            options: [
              "Dynamic typing (kiểu dữ liệu động)",
              "Locality of reference (lưu trữ tại một vùng nhớ liên tục)",
              "Garbage collection (thu gom rác tự động)",
              "Recursion (đệ quy tự gọi lại)"
            ],
            correctIndex: 1,
            hints: [
              "Gợi ý 1: Nhớ lại cách các phần tử của `ndarray` nằm cạnh nhau liên tiếp trong RAM so với `list`.",
              "Gợi ý 2: Tài liệu Lecture 9 trang 9 gọi hành vi lưu liên tục trong bộ nhớ này là gì?"
            ],
            explanation: "Các phần tử của `ndarray` nằm tại một vùng nhớ liên tục duy nhất — hành vi này gọi là **locality of reference**, kết hợp với lõi viết bằng C/C++ giúp CPU xử lý cực nhanh."
          },
          {
            id: "lec9-t6-ex2",
            type: "fill",
            question: "Cho `arr = np.array([[[10, 20, 30]]])`. Giá trị của `arr.ndim` bằng bao nhiêu?",
            code: `import numpy as np\narr = np.array([[[10, 20, 30]]])\nprint(arr.ndim)`,
            acceptedAnswers: ["3"],
            hints: [
              "Gợi ý 1: Đếm số lượng dấu ngoặc vuông mở `[` liên tiếp ở đầu dữ liệu truyền vào `np.array(...)`.",
              "Gợi ý 2: Dù mỗi chiều bên ngoài chỉ có 1 phần tử, `[[[ ... ]]]` vẫn có 3 cấp lồng nhau."
            ],
            explanation: "`[[[10, 20, 30]]]` có 3 cấp danh sách lồng nhau (1 khối chứa 1 hàng gồm 3 cột), nên `arr.ndim` bằng `3`."
          }
        ]
      },
      {
        id: "lec9-t7",
        title: "7. Truy cập Phần tử Mảng Đa chiều & Ghép / Xếp chồng Mảng (concatenate vs stack)",
        theoryHtml: `
          <h4>7.1. Truy cập phần tử (Array Indexing) từ 1-D đến 3-D</h4>
          <p>Chỉ số của NumPy bắt đầu từ <code>0</code> (và hỗ trợ chỉ số âm đếm từ cuối giống <code>list</code>), nhưng với mảng nhiều chiều ta dùng <strong>các chỉ số ngăn cách bởi dấu phẩy</strong> trong một cặp ngoặc vuông:</p>
          <ul>
            <li><strong>2-D Array</strong>: <code>matrix[row, col]</code> &mdash; chỉ số đầu chọn <em>hàng</em>, chỉ số hai chọn <em>cột</em>. Ví dụ hàng thứ 2, cột thứ 1 là <code>matrix[1, 0]</code>; phần tử cuối cùng của hàng thứ 2 là <code>matrix[1, -1]</code>.</li>
            <li><strong>3-D Array</strong>: <code>arr[block, row, col]</code> &mdash; đọc bóc tách từng cấp từ ngoài vào trong: chọn <em>bảng 2-D</em> thứ mấy &rarr; chọn <em>hàng</em> trong bảng đó &rarr; chọn <em>phần tử</em> trong hàng.</li>
          </ul>
          <h4>7.2. Phân biệt Ghép (<code>concatenate</code>) và Xếp chồng (<code>stack</code>, <code>hstack</code>, <code>vstack</code>, <code>dstack</code>)</h4>
          <p><strong>Quy tắc sống còn</strong>: Luôn truyền các mảng cần ghép dưới dạng một cặp tuple/sequence như <code>((a, b))</code>!</p>
          <table>
            <thead>
              <tr>
                <th>Hàm NumPy</th>
                <th>Cơ chế trục (Axis)</th>
                <th>Ví dụ với 1-D <code>a = [1, 2, 3], b = [4, 5, 6]</code></th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>np.concatenate((a, b), axis=0)</code></td><td>Nối dọc theo <strong>trục ĐÃ CÓ</strong> (mặc định <code>axis=0</code>). Với 2-D: <code>axis=0</code> nối thêm hàng dọc xuống dưới; <code>axis=1</code> ghép ngang thêm cột.</td><td><code>[1 2 3 4 5 6]</code> (giữ nguyên 1-D)</td></tr>
              <tr><td><code>np.stack((a, b), axis=0)</code></td><td>Xếp chồng dọc theo một <strong>trục MỚI</strong> (tăng <code>.ndim</code> thêm 1!).</td><td><code>[[1 2 3], [4 5 6]]</code> (tạo 2-D shape <code>(2, 3)</code>)</td></tr>
              <tr><td><code>np.stack((a, b), axis=1)</code></td><td>Ghép cặp tương ứng dọc theo trục mới số 1.</td><td><code>[[1 4], [2 5], [3 6]]</code> (tạo 2-D shape <code>(3, 2)</code>)</td></tr>
              <tr><td><code>np.hstack((a, b))</code></td><td>Horizontal stack (nối ngang nối tiếp theo hàng).</td><td><code>[1 2 3 4 5 6]</code> (1-D)</td></tr>
              <tr><td><code>np.vstack((a, b))</code></td><td>Vertical stack (xếp dọc thành các hàng chồng lên nhau).</td><td><code>[[1 2 3], [4 5 6]]</code> (2-D)</td></tr>
              <tr><td><code>np.dstack((a, b))</code></td><td>Depth stack (xếp theo chiều sâu/cao thứ 3).</td><td><code>[[[1 4], [2 5], [3 6]]]</code> (tạo mảng <strong>3-D</strong>!)</td></tr>
            </tbody>
          </table>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Đừng học vẹt `axis=0` với `axis=1`! Với bảng 2-D `(rows, cols)`, trục `0` là hướng đi xuyên qua các HÀNG (nên `axis=0` chồng thêm hàng xuống dưới), còn trục `1` là hướng đi ngang qua các CỘT (nên `axis=1` ghép thêm cột sang bên cạnh)!",
        examples: [
          {
            title: "Đọc chỉ số mảng 3 chiều từng lớp một (Trang 12 Lecture 9)",
            language: "python",
            code: `import numpy as np\n\narr = np.array([\n    [[1, 2, 3], [4, 5, 6]],\n    [[7, 8, 9], [10, 11, 12]]\n])\nprint(arr.ndim)\nprint(arr[0, 1, 2])\nprint(arr[1, 0, -1])`,
            predictionPrompt: "Áp dụng quy tắc 3 bước (khối -> hàng -> cột) để tìm arr[0, 1, 2] và arr[1, 0, -1].",
            expectedOutput: `3\n6\n9`,
            stepByStep: [
              "Bước 1: arr gồm 2 khối 2-D nên arr.ndim = 3.",
              "Bước 2: Tính arr[0, 1, 2]: chỉ số 0 chọn khối đầu [[1,2,3],[4,5,6]] -> chỉ số 1 chọn hàng thứ hai [4,5,6] -> chỉ số 2 chọn phần tử thứ ba là 6.",
              "Bước 3: Tính arr[1, 0, -1]: chỉ số 1 chọn khối hai [[7,8,9],[10,11,12]] -> chỉ số 0 chọn hàng đầu [7,8,9] -> chỉ số -1 chọn phần tử cuối là 9."
            ]
          },
          {
            title: "Đối chiếu concatenate(axis=1) trên mảng 2-D và stack(axis=1) trên mảng 1-D",
            language: "python",
            code: `import numpy as np\n\nm1 = np.array([[1, 2], [3, 4]])\nm2 = np.array([[5, 6], [7, 8]])\nprint("concat axis=1:\\n", np.concatenate((m1, m2), axis=1))\n\nv1 = np.array([1, 2, 3])\nv2 = np.array([4, 5, 6])\nprint("stack axis=1:\\n", np.stack((v1, v2), axis=1))`,
            predictionPrompt: "Hình dung số hàng và số cột của kết quả ở mỗi phép ghép!",
            expectedOutput: `concat axis=1:\n [[1 2 5 6]\n [3 4 7 8]]\nstack axis=1:\n [[1 4]\n [2 5]\n [3 6]]`,
            stepByStep: [
              "Bước 1: m1 và m2 đều là ma trận 2x2. concatenate(..., axis=1) ghép ngang cạnh nhau theo cột -> ma trận 2 hàng 4 cột: hàng đầu [1 2 5 6], hàng hai [3 4 7 8].",
              "Bước 2: v1 và v2 là mảng 1-D dài 3. np.stack((v1, v2), axis=1) tạo trục mới để ghép từng cặp phần tử cùng vị trí -> 3 hàng 2 cột: [1,4], [2,5], [3,6]."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Nhầm thứ tự 'hàng thứ 2, cột thứ 1' thành arr[2, 1] thay vì arr[1, 0]",
            wrongCode: `arr = np.array([[1, 2], [3, 4]])\n# Đề hỏi: second row, first column -> viết nhầm arr[2, 1] (IndexError!)`,
            rightCode: `arr = np.array([[1, 2], [3, 4]])\nprint(arr[1, 0]) # Hàng thứ 2 có index 1, cột thứ 1 có index 0 -> kết quả 3`,
            why: "Giống list, cả chỉ số hàng lẫn chỉ số cột trong NumPy đều bắt đầu từ 0 (Câu 22 đề mẫu ICT1.001!)."
          },
          {
            mistake: "Quên cặp ngoặc bao danh sách mảng trong concatenate / vstack / hstack",
            wrongCode: `np.concatenate(a, b) # TypeError: 'ndarray' object cannot be interpreted as an integer`,
            rightCode: `np.concatenate((a, b))`,
            why: "Đối số thứ hai của np.concatenate(arrays, axis=0) là trục `axis`, nên `a` và `b` bắt buộc phải gói chung thành một tuple `(a, b)` ở đối số đầu tiên."
          },
          {
            mistake: "Nhầm hstack và vstack trên hai mảng 1-D",
            wrongCode: `# Tưởng hstack((a, b)) tạo bảng 2 hàng`,
            rightCode: `np.hstack((a, b)) # Nối ngang thành 1 hàng [1 2 3 4 5 6] (1-D)\nnp.vstack((a, b)) # Xếp dọc thành 2 hàng [[1 2 3], [4 5 6]] (2-D)`,
            why: "v trong vstack là vertical (xếp chồng dọc thành nhiều hàng), còn h trong hstack là horizontal (nối đuôi nhau trên một hàng ngang)."
          }
        ],
        miniExercises: [
          {
            id: "lec9-t7-ex1",
            type: "mcq",
            question: "Cho `a = np.array([1, 2])` và `b = np.array([3, 4])`. Hàm nào dưới đây tạo ra một mảng **3 chiều** (`ndim == 3`)?",
            code: "",
            options: [
              "np.concatenate((a, b))",
              "np.hstack((a, b))",
              "np.vstack((a, b))",
              "np.dstack((a, b))"
            ],
            correctIndex: 3,
            hints: [
              "Gợi ý 1: `concatenate` và `hstack` giữ nguyên mảng 1-D; `vstack` tạo mảng 2-D.",
              "Gợi ý 2: Chữ `d` trong `dstack` viết tắt cho *depth* (chiều sâu — chiều thứ 3)."
            ],
            explanation: "`np.dstack((a, b))` xếp chồng theo chiều sâu (chiều thứ 3), tạo ra mảng `[[[1, 3], [2, 4]]]` có `ndim == 3`."
          },
          {
            id: "lec9-t7-ex2",
            type: "fill",
            question: "Cho `m = np.array([[10, 20, 30], [40, 50, 60]])`. Lệnh `print(m[1, -2])` in ra số nào?",
            code: `import numpy as np\nm = np.array([[10, 20, 30], [40, 50, 60]])\nprint(m[1, -2])`,
            acceptedAnswers: ["50"],
            hints: [
              "Gợi ý 1: Chỉ số hàng `1` chọn hàng thứ hai `[40, 50, 60]`.",
              "Gợi ý 2: Trong hàng `[40, 50, 60]`, chỉ số `-1` là `60`, vậy `-2` là phần tử kế cuối!"
            ],
            explanation: "Hàng index `1` là `[40, 50, 60]`, cột index `-2` (kế cuối) trong hàng đó là `50`."
          }
        ]
      },
      {
        id: "lec9-t8",
        title: "8. Trực quan hóa Dữ liệu với Matplotlib (plot, fmt, scatter, bar/barh, hist, pie, subplot)",
        theoryHtml: `
          <h4>8.1. Giao diện <code>pyplot</code>, Đường biểu diễn <code>plot()</code> &amp; Chuỗi định dạng <code>fmt</code></h4>
          <p>Matplotlib (do John D. Hunter sáng lập) thường được nạp qua module con <code>pyplot</code> với bí danh chuẩn <code>import matplotlib.pyplot as plt</code> và kết thúc bằng <code>plt.show()</code> để hiển thị hình:</p>
          <ul>
            <li><code>plt.plot(x, y)</code>: Vẽ đường nối qua các điểm có tọa độ tương ứng từ hai mảng cùng độ dài. Nếu <strong>chỉ truyền 1 mảng</strong> <code>plt.plot(ypoints)</code>, trục <code>x</code> tự động mặc định là <code>0, 1, 2, ...</code>!</li>
            <li><strong>Markers &amp; Kích thước</strong>: Tham số <code>marker='o'</code> (tròn), <code>'*'</code> (sao), <code>'.'</code> (chấm), <code>'x'</code>/<code>'X'</code>, <code>'+'</code>/<code>'P'</code>, <code>'s'</code> (vuông), <code>'D'</code>/<code>'d'</code> (thoi), <code>'^'</code>/<code>'v'</code>/<code>'&lt;'</code>/<code>'&gt;'</code> (tam giác). Đổi cỡ điểm bằng <code>markersize=20</code> hoặc viết tắt <strong><code>ms=20</code></strong>.</li>
            <li><strong>Chuỗi viết tắt <code>fmt</code> theo cú pháp <code>'marker|line|color'</code></strong>: Ví dụ <code>plt.plot(y, 'o:r')</code> vẽ điểm tròn (<code>o</code>), đường chấm (<code>:</code>), màu đỏ (<code>r</code>).
              <ul>
                <li><strong>4 mã kiểu đường (line)</strong>: <code>'-'</code> (nét liền - solid), <code>':'</code> (chấm - dotted), <code>'--'</code> (nét đứt - dashed), <code>'-.'</code> (gạch chấm - dash-dot).</li>
                <li><strong>8 mã màu ngắn (color)</strong>: <code>'r'</code> (đỏ), <code>'g'</code> (lục), <code>'b'</code> (lam), <code>'c'</code> (cyan), <code>'m'</code> (magenta), <code>'y'</code> (vàng), <strong><code>'k'</code> (đen - black!)</strong>, <code>'w'</code> (trắng).</li>
              </ul>
            </li>
          </ul>
          <h4>8.2. Chọn đúng loại Biểu đồ cho câu hỏi tình huống (Trọng tâm đề thi!)</h4>
          <table>
            <thead>
              <tr>
                <th>Loại biểu đồ</th>
                <th>Hàm gọi chính</th>
                <th>Khi nào sử dụng tốt nhất?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Line plot</strong></td><td><code>plt.plot(x, y)</code></td><td>Thể hiện sự thay đổi hoặc <strong>xu hướng (trend)</strong> theo trục x có thứ tự (như thời gian).</td></tr>
              <tr><td><strong>Scatter plot</strong></td><td><code>plt.scatter(x, y, color=...)</code></td><td>Kiểm tra <strong>mối tương quan / quan hệ</strong> giữa hai biến số (mỗi quan sát là 1 chấm).</td></tr>
              <tr><td><strong>Bar / Horizontal bar</strong></td><td><code>plt.bar(cat, val, width=...)</code><br/><code>plt.barh(cat, val)</code></td><td>So sánh giá trị giữa các <strong>nhóm / danh mục rời rạc</strong> (categories A, B, C...).</td></tr>
              <tr><td><strong>Histogram</strong></td><td><code>plt.hist(scores)</code></td><td>Hiển thị <strong>phân phối tần suất (frequency distribution)</strong> của 1 mảng số chia theo các khoảng (bins).</td></tr>
              <tr><td><strong>Pie chart</strong></td><td><code>plt.pie(values, labels=...)</code></td><td>Thể hiện <strong>tỷ trọng từng phần trong một tổng thể</strong> khi số nhóm ít.</td></tr>
            </tbody>
          </table>
          <h4>8.3. Chia lưới nhiều biểu đồ bằng <code>plt.subplot(rows, columns, index)</code></h4>
          <p><code>plt.subplot(rows, cols, index)</code> chia một hình lớn (figure) thành lưới <code>rows &times; cols</code> và chọn ô thứ <code>index</code> cho lệnh vẽ ngay bên dưới nó:</p>
          <ul>
            <li><strong>CẢNH BÁO BẪY SỐ 1</strong>: Khác với index <code>0</code> của Python, <strong><code>index</code> trong <code>subplot()</code> BẮT ĐẦU TỪ <code>1</code>!</strong></li>
            <li><code>plt.subplot(1, 2, 1)</code> và <code>plt.subplot(1, 2, 2)</code>: 1 hàng, 2 cột &rarr; 2 biểu đồ nằm <strong>cạnh nhau ngang hàng (side-by-side)</strong>.</li>
            <li><code>plt.subplot(2, 1, 1)</code> và <code>plt.subplot(2, 1, 2)</code>: 2 hàng, 1 cột &rarr; 2 biểu đồ nằm <strong>chồng lên nhau theo chiều dọc (on top of each other)</strong>.</li>
          </ul>
        `,
        tutorTip: "Mẹo Gia sư 1-1: Đề thi cực hay hỏi phân biệt `hist()` và `bar()`! Hãy nhớ: có chữ A, B, C (danh mục rời rạc, 2 mảng tên & giá trị) -> dùng `plt.bar(categories, values)`; còn chỉ có 1 mảng điểm số liên tục muốn xem phổ điểm rơi vào khoảng nào nhiều nhất -> dùng `plt.hist(scores)`! Và nhớ mã màu Đen là `'k'` (blacK) vì `'b'` đã dành cho Blue!",
        examples: [
          {
            title: "Giải mã fmt 's--k' và vẽ 2 biểu đồ chồng lên nhau bằng subplot()",
            language: "python",
            code: `import matplotlib.pyplot as plt\nimport numpy as np\n\nx = np.array([0, 1, 2, 3])\ny1 = np.array([3, 8, 1, 10])\ny2 = np.array([10, 20, 30, 40])\n\nplt.subplot(2, 1, 1)\nplt.plot(x, y1, 's--k', ms=8)\n\nplt.subplot(2, 1, 2)\nplt.bar(["A", "B", "C", "D"], y2, color="red", width=0.4)\n\nplt.show()`,
            predictionPrompt: "Hãy mô tả bố cục 2 biểu đồ (ngang hay dọc?) và kiểu dáng đường vẽ ở ô thứ nhất!",
            expectedOutput: `Hình gồm 2 hàng, 1 cột (2 biểu đồ xếp chồng theo chiều dọc):\n- Ô trên (subplot 2,1,1): Đường gấp khúc nét đứt (--), màu đen (k), đánh dấu điểm hình vuông (s) cỡ 8.\n- Ô dưới (subplot 2,1,2): Biểu đồ cột đứng màu đỏ cho 4 nhóm A, B, C, D với độ rộng cột 0.4.`,
            stepByStep: [
              "Bước 1: plt.subplot(2, 1, 1) chia lưới 2 hàng x 1 cột và chọn ô số 1 (phía trên).",
              "Bước 2: Chuỗi fmt 's--k' tách thành: marker 's' (square - vuông), line '--' (dashed - nét đứt), color 'k' (black - đen); ms=8 đặt kích thước điểm.",
              "Bước 3: plt.subplot(2, 1, 2) chọn ô số 2 (phía dưới) và vẽ biểu đồ cột đứng plt.bar().",
              "Bước 4: plt.show() xuất toàn bộ figure gồm cả 2 biểu đồ ra màn hình."
            ]
          },
          {
            title: "Phân biệt Histogram (1 mảng dữ liệu số) và Pie Chart (có labels)",
            language: "python",
            code: `import matplotlib.pyplot as plt\nimport numpy as np\n\nscores = np.array([55, 60, 62, 70, 71, 72, 80, 85, 90])\nplt.hist(scores)\nplt.show()\n\nshares = np.array([35, 25, 25, 15])\nnames = ["Apples", "Bananas", "Cherries", "Dates"]\nplt.pie(shares, labels=names)\nplt.show()`,
            predictionPrompt: "Vì sao plt.hist(scores) chỉ nhận 1 mảng trong khi plt.pie() dùng thêm tham số labels?",
            expectedOutput: `- plt.hist(scores) tự chia miền giá trị số của scores thành các khoảng (bins) và đếm tần suất xuất hiện trong mỗi khoảng.\n- plt.pie(shares, labels=names) chia hình tròn theo tỷ lệ phần trăm từng giá trị trong shares và gắn tên tương ứng từ names.`,
            stepByStep: [
              "Bước 1: Histogram đo phân phối tần suất của một biến số liên tục nên chỉ cần truyền mảng số `scores`.",
              "Bước 2: Pie chart biểu diễn tỷ trọng các phần của một tổng thể, với `labels=names` cung cấp đúng 1 nhãn cho mỗi miếng bánh."
            ]
          }
        ],
        commonMistakes: [
          {
            mistake: "Truyền chỉ số thứ 3 bằng 0 trong plt.subplot(1, 2, 0)",
            wrongCode: `plt.subplot(1, 2, 0) # ValueError: num must be an integer with 1 <= num <= 2, not 0`,
            rightCode: `plt.subplot(1, 2, 1) # Ô đầu tiên bắt đầu từ 1!`,
            why: "Quy ước của subplot(rows, cols, index) kế thừa từ MATLAB nên index luôn đếm từ 1 đến rows * cols."
          },
          {
            mistake: "Nhầm lẫn giữa plt.hist() và plt.bar() hoặc nhầm mã màu đen 'b' vs 'k'",
            wrongCode: `# Muốn vẽ biểu đồ cột cho danh mục A, B, C lại gọi plt.hist([\"A\",\"B\",\"C\"], [2,5,3])\n# Hoặc muốn màu đen lại viết 'o-b' (ra màu xanh dương Blue!)`,
            rightCode: `plt.bar([\"A\", \"B\", \"C\"], [2, 5, 3])\nplt.plot(x, y, 'o-k') # 'k' mới là màu đen (Black)`,
            why: "bar() so sánh giá trị giữa các danh mục rời rạc, còn hist() thống kê tần suất theo khoảng số; mã 'b' là blue, 'k' mới là black."
          },
          {
            mistake: "Truyền hai mảng x và y có độ dài lệch nhau vào plot() hoặc scatter()",
            wrongCode: `x = np.array([1, 2, 3])\ny = np.array([4, 5])\nplt.scatter(x, y) # ValueError: x and y must be the same size`,
            rightCode: `x = np.array([1, 2, 3])\ny = np.array([4, 5, 6])\nplt.scatter(x, y)`,
            why: "Mỗi điểm trên mặt phẳng Oxy cần đủ 1 hoành độ x và 1 tung độ y tương ứng, nên hai mảng bắt buộc có cùng số phần tử."
          }
        ],
        miniExercises: [
          {
            id: "lec9-t8-ex1",
            type: "mcq",
            question: "Lệnh `plt.plot(x, y, '*:g', ms=12)` sẽ vẽ đường biểu diễn như thế nào?",
            code: "",
            options: [
              "Điểm đánh dấu hình ngôi sao, đường chấm (dotted), màu xanh lá, kích thước điểm 12",
              "Điểm đánh dấu hình tròn, đường nét đứt (dashed), màu xám, kích thước điểm 12",
              "Điểm đánh dấu hình ngôi sao, đường nét đứt (dashed), màu xanh dương, kích thước 12",
              "Báo lỗi vì không được dùng đồng thời chuỗi fmt và tham số ms"
            ],
            correctIndex: 0,
            hints: [
              "Gợi ý 1: Tách chuỗi `fmt` `'*:g'` theo cấu trúc `marker | line | color`.",
              "Gợi ý 2: `'*'` là star, `':'` là dotted line (đường chấm), `'g'` là green, và `ms` là viết tắt của `markersize`."
            ],
            explanation: "Trong `'*:g'`: `'*'` chọn marker ngôi sao, `':'` chọn đường chấm (dotted), `'g'` chọn màu xanh lá (green), và `ms=12` đặt kích thước marker bằng 12."
          },
          {
            id: "lec9-t8-ex2",
            type: "mcq",
            question: "Để khảo sát xem **tuổi của 50 chiếc ô tô** và **tốc độ chạy của chúng** có mối liên hệ với nhau hay không, loại biểu đồ Matplotlib nào phù hợp nhất?",
            code: "",
            options: [
              "plt.pie()",
              "plt.hist()",
              "plt.scatter()",
              "plt.barh()"
            ],
            correctIndex: 2,
            hints: [
              "Gợi ý 1: Đây là bài toán kiểm tra mối quan hệ giữa HAI biến số định lượng (tuổi xe và tốc độ).",
              "Gợi ý 2: Nhớ lại ví dụ 13 chiếc xe đi ngang qua trong Lecture 9!"
            ],
            explanation: "`plt.scatter(x, y)` biểu diễn mỗi quan sát bằng một dấu chấm tọa độ `(x, y)`, là công cụ chuẩn xác nhất để quan sát mối liên hệ giữa hai biến số."
          },
          {
            id: "lec9-t8-ex3",
            type: "fill",
            question: "Khi muốn chia figure thành 1 hàng, 3 cột và chọn vẽ vào ô biểu đồ **cuối cùng bên phải**, đối số thứ ba `index` trong `plt.subplot(1, 3, index)` phải bằng mấy?",
            code: `plt.subplot(1, 3, ___)`,
            acceptedAnswers: ["3"],
            hints: [
              "Gợi ý 1: Lưới 1 hàng x 3 cột có tổng cộng 3 ô.",
              "Gợi ý 2: Nhớ rằng chỉ số `index` của `subplot()` bắt đầu từ `1` chứ không phải `0`!"
            ],
            explanation: "Vì `subplot` đánh số từ `1`, ba ô trong lưới `1 x 3` lần lượt có chỉ số `1`, `2`, `3`. Ô cuối cùng bên phải có `index = 3`."
          }
        ]
      }
    ]
  }
];
