// Bộ câu hỏi bổ sung: Bài 4 (Quang hợp), Bài 6 (Hô hấp ở thực vật), Bài 10 (Hệ tuần hoàn).
// Nạp SAU questions.js; dữ liệu được thêm vào 3 mảng gốc để trang làm bài và trang quản lý dùng chung.
// =========================================================================
// 0. DANH MỤC CHỦ ĐỀ (dùng cho bộ lọc, thẻ trang chủ và trang quản lý)
// =========================================================================
const QUESTION_TOPICS = [
    { code: "b4",  short: "Bài 4",  name: "Quang hợp ở thực vật",       icon: "fa-seedling",   color: "#059669", tint: "#d1fae5", ink: "#065f46", line: "#6ee7b7" },
    { code: "b6",  short: "Bài 6",  name: "Hô hấp ở thực vật",         icon: "fa-fire-flame-curved", color: "#65a30d", tint: "#ecfccb", ink: "#3f6212", line: "#bef264" },
    { code: "b8",  short: "Bài 8",  name: "Tiêu hóa ở động vật",       icon: "fa-utensils",   color: "#0d9488", tint: "#ccfbf1", ink: "#115e59", line: "#5eead4" },
    { code: "b9",  short: "Bài 9",  name: "Hô hấp ở động vật",         icon: "fa-lungs",      color: "#10b981", tint: "#d1fae5", ink: "#065f46", line: "#a7f3d0" },
    { code: "b10", short: "Bài 10", name: "Hệ tuần hoàn",              icon: "fa-heart-pulse", color: "#e11d48", tint: "#ffe4e6", ink: "#9f1239", line: "#fda4af" }
];

// =========================================================================
// 1. BÀI 4: QUANG HỢP Ở THỰC VẬT (19 CÂU ABCD)
// =========================================================================
const b4MCQ = [
    {
        uid: "b4_mcq_1", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 1,
        question: "Loại khí là nguyên liệu của quá trình quang hợp là",
        options: ["H<sub>2</sub>", "CO<sub>2</sub>", "H<sub>2</sub>O", "O<sub>2</sub>"],
        correct: 1,
        explanation: "CO<sub>2</sub> là nguyên liệu của pha tối (chu trình Calvin). O<sub>2</sub> là sản phẩm của pha sáng, không phải nguyên liệu."
    },
    {
        uid: "b4_mcq_2", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 2,
        question: "Quá trình quang hợp tạo ra sản phẩm",
        options: ["Gluxit", "Muối khoáng", "Lipid", "Protein"],
        correct: 0,
        explanation: "Sản phẩm của quang hợp là chất hữu cơ, chủ yếu là <b>gluxit</b> (carbohydrat), cùng với O<sub>2</sub>. Muối khoáng do rễ hấp thụ từ đất."
    },
    {
        uid: "b4_mcq_3", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 3,
        question: "Năng lượng cần dùng cho quá trình quang hợp là",
        options: ["năng lượng nhiệt", "ánh sáng", "năng lượng của gió", "không cần dùng năng lượng từ môi trường"],
        correct: 1,
        explanation: "Quang hợp chuyển <b>quang năng</b> của ánh sáng thành năng lượng hóa học trong ATP và NADPH, rồi thành năng lượng trong chất hữu cơ."
    },
    {
        uid: "b4_mcq_4", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 4, diagram: "photosynthesisTemp",
        question: "Đồ thị bên dưới biểu diễn mối liên quan giữa quang hợp ở một loài thực vật và nhiệt độ. Dựa vào đồ thị, kết luận nào sau đây đúng?",
        options: [
            "Cường độ quang hợp ít phụ thuộc vào điều kiện nhiệt độ.",
            "Cường độ quang hợp luôn tỉ lệ thuận với nhiệt độ môi trường.",
            "Khi nhiệt độ tăng thì cường độ quang hợp giảm.",
            "Cường độ quang hợp tăng khi nhiệt độ tăng trong khoảng từ 10 đến 30°C."
        ],
        correct: 3,
        explanation: "Trong khoảng nhiệt độ thích hợp (khoảng 10 – 30°C), cường độ quang hợp tăng khi nhiệt độ tăng; vượt quá khoảng đó, enzim bị biến tính và cường độ quang hợp giảm."
    },
    {
        uid: "b4_mcq_5", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 5,
        question: "Sản phẩm của pha sáng trong quang hợp là",
        options: ["ATP, CO<sub>2</sub>.", "ATP, NADPH, O<sub>2</sub>.", "ATP, O<sub>2</sub>, H<sub>2</sub>O.", "NADPH, H<sub>2</sub>O."],
        correct: 1,
        explanation: "Pha sáng tạo ra <b>ATP, NADPH</b> (cung cấp cho pha tối) và giải phóng <b>O<sub>2</sub></b> từ quang phân li nước."
    },
    {
        uid: "b4_mcq_6", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 6,
        question: "Khi nói về ảnh hưởng của các nhân tố môi trường đến quang hợp, phát biểu nào sau đây <b>sai</b>?",
        options: [
            "Quang hợp bị giảm mạnh và có thể ngừng trệ khi cây bị thiếu nước.",
            "CO<sub>2</sub> ảnh hưởng đến quang hợp vì CO<sub>2</sub> là nguyên liệu của pha tối.",
            "Cường độ quang hợp luôn tỉ lệ thuận với cường độ ánh sáng.",
            "Nhiệt độ ảnh hưởng đến quang hợp thông qua ảnh hưởng đến các phản ứng enzim."
        ],
        correct: 2,
        explanation: "Cường độ quang hợp chỉ tăng khi cường độ ánh sáng tăng đến <b>điểm bão hòa ánh sáng</b>; vượt điểm này, cường độ quang hợp không tăng nữa, thậm chí giảm vì ánh sáng mạnh làm hỏng bộ máy quang hợp."
    },
    {
        uid: "b4_mcq_7", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 7,
        question: "Khi nói về quang hợp ở thực vật, phát biểu nào sau đây <b>đúng</b>?",
        options: [
            "Phân tử O<sub>2</sub> được giải phóng trong quang hợp có nguồn gốc từ phân tử H<sub>2</sub>O.",
            "Pha sáng chuyển hóa năng lượng ánh sáng thành năng lượng trong NADP<sup>+</sup> và ADP.",
            "Pha sáng diễn ra trong chất nền (stroma) của lục lạp.",
            "Pha tối cung cấp NADP<sup>+</sup>, ADP và glucôzơ cho pha sáng."
        ],
        correct: 0,
        explanation: "O<sub>2</sub> sinh ra từ <b>quang phân li nước</b> ở pha sáng. Pha sáng tạo ATP và NADPH (không phải NADP<sup>+</sup>, ADP) và diễn ra trên màng thylakoid. Pha tối cấp NADP<sup>+</sup>, ADP cho pha sáng, không cấp glucôzơ."
    },
    {
        uid: "b4_mcq_8", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 8,
        question: "Có bao nhiêu đặc điểm hình thái, giải phẫu của lá sau đây thích nghi với chức năng quang hợp?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>I. Diện tích bề mặt lớn giúp hấp thụ được nhiều tia sáng.<br>II. Trong lớp biểu bì của mặt lá có khí khổng giúp CO<sub>2</sub> khuếch tán vào bên trong lá.<br>III. Trong lá có bào quan quang hợp là lục lạp.<br>IV. Trên màng thylakoid của lục lạp có các sắc tố quang hợp.</div>",
        options: ["1", "2", "3", "4"],
        correct: 3,
        explanation: "Cả <b>4 đặc điểm</b> đều là đặc điểm hình thái, giải phẫu của lá thích nghi với quang hợp: diện tích lớn, có khí khổng, có lục lạp và hệ sắc tố trên màng thylakoid."
    },
    {
        uid: "b4_mcq_9", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 9,
        question: "Ở thực vật, pha tối của quá trình quang hợp diễn ra ở",
        options: ["chất nền của ti thể.", "màng thylakoid của lục lạp.", "chất nền của lục lạp.", "màng trong của ti thể."],
        correct: 2,
        explanation: "Pha tối (chu trình Calvin) diễn ra ở <b>chất nền (stroma) của lục lạp</b>; pha sáng diễn ra trên màng thylakoid."
    },
    {
        uid: "b4_mcq_10", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 10,
        question: "Khi nói về quá trình quang hợp ở thực vật, phát biểu nào sau đây <b>sai</b>?",
        options: [
            "Pha tối của quang hợp tạo ra NADP<sup>+</sup> và ADP để cung cấp cho pha sáng.",
            "Nếu không xảy ra quang phân li nước thì APG không được chuyển thành AlPG.",
            "O<sub>2</sub> được sinh ra trong quang hợp có nguồn gốc từ H<sub>2</sub>O và CO<sub>2</sub>.",
            "Cả thực vật C3, C4 và thực vật CAM đều có chu trình Calvin."
        ],
        correct: 2,
        explanation: "O<sub>2</sub> trong quang hợp có nguồn gốc <b>chỉ từ H<sub>2</sub>O</b> (quang phân li nước), không phải từ CO<sub>2</sub>."
    },
    {
        uid: "b4_mcq_11", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 11,
        question: "Khi nói về quang hợp ở thực vật, có bao nhiêu phát biểu sau đây <b>đúng</b>?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>I. Phân tử O<sub>2</sub> được giải phóng trong quang hợp có nguồn gốc từ phân tử H<sub>2</sub>O.<br>II. Để tổng hợp được 1 phân tử glucôzơ thì pha tối phải sử dụng 6 phân tử CO<sub>2</sub>.<br>III. Pha sáng cung cấp ATP và NADPH cho pha tối.<br>IV. Pha tối cung cấp NADP<sup>+</sup> và glucôzơ cho pha sáng.</div>",
        options: ["3", "1", "4", "2"],
        correct: 0,
        explanation: "Có <b>3 phát biểu đúng</b> là I, II, III. IV sai vì pha tối cung cấp NADP<sup>+</sup> và ADP cho pha sáng, không cung cấp glucôzơ."
    },
    {
        uid: "b4_mcq_12", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 12,
        question: "Quá trình quang hợp ở thực vật diễn ra chủ yếu ở",
        options: ["lá cây.", "rễ cây.", "thân cây.", "quả."],
        correct: 0,
        explanation: "<b>Lá</b> là cơ quan quang hợp chủ yếu: có diện tích lớn, nhiều khí khổng và nhiều lục lạp trong mô giậu."
    },
    {
        uid: "b4_mcq_13", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 13,
        question: "Chúng ta nhìn thấy lá có màu xanh lục là vì",
        options: [
            "diệp lục hấp thụ chủ yếu ánh sáng màu xanh.",
            "diệp lục không hấp thụ ánh sáng màu đỏ.",
            "diệp lục không hấp thụ ánh sáng màu xanh lục.",
            "diệp lục không hấp thụ ánh sáng màu tím."
        ],
        correct: 2,
        explanation: "Diệp lục hấp thụ mạnh ánh sáng xanh tím và đỏ nhưng <b>không hấp thụ ánh sáng xanh lục</b>, nên lá phản xạ ánh sáng xanh lục và mắt ta thấy lá màu xanh."
    },
    {
        uid: "b4_mcq_14", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 14,
        question: "Thực vật C4 được phân bố",
        options: [
            "rộng rãi trên Trái Đất, chủ yếu ở vùng ôn đới và á nhiệt đới.",
            "ở vùng ôn đới và á nhiệt đới.",
            "ở vùng nhiệt đới và cận nhiệt đới.",
            "ở vùng sa mạc."
        ],
        correct: 2,
        explanation: "Thực vật C4 phân bố ở vùng <b>nhiệt đới và cận nhiệt đới</b>, nơi có ánh sáng mạnh, nhiệt độ cao, khí hậu khô."
    },
    {
        uid: "b4_mcq_15", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 15,
        question: "Những cây thuộc nhóm thực vật CAM là",
        options: ["lúa, khoai, sắn, đậu.", "ngô, mía, cỏ lồng vực, cỏ gấu.", "dứa, xương rồng, thuốc bỏng.", "lúa, khoai, sắn, đậu."],
        correct: 2,
        explanation: "Thực vật CAM gồm <b>dứa, xương rồng, thuốc bỏng</b>: sống nơi khô hạn, khí khổng đóng ban ngày, mở ban đêm."
    },
    {
        uid: "b4_mcq_16", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 16,
        question: "Những cây thuộc nhóm thực vật C3 là",
        options: ["rau dền, kê, các loại rau.", "mía, ngô, cỏ lồng vực, cỏ gấu.", "dứa, xương rồng, thuốc bỏng.", "lúa, khoai, sắn, đậu."],
        correct: 3,
        explanation: "Thực vật C3 gồm <b>lúa, khoai, sắn, đậu</b> — nhóm cây trồng phổ biến ở vùng ôn đới và nhiệt đới ẩm."
    },
    {
        uid: "b4_mcq_17", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 17,
        question: "Điểm bù ánh sáng là cường độ ánh sáng mà ở đó, cường độ quang hợp",
        options: ["lớn hơn cường độ hô hấp.", "cân bằng với cường độ hô hấp.", "nhỏ hơn cường độ hô hấp.", "lớn gấp 2 lần cường độ hô hấp."],
        correct: 1,
        explanation: "Tại <b>điểm bù ánh sáng</b>, cường độ quang hợp <b>cân bằng</b> với cường độ hô hấp nên lượng chất hữu cơ tạo ra bằng lượng tiêu thụ."
    },
    {
        uid: "b4_mcq_18", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 18,
        question: "Điểm bão hòa ánh sáng là cường độ ánh sáng tối đa để cường độ quang hợp đạt",
        options: ["cực đại.", "cực tiểu.", "mức trung bình.", "trên mức trung bình."],
        correct: 0,
        explanation: "Vượt <b>điểm bão hòa ánh sáng</b>, cường độ quang hợp không tăng nữa dù ánh sáng mạnh hơn, vì các enzim và chất nhận đã hoạt động tối đa."
    },
    {
        uid: "b4_mcq_19", topic: "b4", topicBadge: "Bài 4 • Quang hợp", num: 19,
        question: "Ánh sáng có hiệu quả nhất đối với quang hợp là",
        options: ["xanh lục và vàng.", "vàng và xanh tím.", "xanh lá và đỏ.", "đỏ và xanh tím."],
        correct: 3,
        explanation: "Diệp lục hấp thụ mạnh nhất ánh sáng <b>đỏ và xanh tím</b>, nên đây là hai vùng ánh sáng có hiệu quả cao nhất cho quang hợp."
    }
];

