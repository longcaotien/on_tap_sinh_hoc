// Bộ câu hỏi và hình vẽ của BioMaster 11 (Bài 9 + Bài 8).
// Dùng chung cho trang làm bài (index.html) và trang quản lý (admin.html, để xem màn hình người học).
// =========================================================================
// 1. HÌNH VẼ VECTOR SVG CHẤT LƯỢNG CAO (4 HÌNH TRONG ĐỀ)
// =========================================================================

// Hình 1: Sơ đồ giải phẫu Hệ Tiêu Hóa Người (Bài 8 - Phần II - Câu 1)
// Các hàm get...SVG dưới đây trả về ảnh qua bioFigure() (định nghĩa trong lessons-extra.js, thư mục images/).
function getDigestiveSystemSVG() {
    return bioFigure({"src": "images/b8-he-tieu-hoa-nguoi.png", "alt": "Sơ đồ hệ tiêu hóa ở người, đánh số 1, 2, 3, 4: tuyến nước bọt, thực quản, gan, túi mật, tuyến tụy, trực tràng, hậu môn", "title": "Sơ đồ giải phẫu Hệ Tiêu Hóa ở Người", "icon": "fa-utensils", "tone": "emerald", "width": 192, "height": 261});
}

// Hình 2: Thí nghiệm ngâm châu chấu trong nước (Bài 9 - Phần I - Câu 12)
function getGrasshopperExperimentSVG() {
    return bioFigure({"src": "images/b9-chau-chau-ngam-nuoc.png", "alt": "Thí nghiệm ngâm châu chấu: cốc 1 ngâm phần bụng, cốc 2 ngâm phần đầu", "title": "Thí nghiệm ngâm châu chấu trong nước (24 giờ)", "icon": "fa-bug", "tone": "lime", "width": 200, "height": 110});
}

// Hình 3: Hô hấp qua da ở Giun đất (Bài 9 - Phần II - Câu 1)
function getEarthwormRespirationSVG() {
    return bioFigure({"src": "images/b9-ho-hap-qua-da-giun-dat.jpg", "alt": "Hô hấp qua da ở giun đất: O₂ vào, CO₂ ra qua da ẩm có mao mạch, chất nhầy, tế bào biểu bì, mạch máu", "title": "Hô hấp qua da ở Giun đất", "icon": "fa-droplet", "tone": "rose", "width": 1493, "height": 404});
}

// Hình 4: Hệ thống ống khí ở côn trùng (Bài 9 - Phần II - Câu 2)
function getInsectTracheaSVG() {
    return bioFigure({"src": "images/b9-ong-khi-con-trung.jpg", "alt": "Hệ thống ống khí ở châu chấu: túi khí, lỗ thở, ống khí lớn, ống khí nhỏ, ống khí tận, tế bào cơ thể", "title": "Hệ thống ống khí ở côn trùng", "icon": "fa-bug", "tone": "sky", "width": 894, "height": 249});
}


// =========================================================================
// 2. CƠ SỞ DỮ LIỆU CÂU HỎI GỐC (BÀI 9 + BÀI 8)
// =========================================================================

