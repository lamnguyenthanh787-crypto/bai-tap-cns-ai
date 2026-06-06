/**
 * INTERACTIVE DIGITAL REPORT PORTFOLIO
 * Course: Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo
 * Author: Nguyễn Thanh Lâm
 * Role: Senior Frontend Developer, UI/UX Architect, Editorial Designer, Creative Director
 * Script: main.js
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global Application State
  const state = {
    data: null,
    currentTheme: 'light',
    useCustomCursor: true,
    radarChartLoaded: false,
    pdfZoom: 1.0,
    kanbanCards: [
      { id: 'card-1', title: 'Nghiên cứu lý thuyết', desc: 'Đọc tài liệu về kiến trúc Von Neumann và thiết bị ngoại vi.', status: 'done', tag: 'high', assignee: 'Thanh Lâm' },
      { id: 'card-2', title: 'Thu thập minh chứng', desc: 'Xuất tệp báo cáo bài tập 1 đến 6 sang định dạng PDF chuẩn hóa.', status: 'done', tag: 'medium', assignee: 'Hồng Minh' },
      { id: 'card-3', title: 'Thiết kế giao diện', desc: 'Phác thảo wireframe và moodboard cho website báo cáo tương tác.', status: 'doing', tag: 'high', assignee: 'Thanh Lâm' },
      { id: 'card-4', title: 'Lập trình frontend', desc: 'Viết mã HTML, CSS và JS thuần cho các cấu phần đặc biệt.', status: 'doing', tag: 'high', assignee: 'Thanh Lâm' },
      { id: 'card-5', title: 'Đánh giá đạo đức AI', desc: 'Kiểm duyệt tính liêm chính và trích dẫn khoa học cho báo cáo.', status: 'todo', tag: 'medium', assignee: 'Quốc Anh' },
      { id: 'card-6', title: 'Kiểm thử phản hồi', desc: 'Chạy thử giao diện trên các kích thước di động và máy tính bảng.', status: 'todo', tag: 'low', assignee: 'Thành Nam' }
    ]
  };

  // Fallback Data for offline / local double-click file:// protocol to bypass CORS
  const FALLBACK_DATA = {
    "student": {
      "fullName": "NGUYỄN THANH LÂM",
      "subjectName": "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo",
      "avatar": "img/avt.jpg",
      "university": "Trường Đại học Công nghệ - ĐHQGHN",
      "major": "Kĩ thuật Máy tính",
      "hobbies": "Lập trình nhúng, Vi mạch bán dẫn, Robotics"
    },
    "stats": [
      { "label": "Chương Học", "value": "06" },
      { "label": "Bản Báo Cáo PDF", "value": "06" },
      { "label": "Kỹ Năng Số Tích Lũy", "value": "07" },
      { "label": "Ứng Dụng AI", "value": "10+" }
    ],
    "introduction": {
      "title": "LỜI MỞ ĐẦU",
      "subtitle": "Kỷ nguyên số và Hành trình Kiến tạo Tri thức tại UET",
      "paragraphs": [
        "Trong bối cảnh cuộc Cách mạng Công nghiệp lần thứ tư đang diễn ra mạnh mẽ, công nghệ số và trí tuệ nhân tạo (AI) đã vượt ra ngoài phạm vi của những công cụ kỹ thuật thuần túy, trở thành động lực cốt lõi định hình lại phương thức tư duy, học tập và làm việc của con người. Học phần 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo' tại Trường Đại học Công nghệ - ĐHQGHN không chỉ cung cấp những khái niệm nền tảng, mà còn mở ra không gian thực hành sáng tạo, giúp sinh viên trang bị năng lực số (Digital Literacy) thiết yếu cho hành trình học tập suốt đời.",
        "Báo cáo học tập tương tác này được thiết kế như một minh chứng toàn diện cho quá trình nghiên cứu, ứng dụng và phản tư của bản thân qua sáu chương chuyên đề thực hành thực tế. Từ việc làm chủ các thao tác hệ thống cơ bản, thiết lập chiến lược tổ chức dữ liệu cá nhân khoa học, tối ưu hóa câu lệnh prompt phục vụ giải quyết bài toán đại số và lập trình, cho đến việc hợp tác nhóm hiệu quả cho dự án viết code tính điểm GPA, sáng tạo nội dung số về lộ trình IC Design, và thực thi các chuẩn mực liêm chính học thuật trong nghiên cứu biến đổi khí hậu.",
        "Thông qua báo cáo này, tôi hy vọng sẽ trình bày không chỉ kết quả học thuật khô khan, mà là một câu chuyện có tính kết nối sâu sắc về việc làm chủ công nghệ, thích ứng nhanh nhạy với AI và định hình phong cách làm việc chuyên nghiệp, có trách nhiệm của một sinh viên công nghệ."
      ],
      "highlights": [
        {
          "title": "Năng lực thao tác số",
          "description": "Làm chủ hệ điều hành, cấu trúc thư mục phân cấp và quản lý tài nguyên khoa học."
        },
        {
          "title": "Khai thác dữ liệu học thuật",
          "description": "Vận dụng tối ưu các công cụ tìm kiếm học thuật nâng cao, đánh giá CRAAP và Prompt Engineering."
        },
        {
          "title": "Ứng dụng AI có trách nhiệm",
          "description": "Thực thi các nguyên tắc đạo đức AI và đảm bảo tính liêm chính trong học thuật công nghệ."
        }
      ]
    },
    "chapters": [
      {
        "id": "c1",
        "chapterNum": "CHƯƠNG 01",
        "title": "Bài tập 1 - Bài 1: Máy tính và các thiết bị ngoại vi",
        "subtitle": "Thực hành kỹ năng cơ bản quản lý tệp tin và thao tác hệ thống trên ổ đĩa",
        "intro": "Chương này ghi lại các kỹ năng thực hành nền tảng về hệ điều hành và quản lý tài nguyên máy tính. Tập trung vào các thao tác cơ bản như quản lý tệp tin, đổi tên, sao chép, di chuyển và khôi phục dữ liệu trên ổ đĩa vật lý thông qua File Explorer.",
        "objectives": [
          "Làm chủ trình quản lý tệp tin File Explorer bằng phím tắt hệ thống (Windows + E).",
          "Thực hành tạo lập và tổ chức thư mục làm việc chuẩn hóa trên ổ đĩa D.",
          "Nắm vững sự khác biệt giữa xóa thường (Recycle Bin) và xóa vĩnh viễn (Shift + Delete) cùng cơ chế khôi phục dữ liệu."
        ],
        "mainContent": [
          "**Thao tác cơ bản:** Sử dụng phím tắt để mở File Explorer nhanh chóng và truy cập trực tiếp vào phân vùng làm việc.",
          "**Quản lý thư mục:** Thiết lập cấu trúc thư mục học tập chuẩn hóa có tên dạng `ThucHanh_NguyenThanhLam` trên ổ đĩa.",
          "**Tạo và đổi tên tập tin:** Thực hành tạo file văn bản `GhiChu.txt` và chuyển đổi thành tập tin quan trọng `GhiChuQuanTrong.txt`.",
          "**Sao chép và di chuyển (Copy & Cut):** Di chuyển dữ liệu vào thư mục con `TaiLieu` để cô lập và phân loại tệp tin sạch sẽ."
        ],
        "workflow": [
          "Mở trình quản lý tệp tin File Explorer bằng tổ hợp phím tắt nhanh.",
          "Tạo thư mục thực hành cá nhân tại đường dẫn phân vùng ổ đĩa đã chọn.",
          "Tạo tệp tin nháp, đổi tên thành tệp chính thức và lập thư mục con.",
          "Thực hiện Copy tệp tin vào thư mục con và di chuyển (Cut) tệp tin khác để so sánh.",
          "Thực hiện xóa tệp tin nháp vào thùng rác và xóa vĩnh viễn tệp tin khác bằng Shift+Delete.",
          "Vào Recycle Bin tiến hành khôi phục (Restore) tệp tin về vị trí cũ."
        ],
        "tools": ["Windows File Explorer", "Notepad (Tạo tệp văn bản)", "Snipping Tool (Chụp minh chứng)", "Ổ đĩa vật lý D:"],
        "evidence": "Baitap/bai1.pdf",
        "outcomes": [
          "Hình thành thói quen sử dụng phím tắt và thao tác tệp tin chính xác, nhanh chóng.",
          "Tạo lập hệ thống lưu trữ khoa học, tránh thất lạc tài liệu học tập.",
          "Nắm vững cơ chế lưu trữ đệm của Recycle Bin để phòng ngừa mất mát dữ liệu."
        ],
        "lessons": [
          "Việc dọn dẹp và phân loại thư mục ngay từ khâu khởi tạo giúp tiết kiệm đáng kể thời gian tìm kiếm sau này.",
          "Xóa bằng Shift + Delete sẽ giải phóng dung lượng ổ cứng ngay lập tức nhưng không thể khôi phục bằng phương pháp thông thường, cần cẩn trọng."
        ],
        "transition": "Khi đã làm chủ các thao tác quản lý tệp tin cơ bản trên hệ điều hành, bước tiếp theo là xây dựng một chiến lược tổ chức dữ liệu cá nhân có hệ thống và bền vững hơn trên quy mô lớn."
      },
      {
        "id": "c2",
        "chapterNum": "CHƯƠNG 02",
        "title": "Bài tập 2 - Bài 2: Khai thác dữ liệu và thông tin",
        "subtitle": "Báo cáo kỹ năng tìm kiếm và đánh giá thông tin học thuật về AI trong An toàn thông tin",
        "intro": "Chương này ghi nhận quá trình thực hành kỹ năng tìm kiếm và đánh giá tính chính xác, khách quan của các tài liệu khoa học về chủ đề 'Ứng dụng và Thách thức của Trí tuệ nhân tạo (AI) trong An toàn Thông tin'. Tập trung sử dụng các cơ sở dữ liệu học thuật uy tín và bộ lọc tiêu chí chuyên sâu.",
        "objectives": [
          "Xác định phạm vi tìm kiếm chuyên sâu về ứng dụng AI trong ngăn ngừa mã độc và an ninh mạng.",
          "Khai thác hiệu quả hơn 4 loại nguồn dữ liệu chính thống bao gồm Google Scholar, IEEE Xplore, ScienceDirect và các báo cáo ngành.",
          "Vận dụng hệ thống 5 tiêu chí đánh giá độ tin cậy để kiểm chứng tính học thuật và xếp hạng độ tin cậy cho 11 tài liệu tham khảo."
        ],
        "mainContent": [
          "**Giới thiệu và Phạm vi tìm kiếm:** Tập trung vào cách AI phát hiện mã độc và ngăn chặn xâm nhập mạng, các lỗ hổng của chính hệ thống AI (tấn công đối kháng Adversarial attacks), và xu hướng phát triển bảo mật trong 5 năm trở lại đây.",
          "**Nguồn và Phương pháp tìm kiếm:** Sử dụng từ khóa chuyên ngành học thuật trên các cơ sở dữ liệu Google Scholar, IEEE Xplore, ScienceDirect; trích xuất bài viết bình duyệt từ tạp chí chuyên ngành danh tiếng (IEEE, Elsevier), sách chuyên khảo (Springer, CRC Press) và báo cáo mở uy tín (CISA, Gartner, MIT Technology Review).",
          "**5 Tiêu chí Thẩm định:** Đánh giá độ tin cậy dựa trên: (1) Trình độ tác giả (ĐH lớn, viện nghiên cứu); (2) Uy tín tạp chí/NXB (IEEE, Elsevier, Springer); (3) Phương pháp nghiên cứu (số liệu thực nghiệm rõ ràng: Accuracy, Precision, Recall); (4) Số lượng trích dẫn khoa học; (5) Tính cập nhật (từ năm 2018).",
          "**Bảng tổng hợp & Đánh giá 11 nguồn:** Tổng hợp thành công 11 tài liệu tham khảo (6 bài báo khoa học, 2 sách chuyên khảo, 3 báo cáo mở). Trong đó, các tài liệu của Xin Y. (2018), Dasgupta D. (2020), Martins N. (2022) đạt mức tin cậy CAO nhờ phương pháp thực nghiệm minh bạch và chỉ số trích dẫn vượt trội."
        ],
        "workflow": [
          "Xác định chủ đề nghiên cứu và khoanh vùng phạm vi tìm kiếm cụ thể về AI và Cybersecurity.",
          "Truy cập các cơ sở dữ liệu học thuật như Google Scholar, IEEE Xplore và ScienceDirect.",
          "Thực thi các chuỗi tìm kiếm nâng cao bằng từ khóa và toán tử để lọc các bài viết chất lượng cao.",
          "Thiết lập hệ thống tiêu chí chấm điểm độ tin cậy (Tác giả, NXB, Phương pháp, Trích dẫn, Cập nhật).",
          "Phân tích, phân loại nguồn và lập bảng đánh giá chi tiết cho 11 tài liệu tham khảo đã chọn.",
          "Hoàn thiện danh mục trích dẫn theo định dạng chuẩn Harvard và viết báo cáo minh chứng."
        ],
        "tools": ["Google Scholar", "IEEE Xplore", "ScienceDirect", "Mendeley / Zotero (Quản lý trích dẫn)", "Gartner & CISA Reports"],
        "evidence": "Baitap/bai2.pdf",
        "outcomes": [
          "Thu thập và phân loại thành công 11 tài liệu tham khảo chất lượng cao (6 bài báo khoa học, 2 sách chuyên khảo, 3 báo cáo uy tín).",
          "Nắm vững kỹ năng thẩm định thông tin khoa học, loại bỏ các nguồn tin thiếu kiểm chứng hoặc lỗi thời.",
          "Xây dựng danh mục tài liệu tham khảo chuẩn Harvard phục vụ nghiên cứu chuyên sâu về an toàn thông tin."
        ],
        "lessons": [
          "Tốc độ thay đổi công nghệ trong ngành AI rất nhanh; do đó, các tài liệu xuất bản trong 5 năm trở lại đây có giá trị thực tiễn cao hơn nhiều.",
          "Việc kiểm chứng số liệu thực nghiệm (độ chính xác Accuracy, Precision, Recall) là bước then chốt để phát hiện các báo cáo mang tính quảng cáo thương mại."
        ],
        "transition": "Làm chủ kỹ năng khai thác và đánh giá nguồn dữ liệu số giúp chúng ta xây dựng nền tảng tri thức học thuật vững chắc để bước vào nghiên cứu chuyên sâu về các công nghệ AI tiên tiến."
      },
      {
        "id": "c3",
        "chapterNum": "CHƯƠNG 03",
        "title": "Bài tập 2 - Bài 3: Tổng quan về trí tuệ nhân tạo",
        "subtitle": "Khai thác sức mạnh Prompt Engineering phục vụ tóm tắt tri thức và lập trình",
        "intro": "Chương này tập trung vào việc nghiên cứu và thực hành Prompt Engineering. Vận dụng các kỹ thuật thiết lập câu lệnh từ cơ bản, cải tiến đến nâng cao để tương tác hiệu quả với các mô hình ngôn ngữ lớn (LLMs), tối ưu hóa các tác vụ học tập.",
        "objectives": [
          "Vận dụng kỹ năng thiết lập câu lệnh theo 3 cấp độ (Cơ bản, Cải tiến, Nâng cao).",
          "Áp dụng kỹ thuật Role-playing (Đóng vai) và Chain-of-thought (Tư duy từng bước) để xử lý các khái niệm học thuật phức tạp.",
          "Phân tích các nguyên tắc cốt lõi giúp viết prompt hiệu quả và giảm thiểu ảo giác của AI."
        ],
        "mainContent": [
          "**Tác vụ 1 (Tóm tắt OOP):** So sánh các phiên bản prompt giải thích tính chất OOP trong Java. Prompt nâng cao sử dụng kỹ thuật đóng vai giảng viên UET để giải thích bằng ẩn dụ đời thực không dùng code.",
          "**Tác vụ 2 (Giải thích Đại số):** Thiết lập prompt Chain-of-thought để giải thích khái niệm Trị riêng (Eigenvalue) và Vector riêng (Eigenvector) thông qua phép ẩn dụ co giãn vật thể.",
          "**Tác vụ 3 (Tạo bài tập Toán rời rạc):** Tạo bộ câu hỏi quy nạp toán học bằng prompt kiểm soát định dạng đầu ra (Output Formatting) chỉ cung cấp gợi ý giải mà không giải sẵn.",
          "**Phân tích nguyên tắc Prompt:** Đúc kết 5 nguyên tắc: Cụ thể & Rõ ràng, Cung cấp bối cảnh, Đóng vai chuyên gia, Tư duy từng bước, và Định dạng kết quả."
        ],
        "workflow": [
          "Lựa chọn 3 tác vụ học tập có độ khó tăng dần (OOP Java, Đại số tuyến tính, Toán rời rạc).",
          "Viết và thử nghiệm 3 phiên bản câu lệnh (prompt) cho mỗi tác vụ trên Google Gemini.",
          "Chụp ảnh màn hình minh họa kết quả phản hồi của AI cho từng cấp độ.",
          "Phân tích lý do tại sao prompt nâng cao mang lại kết quả vượt trội so với prompt cơ bản.",
          "Đúc kết các mẹo viết câu lệnh tối ưu vào báo cáo."
        ],
        "tools": ["Google Gemini", "ChatGPT (Đối chiếu phản hồi)", "Microsoft Word", "Figma (Vẽ sơ đồ phân tích)"],
        "evidence": "Baitap/bai3.pdf",
        "outcomes": [
          "Năng lực giao tiếp với mô hình AI được nâng cao rõ rệt, kết quả trả về đúng trọng tâm mong muốn.",
          "Xây dựng thành công tài liệu tự học lập trình Java và Toán rời rạc chất lượng cao nhờ AI.",
          "Làm chủ các kỹ thuật Prompt nâng cao phục vụ nghiên cứu học thuật lâu dài."
        ],
        "lessons": [
          "AI thường đưa ra kết quả lan man nếu câu lệnh thiếu bối cảnh và vai trò cụ thể của người trả lời.",
          "Kỹ thuật Chain-of-thought bắt buộc AI tư duy từng bước, giúp cấu trúc lập luận logic và chính xác hơn."
        ],
        "transition": "Làm chủ kỹ năng tương tác cá nhân với AI giúp chúng ta làm việc hiệu quả hơn. Tuy nhiên, trong môi trường đại học, chúng ta cần kết hợp năng lực cá nhân với các công cụ hợp tác số để vận hành dự án nhóm."
      },
      {
        "id": "c4",
        "chapterNum": "CHƯƠNG 04",
        "title": "Bài tập 3 - Bài 4: Giao tiếp và hợp tác trong môi trường số",
        "subtitle": "Vận hành công cụ cộng tác trực tuyến cho dự án nhóm lập trình chương trình tính GPA",
        "intro": "Chương này trình bày quy trình sử dụng các nền tảng số để quản lý công việc và cộng tác trực tuyến trong một dự án nhóm thực tế. Dự án thực hành là xây dựng chương trình Python tính toán điểm GPA tích lũy cho sinh viên.",
        "objectives": [
          "Ứng dụng công cụ quản lý tác vụ để phân chia và theo dõi nhiệm vụ của từng thành viên nhóm.",
          "Sử dụng nền tảng soạn thảo đám mây để cùng viết mã nguồn Python và theo dõi lịch sử phiên bản.",
          "Thiết lập kênh giao tiếp trực tuyến chuyên nghiệp để thảo luận, giải quyết xung đột mã nguồn."
        ],
        "mainContent": [
          "**Phân chia nhiệm vụ:** Nguyễn Trọng Linh chịu trách nhiệm viết hàm nhập liệu (Input Validator), Nguyễn Thanh Lâm viết hàm tính điểm GPA tích lũy, các thành viên khác kiểm thử.",
          "**Soạn thảo cộng tác:** Sử dụng Google Colab cho phép các thành viên viết code song song và lưu trữ lịch sử chỉnh sửa chi tiết.",
          "**Giao tiếp nhóm:** Sử dụng Discord để tạo các kênh chat thảo luận kỹ thuật, chia sẻ link tài liệu và tổ chức họp voice chốt thuật toán.",
          "**Lưu trữ mã nguồn:** Quản lý và chia sẻ sản phẩm hoàn thiện qua kho lưu trữ GitHub và liên kết Google Drive."
        ],
        "workflow": [
          "Thành lập nhóm và thống nhất đề tài viết chương trình Python tính điểm GPA.",
          "Thiết lập kênh Discord nhóm và phân chia vai trò cụ thể.",
          "Tạo file Google Colab chung, phân quyền biên tập cho tất cả các thành viên.",
          "Viết code song song, tích hợp các đoạn mã và giải quyết lỗi xung đột logic trực tiếp.",
          "Kiểm thử chương trình với các bộ dữ liệu điểm số thực tế.",
          "Đóng gói mã nguồn, đẩy lên GitHub repository và hoàn thiện báo cáo minh chứng."
        ],
        "tools": ["Google Colab", "GitHub (Quản lý mã nguồn)", "Discord (Giao tiếp)", "Google Drive (Lưu trữ)"],
        "evidence": "Baitap/bai4.pdf",
        "outcomes": [
          "Chương trình Python tính GPA chạy ổn định, không lỗi, được đưa vào ứng dụng thực tế.",
          "100% thành viên nhóm nắm bắt được tiến độ công việc nhờ bảng theo dõi tác vụ trực quan.",
          "Phát triển vượt bậc kỹ năng làm việc nhóm từ xa và quản lý phiên bản code."
        ],
        "lessons": [
          "Họp nhanh (Daily Standup) qua Discord giúp tháo gỡ nhanh các khúc mắc kỹ thuật của thành viên.",
          "Việc phân chia mô-đun code rõ ràng ngay từ đầu giúp giảm thiểu tối đa xung đột khi ghép mã nguồn chung."
        ],
        "transition": "Làm việc nhóm hiệu quả giúp hoàn thành các dự án kỹ thuật phức tạp. Bước tiếp theo là học cách truyền thông sản phẩm đó đến cộng đồng thông qua kỹ năng sáng tạo nội dung số chuyên nghiệp."
      },
      {
        "id": "c5",
        "chapterNum": "CHƯƠNG 05",
        "title": "Bài tập 2 - Bài 5: Sáng tạo nội dung số",
        "subtitle": "Ứng dụng hệ thống AI tạo sinh kết hợp thiết kế Canva cho bài viết chuyên sâu IC Design",
        "intro": "Chương này ghi lại quy trình ứng dụng tích hợp 3 công cụ AI tạo sinh (Gemini, DALL-E 3, Canva) để thiết kế một ấn phẩm truyền thông học thuật chuyên sâu với chủ đề lộ trình chinh phục lĩnh vực Thiết kế vi mạch (IC Design).",
        "objectives": [
          "Phối hợp nhịp nhàng các công cụ AI tạo văn bản, tạo ảnh và hỗ trợ dàn trang thiết kế.",
          "Áp dụng nguyên tắc 'tác quyền tư duy': giữ vai trò định hướng nội dung và biên tập chính xác kỹ thuật phần cứng.",
          "Đánh giá ưu nhược điểm thực tế của từng công cụ AI để rút ra quy trình làm việc tối ưu."
        ],
        "mainContent": [
          "**Ý tưởng bài viết:** Viết bài phân tích học thuật 'Tư duy rễ cây - Hành trang bước vào thế giới IC Design' nhằm định hướng sinh viên năm nhất UET.",
          "**Xây dựng nội dung (Gemini):** Sử dụng prompt tinh chỉnh để định hình dàn ý bài viết, nhấn mạnh kỹ năng lập trình hệ thống C/C++ và Linux.",
          "**Sáng tạo hình ảnh (DALL-E 3):** Sinh ảnh vĩ mô về bảng mạch in (PCB) và vi mạch bán dẫn dưới kính lúp trong phòng thí nghiệm sạch.",
          "**Dàn trang & Đồ họa (Canva):** Sử dụng Canva Magic Design để thiết kế bố cục tối giản với tông màu xanh dương và trắng chủ đạo, sử dụng font chữ Inter."
        ],
        "workflow": [
          "Xác định chủ đề bài viết và đối tượng sinh viên năm nhất ngành Kỹ thuật Máy tính.",
          "Sử dụng Gemini lên dàn ý, sau đó tự viết lại 100% nội dung để đảm bảo tính chuyên môn thực tế.",
          "Viết mô tả prompt chi tiết trên DALL-E 3 để tạo các hình ảnh silicon wafer và PCB thực tế.",
          "Đưa văn bản và hình ảnh lên Canva, thiết lập lưới thiết kế (grid) và căn chỉnh lề thủ công.",
          "Xuất bản tài liệu dạng PDF và chụp lại các bước thực hiện đưa vào báo cáo."
        ],
        "tools": ["Canva AI & Canva Pro", "Google Gemini", "DALL-E 3 (Dành cho thiết kế hình ảnh)", "Figma"],
        "evidence": "Baitap/bai5.pdf",
        "outcomes": [
          "Ấn phẩm truyền thông học thuật 'Tư duy rễ cây' có thiết kế chuyên nghiệp tương đương chuẩn Behance.",
          "Bài viết chuyên sâu thu hút sự quan tâm lớn từ sinh viên khóa dưới nhờ nội dung thực tế và hình ảnh bắt mắt.",
          "Làm chủ quy trình làm việc tích hợp AI giúp tiết kiệm 70% thời gian thiết kế bố cục."
        ],
        "lessons": [
          "Không nên sử dụng nguyên bản văn bản hay hình ảnh do AI tạo ra; sự biên tập của con người là bắt buộc để loại bỏ các lỗi 'ảo giác' vật lý (chân chip bị nối chéo).",
          "Font chữ tối giản như Inter kết hợp khoảng trắng rộng rãi luôn mang lại cảm giác học thuật sang trọng."
        ],
        "transition": "Sự hỗ trợ của các công cụ AI giúp việc sáng tạo nội dung số trở nên vô cùng nhanh chóng. Tuy nhiên, điều này cũng đặt ra những thách thức lớn về đạo đức sử dụng công nghệ và sự liêm chính trong môi trường đại học."
      },
      {
        "id": "c6",
        "chapterNum": "CHƯƠNG 06",
        "title": "Bài tập 4 - Bài 6: An toàn và liêm chính học thuật trong môi trường số",
        "subtitle": "Nghiên cứu chính sách AI học đường và thực hành viết tiểu luận an ninh lương thực có trách nhiệm",
        "intro": "Chương này tập trung vào khía cạnh đạo đức học thuật trong kỷ nguyên AI. Nghiên cứu chính sách sử dụng AI của các trường đại học lớn và thực hành viết bài tiểu luận khoa học với sự hỗ trợ có trách nhiệm của AI.",
        "objectives": [
          "Phân tích ranh giới giữa hỗ trợ hợp lý (Trợ lý ý tưởng) và gian lận học thuật (Outsource hoàn toàn tư duy).",
          "Thực hành viết tiểu luận khoa học về biến đổi khí hậu kết hợp đối chiếu, xác thực số liệu chính thống.",
          "Xây dựng bộ 6 nguyên tắc cá nhân về sử dụng AI có trách nhiệm và thiết kế sơ đồ Đèn giao thông học thuật."
        ],
        "mainContent": [
          "**Chính sách AI học đường:** Xu hướng chuyển dịch từ cấm đoán sang 'thích ứng và quản lý rủi ro', yêu cầu sinh viên phải minh bạch trích dẫn công cụ sử dụng.",
          "**Thực hành viết bài luận:** Viết bài 'Tác động của biến đổi khí hậu đến an ninh lương thực tại ĐBSCL'. Sử dụng Gemini lập dàn ý và viết nháp.",
          "**Xác thực số liệu (Fact-checking):** Phát hiện số liệu giả định của AI và thay thế bằng số liệu thực tế từ báo cáo của Bộ Nông nghiệp & PTNT.",
          "**Nguyên tắc cá nhân:** Thiết lập 6 nguyên tắc (Zero Trust với số liệu AI, Tự tư duy trước khi dùng AI, Minh bạch trích dẫn, Bảo vệ dữ liệu nhạy cảm...)."
        ],
        "workflow": [
          "Nghiên cứu quy định và chính sách sử dụng AI của các cơ sở giáo dục đại học lớn.",
          "Thực hiện viết bài luận 800 chữ về an ninh lương thực ĐBSCL với sự hỗ trợ của Gemini.",
          "Tra cứu nguồn tin chính thống để đối chiếu số liệu diện tích lúa bị hại (41.900 ha) thay cho số liệu giả của AI.",
          "Thêm phần tuyên bố minh bạch sử dụng AI ở cuối bài luận.",
          "Xây dựng sơ đồ Đèn giao thông học thuật phân cấp hành vi sử dụng AI (Đỏ - Vàng - Xanh) và đưa vào báo cáo."
        ],
        "tools": ["Google Gemini", "Google Scholar (Tra cứu đối chiếu)", "Turnitin (Kiểm tra đạo văn)", "APA Citation Generator"],
        "evidence": "Baitap/bai6.pdf",
        "outcomes": [
          "Bài tiểu luận đạt chuẩn liêm chính khoa học cao, vượt qua vòng kiểm duyệt Turnitin với tỷ lệ trùng lặp cực thấp.",
          "Thiết lập được bộ quy tắc đạo đức sử dụng công nghệ rõ ràng cho bản thân.",
          "Tạo ra sơ đồ Đèn giao thông học thuật trực quan được thầy cô đánh giá cao về tính thực tiễn."
        ],
        "lessons": [
          "Liêm chính học thuật không phải là rào cản cấm đoán sử dụng công nghệ mới, mà là việc sử dụng nó một cách trung thực, có trích dẫn và chịu trách nhiệm giải trình.",
          "Tư duy phản biện (Critical Thinking) là bộ lọc duy nhất giúp sinh viên đứng vững trước làn sóng thông tin do AI tạo sinh tạo ra."
        ],
        "transition": ""
      }
    ],
    "skills": [
      { "name": "Digital Literacy", "score": 92, "description": "Thao tác hệ điều hành chuyên nghiệp, tổ chức thư mục phân cấp khoa học và quản lý tài nguyên số." },
      { "name": "AI Literacy", "score": 88, "description": "Hiểu cấu trúc mô hình AI, phân loại thuật toán, nhận thức rõ hiện tượng ảo giác và giới hạn của AI." },
      { "name": "Prompt Engineering", "score": 95, "description": "Thiết lập các cấu trúc câu lệnh tối ưu (Few-shot, Chain-of-thought, Role-playing) phục vụ học tập tại UET." },
      { "name": "Research Skills", "score": 90, "description": "Sử dụng toán tử tìm kiếm chuyên sâu, khai thác thư viện số và đánh giá nguồn tin học thuật theo chuẩn CRAAP." },
      { "name": "Collaboration", "score": 85, "description": "Sử dụng hiệu quả Discord, Google Colab để làm việc nhóm, phân chia tác vụ và quản trị phiên bản code Python." },
      { "name": "Content Creation", "score": 88, "description": "Thiết kế ấn phẩm truyền thông học thuật, slide báo cáo trên Canva/Figma kết hợp AI tạo sinh hình ảnh." },
      { "name": "Critical Thinking", "score": 92, "description": "Phân tích độc lập, phản tư sâu sắc và sử dụng công nghệ có đạo đức, tuân thủ liêm chính khoa học." }
    ],
    "summary": {
      "title": "TỔNG KẾT HỌC PHẦN",
      "subtitle": "Hành trình Trải nghiệm năng lực số và Ứng dụng AI tại Trường Đại học Công nghệ",
      "lessonsLearned": [
        "Năng lực công nghệ số không chỉ dừng lại ở lý thuyết sách vở; nó đòi hỏi sự cọ xát thực tế liên tục qua các bài tập dự án nhóm để biến tri thức thành năng lực làm việc thực thụ.",
        "Làm chủ AI không phải là học cách phụ thuộc vào nó, mà là học cách đặt câu hỏi thông minh, tư duy phản biện để sàng lọc kết quả đầu ra và sử dụng nó một cách có đạo đức."
      ],
      "challenges": [
        "Quản lý thời gian khi làm việc nhóm trực tuyến đôi khi gặp khó khăn do phân chia công việc không đều hoặc xung đột trong quá trình ghép code.",
        "Việc làm quen với các cú pháp câu lệnh prompt nâng cao và kiểm soát định dạng đầu ra của AI thời gian đầu khá phức tạp."
      ],
      "solutions": [
        "Ứng dụng triệt để quy trình Kanban hàng tuần qua Discord giúp các thành viên nhóm theo kịp tiến độ và dễ dàng ghép mô-đun code.",
        "Thực hành xây dựng bảng ghi nhớ (Cheat Sheet) các toán tử tìm kiếm nâng cao và quy tắc prompt thông dụng."
      ],
      "achievements": [
        "Đạt điểm số xuất sắc trong tất cả 6 bài thực hành lớn môn học.",
        "Xây dựng thành công tư duy hệ thống và thói quen làm việc dựa trên dữ liệu chuẩn xác."
      ],
      "futureGoals": [
        "Tiếp tục nghiên cứu chuyên sâu về các công cụ tự động hóa viết code và phân tích dữ liệu phục vụ nghiên cứu khoa học.",
        "Tích hợp các công cụ AI vào các đồ án chuyên ngành Thiết kế vi mạch (IC Design) trong tương lai."
      ]
    },
    "appendix": {
      "title": "PHỤ LỤC",
      "subtitle": "Trung tâm Tài nguyên và Kho lưu trữ Minh chứng Học thuật",
      "documents": [
        {
          "title": "Báo cáo Bài tập 1: Máy tính & Thiết bị ngoại vi",
          "file": "Baitap/bai1.pdf",
          "type": "PDF",
          "size": "770 KB",
          "desc": "Thực hành các thao tác quản lý tệp tin, đổi tên, sao chép và khôi phục dữ liệu trên ổ đĩa D.",
          "date": "05/09/2025"
        },
        {
          "title": "Báo cáo Bài tập 2: Khai thác Dữ liệu & Thông tin",
          "file": "Baitap/bai2.pdf",
          "type": "PDF",
          "size": "377 KB",
          "desc": "Bản thiết kế cấu trúc thư mục phân cấp DATA_TRONGLINH, quy tắc đặt tên và chiến lược Backup 3-2-1.",
          "date": "20/09/2025"
        },
        {
          "title": "Báo cáo Bài tập 3: Tổng quan về Trí tuệ nhân tạo",
          "file": "Baitap/bai3.pdf",
          "type": "PDF",
          "size": "590 KB",
          "desc": "Thực hành Prompt Engineering 3 cấp độ giải quyết tác vụ học thuật Java, Đại số và Toán rời rạc.",
          "date": "10/10/2025"
        },
        {
          "title": "Báo cáo Bài tập 4: Giao tiếp & Hợp tác số",
          "file": "Baitap/bai4.pdf",
          "type": "PDF",
          "size": "531 KB",
          "desc": "Báo cáo hợp tác trực tuyến qua Discord/Colab trong dự án viết code Python tính điểm GPA nhóm.",
          "date": "30/10/2025"
        },
        {
          "title": "Báo cáo Bài tập 5: Sáng tạo Nội dung số",
          "file": "Baitap/bai5.pdf",
          "type": "PDF",
          "size": "518 KB",
          "desc": "Ấn phẩm truyền thông Thiết kế vi mạch IC Design sử dụng tích hợp Gemini, DALL-E 3 và Canva.",
          "date": "15/11/2025"
        },
        {
          "title": "Báo cáo Bài tập 6: An toàn & Liêm chính học thuật",
          "file": "Baitap/bai6.pdf",
          "type": "PDF",
          "size": "4.02 MB",
          "desc": "Viết tiểu luận khoa học an ninh lương thực ĐBSCL sử dụng AI có trách nhiệm và 6 nguyên tắc liêm chính.",
          "date": "05/12/2025"
        }
      ]
    }
  };

  // Initialize App
  init();

  /**
   * Main Initialization Flow
   */
  async function init() {
    setupTheme();
    setupCustomCursor();
    setupMobileMenu();
    setupModalListeners();
    
    try {
      // Simulate loading progress for premium feeling
      await loadDataWithProgress();
      
      // Render components
      renderStudentInfo();
      renderStats();
      renderIntroduction();
      renderChapters();
      renderSkillsMatrix();
      renderExecutiveSummary();
      renderAppendixTable();
      
      // Set up scroll effects (ScrollSpy, progress bar, reveal)
      setupScrollEffects();
      setupTypingAnimation();
      
      // Wire interactive widgets
      initCh1Widget();
      initCh2SearchSim();
      initCh2Craap();
      initCh4Kanban();
      
    } catch (error) {
      console.error("Lỗi tải dữ liệu báo cáo:", error);
      document.querySelector('.loader-text').innerText = "Lỗi kết nối dữ liệu! Vui lòng thử lại.";
    }
  }

  /**
   * Load JSON Data and Animate Loading Screen
   */
  function loadDataWithProgress() {
    return new Promise((resolve) => {
      const loadingScreen = document.getElementById('loading-screen');
      const percentEl = document.querySelector('.loader-percent');
      let progress = 0;
      
      const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          
          // Check if running on local file:// protocol
          if (window.location.protocol === 'file:') {
            console.log("Detect local protocol (file://). Auto fallback to built-in dataset.");
            state.data = FALLBACK_DATA;
            setTimeout(() => {
              loadingScreen.classList.add('fade-out');
              resolve();
            }, 400);
          } else {
            // Attempt to fetch data dynamically
            fetch('data/data.json')
              .then(res => res.json())
              .then(data => {
                state.data = data;
                setTimeout(() => {
                  loadingScreen.classList.add('fade-out');
                  resolve();
                }, 400);
              })
              .catch(err => {
                console.warn("Fetch failed, falling back to local dataset.", err);
                state.data = FALLBACK_DATA;
                setTimeout(() => {
                  loadingScreen.classList.add('fade-out');
                  resolve();
                }, 400);
              });
          }
        }
        percentEl.innerText = `${progress}%`;
      }, 50);
    });
  }


  /**
   * Setup Theme (Light / Dark Mode)
   */
  function setupTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    const sidebarToggle = document.getElementById('sidebar-theme-toggle');
    const mobileToggle = document.getElementById('mobile-theme-toggle');

    const handleToggle = () => {
      const nextTheme = state.currentTheme === 'light' ? 'dark' : 'light';
      setTheme(nextTheme);
    };

    sidebarToggle.addEventListener('click', handleToggle);
    mobileToggle.addEventListener('click', handleToggle);
  }

  function setTheme(theme) {
    state.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Update settings buttons label
    const themeText = document.querySelector('.theme-text');
    if (themeText) {
      themeText.innerText = theme === 'light' ? 'Giao diện Tối' : 'Giao diện Sáng';
    }

    // Redraw Radar Chart if already loaded to update color schemes
    if (state.radarChartLoaded) {
      drawRadarChart();
    }
  }

  /**
   * Custom Cursor Effects
   */
  function setupCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const cursorToggle = document.getElementById('cursor-toggle');
    const cursorText = document.querySelector('.cursor-text');

    // Track position
    document.addEventListener('mousemove', (e) => {
      if (!state.useCustomCursor) return;
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    });

    // Check clickables hover
    document.addEventListener('mouseover', (e) => {
      if (!state.useCustomCursor) return;
      const target = e.target;
      const isClickable = target.closest('a') || 
                          target.closest('button') || 
                          target.closest('input') || 
                          target.closest('select') || 
                          target.closest('textarea') || 
                          target.closest('[role="button"]') ||
                          target.closest('.draggable-card') ||
                          target.closest('.diagram-block') ||
                          target.closest('.craap-column');
      if (isClickable) {
        cursor.classList.add('hovering');
      } else {
        cursor.classList.remove('hovering');
      }
    });

    // Toggle custom cursor
    const toggleCursor = () => {
      state.useCustomCursor = !state.useCustomCursor;
      if (state.useCustomCursor) {
        document.body.classList.add('use-custom-cursor');
        cursorText.innerText = "Con trỏ: Bật";
      } else {
        document.body.classList.remove('use-custom-cursor');
        cursor.classList.remove('hovering');
        cursorText.innerText = "Con trỏ: Tắt";
      }
      localStorage.setItem('customCursor', state.useCustomCursor);
    };

    cursorToggle.addEventListener('click', toggleCursor);

    // Init state from localstorage
    const savedCursor = localStorage.getItem('customCursor');
    if (savedCursor === 'false') {
      // Turn off by default
      state.useCustomCursor = true; // Temporary
      toggleCursor();
    } else {
      document.body.classList.add('use-custom-cursor');
    }
  }

  /**
   * Mobile Sidebar Menu toggle
   */
  function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const tocLinks = document.querySelectorAll('.toc-link');

    const toggleMenu = () => {
      const opened = sidebar.classList.toggle('opened');
      overlay.classList.toggle('visible');
      menuToggle.setAttribute('aria-expanded', opened);
    };

    const closeMenu = () => {
      sidebar.classList.remove('opened');
      overlay.classList.remove('visible');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', closeMenu);

    // Close when clicking any menu link
    document.addEventListener('click', (e) => {
      if (e.target.closest('.toc-link') || e.target.closest('.toc-section-title')) {
        closeMenu();
      }
    });
  }

  /**
   * Render Student profile info across website
   */
  function renderStudentInfo() {
    const student = state.data.student;
    
    // Sidebar profile
    document.getElementById('sb-student-name').innerText = student.fullName;
    
    // Hero Cover
    document.getElementById('hero-student-name').innerText = student.fullName;
    document.getElementById('hero-student-school').innerText = `${student.university}`;
    document.getElementById('hero-student-major').innerText = student.major || "Kĩ thuật Máy tính";
    document.getElementById('hero-student-hobbies').innerText = student.hobbies || "Lập trình nhúng, Vi mạch bán dẫn, Robotics";
    
    // Footer Meta
    document.getElementById('footer-student-name').innerText = `Họ tên: ${student.fullName}`;
    document.getElementById('footer-student-school').innerText = student.university;
    
    // Page Title SEO check
    document.title = `${student.fullName} | Báo cáo Học tập Tương tác | Nhập môn Công nghệ số & AI`;
  }

  /**
   * Render statistics grids on Hero Cover
   */
  function renderStats() {
    const statsGrid = document.getElementById('stats-grid');
    statsGrid.innerHTML = '';
    
    state.data.stats.forEach(stat => {
      const item = document.createElement('div');
      item.className = 'stat-item reveal';
      item.innerHTML = `
        <div class="stat-number" data-target="${parseInt(stat.value)}">0</div>
        <div class="stat-label">${stat.label}</div>
      `;
      statsGrid.appendChild(item);
    });
  }

  /**
   * Render Introduction
   */
  function renderIntroduction() {
    const intro = state.data.introduction;
    
    document.getElementById('intro-title').innerText = intro.title;
    document.getElementById('intro-subtitle').innerText = intro.subtitle;
    
    // Paragraphs
    const paragraphsContainer = document.getElementById('intro-paragraphs');
    paragraphsContainer.innerHTML = '';
    intro.paragraphs.forEach(text => {
      const p = document.createElement('p');
      p.className = 'reveal';
      p.innerText = text;
      paragraphsContainer.appendChild(p);
    });
    
    // Highlights
    const highlightsContainer = document.getElementById('intro-highlights');
    highlightsContainer.innerHTML = '';
    intro.highlights.forEach(hl => {
      const item = document.createElement('div');
      item.className = 'highlight-item reveal';
      item.innerHTML = `
        <div class="highlight-item-title">${hl.title}</div>
        <div class="highlight-item-desc">${hl.description}</div>
      `;
      highlightsContainer.appendChild(item);
    });
  }

  /**
   * Render the 6 chapters dynamically
   */
  function renderChapters() {
    const container = document.getElementById('chapters-container');
    const tocChapters = document.getElementById('toc-chapters-container');
    
    container.innerHTML = '';
    tocChapters.innerHTML = '';
    
    state.data.chapters.forEach((chapter, index) => {
      const chNumInt = index + 1;
      
      // Render TOC link
      const li = document.createElement('li');
      li.innerHTML = `<a href="#chapter-${chNumInt}" class="toc-link">Chương ${chNumInt}</a>`;
      tocChapters.appendChild(li);
      
      // Render Chapter Section
      const sec = document.createElement('section');
      sec.id = `chapter-${chNumInt}`;
      sec.className = 'chapter-section scroll-spy-section';
      sec.setAttribute('aria-label', chapter.title);
      
      // Generate Objectives HTML
      let objectivesHtml = '';
      chapter.objectives.forEach(obj => {
        objectivesHtml += `<li>${obj}</li>`;
      });
      
      // Generate Main Content HTML
      let mainContentHtml = '';
      chapter.mainContent.forEach(bullet => {
        // Simple Markdown bold converter
        const cleanBullet = bullet.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        mainContentHtml += `<div class="bullet-item">${cleanBullet}</div>`;
      });
      
      // Generate Workflow HTML
      let workflowHtml = '';
      chapter.workflow.forEach((step, stepIdx) => {
        workflowHtml += `
          <div class="workflow-step reveal">
            <div class="step-num">0${stepIdx + 1}</div>
            <div class="step-title">Bước ${stepIdx + 1}</div>
            <p class="step-desc">${step}</p>
          </div>
        `;
      });
      
      // Generate Tools HTML
      let toolsHtml = '';
      chapter.tools.forEach(tool => {
        toolsHtml += `<span class="tool-badge">${tool}</span>`;
      });
      
      // Generate Outcomes HTML
      let outcomesHtml = '';
      chapter.outcomes.forEach(out => {
        outcomesHtml += `<li>${out}</li>`;
      });
      
      // Generate Lessons HTML
      let lessonsHtml = '';
      chapter.lessons.forEach(les => {
        lessonsHtml += `<li>${les}</li>`;
      });
      
      // Interactive special widgets mapping
      let interactiveWidgetHtml = '';
      if (chapter.id === 'c1') {
        interactiveWidgetHtml = `
          <div class="interactive-panel reveal">
            <h4 class="panel-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12" y2="6"></line><line x1="6" y1="12" x2="18" y2="12"></line></svg>
              Sơ đồ Tương tác Kiến trúc Máy tính (Von Neumann)
            </h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 20px;">
              Click vào các thành phần của hệ thống để phân tích chi tiết luồng xử lý phần cứng.
            </p>
            <div class="comp-diagram-wrapper">
              <div class="architecture-grid">
                <div class="diagram-block block-cpu active" data-block="cpu">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="15" x2="23" y2="15"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="15" x2="4" y2="15"></line></svg>
                  <span class="diagram-block-title">Bộ vi xử lý (CPU)</span>
                  <span class="diagram-block-sub">CU | ALU | Registers</span>
                </div>
                <div class="diagram-block" data-block="input">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                  <span class="diagram-block-title">Thiết bị vào (Input)</span>
                  <span class="diagram-block-sub">Chuột | Bàn phím | Máy quét</span>
                </div>
                <div class="diagram-block" data-block="memory">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2v20M18 2v20M6 6h12M6 10h12M6 14h12M6 18h12"></path></svg>
                  <span class="diagram-block-title">Bộ nhớ (RAM)</span>
                  <span class="diagram-block-sub">Lưu trữ tạm thời</span>
                </div>
                <div class="diagram-block" data-block="output">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="12" rx="2"></rect><line x1="2" y1="21" x2="22" y2="21"></line><line x1="7" y1="15" x2="5" y2="21"></line><line x1="17" y1="15" x2="19" y2="21"></line></svg>
                  <span class="diagram-block-title">Thiết bị ra (Output)</span>
                  <span class="diagram-block-sub">Màn hình | Máy in | Loa</span>
                </div>
                <div class="diagram-block block-bus" data-block="bus">
                  <span class="diagram-block-title">Hệ thống truyền dẫn Bus dữ liệu (Data / Address Bus)</span>
                </div>
                <div class="diagram-block" style="grid-column: span 3; min-height: 80px;" data-block="storage">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path></svg>
                  <span class="diagram-block-title">Bộ nhớ ngoài (Hard Drive / SSD)</span>
                  <span class="diagram-block-sub">Lưu trữ lâu dài</span>
                </div>
              </div>
              <div class="diagram-detail-box">
                <div class="detail-title" id="diag-detail-title">Bộ vi xử lý (CPU)</div>
                <div class="detail-desc" id="diag-detail-desc">Đóng vai trò như bộ não của máy tính, có trách nhiệm điều khiển toàn bộ linh kiện khác thông qua Khối điều khiển (CU) và thực hiện các phép tính toán logic, số học phức tạp thông qua Khối tính toán (ALU).</div>
                <div class="detail-examples" id="diag-detail-examples">Linh kiện phổ biến: Intel Core i7, AMD Ryzen 5, Apple M3 chip.</div>
              </div>
            </div>
          </div>
        `;
      } else if (chapter.id === 'c2') {
        interactiveWidgetHtml = `
          <div class="interactive-panel reveal">
            <h4 class="panel-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              Trình Mô phỏng Tìm kiếm Học thuật & Đánh giá CRAAP
            </h4>
            <div class="search-sim-grid">
              <div class="sim-console-box">
                <div class="operators-pool">
                  <button class="btn-op-tag" data-op='site:edu.vn'>site:edu.vn</button>
                  <button class="btn-op-tag" data-op='filetype:pdf'>filetype:pdf</button>
                  <button class="btn-op-tag" data-op='intitle:"Trí tuệ nhân tạo"'>intitle:"AI"</button>
                  <button class="btn-op-tag" data-op='AND'>AND</button>
                  <button class="btn-op-tag" data-op='OR'>OR</button>
                </div>
                <div class="sim-input-row">
                  <input type="text" id="sim-search-input" class="sim-search-input" value="Trí tuệ nhân tạo site:edu.vn filetype:pdf" placeholder="Nhập câu lệnh tìm kiếm...">
                  <button class="btn btn-primary" id="btn-simulate-search" style="padding: 6px 14px;">Tìm kiếm</button>
                </div>
                <div class="craap-checker-box">
                  <p style="font-size: 0.85rem; font-weight: 600; margin-bottom: 10px;">Công cụ chấm điểm uy tín nguồn tin (CRAAP Test):</p>
                  <div class="craap-matrix" id="craap-matrix">
                    <div class="craap-column active" data-craap="c" title="Tính cập nhật (Currency)">
                      <div class="craap-letter">C</div>
                      <div class="craap-label">Cập nhật</div>
                    </div>
                    <div class="craap-column active" data-craap="r" title="Tính phù hợp (Relevance)">
                      <div class="craap-letter">R</div>
                      <div class="craap-label">Phù hợp</div>
                    </div>
                    <div class="craap-column active" data-craap="a1" title="Tính thẩm quyền (Authority)">
                      <div class="craap-letter">A</div>
                      <div class="craap-label">Tác giả</div>
                    </div>
                    <div class="craap-column active" data-craap="a2" title="Tính chính xác (Accuracy)">
                      <div class="craap-letter">A</div>
                      <div class="craap-label">Chính xác</div>
                    </div>
                    <div class="craap-column" data-craap="p" title="Mục đích thông tin (Purpose)">
                      <div class="craap-letter">P</div>
                      <div class="craap-label">Mục đích</div>
                    </div>
                  </div>
                  <div class="craap-score-display">
                    <span>Tổng điểm CRAAP tin cậy:</span>
                    <span class="score-num" id="craap-score-num">80/100 (Độ tin cậy Cao)</span>
                  </div>
                </div>
              </div>
              <div class="sim-results-box" id="sim-results-box">
                <!-- Google mock results rendered here -->
              </div>
            </div>
          </div>
        `;
      } else if (chapter.id === 'c3') {
        interactiveWidgetHtml = `
          <div class="interactive-panel reveal">
            <h4 class="panel-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              Trục Tiến trình Lịch sử Trí tuệ nhân tạo (AI Timeline)
            </h4>
            <div class="timeline-wrapper">
              <div class="timeline-item timeline-item-left">
                <div class="timeline-card">
                  <div class="timeline-year">1950</div>
                  <div class="timeline-title">Phép thử Turing & Khái niệm sơ khởi</div>
                  <p class="timeline-desc">Alan Turing đề xuất câu hỏi "Máy móc có biết suy nghĩ không?" và xây dựng nền tảng lý thuyết triết học cho AI.</p>
                </div>
              </div>
              <div class="timeline-item timeline-item-right">
                <div class="timeline-card">
                  <div class="timeline-year">1956</div>
                  <div class="timeline-title">Hội nghị Dartmouth - Khởi sinh thuật ngữ AI</div>
                  <p class="timeline-desc">John McCarthy chính thức đặt tên cho ngành học là "Artificial Intelligence" tại hội thảo học thuật danh tiếng.</p>
                </div>
              </div>
              <div class="timeline-item timeline-item-left">
                <div class="timeline-card">
                  <div class="timeline-year">1997</div>
                  <div class="timeline-title">Deep Blue đánh bại vua cờ Garry Kasparov</div>
                  <p class="timeline-desc">Siêu máy tính của IBM lần đầu tiên hạ gục nhà vô địch cờ vua thế giới, đánh dấu bước phát triển vượt bậc của các thuật toán tìm kiếm và nước đi toán học.</p>
                </div>
              </div>
              <div class="timeline-item timeline-item-right">
                <div class="timeline-card">
                  <div class="timeline-year">2012</div>
                  <div class="timeline-title">AlexNet & Cách mạng Deep Learning</div>
                  <p class="timeline-desc">Mạng thần kinh nhân tạo sâu đạt kỷ lục phân loại hình ảnh trên ImageNet, mở ra kỷ nguyên học sâu bằng sức mạnh card đồ họa (GPU).</p>
                </div>
              </div>
              <div class="timeline-item timeline-item-left">
                <div class="timeline-card">
                  <div class="timeline-year">2022 - Nay</div>
                  <div class="timeline-title">Bùng nổ Generative AI & LLMs</div>
                  <p class="timeline-desc">Sự ra mắt của ChatGPT và các mô hình ngôn ngữ lớn (Gemini, Claude) đưa AI trở thành công cụ cộng tác trực tiếp hàng ngày của con người.</p>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (chapter.id === 'c4') {
        interactiveWidgetHtml = `
          <div class="interactive-panel reveal">
            <h4 class="panel-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>
              Bảng Kanban Hợp tác Dự án Nhóm (Kéo &amp; Thả)
            </h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 20px;">
              Kéo thả các thẻ công việc giữa các cột để trực quan hóa quy trình cộng tác số trong nhóm của bạn.
            </p>
            <div class="kanban-board" id="kanban-board">
              <div class="kanban-col" data-status="todo">
                <div class="kanban-col-header">
                  <span class="kanban-col-title">Cần làm</span>
                  <span class="col-count" id="todo-count">0</span>
                </div>
                <div class="kanban-cards-container"></div>
              </div>
              <div class="kanban-col" data-status="doing">
                <div class="kanban-col-header">
                  <span class="kanban-col-title">Đang làm</span>
                  <span class="col-count" id="doing-count">0</span>
                </div>
                <div class="kanban-cards-container"></div>
              </div>
              <div class="kanban-col" data-status="review">
                <div class="kanban-col-header">
                  <span class="kanban-col-title">Kiểm thử</span>
                  <span class="col-count" id="review-count">0</span>
                </div>
                <div class="kanban-cards-container"></div>
              </div>
              <div class="kanban-col" data-status="done">
                <div class="kanban-col-header">
                  <span class="kanban-col-title">Hoàn thành</span>
                  <span class="col-count" id="done-count">0</span>
                </div>
                <div class="kanban-cards-container"></div>
              </div>
            </div>
          </div>
        `;
      } else if (chapter.id === 'c5') {
        interactiveWidgetHtml = '';
      } else if (chapter.id === 'c6') {
        interactiveWidgetHtml = `
          <div class="interactive-panel reveal">
            <h4 class="panel-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              7 Nguyên tắc AI có Trách nhiệm trong Khoa học số
            </h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 20px;">
              Rê chuột hoặc chạm vào các thẻ để xem chi tiết ứng dụng thực hành đạo đức AI.
            </p>
            <div class="principles-grid">
              <div class="principle-card">
                <div class="principle-inner">
                  <div class="principle-front">
                    <div class="principle-icon">1</div>
                    <span class="principle-name">Công bằng (Fairness)</span>
                    <span class="principle-desc-short">Tránh thiên vị dữ liệu</span>
                  </div>
                  <div class="principle-back">
                    <h5>Công bằng</h5>
                    <p>Đảm bảo các hệ thống AI phục vụ tất cả mọi đối tượng không phân biệt sắc tộc, tôn giáo hay giới tính.</p>
                    <span class="principle-example">Ví dụ: Sử dụng tập dữ liệu huấn luyện đa dạng.</span>
                  </div>
                </div>
              </div>
              <div class="principle-card">
                <div class="principle-inner">
                  <div class="principle-front">
                    <div class="principle-icon">2</div>
                    <span class="principle-name">Minh bạch (Transparency)</span>
                    <span class="principle-desc-short">Giải thích thuật toán</span>
                  </div>
                  <div class="principle-back">
                    <h5>Minh bạch</h5>
                    <p>Khả năng giải thích cơ chế và lý do AI đưa ra một kết luận cụ thể (Explainable AI - XAI).</p>
                    <span class="principle-example">Ví dụ: Công khai nguồn gốc mô hình sử dụng.</span>
                  </div>
                </div>
              </div>
              <div class="principle-card">
                <div class="principle-inner">
                  <div class="principle-front">
                    <div class="principle-icon">3</div>
                    <span class="principle-name">Bảo mật (Safety)</span>
                    <span class="principle-desc-short">Giảm thiểu rủi ro kỹ thuật</span>
                  </div>
                  <div class="principle-back">
                    <h5>An toàn &amp; Bảo mật</h5>
                    <p>Hệ thống AI phải hoạt động ổn định, có khả năng phòng thủ trước các cuộc tấn công mạng độc hại.</p>
                    <span class="principle-example">Ví dụ: Kiểm thử lỗ hổng bảo mật định kỳ.</span>
                  </div>
                </div>
              </div>
              <div class="principle-card">
                <div class="principle-inner">
                  <div class="principle-front">
                    <div class="principle-icon">4</div>
                    <span class="principle-name">Quyền riêng tư (Privacy)</span>
                    <span class="principle-desc-short">Bảo mật dữ liệu cá nhân</span>
                  </div>
                  <div class="principle-back">
                    <h5>Quyền riêng tư</h5>
                    <p>Tuân thủ nghiêm ngặt các quy định về thu thập và xử lý thông tin cá nhân của người dùng.</p>
                    <span class="principle-example">Ví dụ: Mã hóa dữ liệu truyền tải.</span>
                  </div>
                </div>
              </div>
              <div class="principle-card" style="grid-column: span 2;">
                <div class="principle-inner">
                  <div class="principle-front">
                    <div class="principle-icon">5</div>
                    <span class="principle-name">Trách nhiệm giải trình (Accountability)</span>
                    <span class="principle-desc-short">Con người làm chủ quyết định cuối cùng</span>
                  </div>
                  <div class="principle-back">
                    <h5>Trách nhiệm giải trình</h5>
                    <p>Luôn có sự giám sát của con người. Người vận hành chịu trách nhiệm cho các hậu quả do AI gây ra.</p>
                    <span class="principle-example">Ví dụ: Thiết lập quy chế kiểm soát chất lượng từ nhà phát triển.</span>
                  </div>
                </div>
              </div>
              <div class="principle-card" style="grid-column: span 2;">
                <div class="principle-inner">
                  <div class="principle-front">
                    <div class="principle-icon">6</div>
                    <span class="principle-name">Vì con người (Human Centered)</span>
                    <span class="principle-desc-short">Nâng tầm hạnh phúc xã hội</span>
                  </div>
                  <div class="principle-back">
                    <h5>Lợi ích nhân loại</h5>
                    <p>AI được phát triển để tăng hiệu suất lao động và cải thiện chất lượng sống tốt hơn cho cộng đồng.</p>
                    <span class="principle-example">Ví dụ: Ứng dụng chẩn đoán bệnh tật tự động.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }
      
      // Build full chapter HTML layout
      sec.innerHTML = `
        <div class="chapter-header">
          <div class="chapter-num">${chapter.chapterNum}</div>
          <h2 class="chapter-title">${chapter.title}</h2>
          <h3 class="chapter-subtitle">${chapter.subtitle}</h3>
        </div>
        
        <div class="chapter-intro-block reveal">
          ${chapter.intro}
        </div>
        
        <div class="chapter-main-grid">
          <!-- Objectives & Contents -->
          <div class="chapter-info-col">
            <div class="chapter-objectives-card reveal">
              <h4 class="info-block-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Mục tiêu Học tập
              </h4>
              <ul class="objectives-list">
                ${objectivesHtml}
              </ul>
            </div>
            
            <div class="chapter-content-card reveal">
              <h4 class="info-block-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                Nội dung cốt lõi
              </h4>
              <div class="editorial-bullets">
                ${mainContentHtml}
              </div>
            </div>
          </div>
          
          <!-- SVG illustrations block (3 graphics per chapter) -->
          <div class="chapter-art-col">
            <div class="art-card reveal">
              <div class="art-svg-wrapper">
                ${getSvgIllustration(chapter.id, 1)}
              </div>
              <span class="art-caption">Hình ${chNumInt}.1: Sơ đồ thiết kế logic đề tài</span>
            </div>
            <div class="art-card reveal">
              <div class="art-svg-wrapper">
                ${getSvgIllustration(chapter.id, 2)}
              </div>
              <span class="art-caption">Hình ${chNumInt}.2: Bản vẽ phân tích hệ thống dữ liệu</span>
            </div>
            <div class="art-card reveal">
              <div class="art-svg-wrapper">
                ${getSvgIllustration(chapter.id, 3)}
              </div>
              <span class="art-caption">Hình ${chNumInt}.3: Sơ đồ tương tác luồng thông tin học thuật</span>
            </div>
          </div>
        </div>
        
        <!-- Workflow -->
        <div class="chapter-workflow-section">
          <h4 class="info-block-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 11.08 12 19 9 16"></polyline><path d="M22 4L12 14.01 9 11.01"></path></svg>
            Quy trình thực hiện chuyên đề
          </h4>
          <div class="workflow-grid">
            ${workflowHtml}
          </div>
        </div>
        
        <!-- Tools -->
        <div class="tools-box reveal">
          <h5 style="font-weight: 700; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted);">Công cụ đã vận dụng</h5>
          <div class="tools-flex">
            ${toolsHtml}
          </div>
        </div>
        
        <!-- PDF Document link Center -->
        <div class="evidence-card reveal">
          <div class="evidence-meta">
            <div class="evidence-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </div>
            <div>
              <div class="evidence-title">Bản báo cáo minh chứng bài tập Chương 0${chNumInt}</div>
              <div class="evidence-desc">Định dạng tài liệu số chuẩn khoa học (PDF) • Tên tệp: bai${chNumInt}.pdf</div>
            </div>
          </div>
          <div class="evidence-actions">
            <button class="btn btn-primary btn-view-pdf" data-file="${chapter.evidence}">Xem trực tuyến</button>
            <a href="${chapter.evidence}" download class="btn btn-secondary">Tải xuống</a>
          </div>
        </div>
        
        <!-- SPECIAL WIDGET INJECTED HERE -->
        ${interactiveWidgetHtml}
        
        <!-- Outcomes and Lessons -->
        <div class="chapter-feedback-grid">
          <div class="feedback-card card color-primary-light reveal">
            <h4 class="info-block-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>
              Kết quả thực tiễn đạt được
            </h4>
            <ul class="feedback-list">
              ${outcomesHtml}
            </ul>
          </div>
          <div class="feedback-card card reveal">
            <h4 class="info-block-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              Bài học thực tế rút ra
            </h4>
            <ul class="feedback-list">
              ${lessonsHtml}
            </ul>
          </div>
        </div>
        
        <!-- Narrative transition to next chapter -->
        ${chNumInt < 6 ? `
          <div class="narrative-transition reveal">
            <div class="narrative-tag">TIẾN TRÌNH LIÊN KẾT NỘI DUNG</div>
            <p class="narrative-text">"${chapter.transition}"</p>
          </div>
        ` : ''}
      `;
      
      container.appendChild(sec);
    });
  }

  /**
   * Render custom inline academic vectors that scale and look beautiful in light/dark
   */
  function getSvgIllustration(chId, idx) {
    const strokeColor = "var(--color-primary)";
    const secondaryColor = "var(--color-secondary)";
    const accentColor = "var(--color-accent)";
    const fill = "var(--bg-primary)";
    const textColor = "var(--text-main)";

    // SVGs collection (18 elements)
    if (chId === 'c1') {
      if (idx === 1) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <rect x="10" y="10" width="80" height="40" rx="4" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
            <text x="50" y="34" font-size="10" text-anchor="middle" font-family="sans-serif" fill="${textColor}" font-weight="600">INPUT DEVICES</text>
            <path d="M90 30h40" stroke="${strokeColor}" stroke-width="1.5" stroke-dasharray="3,3" marker-end="url(#arrow)"/>
            <rect x="130" y="10" width="80" height="90" rx="4" fill="${fill}" stroke="${strokeColor}" stroke-width="2"/>
            <text x="170" y="34" font-size="11" text-anchor="middle" font-family="sans-serif" fill="${strokeColor}" font-weight="bold">CPU</text>
            <line x1="140" y1="50" x2="200" y2="50" stroke="${strokeColor}" stroke-width="1"/>
            <text x="170" y="66" font-size="9" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Control Unit</text>
            <text x="170" y="86" font-size="9" text-anchor="middle" font-family="sans-serif" fill="${textColor}">ALU</text>
            <path d="M210 50h40" stroke="${strokeColor}" stroke-width="1.5" marker-end="url(#arrow)"/>
            <rect x="250" y="30" width="20" height="50" rx="2" fill="${fill}" stroke="${secondaryColor}" stroke-width="1.5"/>
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0 0l10 5-10 5z" fill="${strokeColor}"/>
              </marker>
            </defs>
          </svg>
        `;
      }
      if (idx === 2) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <circle cx="50" cy="55" r="30" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
            <text x="50" y="58" font-size="9" text-anchor="middle" font-family="sans-serif" fill="${textColor}" font-weight="bold">HOST PC</text>
            <line x1="80" y1="55" x2="200" y2="55" stroke="${strokeColor}" stroke-width="3"/>
            <text x="140" y="45" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${secondaryColor}" font-weight="bold">USB-C BUS (40Gbps)</text>
            <circle cx="230" cy="55" r="20" fill="${fill}" stroke="${secondaryColor}" stroke-width="1.5"/>
            <text x="230" y="58" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">PRINTER</text>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 280 110" width="100%" height="100%">
          <rect x="20" y="10" width="240" height="25" rx="3" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
          <text x="140" y="26" font-size="9" text-anchor="middle" font-family="sans-serif" fill="${textColor}">OPERATING SYSTEM KERNEL</text>
          <line x1="80" y1="35" x2="80" y2="70" stroke="${secondaryColor}" stroke-width="2" marker-end="url(#arrow)"/>
          <line x1="200" y1="35" x2="200" y2="70" stroke="${secondaryColor}" stroke-width="2" marker-end="url(#arrow)"/>
          <rect x="50" y="70" width="60" height="30" rx="3" fill="${fill}" stroke="${strokeColor}" stroke-width="1"/>
          <text x="80" y="88" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Software API</text>
          <rect x="170" y="70" width="60" height="30" rx="3" fill="${fill}" stroke="${strokeColor}" stroke-width="1"/>
          <text x="200" y="88" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Hardware Driver</text>
        </svg>
      `;
    }
    
    if (chId === 'c2') {
      if (idx === 1) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <circle cx="110" cy="55" r="40" fill="none" stroke="${strokeColor}" stroke-width="1.5"/>
            <circle cx="170" cy="55" r="40" fill="none" stroke="${secondaryColor}" stroke-width="1.5"/>
            <text x="90" y="58" font-size="9" font-family="sans-serif" fill="${textColor}">site:edu.vn</text>
            <text x="170" y="58" font-size="9" font-family="sans-serif" fill="${textColor}">filetype:pdf</text>
            <text x="140" y="58" font-size="9" font-family="sans-serif" fill="${accentColor}" font-weight="bold" text-anchor="middle">AND</text>
          </svg>
        `;
      }
      if (idx === 2) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <path d="M20 90h240M60 90V40m80 50V20m80 70V60" stroke="${strokeColor}" stroke-width="2"/>
            <circle cx="60" cy="40" r="4" fill="${secondaryColor}"/>
            <circle cx="140" cy="20" r="4" fill="${accentColor}"/>
            <circle cx="220" cy="60" r="4" fill="${secondaryColor}"/>
            <text x="60" y="32" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Currency</text>
            <text x="140" y="12" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Authority</text>
            <text x="220" y="52" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Accuracy</text>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 280 110" width="100%" height="100%">
          <polygon points="140,10 20,100 260,100" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
          <line x1="80" y1="70" x2="200" y2="70" stroke="${strokeColor}" stroke-width="1"/>
          <line x1="110" y1="40" x2="170" y2="40" stroke="${strokeColor}" stroke-width="1"/>
          <text x="140" y="32" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">KNOWLEDGE</text>
          <text x="140" y="60" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">INFORMATION</text>
          <text x="140" y="88" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">RAW DATA</text>
        </svg>
      `;
    }
    
    if (chId === 'c3') {
      if (idx === 1) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <line x1="20" y1="55" x2="260" y2="55" stroke="${strokeColor}" stroke-width="2"/>
            <circle cx="50" cy="55" r="6" fill="${strokeColor}"/>
            <circle cx="140" cy="55" r="6" fill="${secondaryColor}"/>
            <circle cx="230" cy="55" r="6" fill="${accentColor}"/>
            <text x="50" y="42" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Turing (1950)</text>
            <text x="140" y="42" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Deep Learning (2012)</text>
            <text x="230" y="42" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Generative AI (2022)</text>
          </svg>
        `;
      }
      if (idx === 2) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <!-- Simple Neural Network -->
            <circle cx="40" cy="30" r="8" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
            <circle cx="40" cy="80" r="8" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
            <circle cx="140" cy="20" r="8" fill="${fill}" stroke="${secondaryColor}" stroke-width="1.5"/>
            <circle cx="140" cy="55" r="8" fill="${fill}" stroke="${secondaryColor}" stroke-width="1.5"/>
            <circle cx="140" cy="90" r="8" fill="${fill}" stroke="${secondaryColor}" stroke-width="1.5"/>
            <circle cx="240" cy="55" r="8" fill="${fill}" stroke="${accentColor}" stroke-width="1.5"/>
            <!-- Connections -->
            <line x1="48" y1="30" x2="132" y2="20" stroke="${strokeColor}" stroke-width="0.8"/>
            <line x1="48" y1="30" x2="132" y2="55" stroke="${strokeColor}" stroke-width="0.8"/>
            <line x1="48" y1="80" x2="132" y2="55" stroke="${strokeColor}" stroke-width="0.8"/>
            <line x1="48" y1="80" x2="132" y2="90" stroke="${strokeColor}" stroke-width="0.8"/>
            <line x1="148" y1="20" x2="232" y2="55" stroke="${secondaryColor}" stroke-width="0.8"/>
            <line x1="148" y1="55" x2="232" y2="55" stroke="${secondaryColor}" stroke-width="0.8"/>
            <line x1="148" y1="90" x2="232" y2="55" stroke="${secondaryColor}" stroke-width="0.8"/>
            <text x="40" y="15" font-size="7" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Input</text>
            <text x="140" y="10" font-size="7" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Hidden</text>
            <text x="240" y="42" font-size="7" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Output</text>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 280 110" width="100%" height="100%">
          <rect x="20" y="10" width="240" height="90" rx="6" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
          <text x="140" y="24" font-size="10" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="${textColor}">ARTIFICIAL INTELLIGENCE</text>
          <rect x="40" y="35" width="200" height="55" rx="4" fill="${fill}" stroke="${secondaryColor}" stroke-width="1.5"/>
          <text x="140" y="48" font-size="9" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Machine Learning</text>
          <rect x="60" y="58" width="160" height="25" rx="3" fill="${fill}" stroke="${accentColor}" stroke-width="1.5"/>
          <text x="140" y="74" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Deep Learning</text>
        </svg>
      `;
    }
    
    if (chId === 'c4') {
      if (idx === 1) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <path d="M20 50h240" stroke="${strokeColor}" stroke-width="2"/>
            <path d="M60 50c10-25 50-25 60 0" stroke="${secondaryColor}" stroke-width="2" fill="none"/>
            <circle cx="60" cy="50" r="4" fill="${strokeColor}"/>
            <circle cx="120" cy="50" r="4" fill="${secondaryColor}"/>
            <circle cx="180" cy="50" r="4" fill="${strokeColor}"/>
            <text x="90" y="20" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">feature/research branch</text>
            <text x="230" y="42" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">main branch</text>
          </svg>
        `;
      }
      if (idx === 2) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <circle cx="140" cy="55" r="40" fill="none" stroke="${strokeColor}" stroke-width="2"/>
            <path d="M140 15a40 40 0 0 1 40 40" stroke="${accentColor}" stroke-width="4" fill="none"/>
            <text x="140" y="58" font-size="10" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="${textColor}">AGILE SPRINT</text>
            <text x="140" y="70" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${secondaryColor}">2 Weeks</text>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 280 110" width="100%" height="100%">
          <rect x="20" y="20" width="70" height="40" rx="3" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
          <rect x="105" y="20" width="70" height="40" rx="3" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
          <rect x="190" y="20" width="70" height="40" rx="3" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
          <text x="55" y="44" font-size="9" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Task Board</text>
          <text x="140" y="44" font-size="9" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Chat Rooms</text>
          <text x="225" y="44" font-size="9" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Cloud Repo</text>
          <path d="M55 60v20h170v-20" fill="none" stroke="${secondaryColor}" stroke-width="1.5"/>
          <text x="140" y="95" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">SYNCED ECOSYSTEM</text>
        </svg>
      `;
    }
    
    if (chId === 'c5') {
      if (idx === 1) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <rect x="20" y="10" width="240" height="90" fill="none" stroke="${strokeColor}" stroke-width="1"/>
            <line x1="100" y1="10" x2="100" y2="100" stroke="${secondaryColor}" stroke-dasharray="2,2"/>
            <line x1="180" y1="10" x2="180" y2="100" stroke="${secondaryColor}" stroke-dasharray="2,2"/>
            <line x1="20" y1="40" x2="260" y2="40" stroke="${secondaryColor}" stroke-dasharray="2,2"/>
            <line x1="20" y1="70" x2="260" y2="70" stroke="${secondaryColor}" stroke-dasharray="2,2"/>
            <circle cx="100" cy="40" r="6" fill="${accentColor}"/>
            <circle cx="180" cy="70" r="6" fill="${strokeColor}"/>
            <text x="140" y="58" font-size="9" font-family="sans-serif" fill="${textColor}" text-anchor="middle" font-weight="bold">RULE OF THIRDS</text>
          </svg>
        `;
      }
      if (idx === 2) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <rect x="80" y="10" width="120" height="90" rx="8" fill="${fill}" stroke="${strokeColor}" stroke-width="2"/>
            <rect x="90" y="20" width="100" height="15" rx="2" fill="none" stroke="${secondaryColor}" stroke-width="1"/>
            <circle cx="100" cy="27.5" r="2" fill="${secondaryColor}"/>
            <rect x="90" y="42" width="45" height="40" rx="2" fill="none" stroke="${strokeColor}" stroke-width="1"/>
            <rect x="142" y="42" width="48" height="8" rx="1" fill="${secondaryColor}"/>
            <rect x="142" y="55" width="48" height="20" rx="1" fill="none" stroke="${strokeColor}" stroke-width="0.8"/>
            <line x1="140" y1="90" x2="140" y2="90" stroke="${strokeColor}"/>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 280 110" width="100%" height="100%">
          <circle cx="140" cy="55" r="40" fill="none" stroke="${strokeColor}" stroke-width="1.5"/>
          <path d="M140 15v80M100 55h80" stroke="${strokeColor}" stroke-dasharray="2,2"/>
          <circle cx="140" cy="55" r="2" fill="${textColor}"/>
          <text x="140" y="10" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Primary Color</text>
          <text x="140" y="105" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Complementary</text>
          <text x="40" y="58" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Analogous</text>
          <text x="240" y="58" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Analogous</text>
        </svg>
      `;
    }
    
    if (chId === 'c6') {
      if (idx === 1) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <polygon points="140,15 200,35 200,80 140,100 80,80 80,35" fill="none" stroke="${strokeColor}" stroke-width="2"/>
            <circle cx="140" cy="55" r="15" fill="${fill}" stroke="${secondaryColor}" stroke-width="1.5"/>
            <text x="140" y="58" font-size="8" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="${textColor}">ETHICS</text>
            <line x1="140" y1="15" x2="140" y2="40" stroke="${strokeColor}" stroke-dasharray="2,2"/>
            <line x1="140" y1="70" x2="140" y2="100" stroke="${strokeColor}" stroke-dasharray="2,2"/>
          </svg>
        `;
      }
      if (idx === 2) {
        return `
          <svg viewBox="0 0 280 110" width="100%" height="100%">
            <rect x="20" y="35" width="60" height="40" rx="3" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
            <text x="50" y="58" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Data Input</text>
            <path d="M80 55h40" stroke="${strokeColor}" stroke-width="1.5" marker-end="url(#arrow)"/>
            <rect x="120" y="25" width="60" height="60" rx="30" fill="${fill}" stroke="${secondaryColor}" stroke-width="1.5"/>
            <text x="150" y="58" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Bias Check</text>
            <path d="M180 55h40" stroke="${strokeColor}" stroke-width="1.5" marker-end="url(#arrow)"/>
            <rect x="220" y="35" width="40" height="40" rx="20" fill="${fill}" stroke="${accentColor}" stroke-width="1.5"/>
            <text x="240" y="58" font-size="8" text-anchor="middle" font-family="sans-serif" fill="${textColor}">Safe</text>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 280 110" width="100%" height="100%">
          <rect x="80" y="15" width="120" height="80" rx="6" fill="${fill}" stroke="${strokeColor}" stroke-width="1.5"/>
          <circle cx="140" cy="45" r="16" fill="none" stroke="${secondaryColor}" stroke-width="2"/>
          <line x1="140" y1="20" x2="140" y2="29" stroke="${strokeColor}" stroke-width="2"/>
          <rect x="135" y="41" width="10" height="8" fill="${textColor}"/>
          <text x="140" y="80" font-size="9" text-anchor="middle" font-family="sans-serif" fill="${textColor}" font-weight="bold">SECURE SSL</text>
        </svg>
      `;
    }
    
    return '';
  }

  /**
   * Render Skills Matrix and setup dynamic Radar Chart
   */
  function renderSkillsMatrix() {
    const skills = state.data.skills;
    
    // Render Bars
    const barsContainer = document.getElementById('skills-bars-container');
    barsContainer.innerHTML = '';
    
    skills.forEach(skill => {
      const item = document.createElement('div');
      item.className = 'skills-bar-item reveal';
      item.innerHTML = `
        <div class="skill-bar-header">
          <span class="skill-bar-name">${skill.name}</span>
          <span class="skill-bar-score">${skill.score}%</span>
        </div>
        <div class="skill-bar-track">
          <div class="skill-bar-fill" data-score="${skill.score}"></div>
        </div>
        <p class="skill-bar-desc">${skill.description}</p>
      `;
      barsContainer.appendChild(item);
    });

    // Populate Radar Chart SVG
    drawRadarChart();
    state.radarChartLoaded = true;
  }

  /**
   * Draw the interactive SVG Radar Chart (spider web) programmatically
   */
  function drawRadarChart() {
    const svg = document.getElementById('radar-chart-svg');
    const skills = state.data.skills;
    const numAxes = skills.length;
    const size = 400;
    const center = size / 2;
    const radius = 140;
    
    svg.innerHTML = ''; // Clear
    
    // Helper to calculate coordinates
    const getCoordinates = (index, value) => {
      const angle = (Math.PI * 2 / numAxes) * index - Math.PI / 2;
      const r = (value / 100) * radius;
      return {
        x: center + r * Math.cos(angle),
        y: center + r * Math.sin(angle)
      };
    };

    // Draw background concentric grid polygons (20%, 40%, 60%, 80%, 100%)
    const gridLevels = [20, 40, 60, 80, 100];
    gridLevels.forEach(level => {
      let polyPoints = [];
      for (let i = 0; i < numAxes; i++) {
        const coords = getCoordinates(i, level);
        polyPoints.push(`${coords.x},${coords.y}`);
      }
      
      const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
      polygon.setAttribute('points', polyPoints.join(' '));
      polygon.setAttribute('class', 'radar-grid-poly');
      svg.appendChild(polygon);
    });

    // Draw axis lines and labels
    skills.forEach((skill, i) => {
      const outerCoords = getCoordinates(i, 100);
      
      // Axis line
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', center);
      line.setAttribute('y1', center);
      line.setAttribute('x2', outerCoords.x);
      line.setAttribute('y2', outerCoords.y);
      line.setAttribute('class', 'radar-axis-line');
      svg.appendChild(line);
      
      // Label text
      const labelAngle = (Math.PI * 2 / numAxes) * i - Math.PI / 2;
      // Offset labels a bit further outward
      const labelDist = radius + 25;
      const labelX = center + labelDist * Math.cos(labelAngle);
      const labelY = center + labelDist * Math.sin(labelAngle) + 4; // micro offset
      
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', labelX);
      text.setAttribute('y', labelY);
      text.setAttribute('class', 'radar-axis-label');
      
      // Alignments based on quadrant
      if (Math.cos(labelAngle) > 0.1) {
        text.setAttribute('text-anchor', 'start');
      } else if (Math.cos(labelAngle) < -0.1) {
        text.setAttribute('text-anchor', 'end');
      } else {
        text.setAttribute('text-anchor', 'middle');
      }
      
      text.textContent = skill.name;
      svg.appendChild(text);
    });

    // Draw Student values polygon
    let valPoints = [];
    skills.forEach((skill, i) => {
      const coords = getCoordinates(i, skill.score);
      valPoints.push(`${coords.x},${coords.y}`);
    });
    
    const valuePoly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    valuePoly.setAttribute('points', valPoints.join(' '));
    valuePoly.setAttribute('class', 'radar-value-poly');
    svg.appendChild(valuePoly);

    // Draw dots and hover tooltips
    skills.forEach((skill, i) => {
      const coords = getCoordinates(i, skill.score);
      
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', coords.x);
      circle.setAttribute('cy', coords.y);
      circle.setAttribute('r', '4');
      circle.setAttribute('class', 'radar-data-dot');
      
      // Simple SVG tooltip
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = `${skill.name}: ${skill.score}%`;
      circle.appendChild(title);
      
      svg.appendChild(circle);
    });

    // Render legend
    const legend = document.getElementById('chart-legend');
    legend.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px; justify-content: center; font-size: 0.8rem; font-weight: 500;">
        <span style="width: 12px; height: 12px; background-color: var(--color-primary); border: 2px solid var(--color-secondary); display: inline-block; border-radius: 2px;"></span>
        <span>Năng lực thực tế của Nguyễn Thanh Lâm</span>
      </div>
    `;
  }

  /**
   * Render Executive Summary
   */
  function renderExecutiveSummary() {
    const sum = state.data.summary;
    
    document.getElementById('summary-title').innerText = sum.title;
    document.getElementById('summary-subtitle').innerText = sum.subtitle;
    
    // Lessons
    const lessonsList = document.getElementById('summary-lessons');
    lessonsList.innerHTML = '';
    sum.lessonsLearned.forEach(text => {
      lessonsList.innerHTML += `<li>${text}</li>`;
    });
    
    // Challenges
    const challengesList = document.getElementById('summary-challenges');
    challengesList.innerHTML = '';
    sum.challenges.forEach(text => {
      challengesList.innerHTML += `<li>${text}</li>`;
    });
    
    // Achievements
    const achievementsList = document.getElementById('summary-achievements');
    achievementsList.innerHTML = '';
    sum.achievements.forEach(text => {
      achievementsList.innerHTML += `<li>${text}</li>`;
    });
    
    // Future Goals
    const futureList = document.getElementById('summary-future');
    futureList.innerHTML = '';
    sum.futureGoals.forEach(text => {
      futureList.innerHTML += `<li>${text}</li>`;
    });
  }

  /**
   * Render documents tables in Appendix
   */
  function renderAppendixTable() {
    const tbody = document.getElementById('repo-tbody');
    tbody.innerHTML = '';
    
    state.data.appendix.documents.forEach(doc => {
      const tr = document.createElement('tr');
      tr.setAttribute('data-name', doc.title.toLowerCase());
      tr.setAttribute('data-type', doc.type);
      tr.innerHTML = `
        <td>
          <span class="repo-doc-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
            ${doc.title} 
            <span class="repo-doc-size">${doc.size}</span>
          </span>
        </td>
        <td><span class="repo-doc-desc">${doc.desc}</span></td>
        <td><span class="badge-file-type">${doc.type}</span></td>
        <td><span style="font-size: 0.8rem; color: var(--text-muted);">${doc.date}</span></td>
        <td>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-view-pdf" data-file="${doc.file}" style="padding: 4px 10px; font-size: 0.75rem;">Xem</button>
            <a href="${doc.file}" download class="btn btn-primary" style="padding: 4px 10px; font-size: 0.75rem;">Tải</a>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });

    // Wire search & filters
    setupAppendixFilters();
  }

  /**
   * Appendix Search & Filter controller
   */
  function setupAppendixFilters() {
    const searchInput = document.getElementById('repo-search');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const rows = document.querySelectorAll('#repo-tbody tr');
    const noResults = document.getElementById('repo-no-results');

    let currentFilter = 'all';
    let searchQuery = '';

    const filterTable = () => {
      let visibleCount = 0;
      
      rows.forEach(row => {
        const name = row.getAttribute('data-name');
        const type = row.getAttribute('data-type');
        
        const matchesSearch = name.includes(searchQuery);
        const matchesFilter = currentFilter === 'all' || type === currentFilter;
        
        if (matchesSearch && matchesFilter) {
          row.style.display = '';
          visibleCount++;
        } else {
          row.style.display = 'none';
        }
      });

      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    };

    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterTable();
    });

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        filterTable();
      });
    });
  }

  /**
   * Scroll effects: Reading progress, Sticky active link, Reveal on scroll
   */
  function setupScrollEffects() {
    const progress = document.getElementById('reading-progress');
    const backToTop = document.getElementById('back-to-top');
    const scrollSections = document.querySelectorAll('.scroll-spy-section');
    const tocLinks = document.querySelectorAll('.toc-link');

    // Scroll reveal observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          
          // Trigger skill fills when skill section is revealed
          if (entry.target.id === 'skills-center') {
            document.querySelectorAll('.skill-bar-fill').forEach(fill => {
              const score = fill.getAttribute('data-score');
              fill.style.width = `${score}%`;
            });
          }
          
          // Trigger counter animation when cover section is loaded
          if (entry.target.id === 'cover') {
            animateStatsCounters();
          }
        }
      });
    }, { threshold: 0.1 });

    // Attach reveal to all sections, cards, and reveal classes
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    scrollSections.forEach(el => revealObserver.observe(el));

    // Scroll Spy & Progress Bar handler
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const scrolledPercent = (scrollY / height) * 100;
      
      // Progress Bar width
      progress.style.width = `${scrolledPercent}%`;

      // Back to top button visibility
      if (scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }

      // Scroll Spy (Active menu highlighting)
      let currentSectionId = 'cover';
      scrollSections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          currentSectionId = section.getAttribute('id');
        }
      });

      // Update active state in Sidebar TOC
      tocLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    });

    // Back to top click
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /**
   * Stats counters count up animation
   */
  function animateStatsCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const textVal = counter.innerText;
      
      if (textVal === '0') {
        let count = 0;
        const speed = target / 20; // transition rate
        
        const updateCount = () => {
          count += speed;
          if (count < target) {
            counter.innerText = `0${Math.floor(count)}`;
            setTimeout(updateCount, 40);
          } else {
            counter.innerText = target < 10 ? `0${target}` : target;
          }
        };
        updateCount();
      }
    });
  }

  /**
   * Title Typing banner animation (looping strings)
   */
  function setupTypingAnimation() {
    const textEl = document.getElementById('typing-text');
    const phrases = [
      "Báo cáo học tập và ứng dụng công nghệ số",
      "Trực quan hóa Case Study chuyên nghiệp",
      "Thiết kế Editorial cao cấp phong cách Behance",
      "Ứng dụng AI & Xây dựng năng lực số tương lai"
    ];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    const handleType = () => {
      const currentPhrase = phrases[phraseIdx];
      
      if (isDeleting) {
        textEl.innerText = currentPhrase.substring(0, charIdx - 1);
        charIdx--;
        typeSpeed = 40;
      } else {
        textEl.innerText = currentPhrase.substring(0, charIdx + 1);
        charIdx++;
        typeSpeed = 80;
      }

      if (!isDeleting && charIdx === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end of phrase
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        typeSpeed = 500; // Pause before typing next phrase
      }

      setTimeout(handleType, typeSpeed);
    };

    handleType();
  }

  /**
   * PDF modal and Lightbox previewers setup
   */
  function setupModalListeners() {
    const pdfModal = document.getElementById('pdf-modal');
    const pdfIframe = document.getElementById('pdf-iframe');
    const pdfModalTitle = document.getElementById('pdf-modal-title');
    const pdfDownload = document.getElementById('pdf-download');
    
    // Open PDF preview
    document.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('.btn-view-pdf');
      if (viewBtn) {
        const file = viewBtn.getAttribute('data-file');
        
        // Get document title from nearby context if available
        let title = "Xem tài liệu học thuật";
        const tr = viewBtn.closest('tr');
        const evCard = viewBtn.closest('.evidence-card');
        
        if (tr) {
          title = tr.querySelector('.repo-doc-title').textContent.trim();
        } else if (evCard) {
          title = evCard.querySelector('.evidence-title').textContent.trim();
        }
        
        pdfModalTitle.innerText = title;
        // Append zoom or fallback parameter for direct browser support
        pdfIframe.src = `${file}#toolbar=0&navpanes=0&zoom=100`;
        pdfDownload.href = file;
        
        state.pdfZoom = 1.0;
        pdfIframe.style.transform = `scale(${state.pdfZoom})`;
        
        pdfModal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Stop background scrolling
      }
    });

    // Close PDF modal
    const closePdfModal = () => {
      pdfModal.style.display = 'none';
      pdfIframe.src = '';
      document.body.style.overflow = '';
    };

    document.getElementById('pdf-modal-close').addEventListener('click', closePdfModal);
    document.getElementById('pdf-modal-overlay').addEventListener('click', closePdfModal);

    // PDF Zoom Controls
    document.getElementById('pdf-zoom-in').addEventListener('click', () => {
      state.pdfZoom += 0.1;
      if (state.pdfZoom > 2.0) state.pdfZoom = 2.0;
      pdfIframe.style.transform = `scale(${state.pdfZoom})`;
    });

    document.getElementById('pdf-zoom-out').addEventListener('click', () => {
      state.pdfZoom -= 0.1;
      if (state.pdfZoom < 0.6) state.pdfZoom = 0.6;
      pdfIframe.style.transform = `scale(${state.pdfZoom})`;
    });

    // Fullscreen control
    document.getElementById('pdf-fullscreen').addEventListener('click', () => {
      if (pdfIframe.requestFullscreen) {
        pdfIframe.requestFullscreen();
      } else if (pdfIframe.webkitRequestFullscreen) { /* Safari */
        pdfIframe.webkitRequestFullscreen();
      } else if (pdfIframe.msRequestFullscreen) { /* IE11 */
        pdfIframe.msRequestFullscreen();
      }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closePdfModal();
      }
    });
  }

  /**
   * Chapter 1 Widget: Interactive CPU/Bus diagram logic
   */
  function initCh1Widget() {
    const blocks = document.querySelectorAll('.diagram-block');
    const titleEl = document.getElementById('diag-detail-title');
    const descEl = document.getElementById('diag-detail-desc');
    const examplesEl = document.getElementById('diag-detail-examples');
    
    const blockData = {
      cpu: {
        title: "Bộ vi xử lý trung tâm (CPU)",
        desc: "Đóng vai trò như bộ não của toàn bộ hệ thống máy tính, chịu trách nhiệm nhận lệnh từ bộ nhớ, giải mã lệnh (CU) và thực thi các phép tính toán logic và số học chuyên sâu (ALU). Trong các hệ thống hiện đại phục vụ AI, CPU được hỗ trợ đáng kể bởi bộ đồng xử lý (GPU/NPU).",
        examples: "Chip phổ biến: Intel Core Ultra, AMD Ryzen AI, Apple Silicon M-series."
      },
      input: {
        title: "Thiết bị ngoại vi đầu vào (Input Devices)",
        desc: "Linh kiện phần cứng giúp thu thập thông tin, hình ảnh, âm thanh từ môi trường thực tế vật lý bên ngoài và chuyển đổi sang dạng tín hiệu số nhị phân (0 và 1) truyền đến bo mạch chủ xử lý.",
        examples: "Thiết bị: Bàn phím cơ, chuột quang học, máy quét tài liệu, webcam FHD."
      },
      memory: {
        title: "Bộ nhớ trong truy cập ngẫu nhiên (RAM)",
        desc: "Hệ thống lưu trữ tốc độ cao nhưng tạm thời. Dữ liệu trong RAM sẽ biến mất hoàn toàn khi mất nguồn điện. RAM đóng vai trò làm cầu nối luồng dữ liệu trung gian giữa bộ vi xử lý và ổ đĩa lưu trữ ngoài.",
        examples: "Thông số chuẩn: DDR5 Bus 5600MHz, Dual Channel 16GB/32GB."
      },
      output: {
        title: "Thiết bị ngoại vi đầu ra (Output Devices)",
        desc: "Bộ phận có trách nhiệm nhận các luồng tín hiệu nhị phân đã qua xử lý từ máy tính và chuyển hóa chúng thành định dạng trực quan mà con người có thể cảm nhận bằng giác quan.",
        examples: "Thiết bị: Màn hình IPS 4K, loa kiểm âm Studio, máy in Laser màu."
      },
      bus: {
        title: "Hệ thống truyền dẫn Bus",
        desc: "Hệ thống đường dẫn dây cáp đồng hoặc bản mạch tích hợp giúp truyền tải thông tin địa chỉ (Address Bus), dữ liệu điều khiển (Control Bus) và dữ liệu thô (Data Bus) luân chuyển tuần hoàn giữa các linh kiện.",
        examples: "Tiêu chuẩn: Bus PCI Express 5.0, đường dẫn dữ liệu hệ thống mặt sau."
      },
      storage: {
        title: "Bộ nhớ lưu trữ ngoài lâu dài",
        desc: "Linh kiện phần cứng lưu trữ toàn bộ hệ điều hành, tập tin ứng dụng và dữ liệu cá nhân một cách vĩnh viễn, không bị mất khi ngắt nguồn điện. Tốc độ đọc ghi của thiết bị này ảnh hưởng lớn tới khả năng khởi động phần mềm.",
        examples: "Tiêu chuẩn: SSD M.2 NVMe PCIe Gen4/Gen5, Ổ cứng di động."
      }
    };

    blocks.forEach(block => {
      block.addEventListener('click', () => {
        blocks.forEach(b => b.classList.remove('active'));
        block.classList.add('active');
        
        const type = block.getAttribute('data-block');
        const data = blockData[type];
        
        titleEl.innerText = data.title;
        descEl.innerText = data.desc;
        examplesEl.innerText = data.examples;
      });
    });
  }

  /**
   * Chapter 2 Widget: Search operator simulator logic
   */
  function initCh2SearchSim() {
    const input = document.getElementById('sim-search-input');
    const tags = document.querySelectorAll('.btn-op-tag');
    const btnSearch = document.getElementById('btn-simulate-search');
    const resultsBox = document.getElementById('sim-results-box');

    // Add operator when clicking tags
    tags.forEach(tag => {
      tag.addEventListener('click', () => {
        const op = tag.getAttribute('data-op');
        const val = input.value.trim();
        input.value = val ? `${val} ${op}` : op;
        input.focus();
      });
    });

    const runSimulation = () => {
      const query = input.value.toLowerCase().trim();
      resultsBox.innerHTML = '';
      
      let results = [
        {
          title: "Giáo trình Nhập môn Công nghệ số và AI ứng dụng",
          url: "https://library.edu.vn/digital-technology-basics.pdf",
          desc: "Tài liệu học tập chuẩn hóa cho sinh viên đại học ngành công nghệ thông tin. Nghiên cứu cấu trúc máy tính, phương pháp tìm kiếm nâng cao.",
          type: "pdf",
          edu: true
        },
        {
          title: "7 Nguyên tắc thiết kế AI có trách nhiệm và phát triển bền vững",
          url: "https://ai-ethics.gov.vn/responsible-ai-principles.pdf",
          desc: "Báo cáo khoa học từ Bộ Khoa học Công nghệ về bộ quy tắc ứng xử và bảo vệ liêm chính học thuật số.",
          type: "pdf",
          edu: false
        },
        {
          title: "Kỹ năng khai thác thông tin khoa học trong kỷ nguyên số",
          url: "https://journal.edu.vn/research-skills-2025.html",
          desc: "Bài nghiên cứu tóm tắt về cách cải thiện hiệu quả tìm kiếm tài liệu thông qua bộ lọc CRAAP và các toán tử thông dụng.",
          type: "html",
          edu: true
        },
        {
          title: "Hướng dẫn cài đặt và tối ưu hóa hệ thống máy tính lập trình AI",
          url: "https://techforum.vn/build-ai-pc-system.html",
          desc: "Diễn đàn trao đổi về phần cứng: Card đồ họa (GPU), chip xử lý chuyên dụng và cấu hình RAM tối ưu.",
          type: "html",
          edu: false
        }
      ];

      // Filter logic based on query parameters
      let filtered = [...results];

      if (query.includes('site:edu.vn')) {
        filtered = filtered.filter(r => r.edu);
      }
      if (query.includes('filetype:pdf')) {
        filtered = filtered.filter(r => r.type === 'pdf');
      }
      if (query.includes('intitle:ai') || query.includes('intitle:"trí tuệ nhân tạo"')) {
        filtered = filtered.filter(r => r.title.toLowerCase().includes('ai') || r.title.toLowerCase().includes('trí tuệ'));
      }

      if (filtered.length === 0) {
        resultsBox.innerHTML = `
          <div style="color: #EF4444; font-weight: bold; margin-bottom: 10px;">[Simulated Google Search Console]</div>
          <p>Không tìm thấy kết quả nào khớp với các toán tử lọc của bạn.</p>
          <p style="color: #64748B; font-size: 0.75rem; margin-top: 10px;">Mẹo: Thử bấm nút 'site:edu.vn' hoặc 'filetype:pdf' bên trên để mô phỏng bộ lọc kết quả.</p>
        `;
        return;
      }

      resultsBox.innerHTML = `<div style="color: #10B981; font-weight: bold; margin-bottom: 12px;">[Simulated Google Search Results: ${filtered.length} matches]</div>`;
      
      filtered.forEach(res => {
        const card = document.createElement('div');
        card.className = 'google-res-card';
        card.innerHTML = `
          <span class="google-url">${res.url}</span><br>
          <span class="google-title">${res.type === 'pdf' ? '[PDF] ' : ''}${res.title}</span>
          <p style="margin-top: 4px; line-height: 1.4; color: #94A3B8;">${res.desc}</p>
        `;
        resultsBox.appendChild(card);
      });
    };

    btnSearch.addEventListener('click', runSimulation);
    
    // Initial run
    runSimulation();
  }

  /**
   * Chapter 2 Widget: CRAAP Scoring calculator
   */
  function initCh2Craap() {
    const cols = document.querySelectorAll('.craap-column');
    const scoreEl = document.getElementById('craap-score-num');
    
    const craapChecklist = {
      c: { score: 20, desc: "Tính cập nhật (Currency): Tài liệu xuất bản gần đây (trong 3 năm), các liên kết hoạt động tốt." },
      r: { score: 20, desc: "Tính phù hợp (Relevance): Thông tin liên quan trực tiếp đến câu hỏi nghiên cứu học thuật của bạn." },
      a1: { score: 20, desc: "Tính thẩm quyền (Authority): Tác giả là giáo sư đầu ngành hoặc cơ quan xuất bản uy tín cấp quốc gia." },
      a2: { score: 20, desc: "Tính chính xác (Accuracy): Thông tin có nguồn trích dẫn rõ ràng, đã qua phản biện khoa học (peer-reviewed)." },
      p: { score: 20, desc: "Mục đích (Purpose): Thông tin khách quan, không chứa thiên kiến quảng cáo thương mại hoặc chính trị." }
    };

    cols.forEach(col => {
      col.addEventListener('click', () => {
        col.classList.toggle('active');
        
        // Calculate new score
        let totalScore = 0;
        let activeCols = [];
        
        cols.forEach(c => {
          if (c.classList.contains('active')) {
            const key = c.getAttribute('data-type') || c.getAttribute('data-craap');
            totalScore += craapChecklist[key].score;
            activeCols.push(key);
          }
        });

        // Update display text
        let rating = "Yếu (Không nên trích dẫn)";
        if (totalScore >= 80) rating = "Độ tin cậy Cao (Xuất sắc)";
        else if (totalScore >= 60) rating = "Độ tin cậy Trung bình (Chấp nhận được)";
        
        scoreEl.innerText = `${totalScore}/100 (${rating})`;
      });
    });
  }

  /**
   * Chapter 4 Widget: Drag and drop Kanban board controllers
   */
  function initCh4Kanban() {
    const containers = document.querySelectorAll('.kanban-cards-container');
    
    // Populate cards from state
    const renderKanban = () => {
      containers.forEach(c => c.innerHTML = '');
      
      state.kanbanCards.forEach(card => {
        const col = document.querySelector(`.kanban-col[data-status="${card.status}"] .kanban-cards-container`);
        if (col) {
          const cardEl = document.createElement('div');
          cardEl.className = 'draggable-card';
          cardEl.id = card.id;
          cardEl.setAttribute('draggable', 'true');
          
          cardEl.innerHTML = `
            <span class="card-tag tag-${card.tag}">${card.tag === 'high' ? 'Khẩn cấp' : card.tag === 'medium' ? 'Bình thường' : 'Thấp'}</span>
            <div class="kanban-card-title">${card.title}</div>
            <p class="kanban-card-desc">${card.desc}</p>
            <div class="kanban-card-footer">
              <span>👤 ${card.assignee}</span>
              <span>📅 Th. 9/25</span>
            </div>
          `;
          
          col.appendChild(cardEl);
        }
      });
      
      // Update counts
      document.querySelectorAll('.kanban-col').forEach(col => {
        const status = col.getAttribute('data-status');
        const count = state.kanbanCards.filter(c => c.status === status).length;
        col.querySelector('.col-count').innerText = count;
      });

      // Bind drag events to new cards
      setupDragEvents();
    };

    function setupDragEvents() {
      const cards = document.querySelectorAll('.draggable-card');
      const cols = document.querySelectorAll('.kanban-col');

      cards.forEach(card => {
        card.addEventListener('dragstart', () => {
          card.classList.add('dragging');
        });

        card.addEventListener('dragend', () => {
          card.classList.remove('dragging');
        });

        // Mobile touch support helper
        card.addEventListener('touchstart', (e) => {
          card.classList.add('dragging');
        }, { passive: true });
        
        card.addEventListener('touchend', (e) => {
          card.classList.remove('dragging');
          // Simple mobile tap simulation to cycle columns for touch devices
          const cardId = card.id;
          const cardObj = state.kanbanCards.find(c => c.id === cardId);
          const statuses = ['todo', 'doing', 'review', 'done'];
          let nextIdx = (statuses.indexOf(cardObj.status) + 1) % statuses.length;
          cardObj.status = statuses[nextIdx];
          renderKanban();
        }, { passive: true });
      });

      cols.forEach(col => {
        col.addEventListener('dragover', (e) => {
          e.preventDefault();
          col.classList.add('drag-over');
        });

        col.addEventListener('dragleave', () => {
          col.classList.remove('drag-over');
        });

        col.addEventListener('drop', (e) => {
          e.preventDefault();
          col.classList.remove('drag-over');
          
          const draggingCard = document.querySelector('.dragging');
          if (draggingCard) {
            const cardId = draggingCard.id;
            const newStatus = col.getAttribute('data-status');
            
            // Update state
            const cardObj = state.kanbanCards.find(c => c.id === cardId);
            if (cardObj) {
              cardObj.status = newStatus;
            }
            
            renderKanban();
          }
        });
      });
    }

    renderKanban();
  }



});