// =========================================================================
// 2. BÀI 4: TRẮC NGHIỆM ĐÚNG – SAI (4 CÂU)
// =========================================================================
const b4TF = [
    {
        uid: "b4_tf_1", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 1",
        prompt: "Mỗi nhận định sau là đúng hay sai khi nói về quang hợp ở thực vật?",
        diagramType: null,
        statements: [
            { label: "a", text: "Bản chất của quá trình quang hợp là chuyển quang năng thành nhiệt năng.", isTrue: false, explanation: "<b>Sai.</b> Quang hợp chuyển <b>quang năng thành hóa năng</b> trong ATP, NADPH và chất hữu cơ, không phải nhiệt năng." },
            { label: "b", text: "Carotenoid hấp thụ ánh sáng ở vùng vàng cam, truyền năng lượng ánh sáng cho diệp lục.", isTrue: false, explanation: "<b>Sai.</b> Carotenoid hấp thụ ánh sáng ở vùng <b>xanh tím</b> (khoảng 400 – 550 nm), không hấp thụ vùng vàng cam; ánh sáng vàng cam bị phản xạ nên sắc tố này có màu vàng – cam. Năng lượng hấp thụ được truyền cho diệp lục." },
            { label: "c", text: "Chlorophyll hấp thụ ánh sáng ở vùng xanh tím và đỏ.", isTrue: true, explanation: "<b>Đúng.</b> Diệp lục (chlorophyll) hấp thụ mạnh ánh sáng xanh tím (khoảng 430 nm) và đỏ (khoảng 660 nm)." },
            { label: "d", text: "Năng lượng được hấp thụ và truyền từ carotenoid → chlorophyll a → chlorophyll b → chlorophyll b ở trung tâm phản ứng.", isTrue: false, explanation: "<b>Sai.</b> Năng lượng truyền theo thứ tự: carotenoid → chlorophyll b → chlorophyll a → chlorophyll a ở trung tâm phản ứng." }
        ]
    },
    {
        uid: "b4_tf_2", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 2",
        prompt: "Mỗi nhận định sau đúng hay sai khi nói về pha tối quang hợp?",
        diagramType: null,
        statements: [
            { label: "a", text: "Sản phẩm của pha tối là carbohydrate và O<sub>2</sub>.", isTrue: false, explanation: "<b>Sai.</b> Pha tối tạo <b>carbohydrate</b> (từ CO<sub>2</sub>). O<sub>2</sub> là sản phẩm của pha sáng." },
            { label: "b", text: "Trình tự giai đoạn trong chu trình Calvin là: khử → cố định CO<sub>2</sub> → tái tạo chất nhận.", isTrue: false, explanation: "<b>Sai.</b> Trình tự đúng: <b>cố định CO<sub>2</sub> → khử → tái tạo chất nhận</b>." },
            { label: "c", text: "Tên gọi thực vật C3 bắt nguồn từ enzyme cố định CO<sub>2</sub>.", isTrue: false, explanation: "<b>Sai.</b> Thực vật C3 được gọi theo <b>sản phẩm ổn định đầu tiên</b> của pha tối là APG (hợp chất 3 carbon)." },
            { label: "d", text: "Giai đoạn cố định CO<sub>2</sub> liên quan chặt chẽ đến sự thoát hơi nước.", isTrue: true, explanation: "<b>Đúng.</b> CO<sub>2</sub> đi vào lá qua <b>khí khổng</b>, cũng là nơi hơi nước thoát ra. Vì vậy khi khí khổng đóng để chống mất nước thì CO<sub>2</sub> không vào được; thực vật CAM phải dời giai đoạn cố định CO<sub>2</sub> sang ban đêm (lúc khí khổng mở), còn thực vật C4 thoát hơi nước ít hơn khi cố định CO<sub>2</sub>." }
        ]
    }
,
    {
        uid: "b4_tf_3", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 3", diagramType: "c4Leaf",
        prompt: "Sơ đồ bên dưới mô tả con đường cố định CO<sub>2</sub> ở thực vật C4. Mỗi nhận định sau đây là đúng hay sai?",
        statements: [
            { label: "a", text: "Tế bào [B] là tế bào nhu mô thịt lá, tế bào [A] là tế bào bao bó mạch.", isTrue: false, explanation: "<b>Sai.</b> Theo sơ đồ, CO<sub>2</sub> được cố định đầu tiên nhờ PEP carboxylase ở <b>tế bào [A] – tế bào nhu mô thịt lá</b>; sản phẩm 4C (malic acid) được chuyển sang <b>tế bào [B] – tế bào bao bó mạch</b>, nơi giải phóng CO<sub>2</sub> cho chu trình Calvin. Câu đã nói ngược A và B." },
            { label: "b", text: "Chất nhận CO<sub>2</sub> đầu tiên [M] là PEP, sản phẩm cố định CO<sub>2</sub> đầu tiên [N] là OAA (4C).", isTrue: true, explanation: "<b>Đúng.</b> Enzyme PEP carboxylase cố định CO<sub>2</sub> vào PEP (3C) tạo oxaloacetic acid – OAA (4C)." },
            { label: "c", text: "Chất dùng để tái sinh chất nhận [P] là G3P.", isTrue: false, explanation: "<b>Sai.</b> Ở chu trình C4, <b>pyruvic acid</b> được dùng để tái sinh PEP (nhờ ATP), không phải G3P." },
            { label: "d", text: "Quá trình này diễn ra vào ban ngày.", isTrue: true, explanation: "<b>Đúng.</b> Ở thực vật C4, cố định CO<sub>2</sub> và chu trình Calvin đều diễn ra vào <b>ban ngày</b>." }
        ]
    },
    {
        uid: "b4_tf_4", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 4", diagramType: "camPlant",
        prompt: "Sơ đồ bên dưới mô tả con đường cố định CO<sub>2</sub> ở thực vật CAM. Mỗi nhận định sau đây là đúng hay sai?",
        statements: [
            { label: "a", text: "Thời điểm [B] khí khổng đóng, thời điểm [A] khí khổng mở.", isTrue: true, explanation: "<b>Đúng.</b> Thực vật CAM đóng khí khổng vào <b>ban ngày</b> (B) để hạn chế thoát hơi nước và mở khí khổng vào <b>ban đêm</b> (A) để lấy CO<sub>2</sub>." },
            { label: "b", text: "Chất nhận CO<sub>2</sub> đầu tiên [X] là PEP, sản phẩm cố định CO<sub>2</sub> đầu tiên [Y] là OAA (4C).", isTrue: true, explanation: "<b>Đúng.</b> Ban đêm, PEP carboxylase cố định CO<sub>2</sub> vào PEP tạo OAA (4C), sau đó OAA chuyển thành malic acid dự trữ trong không bào." },
            { label: "c", text: "Chất dùng để tái sinh chất nhận [Z] là pyruvic acid (pyruvate).", isTrue: true, explanation: "<b>Đúng.</b> Malic acid bị phân giải thành pyruvic acid và CO<sub>2</sub>; pyruvic acid dùng để tái sinh PEP." },
            { label: "d", text: "Quá trình này diễn ra ở 2 loại tế bào.", isTrue: false, explanation: "<b>Sai.</b> Thực vật CAM thực hiện cả hai giai đoạn trong <b>cùng một loại tế bào</b> (tế bào nhu mô), khác với thực vật C4." }
        ]
    }
];