const originalMCQData = [
    // ---------------- BÀI 9: HÔ HẤP Ở ĐỘNG VẬT (18 CÂU) ----------------
    {
        uid: "b9_mcq_1", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 1,
        question: "Sắp xếp các giai đoạn của hô hấp ở động vật sao cho đúng?",
        options: [
            "Thông khí → trao đổi khí ở tế bào → vận chuyển khí → trao đổi khí ở cơ quan → hô hấp tế bào.",
            "Thông khí → vận chuyển khí → trao đổi khí ở cơ quan → trao đổi khí ở tế bào → hô hấp tế bào.",
            "Thông khí → trao đổi khí ở cơ quan → vận chuyển khí → trao đổi khí ở tế bào → hô hấp tế bào.",
            "Thông khí → trao đổi khí ở cơ quan → trao đổi khí ở tế bào → vận chuyển khí → hô hấp tế bào."
        ],
        correct: 2,
        explanation: "Hô hấp ở động vật diễn ra theo thứ tự: <b>thông khí</b> (đưa khí vào – ra cơ quan hô hấp) → <b>trao đổi khí ở cơ quan hô hấp</b> (O<sub>2</sub> vào máu, CO<sub>2</sub> ra khỏi máu) → <b>vận chuyển khí</b> nhờ hệ tuần hoàn → <b>trao đổi khí ở tế bào</b> → <b>hô hấp tế bào</b> (tạo ATP)."
    },
    {
        uid: "b9_mcq_2", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 2,
        question: "Động vật sau đây trao đổi khí qua ống khí là",
        options: ["giun đốt, châu chấu.", "lươn, dế mèn.", "ong, gián.", "chim bồ câu, chim cánh cụt."],
        correct: 2,
        explanation: "Trao đổi khí qua <b>ống khí</b> là đặc trưng của côn trùng: ong, gián, châu chấu, dế mèn, bướm, kiến… Giun đốt hô hấp qua da, lươn hô hấp qua da và mang, chim hô hấp bằng phổi cùng hệ thống túi khí."
    },
    {
        uid: "b9_mcq_3", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 3,
        question: "Nhóm động vật trao đổi khí qua mang là",
        options: ["sinh vật đơn bào.", "côn trùng.", "động vật thủy sinh.", "chim."],
        correct: 2,
        explanation: "Mang là cơ quan trao đổi khí của <b>động vật thủy sinh</b> như cá, tôm, cua, trai, ốc… Sinh vật đơn bào trao đổi khí qua bề mặt cơ thể, côn trùng qua ống khí, chim qua phổi và túi khí."
    },
    {
        uid: "b9_mcq_4", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 4,
        question: "Ghép nội dung ở cột bên phải với nội dung ở cột bên trái để trở thành một câu có nội dung đúng:<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>1. Trao đổi khí qua mang<br>2. Trao đổi khí qua ống khí<br>3. Trao đổi khí qua bề mặt cơ thể<br>4. Trao đổi khí qua phổi</div><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>a. O<sub>2</sub> và CO<sub>2</sub> được khuếch tán qua màng các phế nang trong phổi.<br>b. O<sub>2</sub> trong không khí khuếch tán qua các lỗ thở vào ống khí rồi đến mọi tế bào của cơ thể.<br>c. O<sub>2</sub> và CO<sub>2</sub> được khuếch tán trực tiếp qua màng tế bào hoặc lớp biểu bì bao quanh cơ thể.<br>d. O<sub>2</sub> hoà tan trong nước được khuếch tán vào máu, CO<sub>2</sub> từ máu khuếch tán vào nước khi nước chảy giữa các phiến mỏng của mang.</div>",
        options: [
            "1-a, 2-b, 3-c, 4-d.",
            "1-d, 2-c, 3-b, 4-a.",
            "1-d, 2-b, 3-c, 4-a.",
            "1-a, 2-c, 3-d, 4-b."
        ],
        correct: 2,
        explanation: "Ghép đúng: <b>1 – d</b> (mang trao đổi khí nhờ dòng nước chảy qua các phiến mang), <b>2 – b</b> (ống khí dẫn O<sub>2</sub> từ lỗ thở đến mọi tế bào), <b>3 – c</b> (bề mặt cơ thể khuếch tán trực tiếp qua da hoặc lớp biểu bì), <b>4 – a</b> (phổi trao đổi khí qua màng phế nang)."
    },
    {
        uid: "b9_mcq_5", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 5,
        question: "Đơn vị nhỏ nhất trong phổi là",
        options: ["phế nang.", "phế quản.", "tiểu phế quản.", "khí quản."],
        correct: 0,
        explanation: "Trong phổi, khí quản phân nhánh thành phế quản → tiểu phế quản → các <b>phế nang</b>. Phế nang là đơn vị nhỏ nhất, nơi diễn ra trao đổi khí trực tiếp với mao mạch máu."
    },
    {
        uid: "b9_mcq_6", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 6,
        question: "Các phế quản ở chim được phân nhánh thành các ống khí rất nhỏ được gọi là",
        options: ["mao mạch khí.", "phế nang.", "tiểu ống khí.", "ống khí tận."],
        correct: 0,
        explanation: "Ở phổi chim, các phế quản phân nhánh thành những ống khí rất nhỏ gọi là <b>mao mạch khí</b> (air capillary). Đây là nơi trao đổi khí với mao mạch máu; chim <b>không có phế nang</b>."
    },
    {
        uid: "b9_mcq_7", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 7,
        question: "Ghép nội dung ở cột bên phải với nội dung ở cột bên trái để trở thành một câu có nội dung đúng:<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>1. Trao đổi khí qua phổi<br>2. Trao đổi khí qua mang<br>3. Trao đổi khí qua ống khí<br>4. Trao đổi khí qua bề mặt cơ thể</div><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>a. Châu chấu, bướm, kiến.<br>b. Cá, cua, trai.<br>c. Giun đất, đỉa, rươi.<br>d. Chó, lợn, thỏ.</div>",
        options: [
            "1-d, 2-a, 3-c, 4-b.",
            "1-d, 2-b, 3-a, 4-c.",
            "1-d, 2-b, 3-c, 4-a.",
            "1-d, 2-c, 3-a, 4-b."
        ],
        correct: 1,
        explanation: "Ghép đúng: <b>1 – d</b> (chó, lợn, thỏ hô hấp bằng phổi), <b>2 – b</b> (cá, cua, trai hô hấp bằng mang), <b>3 – a</b> (châu chấu, bướm, kiến hô hấp bằng ống khí), <b>4 – c</b> (giun đất, đỉa, rươi hô hấp qua bề mặt cơ thể)."
    },
    {
        uid: "b9_mcq_8", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 8,
        question: "Nguyên nhân hàng đầu gây ra bệnh về hô hấp là",
        options: ["ô nhiễm nguồn nước.", "khói thuốc lá.", "hoạt động công nghiệp.", "cháy rừng."],
        correct: 1,
        explanation: "Theo Tổ chức Y tế Thế giới, <b>khói thuốc lá</b> là nguyên nhân hàng đầu gây các bệnh về hô hấp (viêm phế quản, khí phế thũng, ung thư phổi…). Ô nhiễm nước không trực tiếp gây bệnh hô hấp; công nghiệp và cháy rừng gây ô nhiễm không khí nhưng không phải nguyên nhân hàng đầu."
    },
    {
        uid: "b9_mcq_9", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 9,
        question: "Cách nào <b>chưa phù hợp</b> với nguyên tắc giảm sự lây lan của nguồn lây bệnh?",
        options: [
            "Đeo khẩu trang đúng cách.",
            "Hạn chế tập trung đông người.",
            "Che miệng và mũi khi hắt hơi.",
            "Giữ vệ sinh môi trường sống, trồng cây xanh."
        ],
        correct: 3,
        explanation: "A, B, C là những biện pháp trực tiếp ngăn nguồn lây lan và bảo vệ người xung quanh. <b>D</b> (giữ vệ sinh môi trường sống, trồng cây xanh) giúp cải thiện chất lượng không khí nhưng <b>không trực tiếp</b> ngăn sự lây lan của nguồn bệnh, nên chưa phù hợp với nguyên tắc giảm lây lan."
    },
    {
        uid: "b9_mcq_10", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 10,
        question: "Nồng độ CO<sub>2</sub> thở ra …(1)… hơn so với hít vào vì một lượng CO<sub>2</sub> khuếch tán từ …(2)… vào phế nang trước khi đi ra khỏi phổi. Các từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:",
        options: [
            "1 – thấp; 2 – mao mạch phổi.",
            "1 – thấp; 2 – động mạch phổi.",
            "1 – cao; 2 – mao mạch phổi.",
            "1 – cao; 2 – động mạch phổi."
        ],
        correct: 2,
        explanation: "Máu từ mao mạch phổi mang nhiều CO<sub>2</sub> khuếch tán vào phế nang, nên khí thở ra có <b>nồng độ CO<sub>2</sub> cao hơn</b> khí hít vào. CO<sub>2</sub> khuếch tán từ <b>mao mạch phổi</b> vào phế nang."
    },
    {
        uid: "b9_mcq_11", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 11,
        question: "Nồng độ O<sub>2</sub> khi thở ra …(1)… hơn so với hít vào phổi là do một lượng O<sub>2</sub> đã …(2)… vào máu trước khi ra khỏi phổi. Các từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:",
        options: ["1 – thấp; 2 – khuếch tán.", "1 – thấp; 2 – thẩm thấu.", "1 – cao; 2 – khuếch tán.", "1 – cao; 2 – thẩm thấu."],
        correct: 0,
        explanation: "O<sub>2</sub> từ phế nang <b>khuếch tán</b> vào mao mạch phổi nên khí thở ra có <b>nồng độ O<sub>2</sub> thấp hơn</b> khí hít vào. Đây là khuếch tán theo gradient nồng độ, không phải thẩm thấu."
    },
    {
        uid: "b9_mcq_12", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 12,
        diagram: "grasshopper",
        question: "Trong giờ thực hành, bạn A bắt hai con châu chấu và ngâm nước chúng trong 24 giờ với hai tư thế như hình bên dưới (cốc 1: ngâm phần bụng; cốc 2: ngâm phần đầu). Giả sử sức sống và khả năng hô hấp ban đầu của hai con là như nhau. Sau khi lấy ra, con châu chấu trong cốc nào sẽ chết trước?",
        options: [
            "Châu chấu trong cốc 1.",
            "Châu chấu trong cốc 2.",
            "Cả 2 con chết cùng lúc.",
            "Cả 2 con đều có sức sống ngang nhau."
        ],
        correct: 0,
        explanation: "Châu chấu trao đổi khí qua hệ thống ống khí, các <b>lỗ thở nằm dọc hai bên bụng và ngực</b>. Ở cốc 1, phần bụng bị ngâm trong nước làm lỗ thở bị bịt kín → không lấy được O<sub>2</sub>, không thải được CO<sub>2</sub> nên con châu chấu này chết trước. Cốc 2 chỉ ngâm phần đầu, lỗ thở vẫn tiếp xúc với không khí nên sống lâu hơn."
    },
    {
        uid: "b9_mcq_13", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 13,
        question: "Cá xương có thể lấy được hơn 80% lượng O<sub>2</sub> của nước đi qua mang vì dòng nước chảy một chiều liên tục qua mang và dòng máu chảy trong mao mạch …(1)… và …(2)… với dòng nước. Các từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:",
        options: ["1 – xuyên ngang; 2 – cùng chiều.", "1 – xuyên ngang; 2 – ngược chiều.", "1 – song song; 2 – cùng chiều.", "1 – song song; 2 – ngược chiều."],
        correct: 3,
        explanation: "Trong phiến mang, dòng máu chảy trong mao mạch <b>song song</b> với các phiến mang và <b>ngược chiều</b> với dòng nước. Dòng ngược chiều duy trì gradient nồng độ O<sub>2</sub> dọc suốt chiều dài phiến mang, giúp cá lấy được hơn 80% O<sub>2</sub> hòa tan trong nước."
    },
    {
        uid: "b9_mcq_14", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 14,
        question: "Ý nào sau đây về nồng độ O<sub>2</sub> và CO<sub>2</sub> là <b>không đúng</b>?",
        options: [
            "Nồng độ O<sub>2</sub> trong tế bào thấp hơn ở ngoài cơ thể.",
            "Trong tế bào, nồng độ CO<sub>2</sub> cao so với ở ngoài cơ thể.",
            "Nồng độ O<sub>2</sub> và CO<sub>2</sub> trong tế bào cao hơn ở ngoài cơ thể.",
            "Trong tế bào, nồng độ O<sub>2</sub> thấp còn CO<sub>2</sub> cao hơn so với ở ngoài cơ thể."
        ],
        correct: 2,
        explanation: "Tế bào liên tục tiêu thụ O<sub>2</sub> và sinh ra CO<sub>2</sub> nên <b>O<sub>2</sub> trong tế bào thấp hơn</b> và <b>CO<sub>2</sub> trong tế bào cao hơn</b> so với môi trường ngoài. Vì vậy phát biểu C (cả O<sub>2</sub> và CO<sub>2</sub> đều cao hơn) là <b>sai</b>."
    },
    {
        uid: "b9_mcq_15", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 15,
        question: "Vai trò <b>không đúng</b> khi nói về hô hấp ở động vật là:<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>1. Cung cấp năng lượng cho toàn bộ hoạt động của cơ thể.<br>2. Cung cấp O<sub>2</sub> cho tế bào tạo năng lượng.<br>3. Mang CO<sub>2</sub> từ tế bào đến cơ quan hô hấp.<br>4. Cung cấp các sản phẩm trung gian cho quá trình đồng hóa các chất.</div>",
        options: ["(2), (3)", "(3), (4)", "(3)", "(4)"],
        correct: 3,
        explanation: "Hô hấp ở động vật có vai trò cung cấp năng lượng (ATP, nhiệt) cho hoạt động sống, lấy O<sub>2</sub> cung cấp cho tế bào và mang CO<sub>2</sub> từ tế bào đến cơ quan hô hấp để thải ra ngoài. Việc tạo <b>sản phẩm trung gian cho quá trình đồng hóa</b> là vai trò điển hình của hô hấp ở thực vật, không phải vai trò của hô hấp ở động vật → <b>(4)</b> không đúng."
    },
    {
        uid: "b9_mcq_16", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 16,
        question: "Mang cá có nhiều cung mang và mỗi cung mang gồm nhiều phiến mang mỏng là để",
        options: [
            "tăng số lượng mang.",
            "giảm tác động quá mạnh của dòng nước.",
            "tăng kích thước cho mang.",
            "tăng diện tích trao đổi khí của mang."
        ],
        correct: 3,
        explanation: "Cấu trúc nhiều cung mang, mỗi cung mang gồm nhiều phiến mang mỏng xếp song song làm <b>tăng diện tích bề mặt trao đổi khí</b> của mang, đồng thời giữ cho dòng nước chảy sát bề mặt phiến mang, nâng cao hiệu quả trao đổi khí."
    },
    {
        uid: "b9_mcq_17", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 17,
        question: "Đặc điểm phổi của chim có cấu tạo khác với phổi của thú là",
        options: ["phế quản phân nhánh nhiều.", "khí quản dài.", "có nhiều phế nang.", "có nhiều túi khí."],
        correct: 3,
        explanation: "Phổi chim được cấu tạo từ hệ thống ống khí và các <b>túi khí</b> thông với phổi, không có phế nang. Hệ thống túi khí giúp không khí chảy một chiều liên tục qua phổi, nhờ đó chim hô hấp hiệu quả nhất trong các động vật có xương sống trên cạn."
    },
    {
        uid: "b9_mcq_18", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", num: 18,
        question: "Sự thông khí ở phổi của bò sát, chim và thú chủ yếu nhờ",
        options: [
            "sự nâng lên và hạ xuống của thềm miệng.",
            "các cơ hô hấp làm thay đổi thể tích lồng ngực hoặc khoang bụng.",
            "sự vận động của các chi.",
            "sự vận động của toàn bộ hệ cơ."
        ],
        correct: 1,
        explanation: "Ở bò sát, chim và thú, sự thông khí ở phổi chủ yếu nhờ <b>các cơ hô hấp</b> (cơ liên sườn, cơ hoành, cơ bụng…) làm <b>thay đổi thể tích lồng ngực hoặc khoang bụng</b>. Nâng lên – hạ xuống của thềm miệng là cách thông khí ở lưỡng cư."
    },

    // ---------------- BÀI 8: DINH DƯỠNG & TIÊU HÓA Ở ĐỘNG VẬT (18 CÂU) ----------------
    {
        uid: "b8_mcq_1", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 1,
        question: "Các động vật nào sau đây có túi tiêu hóa?",
        options: [
            "San hô, thủy tức, sứa.",
            "San hô, thủy tức, giun đất, sứa.",
            "San hô, sứa, châu chấu.",
            "San hô, thủy tức, châu chấu."
        ],
        correct: 0,
        explanation: "Động vật có túi tiêu hóa thuộc ngành Ruột khoang (San hô, thủy tức, sứa, hải quỳ) và Giun dẹp. Giun đất và châu chấu đã có ống tiêu hóa."
    },
    {
        uid: "b8_mcq_2", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 2,
        question: "Tiêu hóa là quá trình",
        options: [
            "làm biến đổi thức ăn thành các chất hữu cơ đơn giản.",
            "tạo ra các chất dinh dưỡng và năng lượng cung cấp cho cơ thể.",
            "biến đổi thức ăn thành các chất dinh dưỡng và tạo ra năng lượng.",
            "biến đổi thức ăn thành những chất đơn giản mà cơ thể hấp thụ được."
        ],
        correct: 3,
        explanation: "Tiêu hóa là quá trình biến đổi các chất dinh dưỡng có trong thức ăn thành những chất đơn giản mà cơ thể hấp thụ được."
    },
    {
        uid: "b8_mcq_3", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 3,
        question: "Tiêu hóa nội bào là quá trình tiêu hóa thức ăn",
        options: [
            "bên trong tế bào, nhờ quá trình hô hấp tế bào.",
            "bên trong tế bào, nhờ các enzyme trong hệ tiêu hóa.",
            "bên ngoài tế bào, nhờ enzyme tiêu hóa và hoạt động cơ học.",
            "bên trong tế bào, nhờ enzyme tiêu hóa và hoạt động cơ học."
        ],
        correct: 1,
        explanation: "Tiêu hóa nội bào diễn ra bên trong tế bào, thức ăn được phân giải hóa học nhờ các enzyme thủy phân chứa trong lysosome."
    },
    {
        uid: "b8_mcq_4", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 4,
        question: "Tiêu hóa ngoại bào là quá trình tiêu hóa thức ăn",
        options: [
            "bên ngoài cơ thể, nhờ hoạt động cơ học của cơ quan tiêu hóa.",
            "bên ngoài tế bào, nhờ hoạt động cơ học của cơ quan tiêu hóa.",
            "bên ngoài tế bào, nhờ enzyme tiêu hóa và hoạt động cơ học.",
            "bên ngoài cơ thể, nhờ enzyme tiêu hóa và hoạt động cơ học."
        ],
        correct: 2,
        explanation: "Tiêu hóa ngoại bào là quá trình biến đổi thức ăn diễn ra bên ngoài tế bào (trong túi tiêu hóa hoặc trong lòng ống tiêu hóa), nhờ sự phối hợp của hoạt động cơ học và enzyme tiêu hóa."
    },
    {
        uid: "b8_mcq_5", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 5,
        question: "Thức ăn khi vào dạ dày của người sẽ được biến đổi về mặt .....(1).....<br><span class='text-sm font-normal text-slate-600'>Từ/Cụm từ (1) là:</span>",
        options: ["Cơ học", "Hóa học", "Cơ học và hóa học", "Không biến đổi mà di chuyển thẳng xuống ruột"],
        correct: 2,
        explanation: "Ở dạ dày người diễn ra cả tiêu hóa cơ học (dạ dày co bóp nhào trộn thức ăn) và tiêu hóa hóa học (nhờ enzyme pepsin và HCl phân giải protein)."
    },
    {
        uid: "b8_mcq_6", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 6,
        question: "Ở người và đa số động vật, bộ phận trực tiếp hấp thụ chất dinh dưỡng là",
        options: ["manh tràng.", "ruột non.", "dạ dày.", "ruột già."],
        correct: 1,
        explanation: "Ruột non là bộ phận trực tiếp hấp thụ hầu hết các chất dinh dưỡng nhờ có diện tích bề mặt hấp thụ rất lớn (nếp gấp, lông ruột, vi nhung mao)."
    },
    {
        uid: "b8_mcq_7", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 7,
        question: "Trong cơ thể người, chất dinh dưỡng sẽ được hấp thụ vào ......(1)......<br><span class='text-sm font-normal text-slate-600'>Từ/Cụm từ (1) là:</span>",
        options: ["Huyết tương", "Hồng cầu", "Lông ruột", "Máu và mạch bạch huyết"],
        correct: 3,
        explanation: "Chất dinh dưỡng đi qua biểu mô lông ruột để hấp thụ vào mao mạch máu và mao mạch bạch huyết."
    },
    {
        uid: "b8_mcq_8", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 8,
        question: "Ở sinh vật đơn bào, thức ăn được tiêu hóa bằng hình thức ......(1)......<br><span class='text-sm font-normal text-slate-600'>Từ/Cụm từ (1) là:</span>",
        options: ["Nội bào", "Ngoại bào", "Kết hợp", "Cơ chế tiêu hóa chưa rõ"],
        correct: 0,
        explanation: "Sinh vật đơn bào chưa có cơ quan tiêu hóa nên thức ăn được tiêu hóa hoàn toàn bằng hình thức tiêu hóa nội bào."
    },
    {
        uid: "b8_mcq_9", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 9,
        question: "Ở động vật có túi tiêu hóa, thức ăn được tiêu hóa ......(1)...... (nhờ enzim .....(2)...... chất dinh dưỡng phức tạp trong lòng túi) và tiêu hóa ..........(3)........<br><span class='text-sm font-normal text-slate-600'>Các từ/cụm từ cần điền vào vị trí (1), (2) và (3) lần lượt là:</span>",
        options: [
            "1 – nội bào; 2 – thủy phân; 3 – ngoại bào",
            "1 – ngoại bào; 2 – phân hủy; 3 – nội bào",
            "1 – nội bào; 2 – tiêu hủy; 3 – ngoài bào",
            "1 – ngoại bào; 2 – thủy phân; 3 – nội bào"
        ],
        correct: 3,
        explanation: "Trong túi tiêu hóa, thức ăn đầu tiên được tiêu hóa ngoại bào (1) nhờ các enzyme thủy phân (2) chất dinh dưỡng phức tạp trong lòng túi thành các mảnh nhỏ, sau đó tiếp tục tiêu hóa nội bào (3)."
    },
    {
        uid: "b8_mcq_10", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 10,
        question: "Trong ống tiêu hóa của người, các cơ quan tiêu hóa được sắp theo thứ tự: Miệng → thực quản → ......(1)...... → ........(2)...... → ruột già → hậu môn.<br><span class='text-sm font-normal text-slate-600'>Các từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:</span>",
        options: [
            "1 – thận; 2 – dạ dày",
            "1 – tá tràng; 2 – ruột non",
            "1 – dạ dày; 2 – ruột non",
            "1 – gan; 2 – tá tràng"
        ],
        correct: 2,
        explanation: "Thứ tự các bộ phận trong ống tiêu hóa của người: Khoang miệng → Thực quản → Dạ dày (1) → Ruột non (2) → Ruột già → Hậu môn."
    },
    {
        uid: "b8_mcq_11", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 11,
        question: "Trong quá trình tiêu hóa ở khoang miệng của người, tinh bột được biến đổi thành đường maltose nhờ tác dụng của enzyme nào trong nước bọt?",
        options: ["amylase.", "maltase.", "protease.", "Lipase."],
        correct: 0,
        explanation: "Tuyến nước bọt tiết ra enzyme Amylase có tác dụng thủy phân một phần tinh bột chín thành đường đôi maltose."
    },
    {
        uid: "b8_mcq_12", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 12,
        question: "Enzyme pepsin trong dạ dày có tác dụng tiêu hóa",
        options: ["Cellulose.", "protein.", "lipid.", "carbohydrate."],
        correct: 1,
        explanation: "Trong dạ dày, dưới tác dụng của HCl và enzyme pepsin, protein được phân cắt thành các chuỗi polypeptide ngắn."
    },
    {
        uid: "b8_mcq_13", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 13,
        question: "Sự tiến hóa của các hình thức tiêu hóa diễn ra như thế nào?",
        options: [
            "Tiêu hóa nội bào → Tiêu hóa ngoại bào → Tiêu hóa nội bào kết hợp với ngoại bào.",
            "Tiêu hóa nội bào → Tiêu hóa nội bào kết hợp với ngoại bào → Tiêu hóa nội bào.",
            "Tiêu hóa nội bào → Tiêu hóa nội bào kết hợp với ngoại bào → Tiêu hóa ngoại bào.",
            "Tiêu hóa nội bào kết hợp với ngoại bào → Tiêu hóa nội bào → Tiêu hóa ngoại bào."
        ],
        correct: 2,
        explanation: "Chiều hướng tiến hóa về tiêu hóa ở động vật: Tiêu hóa nội bào → Tiêu hóa nội bào kết hợp với ngoại bào → Tiêu hóa ngoại bào."
    },
    {
        uid: "b8_mcq_14", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 14,
        question: "Khi nói đến tiêu hóa động vật, có bao nhiêu nhận định <b><i>sai</i></b>?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>1. Các chất không được tiêu hóa trong ống tiêu hóa sẽ tạo thành phân và thải ra ngoài.<br>2. Tiêu hóa thức ăn ở động vật có ống tiêu hóa chủ yếu là tiêu hóa nội bào.<br>3. Tuỳ thuộc vào các loại thức ăn khác nhau mà cấu tạo của bộ hàm, dạ dày, và ruột của ống tiêu hoá ở các nhóm động vật là khác nhau.<br>4. Ống tiêu hóa gồm nhiều bộ phận với các chức năng khác nhau.</div>",
        options: ["1.", "2.", "3.", "4."],
        correct: 0,
        explanation: "Chỉ có <b>1 nhận định sai</b> là nhận định <b>(2)</b> vì ở động vật có ống tiêu hóa, thức ăn được tiêu hóa <b>chủ yếu</b> theo hình thức <b>tiêu hóa ngoại bào</b> (trong lòng ống tiêu hóa), không phải nội bào."
    },
    {
        uid: "b8_mcq_15", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 15,
        question: "Động vật có ống tiêu hóa là",
        options: [
            "Người, Trâu, Bò, Dê, Cá, Châu chấu, Giun đất.",
            "Người, Trâu, Bò, Dê, Cá, San hô, Hải quỳ.",
            "Người, Trâu, Bò, Dê, Cá, San hô, Hải quỳ, Vi khuẩn.",
            "Người, Trâu, Bò, Dê, Cá, San hô, Hải quỳ, Trùng biến hình, Trùng đế giày."
        ],
        correct: 0,
        explanation: "Người, Trâu, Bò, Dê, Cá, Châu chấu, Giun đất đều có ống tiêu hóa. San hô, hải quỳ có túi tiêu hóa; Trùng biến hình, trùng đế giày tiêu hóa nội bào."
    },
    {
        uid: "b8_mcq_16", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 16,
        question: "Lông ruột, nếp gấp ở ruột non có tác dụng gì?",
        options: [
            "Đẩy thức ăn đi nhanh hơn.",
            "Tăng diện tích tiếp xúc và hấp thụ dinh dưỡng.",
            "Tăng kích thước ruột non.",
            "Giữ thức ăn đi chậm hơn."
        ],
        correct: 1,
        explanation: "Niêm mạc ruột non có nhiều nếp gấp, lông ruột và vi nhung mao giúp tăng diện tích bề mặt lên tới 250 – 300 m<sup>2</sup>, tối ưu hóa việc tiếp xúc và hấp thụ chất dinh dưỡng."
    },
    {
        uid: "b8_mcq_17", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 17,
        question: "Khi nói về tiêu hóa hóa học, có bao nhiêu ý <b>đúng</b> trong các ý sau?<br><div class='mt-2 space-y-1 text-sm font-normal text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200'>1. Nhờ các enzim trong dịch tiêu hoá do các tuyến tiêu hoá tiết ra.<br>2. Enzim giúp chuyển các hợp chất hữu cơ phức tạp thành các chất hữu cơ đơn giản có thể hấp thụ được.<br>3. Gan tiết mật góp phần nhũ tương hoá lypit và tạo môi trường thuận lợi cho hoạt động của các enzim tiêu hoá ở ruột.<br>4. HCl trong dạ dày giúp tiêu hóa thức ăn nhanh hơn.</div>",
        options: ["1.", "2.", "3.", "4."],
        correct: 3,
        explanation: "<b>Cả 4 ý đều đúng</b> khi xét về quá trình tiêu hóa hóa học trong ống tiêu hóa."
    },
    {
        uid: "b8_mcq_18", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", num: 18,
        question: "Đâu là bệnh về đường tiêu hóa?",
        options: [
            "Viêm loét dạ dày, ung thư đại tràng.",
            "Viêm khớp, viêm não.",
            "Bao đỏ, teo cơ.",
            "Ho, viêm phổi."
        ],
        correct: 0,
        explanation: "Viêm loét dạ dày và ung thư đại tràng là các bệnh lý về đường tiêu hóa."
    }
];