// =========================================================================
// 3. BÀI 4: TRẢ LỜI NGẮN (6 CÂU)
// =========================================================================
const b4SA = [
    {
        uid: "b4_sa_1", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 1",
        question: "Trong số các vị trí sau: <b>xoang thylakoid, màng thylakoid, chất nền lục lạp, màng trong lục lạp</b> — có bao nhiêu vị trí là nơi phân bố hệ sắc tố quang hợp?",
        items: [
            { text: "1. Xoang thylakoid", isTarget: false, note: "Không phải: xoang thylakoid là khoang bên trong túi thylakoid, nơi tích tụ H<sup>+</sup>." },
            { text: "2. Màng thylakoid", isTarget: true, note: "Đúng: hệ sắc tố (diệp lục, carotenoid) nằm trên màng thylakoid, cùng các phức hệ protein." },
            { text: "3. Chất nền lục lạp", isTarget: false, note: "Không phải: chất nền (stroma) là nơi diễn ra pha tối." },
            { text: "4. Màng trong lục lạp", isTarget: false, note: "Không phải: màng trong lục lạp chỉ bao quanh lục lạp." }
        ],
        correctAnswer: 1,
        maxChoices: 4,
        explanation: "Chỉ có <b>1 vị trí</b> là <b>màng thylakoid</b>. Hệ sắc tố quang hợp phân bố trên màng thylakoid để hấp thụ ánh sáng."
    },
    {
        uid: "b4_sa_2", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 2",
        question: "Trong số các chất sau: <b>oxygen, carbohydrate, H<sub>2</sub>O, ATP</b> — có bao nhiêu chất là sản phẩm của quang hợp?",
        items: [
            { text: "1. Oxygen (O<sub>2</sub>)", isTarget: true, note: "Đúng: O<sub>2</sub> là sản phẩm của pha sáng (quang phân li nước)." },
            { text: "2. Carbohydrate", isTarget: true, note: "Đúng: carbohydrate (gluxit) là sản phẩm của pha tối." },
            { text: "3. H<sub>2</sub>O", isTarget: false, note: "Không phải: H<sub>2</sub>O là nguyên liệu của pha sáng." },
            { text: "4. ATP", isTarget: false, note: "Không phải: ATP là sản phẩm trung gian của pha sáng, dùng ngay cho pha tối, không phải sản phẩm cuối của quang hợp." }
        ],
        correctAnswer: 2,
        maxChoices: 4,
        explanation: "Có <b>2 chất</b> là sản phẩm của quang hợp: <b>O<sub>2</sub></b> và <b>carbohydrate</b>."
    },
    {
        uid: "b4_sa_3", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 3",
        question: "Mía, ngô và lúa là ba loại thực vật được trồng phổ biến ở Việt Nam. Có bao nhiêu phát biểu sau đây <b>đúng</b>?",
        items: [
            { text: "1. Mía là thực vật C3, ngô và lúa là thực vật C4.", isTarget: false, note: "Sai: mía và ngô là thực vật C4, lúa là thực vật C3." },
            { text: "2. Trong điều kiện ánh sáng mạnh, lúa bị giảm năng suất nhiều nhất.", isTarget: false, note: "Sai: mỗi loài có điểm bão hòa ánh sáng riêng; không thể kết luận lúa giảm năng suất nhiều nhất chỉ vì lúa là C3." },
            { text: "3. Mía và ngô có 2 loại tế bào tham gia cố định CO<sub>2</sub> ở pha tối.", isTarget: true, note: "Đúng: mía, ngô là thực vật C4 — cố định CO<sub>2</sub> ở tế bào nhu mô thịt lá và tế bào bao bó mạch." },
            { text: "4. Ba loại cây này đều quang hợp tốt khi nồng độ CO<sub>2</sub> giảm xuống thấp.", isTarget: false, note: "Sai: thực vật C4 (mía, ngô) quang hợp tốt ở nồng độ CO<sub>2</sub> thấp; lúa (C3) thì không." }
        ],
        correctAnswer: 1,
        maxChoices: 4,
        explanation: "Chỉ có <b>1 phát biểu đúng</b> là phát biểu 3."
    }
,
    {
        uid: "b4_sa_4", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 4",
        type: "text",
        question: "Thế nào là quang hợp ở thực vật?",
        sampleAnswer: "Quang hợp là quá trình lục lạp hấp thụ năng lượng ánh sáng để tổng hợp chất hữu cơ (chủ yếu là gluxit) từ CO<sub>2</sub> và H<sub>2</sub>O, đồng thời giải phóng O<sub>2</sub>. Phương trình tổng quát: 6CO<sub>2</sub> + 6H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub>.",
        explanation: "Cần nêu đủ: nguyên liệu (CO<sub>2</sub>, H<sub>2</sub>O), năng lượng (ánh sáng), sản phẩm (chất hữu cơ, O<sub>2</sub>) và bào quan (lục lạp)."
    },
    {
        uid: "b4_sa_5", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 5",
        type: "text",
        question: "Thế nào là điểm bù ánh sáng?",
        sampleAnswer: "Điểm bù ánh sáng là cường độ ánh sáng tối thiểu mà tại đó cường độ quang hợp bằng cường độ hô hấp, nên lượng chất hữu cơ tạo ra vừa đủ bù lượng tiêu thụ.",
        explanation: "Dưới điểm bù, cây hô hấp mạnh hơn quang hợp và bị mất chất hữu cơ."
    },
    {
        uid: "b4_sa_6", topic: "b4", topicBadge: "Bài 4 • Quang hợp", title: "Câu 6",
        type: "text",
        question: "Thế nào là điểm bão hòa ánh sáng?",
        sampleAnswer: "Điểm bão hòa ánh sáng là cường độ ánh sáng tối đa mà từ đó cường độ quang hợp đạt cực đại; tăng thêm cường độ ánh sáng thì cường độ quang hợp không tăng nữa.",
        explanation: "Vượt điểm bão hòa, các enzim và chất nhận CO<sub>2</sub> đã hoạt động tối đa; ánh sáng quá mạnh còn có thể gây ức chế quang hợp."
    }
];

// =========================================================================
// 4. BÀI 6: HÔ HẤP Ở THỰC VẬT (18 CÂU ABCD)
// =========================================================================
const b6MCQ = [
    {
        uid: "b6_mcq_1", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 1,
        question: "Ở tế bào nhân thực, quá trình hô hấp tế bào chủ yếu diễn ra trong ………(1)………. Từ/cụm từ (1) là:",
        options: ["Lục lạp.", "Ribosome.", "Ti thể.", "Peroxisome."],
        correct: 2,
        explanation: "<b>Ti thể</b> là bào quan hô hấp: chu trình Krebs diễn ra ở chất nền ti thể, chuỗi truyền electron ở màng trong ti thể."
    },
    {
        uid: "b6_mcq_2", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 2,
        question: "Trong quá trình hô hấp tế bào, giai đoạn tạo ra nhiều ATP nhất là",
        options: ["chu trình Krebs.", "chuỗi truyền electron.", "lên men.", "đường phân."],
        correct: 1,
        explanation: "<b>Chuỗi truyền electron</b> tạo ra nhiều ATP nhất (khoảng 26 – 28 ATP cho 1 glucôzơ), nhờ lực đẩy proton qua ATP synthase."
    },
    {
        uid: "b6_mcq_3", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 3,
        question: "Khi nói về hô hấp ở thực vật, nhận định nào sau đây là <b>đúng</b>?",
        options: [
            "Hô hấp sáng giúp tăng lượng sản phẩm quang hợp.",
            "Thực vật không có cơ quan hô hấp chuyên trách.",
            "Phần năng lượng hô hấp thải ra dạng nhiệt là hao phí, không cần thiết.",
            "Phân giải kị khí gồm đường phân, chu trình Krebs và chuỗi truyền electron."
        ],
        correct: 1,
        explanation: "Thực vật <b>không có cơ quan hô hấp chuyên trách</b>; hô hấp diễn ra ở mọi tế bào sống, mạnh nhất ở rễ, hạt đang nảy mầm. Hô hấp sáng làm giảm sản phẩm quang hợp; nhiệt giúp duy trì nhiệt độ cơ thể; phân giải kị khí chỉ gồm đường phân và lên men."
    },
    {
        uid: "b6_mcq_4", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 4,
        question: "Hô hấp ở thực vật <b>không</b> có vai trò nào sau đây?",
        options: [
            "Tạo H<sub>2</sub>O cung cấp cho quang hợp.",
            "Tạo ra các hợp chất trung gian cho quá trình đồng hóa trong cơ thể.",
            "Tạo nhiệt năng để duy trì các hoạt động sống.",
            "Tạo ATP cung cấp cho mọi hoạt động sống."
        ],
        correct: 0,
        explanation: "Hô hấp tạo ATP, nhiệt và các hợp chất trung gian. Nước là nguyên liệu của quang hợp lấy từ đất qua rễ, không phải sản phẩm chính được hô hấp cung cấp cho quang hợp."
    },
    {
        uid: "b6_mcq_5", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 5,
        question: "Khi nói về hô hấp ở thực vật, phát biểu nào sau đây <b>sai</b>?",
        options: [
            "Cường độ hô hấp tỉ lệ thuận với nhiệt độ.",
            "Cường độ hô hấp tỉ lệ nghịch với hàm lượng nước của cơ thể và cơ quan hô hấp.",
            "Cường độ hô hấp tỉ lệ nghịch với nồng độ CO<sub>2</sub>.",
            "Phân giải kị khí là một cơ chế thích nghi của thực vật."
        ],
        correct: 1,
        explanation: "Cường độ hô hấp tỉ lệ <b>thuận</b> với hàm lượng nước: hạt khô hô hấp yếu, hạt ngậm nước hô hấp mạnh."
    },
    {
        uid: "b6_mcq_6", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 6,
        question: "Chất nhận electron cuối cùng trong chuỗi truyền electron của quá trình phosphoryl hóa oxi hóa là chất nào sau đây?",
        options: ["O<sub>2</sub>.", "H<sub>2</sub>O.", "NAD<sup>+</sup>.", "Pyruvic acid."],
        correct: 0,
        explanation: "<b>O<sub>2</sub></b> là chất nhận electron cuối cùng, kết hợp với H<sup>+</sup> tạo H<sub>2</sub>O ở màng trong ti thể."
    },
    {
        uid: "b6_mcq_7", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 7,
        question: "Cho 60 hạt đậu xanh vào bình thủy tinh, đổ nước ngập hạt, ngâm 2 – 3 giờ rồi gạn hết nước. Cắm nhiệt kế vào khối hạt, nút kín bình và đặt vào hộp xốp. Nhiệt độ trong bình thay đổi như thế nào trong 24 giờ?",
        options: ["Nhiệt độ trong bình tăng dần lên.", "Nhiệt độ trong bình giảm dần đi.", "Nhiệt độ trong bình giữ nguyên.", "Nhiệt độ trong bình lúc đầu giảm, sau đó tăng lên."],
        correct: 0,
        explanation: "Hạt nảy mầm hô hấp mạnh, giải phóng nhiệt. Bình kín, hộp xốp giữ nhiệt nên <b>nhiệt độ tăng dần</b>."
    },
    {
        uid: "b6_mcq_8", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 8,
        question: "Nguyên liệu chủ yếu của quá trình đường phân là",
        options: ["Sucrose.", "Glycogen.", "Glucose.", "Cellulose."],
        correct: 2,
        explanation: "Đường phân phân giải <b>glucose</b> (6C) thành 2 phân tử pyruvic acid (3C), tạo 2 ATP và 2 NADH."
    },
    {
        uid: "b6_mcq_9", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 9,
        question: "Trong quá trình hô hấp, giai đoạn đường phân có đặc điểm là",
        options: ["kị khí và xảy ra trong ti thể.", "hiếu khí và xảy ra trong ti thể.", "kị khí và xảy ra trong tế bào chất.", "hiếu khí và xảy ra trong tế bào chất."],
        correct: 2,
        explanation: "Đường phân <b>không cần O<sub>2</sub></b> và diễn ra ở <b>tế bào chất</b>, nên xảy ra cả trong điều kiện hiếu khí lẫn kị khí."
    },
    {
        uid: "b6_mcq_10", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 10,
        question: "Sơ đồ tóm tắt nào sau đây thể hiện đúng quá trình đường phân?",
        options: [
            "1 glucose → 2 pyruvic acid + 2 ATP + 2 NADH.",
            "1 glucose → 2 pyruvic acid + CO<sub>2</sub> + ATP + NADH.",
            "1 glucose → 2 pyruvic acid + nước + năng lượng.",
            "1 glucose → 2 CO<sub>2</sub> + nước + 2 ATP."
        ],
        correct: 0,
        explanation: "Đường phân: 1 glucose → 2 pyruvic acid + <b>2 ATP + 2 NADH</b>; không tạo CO<sub>2</sub>."
    },
    {
        uid: "b6_mcq_11", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 11,
        question: "Phương trình tổng quát của hô hấp tế bào với nguyên liệu glucose là ………(1)………. Từ/cụm từ (1) là:",
        options: [
            "C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O.",
            "6CO<sub>2</sub> + 6H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub>.",
            "6CO<sub>2</sub> + 6H<sub>2</sub>O + Q → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub>.",
            "C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O + Q (ATP + nhiệt)."
        ],
        correct: 3,
        explanation: "Hô hấp giải phóng năng lượng: phương trình phải có <b>Q (ATP + nhiệt)</b> ở sản phẩm."
    },
    {
        uid: "b6_mcq_12", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 12,
        question: "Các giai đoạn chính của hô hấp tế bào diễn ra theo trật tự ………(1)………. Từ/cụm từ (1) là:",
        options: [
            "Chu trình Krebs → Đường phân → Chuỗi truyền electron hô hấp.",
            "Đường phân → Chuỗi truyền electron hô hấp → Chu trình Krebs.",
            "Đường phân → Chu trình Krebs → Chuỗi truyền electron hô hấp.",
            "Chuỗi truyền electron hô hấp → Chu trình Krebs → Đường phân."
        ],
        correct: 2,
        explanation: "Trật tự đúng: <b>đường phân → chu trình Krebs → chuỗi truyền electron</b>."
    },
    {
        uid: "b6_mcq_13", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 13,
        question: "Cơ sở khoa học của biện pháp bảo quản nông sản khô phổ biến hiện nay là làm ………(1)………. Từ/cụm từ (1) là:",
        options: ["tăng nhẹ cường độ hô hấp tế bào.", "ngưng hoàn toàn quá trình hô hấp tế bào.", "giảm cường độ hô hấp tế bào tới mức tối thiểu.", "tăng cường độ hô hấp tế bào tới mức tối đa."],
        correct: 2,
        explanation: "Phơi khô làm giảm độ ẩm, đưa cường độ hô hấp xuống <b>mức tối thiểu</b> để giảm tiêu hao chất hữu cơ, nhờ đó bảo quản được lâu."
    },
    {
        uid: "b6_mcq_14", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 14, diagram: "limeWater",
        question: "Hình bên dưới mô tả thí nghiệm tìm hiểu hô hấp ở thực vật: hạt nảy mầm trong bình kín, nối với ống nghiệm chứa nước vôi trong. Dự đoán nào sau đây <b>đúng</b> về kết quả thí nghiệm?",
        options: ["Nước vôi ở ống nghiệm bị hút vào bình chứa hạt.", "Ống nghiệm chứa nước vôi xuất hiện nhiều khói trắng.", "Ống nghiệm chứa nước vôi bị vẩn đục.", "Nút cao su của bình chứa hạt nảy mầm bị bật ra."],
        correct: 2,
        explanation: "Hạt nảy mầm thải CO<sub>2</sub>; CO<sub>2</sub> làm <b>nước vôi trong bị vẩn đục</b> do tạo kết tủa CaCO<sub>3</sub>."
    },
    {
        uid: "b6_mcq_15", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 15,
        question: "Trong các phát biểu sau về hô hấp hiếu khí và lên men, có bao nhiêu phát biểu <b>sai</b>?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>1. Hô hấp hiếu khí cần oxi, còn lên men không cần oxi.<br>2. Trong hô hấp hiếu khí có chuỗi truyền electron, còn lên men thì không.<br>3. Sản phẩm cuối của hô hấp hiếu khí là CO<sub>2</sub> và H<sub>2</sub>O; của lên men là etanol hoặc acid lactic.<br>4. Hô hấp hiếu khí xảy ra ở tế bào chất, còn lên men xảy ra ở ti thể.</div>",
        options: ["1", "2", "4", "3"],
        correct: 0,
        explanation: "Chỉ phát biểu <b>4 sai</b>: hô hấp hiếu khí diễn ra ở tế bào chất và ti thể, còn lên men diễn ra ở tế bào chất."
    },
    {
        uid: "b6_mcq_16", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 16,
        question: "Có bao nhiêu lí do sau đây làm cây trên cạn bị ngập úng lâu ngày thì chết?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>(1) Rễ thiếu oxi nên hô hấp không bình thường.<br>(2) Lông hút bị chết.<br>(3) Cân bằng nước trong cây bị phá hủy.<br>(4) Cây thừa nước nên mọi tế bào đều hoạt động kém.</div>",
        options: ["1", "2", "3", "4"],
        correct: 2,
        explanation: "Có <b>3 lí do</b> (1), (2), (3). Lí do (4) không đúng: nước thừa không làm mọi tế bào hoạt động kém."
    },
    {
        uid: "b6_mcq_17", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 17,
        question: "Dùng 4 bình cách nhiệt: bình 1 chứa 1 kg hạt mới nhú mầm, bình 2 chứa 1 kg hạt khô, bình 3 chứa 1 kg hạt mới nhú mầm đã luộc chín, bình 4 chứa 0,5 kg hạt mới nhú mầm. Đậy kín 2 giờ, các điều kiện khác như nhau. Có bao nhiêu dự đoán sau đây <b>đúng</b>?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>I. Nhiệt độ ở cả 4 bình đều tăng.<br>II. Nhiệt độ ở bình 1 cao nhất.<br>III. Nồng độ O<sub>2</sub> ở bình 1 và bình 4 đều giảm.<br>IV. Nồng độ O<sub>2</sub> ở bình 3 tăng.</div>",
        options: ["2", "4", "3", "1"],
        correct: 0,
        explanation: "Có <b>2 dự đoán đúng</b> là II và III. I sai vì hạt khô và hạt luộc hô hấp rất yếu; IV sai vì bình 3 không tăng O<sub>2</sub>."
    },
    {
        uid: "b6_mcq_18", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", num: 18,
        question: "Thí nghiệm phát hiện hô hấp tạo CO<sub>2</sub> gồm các thao tác:<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>(1) Cho 50 g hạt mới nhú mầm vào bình thủy tinh.<br>(2) Không khí trong bình nhiều CO<sub>2</sub> nên nước vôi trong bị vẩn đục.<br>(3) Nút chặt bình bằng nút cao su gắn ống chữ U và phễu.<br>(4) Đặt đầu ngoài của ống chữ U vào ống nghiệm chứa nước vôi trong.<br>(5) Nước đẩy không khí trong bình vào ống nghiệm.<br>(6) Sau 1,5 – 2 giờ, rót nước từ từ qua phễu vào bình.</div>",
        options: ["(1) → (3) → (4) → (6) → (5) → (2).", "(2) → (1) → (3) → (4) → (6) → (5).", "(1) → (2) → (3) → (4) → (5) → (6).", "(2) → (3) → (4) → (1) → (5) → (6)."],
        correct: 0,
        explanation: "Thứ tự đúng: cho hạt vào bình (1) → nút kín và nối ống (3) → đặt ống vào nước vôi (4) → đợi rồi rót nước qua phễu (6) → nước đẩy khí sang ống nghiệm (5) → nước vôi vẩn đục (2)."
    }
];
// __B6MCQ_END__

// =========================================================================
// 5. BÀI 6: TRẮC NGHIỆM ĐÚNG – SAI (4 CÂU)
// =========================================================================
const b6TF = [
    {
        uid: "b6_tf_1", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", title: "Câu 1", diagramType: "co2Weeks",
        prompt: "Người ta giữ khoai tây một tuần trong không khí sạch, sau đó một tuần trong nitơ sạch, rồi lại một tuần trong không khí sạch. Lượng CO<sub>2</sub> giải phóng được biểu diễn trên đồ thị bên dưới. Mỗi nhận định sau đây đúng hay sai?",
        statements: [
            { label: "a", text: "Quá trình hô hấp làm chất lượng nông sản bị giảm.", isTrue: true, explanation: "<b>Đúng.</b> Hô hấp tiêu hao chất hữu cơ, làm giảm khối lượng và chất lượng nông sản." },
            { label: "b", text: "Ở tuần 1, quá trình hô hấp hiếu khí diễn ra bình thường.", isTrue: true, explanation: "<b>Đúng.</b> Tuần 1 khoai tây ở trong không khí sạch nên hô hấp hiếu khí bình thường." },
            { label: "c", text: "Ở tuần 2 xảy ra giai đoạn đầu hô hấp hiếu khí, giai đoạn sau chỉ xảy ra hô hấp kị khí.", isTrue: true, explanation: "<b>Đúng.</b> Đầu tuần 2 còn ít O<sub>2</sub> nên hô hấp hiếu khí tiếp tục; khi hết O<sub>2</sub> chỉ còn hô hấp kị khí (lên men)." },
            { label: "d", text: "Ở tuần 3, giai đoạn đầu các mô có oxi đẩy mạnh oxi hóa glucose thành acid pyruvic tham gia chu trình Krebs nên CO<sub>2</sub> thải ra tăng cao, sau đó hô hấp hiếu khí bình thường và lượng CO<sub>2</sub> ổn định trở lại.", isTrue: true, explanation: "<b>Đúng.</b> Khi có O<sub>2</sub> trở lại, hô hấp hiếu khí tăng mạnh làm CO<sub>2</sub> tăng, rồi ổn định." }
        ]
    },
    {
        uid: "b6_tf_2", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", title: "Câu 2",
        prompt: "Khi nói về hô hấp ở thực vật, mỗi phát biểu sau đây là đúng hay sai?",
        diagramType: null,
        statements: [
            { label: "a", text: "Hô hấp thực chất là một chuỗi phản ứng oxy hóa khử phân giải chất hữu cơ.", isTrue: true, explanation: "<b>Đúng.</b> Hô hấp gồm chuỗi phản ứng oxi hóa khử, phân giải chất hữu cơ và giải phóng năng lượng." },
            { label: "b", text: "Hô hấp phá vỡ các liên kết trong chất hữu cơ để giải phóng năng lượng; toàn bộ năng lượng giải phóng được tích lũy trong ATP.", isTrue: false, explanation: "<b>Sai.</b> Chỉ một phần năng lượng được tích lũy trong ATP, phần còn lại thải ra dưới dạng nhiệt." },
            { label: "c", text: "Bào quan thực hiện hô hấp chủ yếu ở thực vật là ti thể và lục lạp.", isTrue: false, explanation: "<b>Sai.</b> Hô hấp chủ yếu diễn ra ở <b>ti thể</b> (đường phân ở tế bào chất), không phải lục lạp." },
            { label: "d", text: "Hô hấp ở rễ mạnh vì tế bào rễ cần nhiều năng lượng để hút khoáng chủ động.", isTrue: true, explanation: "<b>Đúng.</b> Rễ hút khoáng chủ động cần ATP nên hô hấp ở rễ diễn ra mạnh." }
        ]
    },
    {
        uid: "b6_tf_3", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", title: "Câu 3",
        prompt: "Khi nói về lên men kị khí ở thực vật, mỗi phát biểu sau đây là đúng hay sai?",
        diagramType: null,
        statements: [
            { label: "a", text: "Khi tế bào thiếu oxygen thì quá trình đường phân sẽ bị ngưng trệ đầu tiên.", isTrue: false, explanation: "<b>Sai.</b> Đường phân không cần O<sub>2</sub> nên vẫn diễn ra; khi thiếu O<sub>2</sub>, pyruvic acid chuyển sang lên men." },
            { label: "b", text: "Hiệu quả chuyển hóa năng lượng của lên men cao hơn hô hấp hiếu khí.", isTrue: false, explanation: "<b>Sai.</b> Lên men chỉ tạo 2 ATP/glucose, thấp hơn nhiều so với hô hấp hiếu khí (khoảng 30 – 32 ATP)." },
            { label: "c", text: "Giai đoạn đường phân diễn ra ở tế bào chất, giai đoạn lên men xảy ra ở ti thể.", isTrue: false, explanation: "<b>Sai.</b> Cả đường phân và lên men đều diễn ra ở <b>tế bào chất</b>." },
            { label: "d", text: "Quá trình lên men rượu và lên men lactic đều giải phóng CO<sub>2</sub>.", isTrue: false, explanation: "<b>Sai.</b> Chỉ lên men rượu giải phóng CO<sub>2</sub>; lên men lactic không tạo CO<sub>2</sub>." }
        ]
    },
    {
        uid: "b6_tf_4", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", title: "Câu 4",
        prompt: "Khi nói về ứng dụng của hô hấp ở thực vật, mỗi phát biểu sau đây là đúng hay sai?",
        diagramType: null,
        statements: [
            { label: "a", text: "Để bảo quản hạt cần phơi khô hạt để giảm độ ẩm, qua đó giảm cường độ hô hấp.", isTrue: true, explanation: "<b>Đúng.</b> Hạt khô có độ ẩm thấp nên hô hấp yếu, giảm tiêu hao chất hữu cơ." },
            { label: "b", text: "Quá trình hô hấp làm nhiệt độ môi trường bảo quản tăng.", isTrue: true, explanation: "<b>Đúng.</b> Hô hấp giải phóng nhiệt, làm nhiệt độ khối nông sản tăng." },
            { label: "c", text: "Ở hạt khô, nếu được tăng độ ẩm thì cường độ hô hấp của hạt sẽ tăng.", isTrue: true, explanation: "<b>Đúng.</b> Độ ẩm tăng kích thích hạt hô hấp mạnh, có thể nảy mầm." },
            { label: "d", text: "Để bảo quản rau tươi, cần sấy khô rau trước khi đem vào tủ lạnh.", isTrue: false, explanation: "<b>Sai.</b> Rau tươi cần độ ẩm và nhiệt độ thấp; sấy khô làm rau mất nước, héo và hỏng." }
        ]
    }
];
// __B6TF_END__