// =========================================================================
// 3. DỮ LIỆU PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (BÀI 9 + BÀI 8 = 8 CÂU LỚN)
// =========================================================================
const originalTFData = [
    // ---------------- BÀI 9: HÔ HẤP Ở ĐỘNG VẬT (4 CÂU ĐÚNG/SAI) ----------------
    {
        uid: "b9_tf_1", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", title: "Câu 1",
        prompt: "Hình sau đây mô tả quá trình hô hấp ở Giun đất. Qua quá trình hô hấp ở động vật và hình minh họa dưới đây, mệnh đề nào đúng, mệnh đề nào sai?",
        diagramType: "earthworm",
        statements: [
            {
                label: "a",
                text: "Sơ đồ vận chuyển khí: O<sub>2</sub> ngoài da → máu → tế bào; CO<sub>2</sub> tế bào → máu → da ra ngoài.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Giun đất trao đổi khí qua da: O<sub>2</sub> khuếch tán qua da ẩm vào mạng mao mạch dưới da rồi theo máu đến tế bào; CO<sub>2</sub> từ tế bào theo máu ra da và khuếch tán ra môi trường."
            },
            {
                label: "b",
                text: "Da giun đất luôn phải khô ráo để quá trình trao đổi khí diễn ra dễ dàng hơn.",
                isTrue: false,
                explanation: "<b>Sai.</b> Da giun đất phải <b>ẩm ướt</b> thì O<sub>2</sub> và CO<sub>2</sub> mới hòa tan và khuếch tán qua được. Da khô sẽ cản trở trao đổi khí và giun đất có thể chết."
            },
            {
                label: "c",
                text: "Giun đất hô hấp qua bề mặt cơ thể, bề mặt trao đổi khí là da.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Giun đất không có cơ quan hô hấp chuyên trách, bề mặt trao đổi khí chính là <b>da</b> (bề mặt cơ thể)."
            },
            {
                label: "d",
                text: "Dưới da có nhiều hệ thống mạch máu có chứa sắc tố hô hấp.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Dưới da giun đất có mạng mao mạch dày đặc; máu chứa sắc tố hô hấp (hemoglobin) giúp vận chuyển O<sub>2</sub> hiệu quả."
            }
        ]
    },
    {
        uid: "b9_tf_2", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", title: "Câu 2",
        prompt: "Hình sau đây mô tả quá trình trao đổi khí ở côn trùng. Dựa vào hình ảnh, em hãy cho biết phát biểu nào đúng, phát biểu nào sai?",
        diagramType: "insectTrachea",
        statements: [
            {
                label: "a",
                text: "Sự thông khí diễn ra theo trình từ: O<sub>2</sub> ngoài → lỗ thở → ống khí lớn → ống khí tận → ống khí nhỏ → tế bào; CO<sub>2</sub> → ống khí nhỏ → ống khí tận → ống khí lớn → lỗ thở ra ngoài.",
                isTrue: false,
                explanation: "<b>Sai.</b> Trình tự đúng là: lỗ thở → ống khí lớn → <b>ống khí nhỏ</b> → <b>ống khí tận</b> → tế bào. Ống khí tận là nhánh nhỏ nhất, tiếp xúc trực tiếp với tế bào, nên không thể đứng trước ống khí nhỏ."
            },
            {
                label: "b",
                text: "Các ống khí thông với bên ngoài thông qua các lỗ thở trên mũi.",
                isTrue: false,
                explanation: "<b>Sai.</b> Các ống khí thông với bên ngoài qua <b>lỗ thở (spiracle)</b> nằm dọc hai bên bụng và ngực, không phải trên mũi."
            },
            {
                label: "c",
                text: "Tốc độ vận chuyển khí ở côn trùng nhanh và ít tốn năng lượng hơn do không cần thông qua hệ tuần hoàn (máu).",
                isTrue: true,
                explanation: "<b>Đúng.</b> Ống khí dẫn không khí trực tiếp đến từng tế bào nên không cần hệ tuần hoàn vận chuyển khí; nhờ vậy tốc độ vận chuyển khí nhanh và ít tiêu tốn năng lượng hơn."
            },
            {
                label: "d",
                text: "Lỗ thở là nơi trực tiếp trao đổi khí O<sub>2</sub> và CO<sub>2</sub> với tế bào theo nguyên lí khuếch tán.",
                isTrue: false,
                explanation: "<b>Sai.</b> Lỗ thở chỉ là cửa vào – ra của không khí. Nơi <b>trực tiếp trao đổi khí</b> với tế bào là các <b>ống khí tận</b> nằm sát tế bào."
            }
        ]
    },
    {
        uid: "b9_tf_3", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", title: "Câu 3",
        prompt: "Mỗi nhận định sau là đúng hay sai khi nói về sự hô hấp ở động vật?",
        diagramType: null,
        statements: [
            {
                label: "a",
                text: "Sự thông khí ở phổi của bò sát, chim và thú chủ yếu nhờ sự nâng lên và hạ xuống của thềm miệng.",
                isTrue: false,
                explanation: "<b>Sai.</b> Nâng lên – hạ xuống của thềm miệng là cách thông khí ở <b>lưỡng cư</b>. Ở bò sát, chim và thú, thông khí nhờ các cơ hô hấp làm thay đổi thể tích lồng ngực hoặc khoang bụng."
            },
            {
                label: "b",
                text: "Cơ quan trao đổi khí hiệu quả nhất là phổi của người.",
                isTrue: false,
                explanation: "<b>Sai.</b> Cơ quan trao đổi khí hiệu quả nhất là <b>phổi của chim</b>: không khí chảy một chiều liên tục qua phổi nhờ hệ thống túi khí, không có khí cặn."
            },
            {
                label: "c",
                text: "Động vật có phổi không hô hấp dưới nước được là do phổi không thải được CO<sub>2</sub> trong nước.",
                isTrue: false,
                explanation: "<b>Sai.</b> Nguyên nhân chính là phổi <b>không lấy được O<sub>2</sub></b>: hàm lượng O<sub>2</sub> hòa tan trong nước rất thấp và phổi là cơ quan trao đổi khí với không khí, không thích nghi với môi trường nước."
            },
            {
                label: "d",
                text: "Ếch đồng trao đổi khí với môi trường vừa qua phổi vừa qua da.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Ếch đồng hô hấp bằng cả phổi và da; khi sống dưới nước, trao đổi khí chủ yếu qua da ẩm."
            }
        ]
    },
    {
        uid: "b9_tf_4", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", title: "Câu 4",
        prompt: "Khi nói về nguyên nhân khiến hiệu quả hoạt động hô hấp của chim là cao nhất so với các động vật có xương sống trên cạn, mỗi lí giải sau đây là đúng hay sai?",
        diagramType: null,
        statements: [
            {
                label: "a",
                text: "Dòng khí qua phổi song song và ngược chiều với dòng máu.",
                isTrue: false,
                explanation: "<b>Sai.</b> Ở phổi chim, dòng khí đi <b>một chiều</b> qua các ống khí và dòng máu trong mao mạch chảy <b>xuyên ngang</b> (cắt chéo) với dòng khí; kiểu song song – ngược chiều là đặc điểm của mang cá xương. Hiệu quả cao của phổi chim nhờ dòng khí một chiều liên tục (hệ thống túi khí), không có khí cặn."
            },
            {
                label: "b",
                text: "Chim sống trên cao nên sử dụng được không khí sạch, giàu O<sub>2</sub> hơn.",
                isTrue: false,
                explanation: "<b>Sai.</b> Càng lên cao, không khí càng loãng, áp suất O<sub>2</sub> càng giảm. Hiệu quả hô hấp của chim không đến từ việc sống trên cao."
            },
            {
                label: "c",
                text: "Do phổi chứa rất nhiều phế nang nên diện tích bề mặt trao đổi khí rất lớn.",
                isTrue: false,
                explanation: "<b>Sai.</b> Phổi chim <b>không có phế nang</b>. Phổi chim gồm hệ thống ống khí và mao mạch khí cùng các túi khí, tạo dòng khí một chiều liên tục."
            },
            {
                label: "d",
                text: "Khi hít vào và thở ra đều có không khí giàu O<sub>2</sub> đi qua phổi, không có khí cặn.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Nhờ hệ thống túi khí, khi hít vào và cả khi thở ra đều có không khí giàu O<sub>2</sub> đi qua phổi; phổi chim gần như không có khí cặn nên hiệu quả trao đổi khí cao nhất."
            }
        ]
    },

    // ---------------- BÀI 8: DINH DƯỠNG & TIÊU HÓA Ở ĐỘNG VẬT (4 CÂU ĐÚNG/SAI) ----------------
    {
        uid: "b8_tf_1", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", title: "Câu 1",
        prompt: "Sơ đồ bên dưới mô tả các thành phần trong hệ tiêu hóa ở người. Dựa vào sơ đồ này và những hiểu biết về sự tiêu hóa thức ăn ở người, xét các nhận định sau, hãy cho biết nhận định sau đây Đúng hay Sai?",
        diagramType: "digestiveSystem",
        statements: [
            {
                label: "a",
                text: "[1] là miệng, là nơi diễn ra tiêu hóa cơ học (nhai) và tiêu hóa hóa học tinh bột nhờ enzyme lipase.",
                isTrue: false,
                explanation: "<b>Sai.</b> Ở khoang miệng [1], tiêu hóa hóa học tinh bột diễn ra nhờ enzyme <b>amylase</b> trong nước bọt, không phải enzyme lipase."
            },
            {
                label: "b",
                text: "[2] là dạ dày đơn, là nơi diễn ra tiêu hóa cơ học (co bóp) lẫn tiêu hóa hóa học nhờ tiết ra pepsin + HCl để tiêu hóa cơ bản protein.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Dạ dày người [2] là dạ dày đơn, vừa co bóp cơ học vừa tiết dịch vị chứa HCl + enzyme pepsin để phân giải protein."
            },
            {
                label: "c",
                text: "[3] là ruột non, chỉ diễn ra tiêu hóa hóa học, là nơi diễn ra sự tiêu hóa protein, lipid, carbohydrate và cũng là nơi hấp thụ các chất dinh dưỡng vào máu.",
                isTrue: false,
                explanation: "<b>Sai.</b> Ruột non không “chỉ” diễn ra tiêu hóa hóa học: ở đây còn có tiêu hóa <b>cơ học</b> (nhu động ruột, co thắt phân đoạn giúp trộn thức ăn với dịch tiêu hóa). Vì có chữ “chỉ” nên nhận định này sai."
            },
            {
                label: "d",
                text: "[4] là ruột già, là nơi diễn ra quá trình tái hấp thụ nước, hình thành phân và thải ra ngoài. Ở người, manh tràng không có nhiều chức năng trong tiêu hóa và bị tiêu giảm.",
                isTrue: true,
                explanation: "<b>Đúng (theo chức năng của ruột già trong đáp án đề cương).</b> Ruột già tái hấp thụ nước, hình thành phân và ở người manh tràng tiêu giảm thành ruột thừa."
            }
        ]
    },
    {
        uid: "b8_tf_2", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", title: "Câu 2 (TH)",
        prompt: "Mỗi nhận định sau đây là Đúng hay Sai khi nói về động vật chưa có cơ quan tiêu hóa?",
        diagramType: null,
        statements: [
            {
                label: "a",
                text: "Đa số động vật đơn bào.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Động vật chưa có cơ quan tiêu hóa chủ yếu là động vật đơn bào (trùng biến hình, trùng đế giày...)."
            },
            {
                label: "b",
                text: "Thực hiện tiêu hóa ngoại bào.",
                isTrue: false,
                explanation: "<b>Sai.</b> Động vật chưa có cơ quan tiêu hóa thực hiện <b>tiêu hóa nội bào</b>."
            },
            {
                label: "c",
                text: "Thức ăn vào cơ thể theo kiểu nhập bào.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Tế bào lấy thức ăn bằng cách thực bào/ẩm bào (nhập bào) tạo không bào tiêu hóa."
            },
            {
                label: "d",
                text: "Không bào tiêu hóa và lisosome tiết enzyme tiêu hóa thức ăn để cung cấp dinh dưỡng cho cơ thể.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Lysosome hòa màng với không bào tiêu hóa và tiết enzyme thủy phân chất dinh dưỡng."
            }
        ]
    },
    {
        uid: "b8_tf_3", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", title: "Câu 3 (TH)",
        prompt: "Mỗi nhận định sau đây là Đúng hay Sai khi nói về tiêu hóa thức ăn ở động vật?",
        diagramType: null,
        statements: [
            {
                label: "a",
                text: "Ở động vật chưa có cơ quan tiêu hóa, thức ăn được tiêu hóa ngoại bào.",
                isTrue: false,
                explanation: "<b>Sai.</b> Ở động vật chưa có cơ quan tiêu hóa, thức ăn được tiêu hóa <b>nội bào</b>."
            },
            {
                label: "b",
                text: "Ở động vật có túi tiêu hóa, thức ăn được tiêu hóa ngoại bào và nội bào.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Thức ăn được tiêu hóa ngoại bào trong lòng túi, sau đó tiêu hóa nội bào trong các tế bào thành túi."
            },
            {
                label: "c",
                text: "Tiêu hóa thức ăn trong ống tiêu hóa có ở hầu hết động vật không xương sống và có xương sống.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Hầu hết ĐV không xương sống (từ giun đốt, thân mềm, chân khớp) và tất cả ĐV có xương sống đều có ống tiêu hóa."
            },
            {
                label: "d",
                text: "Tiêu hóa nội bào là tiêu hóa thức ăn diễn ra bên trong tế bào.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Đây là định nghĩa chính xác của tiêu hóa nội bào."
            }
        ]
    },
    {
        uid: "b8_tf_4", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", title: "Câu 4 (TH)",
        prompt: "Mỗi nhận định sau đây là Đúng hay Sai khi nói về chế độ dinh dưỡng cân bằng?",
        diagramType: null,
        statements: [
            {
                label: "a",
                text: "Chế độ dinh dưỡng cân bằng là cung cấp năng lượng và các chất dinh dưỡng phù hợp với nhu cầu cơ thể, các nhóm chất đưa vào cơ thể vừa đủ, đúng tỉ lệ.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Khẩu phần ăn cần đủ năng lượng và cân đối tỉ lệ các chất dinh dưỡng."
            },
            {
                label: "b",
                text: "Trong chế độ dinh dưỡng cân bằng, tỉ lệ nhóm chất carbohydrate chiếm khoảng 13 – 20% so với tổng nhu cầu năng lượng.",
                isTrue: false,
                explanation: "<b>Sai.</b> Carbohydrate chiếm khoảng <b>55 – 65%</b> tổng nhu cầu năng lượng; còn 13 – 20% là tỉ lệ của nhóm <b>Protein</b>."
            },
            {
                label: "c",
                text: "Trong chế độ dinh dưỡng cân bằng, tỉ lệ nhóm chất lipid chiếm khoảng 15 – 20% so với tổng nhu cầu năng lượng.",
                isTrue: false,
                explanation: "<b>Sai.</b> Lipid chiếm khoảng <b>20 – 25%</b> tổng nhu cầu năng lượng (carbohydrate 55 – 65%, protein 13 – 20%)."
            },
            {
                label: "d",
                text: "Chế độ dinh dưỡng cân bằng cần bổ sung đầy đủ nước, vitamin, khoáng chất và chất xơ.",
                isTrue: true,
                explanation: "<b>Đúng.</b> Nước, vitamin, khoáng chất và chất xơ là thành phần thiết yếu trong chế độ dinh dưỡng cân bằng."
            }
        ]
    }
];