// =========================================================================
// 6. BÀI 6: TRẢ LỜI NGẮN (3 CÂU)
// =========================================================================
const b6SA = [
    {
        uid: "b6_sa_1", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", title: "Câu 1",
        question: "Trong số các chất sau: <b>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, O<sub>2</sub>, CO<sub>2</sub>, H<sub>2</sub>O</b> — có bao nhiêu chất là nguyên liệu của hô hấp?",
        items: [
            { text: "1. C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>", isTarget: true, note: "Đúng: glucose là nguyên liệu chính của hô hấp." },
            { text: "2. O<sub>2</sub>", isTarget: true, note: "Đúng: O<sub>2</sub> là nguyên liệu của hô hấp hiếu khí." },
            { text: "3. CO<sub>2</sub>", isTarget: false, note: "Không phải: CO<sub>2</sub> là sản phẩm của hô hấp." },
            { text: "4. H<sub>2</sub>O", isTarget: false, note: "Không phải: H<sub>2</sub>O là sản phẩm của hô hấp hiếu khí." }
        ],
        correctAnswer: 2,
        maxChoices: 4,
        explanation: "Có <b>2 chất</b> là nguyên liệu của hô hấp: <b>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> và O<sub>2</sub></b>."
    },
    {
        uid: "b6_sa_2", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", title: "Câu 2",
        question: "Trong số các chất sau: <b>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, O<sub>2</sub>, CO<sub>2</sub>, H<sub>2</sub>O, ATP</b> — có bao nhiêu chất là sản phẩm chính của hô hấp?",
        items: [
            { text: "1. C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>", isTarget: false, note: "Không phải: glucose là nguyên liệu." },
            { text: "2. O<sub>2</sub>", isTarget: false, note: "Không phải: O<sub>2</sub> là nguyên liệu của hô hấp hiếu khí." },
            { text: "3. CO<sub>2</sub>", isTarget: true, note: "Đúng: CO<sub>2</sub> là sản phẩm của hô hấp." },
            { text: "4. H<sub>2</sub>O", isTarget: true, note: "Đúng: H<sub>2</sub>O là sản phẩm của hô hấp hiếu khí." },
            { text: "5. ATP", isTarget: true, note: "Đúng: ATP là sản phẩm năng lượng của hô hấp." }
        ],
        correctAnswer: 3,
        maxChoices: 5,
        explanation: "Có <b>3 chất</b> là sản phẩm chính của hô hấp: <b>CO<sub>2</sub>, H<sub>2</sub>O và ATP</b>."
    },
    {
        uid: "b6_sa_3", topic: "b6", topicBadge: "Bài 6 • Hô hấp TV", title: "Câu 3",
        question: "Trong số các nhân tố sau: <b>hàm lượng nước, nhiệt độ, nồng độ O<sub>2</sub>, nồng độ CO<sub>2</sub></b> — có bao nhiêu nhân tố mà khi tăng thì cường độ hô hấp giảm?",
        items: [
            { text: "1. Hàm lượng nước", isTarget: false, note: "Không phải: nước tăng thì hô hấp tăng." },
            { text: "2. Nhiệt độ", isTarget: false, note: "Không phải: trong khoảng thích hợp, nhiệt độ tăng thì hô hấp tăng." },
            { text: "3. Nồng độ O<sub>2</sub>", isTarget: false, note: "Không phải: O<sub>2</sub> tăng (đến mức bão hòa) thì hô hấp hiếu khí tăng." },
            { text: "4. Nồng độ CO<sub>2</sub>", isTarget: true, note: "Đúng: CO<sub>2</sub> tăng ức chế hô hấp." }
        ],
        correctAnswer: 1,
        maxChoices: 4,
        explanation: "Chỉ có <b>1 nhân tố</b>: <b>nồng độ CO<sub>2</sub></b> tăng thì cường độ hô hấp giảm."
    }
];
// __B6SA_END__

// =========================================================================
// 7. BÀI 10: HỆ TUẦN HOÀN (18 CÂU ABCD)
// =========================================================================
const b10MCQ = [
    {
        uid: "b10_mcq_1", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 1,
        question: "Hệ tuần hoàn của động vật được cấu tạo từ các bộ phận sau:",
        options: [
            "dịch tuần hoàn, tim và hệ thống mạch máu.",
            "động mạch, mao mạch và tĩnh mạch.",
            "tâm nhĩ, tâm thất, buồng tim và van tim.",
            "nút xoang nhĩ, nút nhĩ thất, bó His và mạng lưới Purkinje."
        ],
        correct: 0,
        explanation: "Hệ tuần hoàn gồm <b>dịch tuần hoàn (máu/dịch mô), tim và hệ thống mạch máu</b>. Các phương án còn lại chỉ nêu một phần cấu trúc."
    },
    {
        uid: "b10_mcq_2", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 2,
        question: "Chức năng quan trọng nhất của hệ tuần hoàn là",
        options: ["vận chuyển các chất từ nơi này đến nơi khác trong cơ thể.", "duy trì cân bằng nội môi.", "điều hòa nhiệt độ.", "bảo vệ cơ thể chống bệnh tật."],
        correct: 0,
        explanation: "Chức năng quan trọng nhất là <b>vận chuyển</b> O<sub>2</sub>, chất dinh dưỡng, CO<sub>2</sub> và hormone; các chức năng khác là phụ."
    },
    {
        uid: "b10_mcq_3", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 3,
        question: "Huyết áp là gì?",
        options: [
            "Lực co bóp của tâm nhĩ đẩy máu vào mạch tạo nên huyết áp của mạch.",
            "Là áp lực của máu tác động lên thành mạch.",
            "Là áp lực của tâm thất đẩy máu vào mạch.",
            "Lực co bóp của tim nhận máu từ tĩnh mạch tạo nên huyết áp của mạch."
        ],
        correct: 1,
        explanation: "<b>Huyết áp</b> là áp lực của máu tác động lên thành mạch, do lực co bóp của tim và sức cản của mạch tạo ra."
    },
    {
        uid: "b10_mcq_4", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 4,
        question: "Huyết áp thấp nhất ở mạch máu nào?",
        options: ["Động mạch chủ", "Tĩnh mạch", "Mao mạch", "Động mạch phổi"],
        correct: 1,
        explanation: "Huyết áp giảm dần theo chiều máu chảy: động mạch → mao mạch → tĩnh mạch, nên <b>tĩnh mạch</b> có huyết áp thấp nhất."
    },
    {
        uid: "b10_mcq_5", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 5,
        question: "Ở người, cơ quan nào sau đây thuộc hệ tuần hoàn?",
        options: ["Thận.", "Ruột.", "Tim.", "Phổi."],
        correct: 2,
        explanation: "<b>Tim</b> là cơ quan trung tâm của hệ tuần hoàn. Thận, ruột, phổi thuộc các hệ cơ quan khác."
    },
    {
        uid: "b10_mcq_6", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 6,
        question: "Hệ tuần hoàn kín có ở nhóm động vật nào?",
        options: [
            "Chỉ có ở động vật có xương sống.",
            "Chỉ có ở mực ống, bạch tuộc, giun đốt.",
            "Chỉ có ở đa số động vật thân mềm và chân khớp.",
            "Mực ống, bạch tuộc, giun đốt và động vật có dây sống."
        ],
        correct: 3,
        explanation: "Hệ tuần hoàn kín có ở <b>mực ống, bạch tuộc, giun đốt và động vật có dây sống</b> (gồm cá, lưỡng cư, bò sát, chim, thú)."
    },
    {
        uid: "b10_mcq_7", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 7,
        question: "Ở động vật có hệ tuần hoàn hở, máu trao đổi chất với tế bào",
        options: ["qua thành tĩnh mạch và mao mạch.", "qua thành động mạch và mao mạch.", "trực tiếp giữa máu với các tế bào.", "qua thành động mạch và tĩnh mạch."],
        correct: 2,
        explanation: "Hệ tuần hoàn hở không có mao mạch nối; máu tràn vào khoang cơ thể và <b>trao đổi chất trực tiếp</b> với tế bào."
    },
    {
        uid: "b10_mcq_8", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 8,
        question: "Hệ tuần hoàn hở <b>không</b> có bộ phận nào sau đây?",
        options: ["Tim", "Động mạch", "Mao mạch", "Tĩnh mạch"],
        correct: 2,
        explanation: "Hệ tuần hoàn hở <b>không có mao mạch</b>; máu từ động mạch tràn vào khoang cơ thể rồi về tim qua các ống góp."
    },
    {
        uid: "b10_mcq_9", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 9,
        question: "Phát biểu nào sau đây về tuần hoàn máu của người bình thường là đúng?",
        options: ["Tim hoạt động không có tính chu kỳ.", "Huyết áp cao nhất ở tĩnh mạch.", "Vận tốc máu thấp nhất ở mao mạch.", "Hệ tuần hoàn kép, tim 3 ngăn."],
        correct: 2,
        explanation: "Mao mạch có tổng tiết diện lớn nhất nên <b>vận tốc máu thấp nhất</b>, tạo điều kiện trao đổi chất. Tim người 4 ngăn, hoạt động theo chu kỳ."
    },
    {
        uid: "b10_mcq_10", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 10,
        question: "Ý nào sau đây <b>không</b> phải là đặc tính của huyết áp?",
        options: [
            "Huyết áp cực đại ứng với lực co tim, huyết áp cực tiểu ứng với lúc tim dãn.",
            "Tim đập nhanh và mạnh làm tăng huyết áp, tim đập chậm và yếu làm huyết áp hạ.",
            "Càng xa tim, huyết áp càng hạ.",
            "Sự tăng dần huyết áp là do ma sát của máu với thành mạch và giữa các phân tử máu với nhau."
        ],
        correct: 3,
        explanation: "Ma sát làm huyết áp <b>giảm dần</b> khi đi xa tim, không phải tăng dần."
    },
    {
        uid: "b10_mcq_11", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 11,
        question: "Ở người trưởng thành, thời gian mỗi chu kỳ hoạt động của tim trung bình là",
        options: [
            "0,8 giây, trong đó tâm nhĩ co 0,1 giây, tâm thất co 0,3 giây, dãn chung 0,4 giây.",
            "0,6 giây, trong đó tâm nhĩ co 0,1 giây, tâm thất co 0,2 giây, dãn chung 0,6 giây.",
            "0,1 giây, trong đó tâm nhĩ co 0,2 giây, tâm thất co 0,3 giây, dãn chung 0,5 giây.",
            "0,12 giây, trong đó tâm nhĩ co 0,2 giây, tâm thất co 0,4 giây, dãn chung 0,6 giây."
        ],
        correct: 0,
        explanation: "Một chu kỳ tim khoảng <b>0,8 giây</b> ở người trưởng thành: tâm nhĩ co 0,1 s, tâm thất co 0,3 s, dãn chung 0,4 s."
    },
    {
        uid: "b10_mcq_12", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 12,
        question: "Một học sinh giải thích câu nói “Máu ở tĩnh mạch phổi có nồng độ O<sub>2</sub> cao hơn so với máu ở tĩnh mạch chủ”. Có bao nhiêu giải thích sau đây đúng?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>I. Tĩnh mạch chủ là dòng máu đi từ các cơ quan về tim nên nghèo oxygen.<br>II. Tĩnh mạch phổi là dòng máu đi từ mao mạch phổi về tim nên giàu oxygen.<br>III. Tĩnh mạch chủ là dòng máu về tim nên nghèo oxygen.<br>IV. Tĩnh mạch phổi là dòng máu đi đến phổi.</div>",
        options: ["1", "2", "3", "4"],
        correct: 2,
        explanation: "Có <b>3 giải thích đúng</b> là I, II và III: tĩnh mạch chủ đưa máu nghèo oxygen từ các cơ quan về tim, còn tĩnh mạch phổi đưa máu giàu oxygen từ phổi về tim. IV sai vì tĩnh mạch phổi đưa máu từ phổi về tim, không phải đến phổi."
    },
    {
        uid: "b10_mcq_13", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 13,
        question: "Trái cây, rau xanh tốt cho hệ tuần hoàn; thừa cân, béo phì tăng nguy cơ cao huyết áp, đái tháo đường; căng thẳng kéo dài hạn chế tuần hoàn; hút thuốc lá tăng nguy cơ xơ vữa động mạch, nhồi máu cơ tim. Để hệ tuần hoàn khỏe mạnh, nên thực hiện tối đa bao nhiêu chỉ dẫn sau?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>I. Tập thể dục thường xuyên và khoa học.<br>II. Giữ tâm trạng thoải mái và nói không với thuốc lá.<br>III. Giữ trọng lượng cơ thể ở mức phù hợp.<br>IV. Sử dụng hợp lí trái cây và rau xanh trong khẩu phần ăn.</div>",
        options: ["1", "4", "2", "3"],
        correct: 1,
        explanation: "Cả <b>4 chỉ dẫn</b> đều phù hợp và đều xuất phát từ các thông tin đã cho."
    },
    {
        uid: "b10_mcq_14", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 14,
        question: "Động vật nào sau đây có hệ tuần hoàn hở?",
        options: ["Ốc sên.", "Rắn hổ mang.", "Giun đốt.", "Cá rô đồng."],
        correct: 0,
        explanation: "<b>Ốc sên</b> (thân mềm) có hệ tuần hoàn hở. Rắn, cá có hệ kín; giun đốt có hệ kín."
    },
    {
        uid: "b10_mcq_15", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 15,
        question: "Ghép nội dung hai cột để được câu đúng về các mạch máu:<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>1. Động mạch — a. Mạch từ nhỏ đến lớn, đưa máu từ cơ quan về tim.<br>2. Mao mạch — b. Mạch từ lớn đến nhỏ, đưa máu từ tim đến cơ quan.<br>3. Tĩnh mạch — c. Nối động mạch nhỏ nhất với tĩnh mạch nhỏ nhất, nơi trao đổi chất.</div>",
        options: ["1-a, 2-b, 3-c.", "1-c, 2-a, 3-b.", "1-b, 2-c, 3-a.", "1-a, 2-c, 3-b."],
        correct: 2,
        explanation: "Ghép đúng: <b>1 – b</b> (động mạch), <b>2 – c</b> (mao mạch), <b>3 – a</b> (tĩnh mạch)."
    },
    {
        uid: "b10_mcq_16", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 16,
        question: "Có bao nhiêu nhận định đúng về hệ tuần hoàn hở?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>(1) Tim bơm máu vào động mạch với áp lực mạnh; máu chảy liên tục qua mao mạch, tĩnh mạch về tim.<br>(2) Máu trao đổi chất trực tiếp với tế bào rồi về tim theo các ống góp.<br>(3) Máu chảy trong động mạch dưới áp lực cao nên tốc độ nhanh, tim thu hồi máu nhanh.<br>(4) Hệ tuần hoàn hở có thể là hệ đơn hoặc hệ kép.</div>",
        options: ["1", "2", "3", "4"],
        correct: 0,
        explanation: "Chỉ <b>1 nhận định đúng</b> là (2). (1) sai vì không có mao mạch; (3) sai vì áp lực thấp; (4) sai vì hệ hở chỉ là hệ đơn."
    },
    {
        uid: "b10_mcq_17", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 17,
        question: "Bộ phận phát xung điện trong hệ dẫn truyền tim là",
        options: ["mạng Purkinje.", "bó His.", "nút xoang nhĩ.", "nút nhĩ thất."],
        correct: 2,
        explanation: "<b>Nút xoang nhĩ</b> tự phát xung điện, khởi đầu mỗi chu kỳ tim; xung lan qua nút nhĩ thất, bó His và mạng Purkinje."
    },
    {
        uid: "b10_mcq_18", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", num: 18,
        question: "Điều <b>không</b> phải là ưu điểm của hệ tuần hoàn kín so với hệ tuần hoàn hở là",
        options: [
            "tốc độ máu chảy nhanh hơn, máu đi được xa hơn.",
            "tim hoạt động ít tốn năng lượng hơn.",
            "máu đến các cơ quan nhanh nên đáp ứng nhu cầu trao đổi khí và chất.",
            "máu chảy trong động mạch với áp lực cao hoặc trung bình."
        ],
        correct: 1,
        explanation: "Hệ kín không có ưu điểm <b>tim ít tốn năng lượng hơn</b>; ngược lại, áp lực cao nên tim phải co bóp mạnh hơn."
    }
];
// __B10MCQ_END__

// =========================================================================
// 8. BÀI 10: TRẮC NGHIỆM ĐÚNG – SAI (7 CÂU)
// =========================================================================
const b10TF = [
    {
        uid: "b10_tf_1", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 1",
        prompt: "Mỗi nhận định sau là đúng hay sai khi nói về hệ tuần hoàn hở?",
        diagramType: null,
        statements: [
            { label: "a", text: "Hệ tuần hoàn hở có ở các loài động vật thuộc nhóm côn trùng, thân mềm.", isTrue: true, explanation: "<b>Đúng.</b> Côn trùng và đa số thân mềm (ốc sên...) có hệ tuần hoàn hở." },
            { label: "b", text: "Hệ tuần hoàn hở có hệ thống mao mạch nối động mạch với tĩnh mạch.", isTrue: false, explanation: "<b>Sai.</b> Hệ hở <b>không có mao mạch</b>; máu tràn vào khoang cơ thể." },
            { label: "c", text: "Máu tiếp xúc trực tiếp với tế bào.", isTrue: true, explanation: "<b>Đúng.</b> Máu tràn vào khoang cơ thể nên trao đổi chất trực tiếp với tế bào." },
            { label: "d", text: "Máu chảy với áp lực thấp.", isTrue: true, explanation: "<b>Đúng.</b> Áp lực máu trong hệ hở thấp nên tốc độ máu chảy chậm." }
        ]
    },
    {
        uid: "b10_tf_2", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 2",
        prompt: "Khi nói về hoạt động của tim, mỗi mệnh đề sau là đúng hay sai?",
        diagramType: null,
        statements: [
            { label: "a", text: "Ở hầu hết các loài động vật, nhịp tim tỉ lệ thuận với khối lượng cơ thể.", isTrue: false, explanation: "<b>Sai.</b> Nhịp tim tỉ lệ <b>nghịch</b> với khối lượng cơ thể: thú nhỏ (chuột) tim đập nhanh hơn thú lớn (voi)." },
            { label: "b", text: "Chu kỳ hoạt động của tim gồm 3 pha: co tâm nhĩ, co tâm thất và dãn chung.", isTrue: true, explanation: "<b>Đúng.</b> Tim hoạt động theo 3 pha liên tiếp trên." },
            { label: "c", text: "Tim hoạt động suốt đời không mỏi vì ở tim có hệ dẫn truyền tự động phát nhịp.", isTrue: false, explanation: "<b>Sai.</b> Hệ dẫn truyền giúp tim <b>tự động phát nhịp</b>, nhưng không phải lí do tim không mỏi. Tim làm việc suốt đời mà không mỏi vì mỗi chu kì có <b>pha dãn chung</b> (0,4 s, bằng một nửa chu kì) để cơ tim nghỉ ngơi và hồi phục." },
            { label: "d", text: "Do một nửa chu kỳ hoạt động của tim là pha dãn chung nên tim có thể hoạt động suốt đời mà không mỏi.", isTrue: true, explanation: "<b>Đúng.</b> Thời gian dãn chung 0,4 s trong chu kỳ 0,8 s giúp cơ tim có thời gian nghỉ và hồi phục." }
        ]
    },
    {
        uid: "b10_tf_3", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 3", diagramType: "bloodPressure",
        prompt: "Quan sát đồ thị bên dưới, mỗi nhận định sau đây là đúng hay sai về huyết áp và vận tốc máu trong hệ mạch?",
        statements: [
            { label: "a", text: "Huyết áp là áp lực của máu lên thành mạch.", isTrue: true, explanation: "<b>Đúng.</b> Đây là định nghĩa của huyết áp." },
            { label: "b", text: "Huyết áp tối đa là giá trị huyết áp cao nhất được đo khi tâm thất dãn.", isTrue: false, explanation: "<b>Sai.</b> Huyết áp tối đa đo khi <b>tâm thất co</b>; khi tâm thất dãn là huyết áp tối thiểu." },
            { label: "c", text: "Vận tốc máu chảy qua hệ mạch tỉ lệ thuận với tổng tiết diện mặt cắt ngang của mạch máu.", isTrue: false, explanation: "<b>Sai.</b> Vận tốc máu tỉ lệ <b>nghịch</b> với tổng tiết diện: mao mạch có tổng tiết diện lớn nhất nên vận tốc thấp nhất." },
            { label: "d", text: "Vận tốc máu cao nhất ở động mạch và thấp nhất ở mao mạch.", isTrue: true, explanation: "<b>Đúng.</b> Động mạch có tiết diện nhỏ nên vận tốc cao; mao mạch có tổng tiết diện lớn nên vận tốc thấp." }
        ]
    },
    {
        uid: "b10_tf_4", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 4", diagramType: "openCirculation",
        prompt: "Hình bên dưới mô tả hệ tuần hoàn hở ở động vật. Mỗi nhận định sau đây là đúng hay sai?",
        statements: [
            { label: "a", text: "Máu từ tim bơm đi lưu thông liên tục trong mạch: từ động mạch qua mao mạch, tĩnh mạch rồi về tim.", isTrue: false, explanation: "<b>Sai.</b> Mô tả này đúng với hệ tuần hoàn kín; hệ hở không có mao mạch." },
            { label: "b", text: "Hệ tuần hoàn có máu chảy trong mạch được nối liên tục.", isTrue: false, explanation: "<b>Sai.</b> Hệ hở có một đoạn máu tràn ra khoang cơ thể, không chảy trong mạch kín liên tục." },
            { label: "c", text: "Hệ tuần hoàn có một đoạn máu không chảy trong mạch kín.", isTrue: true, explanation: "<b>Đúng.</b> Máu tràn vào khoang cơ thể (khoang máu) trước khi về tim." },
            { label: "d", text: "Máu từ tim qua hệ thống động mạch tràn vào khoang máu, trộn với nước mô thành hỗn hợp máu – nước mô, trao đổi chất với tế bào rồi về tim qua tĩnh mạch.", isTrue: true, explanation: "<b>Đúng.</b> Đây là đường đi của máu trong hệ tuần hoàn hở." }
        ]
    },
    {
        uid: "b10_tf_5", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 5", diagramType: "closedCirculation",
        prompt: "Hình bên dưới mô tả hệ tuần hoàn kín ở động vật. Mỗi nhận định sau đây là đúng hay sai?",
        statements: [
            { label: "a", text: "Máu từ tim bơm đi lưu thông liên tục trong mạch: từ động mạch qua mao mạch, tĩnh mạch rồi về tim.", isTrue: true, explanation: "<b>Đúng.</b> Đây là đặc trưng của hệ tuần hoàn kín." },
            { label: "b", text: "Hệ tuần hoàn có máu chảy trong mạch được nối liên tục.", isTrue: true, explanation: "<b>Đúng.</b> Máu không tràn ra khỏi mạch, trao đổi chất qua thành mao mạch." },
            { label: "c", text: "Hệ tuần hoàn có một đoạn máu đổ ra khoang cơ thể.", isTrue: false, explanation: "<b>Sai.</b> Đặc điểm này thuộc hệ tuần hoàn hở." },
            { label: "d", text: "Máu xuất phát từ tim → động mạch → khoang cơ thể → tĩnh mạch → tim.", isTrue: false, explanation: "<b>Sai.</b> Đường đi này là của hệ tuần hoàn hở; hệ kín đi qua mao mạch." }
        ]
    },
    {
        uid: "b10_tf_6", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 6", diagramType: "fishCirculation",
        prompt: "Hình bên dưới mô tả đường đi của máu (bắt đầu từ tim) ở hệ tuần hoàn đơn của cá xương. Mỗi nhận định sau đây là đúng hay sai?",
        statements: [
            { label: "a", text: "Tim → động mạch mang → mao mạch mang → động mạch lưng → mao mạch các cơ quan → tĩnh mạch chủ → tim.", isTrue: true, explanation: "<b>Đúng.</b> Cá có hệ tuần hoàn đơn: máu qua mang trao đổi khí rồi đi nuôi cơ thể." },
            { label: "b", text: "Tim → động mạch mang → mao mạch mang → tĩnh mạch chủ → tim.", isTrue: false, explanation: "<b>Sai.</b> Máu phải đi tiếp đến mao mạch các cơ quan rồi mới về tim." },
            { label: "c", text: "Tim làm nhiệm vụ đẩy máu đi và tạo áp lực máu.", isTrue: true, explanation: "<b>Đúng.</b> Tim co bóp tạo áp lực đẩy máu vào động mạch." },
            { label: "d", text: "Tại mao mạch các cơ quan là nơi thực hiện trao đổi chất với các tế bào.", isTrue: true, explanation: "<b>Đúng.</b> Thành mao mạch mỏng, tổng tiết diện lớn, tạo điều kiện trao đổi chất." }
        ]
    },
    {
        uid: "b10_tf_7", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 7",
        prompt: "Một học sinh giải thích câu nói “tác động của rượu, bia rất xấu đối với hoạt động thần kinh, cần xử phạt nặng người sử dụng rượu, bia khi tham gia giao thông”. Mỗi giải thích sau đây đúng hay sai?",
        diagramType: null,
        statements: [
            { label: "a", text: "Rượu bia uống vào sẽ kích thích thần kinh hoạt động mạnh.", isTrue: false, explanation: "<b>Sai.</b> Rượu, bia <b>ức chế</b> hoạt động thần kinh, làm giảm khả năng phản xạ." },
            { label: "b", text: "Rượu, bia làm tim đập nhanh, mạnh dẫn đến huyết áp tăng cao.", isTrue: true, explanation: "<b>Đúng.</b> Rượu kích thích tim đập nhanh, mạch co lại nên huyết áp tăng." },
            { label: "c", text: "Người uống nhiều rượu, bia không làm chủ được bản thân, dễ nổi nóng và có hành động thiếu chính xác.", isTrue: true, explanation: "<b>Đúng.</b> Thần kinh bị ức chế nên khả năng phán đoán và phản xạ giảm." },
            { label: "d", text: "Việc xử phạt người sử dụng rượu, bia khi tham gia giao thông góp phần bảo vệ tính mạng người dân.", isTrue: true, explanation: "<b>Đúng.</b> Hạn chế tai nạn do rượu, bia gây ra giúp bảo vệ tính mạng và an toàn giao thông." }
        ]
    }
];
// __B10TF_END__