// =========================================================================
// 4. DỮ LIỆU PHẦN III: TRẢ LỜI NGẮN (BÀI 9 + BÀI 8 = 7 CÂU)
// =========================================================================
const originalSAData = [
    // ---------------- BÀI 9: HÔ HẤP Ở ĐỘNG VẬT (4 CÂU) ----------------
    {
        uid: "b9_sa_1", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", title: "Câu 1",
        question: "Cho các tác nhân sau: <b>virus, vi khuẩn, nicotin, bụi, nấm mốc và các khí độc hại</b>. Trong không khí bị ô nhiễm chứa bao nhiêu tác nhân gây bệnh nêu trên?",
        items: [
            { text: "1. Virus", isTarget: true, note: "Tác nhân sinh học gây viêm đường hô hấp (cúm, SARS-CoV-2…)." },
            { text: "2. Vi khuẩn", isTarget: true, note: "Tác nhân sinh học gây viêm họng, viêm phổi, lao…" },
            { text: "3. Nicotin", isTarget: true, note: "Chất độc trong khói thuốc lá, gây tổn thương niêm mạc đường hô hấp." },
            { text: "4. Bụi", isTarget: true, note: "Tác nhân vật lí, gây kích ứng và bít tắc đường thở, mang theo vi sinh vật." },
            { text: "5. Nấm mốc", isTarget: true, note: "Tác nhân sinh học gây dị ứng và bệnh phổi do nấm." },
            { text: "6. Các khí độc hại", isTarget: true, note: "Tác nhân hóa học (SO₂, NO₂, CO…) gây viêm và tổn thương phổi." }
        ],
        correctAnswer: 6,
        maxChoices: 6,
        explanation: "Cả <b>6 tác nhân</b> đều có thể có trong không khí bị ô nhiễm và đều gây bệnh về hô hấp: virus, vi khuẩn, nấm mốc (tác nhân sinh học); bụi (tác nhân vật lí); nicotin và các khí độc hại (tác nhân hóa học)."
    },
    {
        uid: "b9_sa_2", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", title: "Câu 2",
        question: "Cho các chất hóa học: <b>CO, tar, nicotin, hydrogen cyanide, acrolein và hemoglobin</b>. Có bao nhiêu chất hóa học có trong khói thuốc lá?",
        items: [
            { text: "1. CO (carbon monoxide)", isTarget: true, note: "Có trong khói thuốc lá; chiếm chỗ của O₂ trên hemoglobin." },
            { text: "2. Tar (hắc ín)", isTarget: true, note: "Có trong khói thuốc lá; bám vào phổi, gây ung thư." },
            { text: "3. Nicotin", isTarget: true, note: "Có trong khói thuốc lá; gây nghiện và co mạch." },
            { text: "4. Hydrogen cyanide (HCN)", isTarget: true, note: "Có trong khói thuốc lá; ức chế hô hấp tế bào." },
            { text: "5. Acrolein", isTarget: true, note: "Có trong khói thuốc lá; kích ứng mạnh đường hô hấp." },
            { text: "6. Hemoglobin", isTarget: false, note: "Không có trong khói thuốc lá: đây là sắc tố hô hấp trong hồng cầu của máu." }
        ],
        correctAnswer: 5,
        maxChoices: 6,
        explanation: "Có <b>5 chất</b> hóa học trong khói thuốc lá là: <b>CO, tar, nicotin, hydrogen cyanide và acrolein</b>. <b>Hemoglobin</b> là sắc tố hô hấp có trong hồng cầu, không phải thành phần của khói thuốc lá."
    },
    {
        uid: "b9_sa_3", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", title: "Câu 3",
        question: "Có bao nhiêu động vật có hệ thống túi khí thông với phổi trong các loài sau đây?",
        items: [
            { text: "(1) Sư tử", isTarget: false, note: "Thú: hô hấp bằng phổi và cơ hoành, không có túi khí." },
            { text: "(2) Chim bồ câu", isTarget: true, note: "Chim: phổi thông với hệ thống túi khí, không khí lưu thông một chiều." },
            { text: "(3) Sóc", isTarget: false, note: "Thú: hô hấp bằng phổi, không có túi khí." },
            { text: "(4) Ếch nhái", isTarget: false, note: "Lưỡng cư: hô hấp bằng phổi và da, không có túi khí." },
            { text: "(5) Châu chấu", isTarget: false, note: "Côn trùng: có ống khí và túi khí nhưng túi khí thông với ống khí, không thông với phổi (châu chấu không có phổi)." },
            { text: "(6) Cá chép", isTarget: false, note: "Cá: hô hấp bằng mang, không có phổi và túi khí." }
        ],
        correctAnswer: 1,
        maxChoices: 6,
        explanation: "Chỉ có <b>1 loài</b> là <b>chim bồ câu</b>: phổi của chim thông với hệ thống túi khí giúp không khí chảy một chiều liên tục qua phổi. Các loài còn lại không có hệ thống túi khí thông với phổi."
    },
    {
        uid: "b9_sa_4", topic: "b9", topicBadge: "Bài 9 • Hô hấp ĐV", title: "Câu 4",
        question: "Khi nói về khói thuốc lá, có bao nhiêu phát biểu sau đây <b>sai</b>?",
        items: [
            { text: "(1) Chứa nhiều chất gây tác động xấu đến đường hô hấp như nicotin, CO, acrolein…", isTarget: false, note: "Phát biểu ĐÚNG." },
            { text: "(2) Chỉ gây ảnh hưởng trực tiếp đối với những người sử dụng thuốc lá.", isTarget: true, note: "Phát biểu SAI: người hút thuốc thụ động cũng bị ảnh hưởng, thậm chí nặng hơn." },
            { text: "(3) Là tác nhân sinh học gây ra các bệnh về hô hấp như viêm khí quản, phế quản, ung thư phổi…", isTarget: true, note: "Phát biểu SAI: khói thuốc lá gồm các chất hóa học, không phải tác nhân sinh học." },
            { text: "(4) Các chất chứa trong khói thuốc lá không có khả năng gây nghiện.", isTarget: true, note: "Phát biểu SAI: nicotin trong khói thuốc lá gây nghiện." }
        ],
        correctAnswer: 3,
        maxChoices: 4,
        explanation: "Có <b>3 phát biểu sai</b> là <b>(2), (3) và (4)</b>: khói thuốc lá ảnh hưởng cả người hút thụ động; đây là tác nhân hóa học (không phải sinh học); và nicotin gây nghiện."
    },

    // ---------------- BÀI 8: DINH DƯỠNG & TIÊU HÓA Ở ĐỘNG VẬT (3 CÂU) ----------------
    {
        uid: "b8_sa_1", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", title: "Câu 1",
        question: "Có bao nhiêu nhận định <b>đúng</b> với ưu thế của ống tiêu hóa so với túi tiêu hóa?",
        items: [
            { text: "1. Dịch tiêu hóa được hòa loãng", isTarget: false, note: "Sai (Ở ống tiêu hóa, dịch tiêu hóa KHÔNG bị hòa loãng với nước như ở túi tiêu hóa)." },
            { text: "2. Dịch tiêu hóa không được hòa loãng", isTarget: true, note: "Đúng (Giúp nồng độ enzyme tiêu hóa đậm đặc, hiệu suất cao)." },
            { text: "3. Ống tiêu hóa được phân hóa thành các bộ phận khác nhau tạo cho sự chuyên hóa về chức năng", isTarget: true, note: "Đúng (Chuyên hóa từng bộ phận giúp tiêu hóa và hấp thụ triệt để)." },
            { text: "4. Có sự kết hợp giữa tiêu hóa hóa học và tiêu hóa cơ học", isTarget: true, note: "Đúng (Cơ học nghiền nhỏ làm tăng diện tích tiếp xúc với enzyme hóa học)." }
        ],
        correctAnswer: 3,
        maxChoices: 4,
        explanation: "Có <b>3 nhận định đúng</b> là: <b>(2), (3) và (4)</b>."
    },
    {
        uid: "b8_sa_2", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", title: "Câu 2",
        question: "Có bao nhiêu nhận định <b>đúng</b> khi nói về tiêu hóa ở động vật?",
        items: [
            { text: "(1) Bệnh tiêu chảy có thể do dùng kháng sinh bừa bãi gây ra", isTarget: true, note: "Đúng (Gây loạn khuẩn đường ruột)." },
            { text: "(2) Táo bón có thể do nhịn đi vệ sinh lâu ngày", isTarget: true, note: "Đúng (Phân bị tái hấp thụ kiệt nước trở nên khô cứng)." },
            { text: "(3) Ống tiêu hóa là sự tiến hóa của túi tiêu hóa", isTarget: true, note: "Đúng." },
            { text: "(4) Ăn uống kém vệ sinh không gây ra bệnh tiêu hóa", isTarget: false, note: "Sai (Ăn uống kém vệ sinh gây ngộ độc, tiêu chảy, nhiễm giun sán)." },
            { text: "(5) Nên tích cực xổ giun định kỳ để phòng bệnh giun sán", isTarget: true, note: "Đúng." },
            { text: "(6) Sử dụng thuốc táo bón thường xuyên tốt cho sức khỏe", isTarget: false, note: "Sai (Lạm dụng thuốc nhuận tràng gây phụ thuộc thuốc và rối loạn tiêu hóa)." }
        ],
        correctAnswer: 4,
        maxChoices: 6,
        explanation: "Có <b>4 nhận định đúng</b> là: <b>(1), (2), (3) và (5)</b>."
    },
    {
        uid: "b8_sa_3", topic: "b8", topicBadge: "Bài 8 • Tiêu hóa ĐV", title: "Câu 3",
        question: "Có bao nhiêu nhận định <b>sai</b> khi nói dinh dưỡng và tiêu hóa ở động vật?",
        items: [
            { text: "(1) Protein trong khẩu phần ăn hằng ngày nên chiếm từ 50%", isTarget: true, note: "Nhận định SAI (Protein chỉ nên chiếm 13 – 20%)." },
            { text: "(2) Chế độ ăn ngoài đủ các nhóm chất dinh dưỡng chính không cần phải bổ sung gì thêm", isTarget: true, note: "Nhận định SAI (Cần bổ sung nước, vitamin, khoáng chất, chất xơ)." },
            { text: "(3) Vận động nhiều sẽ dẫn đến nguy cơ táo bón cao", isTarget: true, note: "Nhận định SAI (Ít vận động mới gây táo bón)." },
            { text: "(4) Có hai hình thức tiêu hóa ở động vật là tiêu hóa nội bào và ngoại bào, đôi khi chúng kết hợp cả hai ở động vật đa bào bậc thấp", isTarget: false, note: "Nhận định ĐÚNG." }
        ],
        correctAnswer: 3,
        maxChoices: 4,
        explanation: "Đề bài hỏi số nhận định <b>SAI</b> → Có <b>3 nhận định sai</b> là: <b>(1), (2) và (3)</b>."
    }
];