// =========================================================================
// 9. BÀI 10: TRẢ LỜI NGẮN (6 CÂU)
// =========================================================================
const b10SA = [
    {
        uid: "b10_sa_1", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 1",
        question: "Để phòng tránh bệnh tim mạch, mỗi người cần thực hiện bao nhiêu biện pháp sau: <b>chế độ dinh dưỡng đầy đủ; bôi kem chống nắng mỗi ngày; tiêm chủng đầy đủ trước khi mang thai; hoạt động thể dục thể thao phù hợp; khám sức khỏe định kì; đảm bảo môi trường sống sạch sẽ</b>?",
        items: [
            { text: "1. Chế độ dinh dưỡng đầy đủ", isTarget: true, note: "Đúng: dinh dưỡng hợp lí giúp kiểm soát mỡ máu, huyết áp và cân nặng." },
            { text: "2. Bôi kem chống nắng mỗi ngày", isTarget: false, note: "Không phải: biện pháp này bảo vệ da, không trực tiếp phòng bệnh tim mạch." },
            { text: "3. Tiêm chủng đầy đủ trước khi mang thai", isTarget: false, note: "Không phải: biện pháp này bảo vệ thai nhi, không trực tiếp phòng bệnh tim mạch." },
            { text: "4. Hoạt động thể dục thể thao phù hợp", isTarget: true, note: "Đúng: vận động giúp tim khỏe, giảm huyết áp và nguy cơ béo phì." },
            { text: "5. Khám sức khỏe định kì", isTarget: true, note: "Đúng: phát hiện sớm các yếu tố nguy cơ tim mạch." },
            { text: "6. Đảm bảo môi trường sống sạch sẽ", isTarget: false, note: "Không phải: biện pháp này phòng bệnh lây nhiễm, không trực tiếp phòng bệnh tim mạch." }
        ],
        correctAnswer: 3,
        maxChoices: 6,
        explanation: "Có <b>3 biện pháp</b> là 1, 4 và 5."
    },
    {
        uid: "b10_sa_2", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 2",
        type: "text",
        question: "Ở người trưởng thành, huyết áp tối đa bình thường trong khoảng 90 – 140 mmHg, huyết áp tối thiểu trong khoảng 60 – 90 mmHg. Huyết áp tối đa cao hơn chỉ số nào thì được coi là tăng huyết áp?",
        sampleAnswer: "Huyết áp tối đa cao hơn <b>140 mmHg</b> (kèm huyết áp tối thiểu cao hơn 90 mmHg) được coi là tăng huyết áp.",
        explanation: "Người trưởng thành có huyết áp tối đa trên 140 mmHg được xếp vào nhóm tăng huyết áp."
    },
    {
        uid: "b10_sa_3", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 3", diagram: "cardiacCycle",
        type: "text",
        question: "Hình bên dưới biểu thị chu kì hoạt động của tim người trưởng thành bình thường, gồm co tâm nhĩ, co tâm thất và dãn chung. Cả hai tâm nhĩ và tâm thất có thời gian nghỉ đồng thời là bao nhiêu?",
        sampleAnswer: "Thời gian nghỉ đồng thời là <b>0,4 giây</b> — pha dãn chung trong chu kỳ tim 0,8 giây.",
        explanation: "Chu kỳ tim 0,8 s: tâm nhĩ co 0,1 s, tâm thất co 0,3 s, dãn chung 0,4 s."
    },
    {
        uid: "b10_sa_4", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 4",
        question: "Cho các nhóm động vật: <b>lưỡng cư, bò sát, sâu bọ, cá, thú, giun đất, chim và ếch nhái</b>. Có bao nhiêu nhóm động vật có hệ tuần hoàn kép?",
        items: [
            { text: "1. Lưỡng cư", isTarget: true, note: "Có: tim 3 ngăn, 2 vòng tuần hoàn." },
            { text: "2. Bò sát", isTarget: true, note: "Có: tim 3 ngăn (có vách hụt), 2 vòng tuần hoàn." },
            { text: "3. Sâu bọ", isTarget: false, note: "Không: sâu bọ có hệ tuần hoàn hở, đơn." },
            { text: "4. Cá", isTarget: false, note: "Không: cá có hệ tuần hoàn đơn, tim 2 ngăn." },
            { text: "5. Thú", isTarget: true, note: "Có: tim 4 ngăn, 2 vòng tuần hoàn." },
            { text: "6. Giun đất", isTarget: false, note: "Không: hệ tuần hoàn kín nhưng đơn (tim phụ, không có tim thật)." },
            { text: "7. Chim", isTarget: true, note: "Có: tim 4 ngăn, 2 vòng tuần hoàn." },
            { text: "8. Ếch nhái", isTarget: false, note: "Không tính riêng: ếch nhái thuộc lưỡng cư, đã tính ở mục 1." }
        ],
        correctAnswer: 4,
        maxChoices: 8,
        explanation: "Có <b>4 nhóm</b> có hệ tuần hoàn kép: lưỡng cư, bò sát, thú, chim."
    },
    {
        uid: "b10_sa_5", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 5",
        question: "Cho các nhóm động vật: <b>giun tròn, giun đất, côn trùng, lưỡng cư, bò sát, giáp xác và ruột khoang</b>. Có bao nhiêu nhóm động vật có hệ tuần hoàn hở?",
        items: [
            { text: "1. Giun tròn", isTarget: false, note: "Không có hệ tuần hoàn." },
            { text: "2. Giun đất", isTarget: false, note: "Hệ tuần hoàn kín." },
            { text: "3. Côn trùng", isTarget: true, note: "Có: hệ tuần hoàn hở." },
            { text: "4. Lưỡng cư", isTarget: false, note: "Hệ tuần hoàn kín, kép." },
            { text: "5. Bò sát", isTarget: false, note: "Hệ tuần hoàn kín, kép." },
            { text: "6. Giáp xác", isTarget: true, note: "Có: tôm, cua… có hệ tuần hoàn hở." },
            { text: "7. Ruột khoang", isTarget: false, note: "Không có hệ tuần hoàn." }
        ],
        correctAnswer: 2,
        maxChoices: 7,
        explanation: "Có <b>2 nhóm</b> có hệ tuần hoàn hở: <b>côn trùng và giáp xác</b>."
    },
    {
        uid: "b10_sa_6", topic: "b10", topicBadge: "Bài 10 • Tuần hoàn", title: "Câu 6",
        question: "Cho các yếu tố: <b>chênh lệch huyết áp giữa các đoạn mạch, ma sát của máu với thành mạch, độ quánh của máu, thể tích máu và tổng tiết diện mạch</b>. Vận tốc máu chịu ảnh hưởng của bao nhiêu yếu tố?",
        items: [
            { text: "1. Chênh lệch huyết áp giữa các đoạn mạch", isTarget: true, note: "Có: chênh lệch áp lực càng lớn, máu chảy càng nhanh." },
            { text: "2. Ma sát của máu với thành mạch", isTarget: true, note: "Có: ma sát tạo sức cản, làm giảm vận tốc máu." },
            { text: "3. Độ quánh của máu", isTarget: true, note: "Có: máu càng quánh, vận tốc càng giảm." },
            { text: "4. Thể tích máu", isTarget: true, note: "Có: thể tích máu ảnh hưởng đến huyết áp và vận tốc máu." },
            { text: "5. Tổng tiết diện mạch", isTarget: true, note: "Có: tổng tiết diện mạch tăng làm vận tốc máu giảm." }
        ],
        correctAnswer: 5,
        maxChoices: 5,
        explanation: "Cả <b>5 yếu tố</b> đều ảnh hưởng đến vận tốc máu."
    }
];
// __B10SA_END__

// =========================================================================
// 10. GHÉP VÀO BỘ CÂU HỎI CHUNG
// =========================================================================
if (typeof originalMCQData !== "undefined") {
    originalMCQData.push(...b4MCQ, ...b6MCQ, ...b10MCQ);
    originalTFData.push(...b4TF, ...b6TF, ...b10TF);
    originalSAData.push(...b4SA, ...b6SA, ...b10SA);
    // Trang quản lý đọc bộ đề qua biến này (nạp sau questions.js).
    window.BIO_BANK = { topics: QUESTION_TOPICS, mcq: originalMCQData, tf: originalTFData, sa: originalSAData };
}

// =========================================================================
// 11. HÌNH VẼ SVG CHO CÁC BÀI MỚI (Bài 4, 6, 10)
// =========================================================================

// Khung hiển thị hình minh họa dạng ảnh (thư mục images/). Giữ các lớp Tailwind viết đầy đủ để CDN nhận diện.
const BIO_FIGURE_TONES = {
    emerald: { box: "bg-gradient-to-b from-white to-emerald-50/60 border-emerald-200", title: "text-emerald-900", icon: "text-emerald-600" },
    lime: { box: "bg-gradient-to-b from-white to-lime-50/70 border-lime-200", title: "text-lime-900", icon: "text-lime-600" },
    rose: { box: "bg-gradient-to-b from-white to-rose-50/60 border-rose-200", title: "text-rose-900", icon: "text-rose-600" },
    sky: { box: "bg-gradient-to-b from-white to-sky-50/60 border-sky-200", title: "text-sky-900", icon: "text-sky-600" }
};
function bioFigure(o) {
    const t = BIO_FIGURE_TONES[o.tone] || BIO_FIGURE_TONES.emerald;
    return `
    <div class="${t.box} rounded-2xl p-4 border shadow-inner flex flex-col items-center">
        <div class="text-xs font-bold ${t.title} uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <i class="fa-solid ${o.icon} ${t.icon}"></i>
            ${o.title}
        </div>
        <img src="${o.src}" alt="${o.alt}" width="${o.width}" height="${o.height}" loading="lazy" decoding="async"
             class="h-auto rounded-xl bg-white border border-slate-200 select-none" style="width:100%;max-width:${Math.min(Math.round(o.width * 1.6), 720)}px">
    </div>`;
}

// Đồ thị: cường độ quang hợp thay đổi theo nhiệt độ (Bài 4 - Câu 4)
function getPhotosynthesisTempSVG() {
    return `
    <div class="bg-gradient-to-b from-white to-emerald-50/60 rounded-2xl p-4 border border-emerald-200 shadow-inner flex flex-col items-center">
        <div class="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <i class="fa-solid fa-chart-line text-emerald-600"></i>
            Quang hợp và nhiệt độ
        </div>
        <svg viewBox="0 0 440 250" class="w-full max-w-[430px] h-auto select-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="p4tempFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#10b981" stop-opacity="0.35"/>
                    <stop offset="100%" stop-color="#10b981" stop-opacity="0.02"/>
                </linearGradient>
            </defs>
            <rect x="0" y="0" width="440" height="250" fill="#fff"/>
            <g stroke="#e2ece5" stroke-width="1">
                <line x1="56" y1="36" x2="410" y2="36"/><line x1="56" y1="76" x2="410" y2="76"/>
                <line x1="56" y1="116" x2="410" y2="116"/><line x1="56" y1="156" x2="410" y2="156"/>
            </g>
            <path d="M56 196 L410 196" stroke="#334155" stroke-width="1.6"/>
            <path d="M56 36 L56 196" stroke="#334155" stroke-width="1.6"/>
            <path d="M56 196 C 96 188 108 170 127 164 C 160 150 176 118 198 100 C 228 74 244 46 268 44 C 296 44 318 70 339 100 C 362 132 384 148 410 156 L410 196 Z" fill="url(#p4tempFill)"/>
            <path d="M56 196 C 96 188 108 170 127 164 C 160 150 176 118 198 100 C 228 74 244 46 268 44 C 296 44 318 70 339 100 C 362 132 384 148 410 156" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
            <line x1="268" y1="44" x2="268" y2="196" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="5 4"/>
            <circle cx="268" cy="44" r="4.5" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
            <text x="270" y="34" fill="#b45309" font-size="10.5" font-weight="700">Đỉnh ~30°C</text>
            <text x="127" y="212" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="600">10°C</text>
            <text x="268" y="212" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="600">30°C</text>
            <text x="410" y="212" text-anchor="end" fill="#475569" font-size="10.5" font-weight="600">50°C</text>
            <text x="226" y="236" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">Nhiệt độ (°C)</text>
            <text x="18" y="116" fill="#334155" font-size="11" font-weight="700" transform="rotate(-90 18 116)" text-anchor="middle">Cường độ quang hợp</text>
            <text x="150" y="70" fill="#065f46" font-size="10" font-weight="700">tăng</text>
            <text x="330" y="70" fill="#9f1239" font-size="10" font-weight="700">giảm</text>
        </svg>
    </div>`;
}

// Thí nghiệm hạt nảy mầm thải CO2 làm đục nước vôi (Bài 6 - Câu 14)
function getLimeWaterSVG() {
    return bioFigure({"src": "images/b6-hat-nay-mam-nuoc-voi.png", "alt": "Thí nghiệm: bình chứa hạt nảy mầm nối qua ống thủy tinh chữ U với ống nghiệm nước vôi", "title": "Thí nghiệm phát hiện CO₂ của hạt nảy mầm", "icon": "fa-flask", "tone": "lime", "width": 215, "height": 181});
}

// Đồ thị: lượng CO2 thải ra qua 3 tuần (Bài 6 - Câu Đúng/Sai 1)
function getCO2WeeksSVG() {
    return `
    <div class="bg-gradient-to-b from-white to-lime-50/60 rounded-2xl p-4 border border-lime-200 shadow-inner flex flex-col items-center">
        <div class="text-xs font-bold text-lime-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <i class="fa-solid fa-chart-area text-lime-600"></i>
            Lượng CO₂ thải ra trong 3 tuần
        </div>
        <svg viewBox="0 0 440 250" class="w-full max-w-[430px] h-auto select-none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="440" height="250" fill="#fff"/>
            <g stroke="#e2ece5" stroke-width="1">
                <line x1="56" y1="76" x2="410" y2="76"/><line x1="56" y1="116" x2="410" y2="116"/><line x1="56" y1="156" x2="410" y2="156"/>
            </g>
            <line x1="174" y1="46" x2="174" y2="196" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 4"/>
            <line x1="292" y1="46" x2="292" y2="196" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 4"/>
            <path d="M56 196 L410 196" stroke="#334155" stroke-width="1.6"/>
            <path d="M56 46 L56 196" stroke="#334155" stroke-width="1.6"/>
            <path d="M56 120 L150 120 C 168 120 170 160 196 160 L292 160 C 314 160 316 74 340 74 C 366 74 380 120 410 120" fill="none" stroke="#65a30d" stroke-width="3" stroke-linecap="round"/>
            <circle cx="115" cy="120" r="4" fill="#65a30d"/>
            <circle cx="230" cy="160" r="4" fill="#65a30d"/>
            <circle cx="340" cy="74" r="4" fill="#65a30d"/>
            <text x="115" y="66" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">Không khí</text>
            <text x="233" y="186" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">Nitơ</text>
            <text x="350" y="60" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">Không khí</text>
            <text x="115" y="214" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">Tuần 1</text>
            <text x="233" y="214" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">Tuần 2</text>
            <text x="351" y="214" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">Tuần 3</text>
            <text x="18" y="121" fill="#334155" font-size="11" font-weight="700" transform="rotate(-90 18 121)" text-anchor="middle">Lượng CO₂</text>
            <text x="233" y="238" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">Thời gian</text>
        </svg>
    </div>`;
}

// Chu kỳ hoạt động của tim người (Bài 10 - Câu trả lời ngắn 3)
function getCardiacCycleSVG() {
    return bioFigure({"src": "images/b10-chu-ki-tim.png", "alt": "Chu kì hoạt động của tim 0,8 giây: tâm nhĩ co 0,1 s, tâm thất co 0,3 s, dãn chung 0,4 s", "title": "Chu kỳ hoạt động của tim (0,8 giây)", "icon": "fa-heart-pulse", "tone": "rose", "width": 473, "height": 103});
}

// Con đường cố định CO2 ở thực vật C4 (Bài 4 - Câu Đúng/Sai 3)
function getC4LeafSVG() {
    return bioFigure({"src": "images/b4-c4-calvin.png", "alt": "Sơ đồ cố định CO₂ ở thực vật C4: tế bào A (M, N, P) và tế bào B (chu trình Calvin)", "title": "Cố định CO₂ ở thực vật C4", "icon": "fa-seedling", "tone": "emerald", "width": 362, "height": 220});
}

// Con đường cố định CO2 ở thực vật CAM (Bài 4 - Câu Đúng/Sai 4)
function getCamPlantSVG() {
    return bioFigure({"src": "images/b4-cam.png", "alt": "Sơ đồ cố định CO₂ ở thực vật CAM: thời điểm A và thời điểm B", "title": "Cố định CO₂ ở thực vật CAM", "icon": "fa-moon", "tone": "emerald", "width": 301, "height": 131});
}

// Đồ thị huyết áp và vận tốc máu trong hệ mạch (Bài 10 - Câu Đúng/Sai 3)
function getBloodPressureSVG() {
    return bioFigure({"src": "images/b10-huyet-ap-van-toc-mau.png", "alt": "Đồ thị huyết áp, vận tốc máu và tổng tiết diện mạch ở động mạch, mao mạch, tĩnh mạch", "title": "Huyết áp và vận tốc máu trong hệ mạch", "icon": "fa-chart-line", "tone": "rose", "width": 325, "height": 224});
}

// Sơ đồ hệ tuần hoàn hở (Bài 10 - Câu Đúng/Sai 4)
function getOpenCirculationSVG() {
    return bioFigure({"src": "images/b10-tuan-hoan-ho.png", "alt": "Sơ đồ hệ tuần hoàn hở: tim, ống góp, động mạch, máu chảy dưới áp lực thấp", "title": "Hệ tuần hoàn hở", "icon": "fa-heart", "tone": "rose", "width": 243, "height": 173});
}

// Sơ đồ hệ tuần hoàn kín (Bài 10 - Câu Đúng/Sai 5)
function getClosedCirculationSVG() {
    return bioFigure({"src": "images/b10-tuan-hoan-kin.png", "alt": "Sơ đồ hệ tuần hoàn kín: tim, động mạch, mao mạch, tĩnh mạch, máu chảy dưới áp lực cao", "title": "Hệ tuần hoàn kín", "icon": "fa-heart-circle-check", "tone": "rose", "width": 261, "height": 133});
}

// Hệ tuần hoàn đơn của cá xương (Bài 10 - Câu Đúng/Sai 6)
function getFishCirculationSVG() {
    return bioFigure({"src": "images/b10-tuan-hoan-don-ca.png", "alt": "Sơ đồ hệ tuần hoàn đơn ở cá: tâm thất, tâm nhĩ, mao mạch mang, động mạch phổi, mao mạch ở cơ quan", "title": "Hệ tuần hoàn đơn ở cá xương", "icon": "fa-fish", "tone": "sky", "width": 189, "height": 209});
}
// __NEXT__
