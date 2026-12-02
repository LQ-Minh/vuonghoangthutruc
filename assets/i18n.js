/* Custom: EN / VI language switch for trucvuong.site
 *
 * How it works
 * - TEXT maps an English text node (whitespace-normalized) to Vietnamese.
 * - BLOCK maps the full text of an element whose words are split across many
 *   nodes (Framer word animations) to Vietnamese; matched with all spaces removed.
 * - The EN | VI switch sits at the bottom of the menu bar, below the divider:
 *   in the sticky sidebar on desktop/tablet, in the hamburger menu on mobile.
 * - The choice is saved in localStorage and can be forced with ?lang=vi or ?lang=en,
 *   so a Vietnamese link can be shared directly.
 * - Anything without a translation simply stays in English.
 *
 * To add or fix a translation, edit TEXT / BLOCK below (keys must match the
 * English on the page exactly, ignoring extra spaces).
 */
(function () {
  try {
    var TEXT = {
 "Home": "Trang chủ",
 "About Me": "Về tôi",
 "Projects": "Dự án",
 "View Project": "Xem dự án",
 "View All Projects": "Xem tất cả dự án",
 "Back to Projects": "Quay lại Dự án",
 "← Back to Projects": "← Quay lại Dự án",
 "Category:": "Danh mục:",
 "Web Design": "Thiết kế web",
 "Let's rock together": "Cùng làm việc nhé",
 "Whether it’s a project, an opportunity, or just a quick hello,": "Dù là dự án, cơ hội việc làm hay chỉ là một lời chào,",
 "I’d love to hear from you.": "tôi luôn sẵn lòng lắng nghe.",
 "Based in Da Nang Vietnam": "Sống tại Đà Nẵng, Việt Nam",
 "© Copyright": "© Bản quyền",
 "by": "bởi",
 "Privacy Policy": "Chính sách bảo mật",
 "Cookie Policy": "Chính sách cookie",
 "My role:": "Vai trò của tôi:",
 "My role": "Vai trò",
 "Overview": "Tổng quan",
 "Outcome & Reflection": "Kết quả & Bài học",
 "What I delivered": "Kết quả tôi đã làm ra",
 "How I would measure success": "Cách tôi sẽ đo lường thành công",
 "What I learned": "Bài học rút ra",
 "Transforming Fleet Management into a Real-Time Decision Support System": "Biến ứng dụng quản lý đội xe thành công cụ hỗ trợ ra quyết định theo thời gian thực",
 "Building an HRM System to Reduce Operational Friction for Employees": "Xây dựng hệ thống quản lý nhân sự (HRM) giúp nhân viên bớt vướng mắc trong công việc hằng ngày",
 "Closing the Gap Between Instagram Orders and Sapo": "Kết nối đơn hàng chốt qua Instagram với Sapo",
 "Designing and Building a Trilingual Website for a Notary Office": "Thiết kế và xây dựng website ba ngôn ngữ cho văn phòng công chứng",
 "Sendo Farm Part 1, Redesign: Building a Recurring Grocery Habit to Increase Purchases": "Sendo Farm Phần 1, Thiết kế lại: Xây dựng thói quen mua thực phẩm định kỳ để tăng đơn hàng",
 "Sendo Farm Part 2, Usability Testing: Identifying Key UX Gaps": "Sendo Farm Phần 2, Kiểm thử khả năng sử dụng: Tìm ra các điểm yếu chính về UX",
 "Hi, I'm Truc": "Tôi là Trúc",
 "View My Work": "Xem dự án",
 "View Resume": "Xem CV",
 "Experience": "Kinh nghiệm làm việc",
 "Product Design at Visiblie": "Thiết kế sản phẩm tại Visiblie",
 "Owning end-to-end UX/UI for an AI visibility platform, vibe-coding improvements into the live code.": "Phụ trách toàn bộ UX/UI cho nền tảng AI Visibility Monitoring, trực tiếp vibe-code các cải tiến giao diện vào codebase.",
 "Apr 2026": "04/2026",
 "- Present": "- Hiện tại",
 "UX/UI Design at DIPROTECH Corp": "Thiết kế UX/UI tại DIPROTECH Corp",
 "Designed responsive web and mobile interfaces, improving usability and reducing user friction.": "Thiết kế giao diện web và mobile responsive, giúp sản phẩm dễ dùng hơn và giảm vướng mắc cho người dùng.",
 "Jul 2024": "07/2024",
 "- Apr 2026": "- 04/2026",
 "UX/UI Design at TECHVED - Onsite India": "Thiết kế UX/UI tại TECHVED - Làm việc tại Ấn Độ",
 "Contributed to digital banking products for major financial institutions in India; offered to stay on after the project.": "Tham gia thiết kế sản phẩm ngân hàng số cho các tổ chức tài chính lớn tại Ấn Độ; được mời ở lại sau dự án.",
 "Jun 2023": "06/2023",
 "- Jul 2024": "- 07/2024",
 "UX/UI Design at Digital Fortress": "Thiết kế UX/UI tại Digital Fortress",
 "Designed web dashboards, management system interfaces and visual assets for digital platforms.": "Thiết kế dashboard web, giao diện hệ thống quản lý và ấn phẩm hình ảnh cho nền tảng số.",
 "Feb 2023": "02/2023",
 "- May 2023": "- 05/2023",
 "Media Creator at Thanh Vinh Holdings": "Sáng tạo nội dung tại Thanh Vinh Holdings",
 "Designed sales landing pages and produced advertising visuals and videos for social campaigns.": "Thiết kế landing page bán hàng, sản xuất hình ảnh và video quảng cáo cho các chiến dịch mạng xã hội.",
 "Mar 2022": "03/2022",
 "- Jan 2023": "- 01/2023",
 "Skills & Tools": "Kỹ năng & Công cụ",
 "Research": "Nghiên cứu người dùng",
 "Usability testing": "Kiểm thử khả năng sử dụng",
 "User interviews": "Phỏng vấn người dùng",
 "Heuristic evaluation": "Đánh giá heuristic",
 "Journey mapping": "Bản đồ hành trình",
 "Affinity mapping": "Nhóm insight (affinity)",
 "Competitive analysis": "Phân tích đối thủ",
 "Product design": "Thiết kế sản phẩm",
 "Problem framing": "Xác định vấn đề",
 "User flows & edge cases": "Luồng người dùng & tình huống ngoại lệ",
 "Wireframing": "Wireframe",
 "High-fidelity UI": "Giao diện chi tiết (hi-fi)",
 "Prototyping": "Prototype",
 "Information architecture": "Kiến trúc thông tin",
 "UX writing": "Viết nội dung giao diện",
 "Accessibility": "Khả năng tiếp cận",
 "Design systems & delivery": "Design system & bàn giao",
 "Design systems": "Design system",
 "Components & variants": "Component & variant",
 "Design tokens": "Design token",
 "Developer handoff": "Bàn giao cho lập trình viên",
 "Design QA": "Kiểm tra thiết kế khi lập trình (Design QA)",
 "AI-assisted prototyping": "Dựng prototype bằng AI",
 "Tools": "Công cụ",
 "Education and Training": "Học vấn & Đào tạo",
 "Academic Education": "Học vấn",
 "Danang University of Economics": "Trường Đại học Kinh tế - Đại học Đà Nẵng",
 "Bachelor of E-Commerce": "Cử nhân Thương mại điện tử",
 "Relevant coursework:": "Môn học liên quan:",
 "Digital Product, E-commerce platforms, user": "Sản phẩm số, nền tảng thương mại điện tử, hành vi",
 "behavior in online shopping, multimedia design": "người dùng khi mua sắm trực tuyến, thiết kế đa phương tiện",
 "Digital Product, E-commerce platforms, user behavior in online shopping, multimedia design": "Sản phẩm số, nền tảng thương mại điện tử, hành vi người dùng khi mua sắm trực tuyến, thiết kế đa phương tiện",
 "Certifications & Awards": "Chứng chỉ & Giải thưởng",
 "Google UX Design Professional Certificate": "Chứng chỉ Google UX Design Professional",
 "Best Student - Psychology in UX Design": "Học viên xuất sắc - Khóa Psychology in UX Design",
 "Sep 2025 - Jan 2026": "09/2025 - 01/2026",
 "I'm Truc - a UX/UI Designer": "Tôi là Trúc - một UX/UI Designer",
 "I'm Truc -": "Tôi là Trúc -",
 "a UX/UI Designer": "một UX/UI Designer",
 "based in Da Nang, Vietnam": "đang sống tại Đà Nẵng, Việt Nam",
 "I focused on crafting thoughtful,": "Tôi tập trung tạo ra những trải nghiệm chu đáo,",
 "user-centered experiences that balance clarity,": "lấy người dùng làm trung tâm, cân bằng giữa sự rõ ràng,",
 "usability, and visual quality.": "tính dễ dùng và chất lượng hình ảnh.",
 "user-centered experiences that balance clarity, usability, and visual quality.": "lấy người dùng làm trung tâm, cân bằng giữa sự rõ ràng, tính dễ dùng và chất lượng hình ảnh.",
 "I believe design is not just about making things look": "Tôi tin rằng thiết kế không chỉ là làm cho mọi thứ",
 "good. It’s about creating meaningful interactions": "trông đẹp mắt, mà là tạo nên tương tác ý nghĩa",
 "through empathy and understanding.": "từ sự thấu cảm và thấu hiểu.",
 "I believe design is not just about making things look good. It’s about creating meaningful interactions through empathy and understanding.": "Tôi tin rằng thiết kế không chỉ là làm cho mọi thứ trông đẹp mắt, mà là tạo ra những tương tác có ý nghĩa từ sự thấu cảm và thấu hiểu.",
 "How I start": "Tôi bắt đầu như thế nào",
 "My journey into design didn’t start in a traditional way. With a background in Economics, I was first exposed to design through a university design club.": "Con đường đến với thiết kế của tôi không theo lối thông thường. Xuất thân từ ngành Kinh tế, tôi biết đến thiết kế lần đầu qua một câu lạc bộ thiết kế ở trường đại học.",
 "Starting from graphic design, I gradually developed a deeper perspective and realized that design is most valuable when it serves a purpose beyond visuals.": "Bắt đầu từ thiết kế đồ họa, tôi dần có góc nhìn sâu hơn và nhận ra thiết kế có giá trị nhất khi phục vụ một mục đích vượt ra ngoài hình ảnh.",
 "What shaped me…": "Điều đã định hình tôi…",
 "Since then, I’ve kept exploring: learning, questioning, and pushing myself beyond what feels comfortable.": "Từ đó, tôi không ngừng khám phá: học hỏi, đặt câu hỏi và bước ra khỏi vùng an toàn của mình.",
 "One of those moments led me to work in India, a choice that many might find unexpected. But for me, it was where I truly began to understand who I am as a designer. Today I work remotely with a Belgian startup, partnering directly with product managers and engineers across cultures and time zones.": "Một trong những bước ngoặt đó đưa tôi sang Ấn Độ làm việc, một lựa chọn mà nhiều người có thể bất ngờ. Nhưng với tôi, đó là nơi tôi thật sự hiểu mình là người designer như thế nào. Hiện tại tôi làm việc từ xa với một startup ở Bỉ, phối hợp trực tiếp với product manager và kỹ sư ở nhiều nền văn hóa và múi giờ khác nhau.",
 "Today, I design with one simple goal:": "Hôm nay, tôi thiết kế với một mục tiêu đơn giản:",
 "to make things better for people.": "làm mọi thứ tốt hơn cho con người.",
 "I care about users, their needs, and the small details that make experiences feel effortless and meaningful.": "Tôi quan tâm đến người dùng, nhu cầu của họ và những chi tiết nhỏ giúp trải nghiệm trở nên nhẹ nhàng và ý nghĩa.",
 "And if we ever work together, you’ll probably notice one more thing:": "Và nếu có dịp làm việc cùng nhau, có lẽ bạn sẽ nhận ra thêm một điều:",
 "I bring a lot of energy, connection, and a little bit of fun into everything I do. ✨": "tôi mang nhiều năng lượng, sự gắn kết và một chút niềm vui vào mọi việc mình làm. ✨",
 "Selected Work": "Dự án tiêu biểu",
 "I turn complex flows into simple, intuitive experiences, validated through real user testing and refined in the details that shape how products feel.": "Tôi biến những luồng phức tạp thành trải nghiệm đơn giản, trực quan, được kiểm chứng qua thử nghiệm với người dùng thật và chăm chút ở từng chi tiết tạo nên cảm nhận về sản phẩm.",
 "Personal project, designed end-to-end (research, UX and UI) while working at DIPROTECH.": "Dự án cá nhân, tôi tự thực hiện toàn bộ (nghiên cứu, UX và UI) trong thời gian làm việc tại DIPROTECH.",
 "In many organizations, employee workflows, from attendance tracking to internal requests and communication, are spread across multiple tools and processes.": "Ở nhiều tổ chức, công việc hằng ngày của nhân viên, từ chấm công đến gửi yêu cầu nội bộ và trao đổi, nằm rải rác ở nhiều công cụ và quy trình khác nhau.",
 "This creates fragmented experiences that make it harder for employees to access information and navigate their daily work efficiently.": "Điều này khiến trải nghiệm bị rời rạc, nhân viên khó tìm thông tin và khó xử lý công việc hằng ngày một cách hiệu quả.",
 "To address this, I designed Humble, an internal HRM system that brings these workflows into one unified experience.": "Để giải quyết vấn đề đó, tôi thiết kế Humble, một hệ thống quản lý nhân sự nội bộ gom các quy trình này về một nơi duy nhất.",
 "Problem Statement": "Vấn đề cốt lõi",
 "\"Employees and managers lack a unified, self-service system that": "\"Nhân viên và quản lý thiếu một hệ thống tự phục vụ",
 "gives them real-time access to HR information and clear workflows for everyday requests, forcing HR teams to act as manual intermediaries for tasks that should require zero intervention.\"": "thống nhất, giúp họ xem thông tin nhân sự theo thời gian thực và có quy trình rõ ràng cho các yêu cầu hằng ngày, khiến bộ phận HR phải làm trung gian thủ công cho những việc lẽ ra không cần ai can thiệp.\"",
 "A self-service HRM concept that brings attendance, requests, projects, company updates and the org chart into one place, designed around employees as the highest-frequency users.": "Một concept hệ thống nhân sự tự phục vụ, gom chấm công, yêu cầu, dự án, tin tức công ty và sơ đồ tổ chức về một nơi, thiết kế xoay quanh nhân viên, nhóm sử dụng thường xuyên nhất.",
 "Requests completed without HR follow-up": "Số yêu cầu được xử lý xong mà HR không cần nhắc lại",
 "Time to submit a leave request": "Thời gian để gửi một đơn xin nghỉ phép",
 "Missing timesheet entries per week": "Số lần quên chấm công mỗi tuần",
 "Designing for employees first meant resisting the urge to start with admin dashboards. Next, I would test the dashboard and request flows with a small group of colleagues before designing the HR and manager views.": "Ưu tiên thiết kế cho nhân viên nghĩa là không vội bắt đầu từ các dashboard quản trị. Bước tiếp theo, tôi sẽ thử nghiệm dashboard và luồng gửi yêu cầu với một nhóm nhỏ đồng nghiệp trước khi thiết kế phần dành cho HR và quản lý.",
 "Transforming Fleet Management": "Biến ứng dụng quản lý đội xe",
 "into a Real-Time Decision Support System": "thành công cụ hỗ trợ ra quyết định theo thời gian thực",
 "Product designer on a client project. The product name and details have been changed for confidentiality.": "Product designer trong một dự án cho khách hàng. Tên sản phẩm và một số chi tiết đã được thay đổi để bảo mật.",
 "A Real-Time Decision System for Drivers": "Hệ thống hỗ trợ tài xế ra quyết định theo thời gian thực",
 "In real driving conditions, switching between logs, routes, inspections, and compliance data creates constant interruptions, increasing cognitive load and risk.": "Khi đang lái xe, việc liên tục chuyển qua lại giữa nhật ký, lộ trình, kiểm tra xe và dữ liệu tuân thủ gây gián đoạn, khiến tài xế quá tải và tăng rủi ro.",
 "A fleet management app that simplifies complex driver operations, from route tracking and ETA to operational logs, redesigned to support clear, real-time decision-making on the road.": "Ứng dụng quản lý đội xe được thiết kế lại để đơn giản hóa công việc phức tạp của tài xế, từ theo dõi lộ trình, giờ đến dự kiến đến nhật ký vận hành, giúp họ ra quyết định rõ ràng, kịp thời khi đang trên đường.",
 "A fleet management app designed to simplify complex daily operations for drivers, including route tracking, ETA, and operational logs.": "Ứng dụng quản lý đội xe giúp đơn giản hóa công việc hằng ngày của tài xế, gồm theo dõi lộ trình, giờ đến dự kiến và nhật ký vận hành.",
 "By focusing on clarity and usability in real driving conditions, the solution reimagines the app as a real-time decision support tool for safer and more efficient journeys.": "Tập trung vào sự rõ ràng và dễ dùng trong điều kiện lái xe thực tế, giải pháp biến ứng dụng thành công cụ hỗ trợ ra quyết định theo thời gian thực, giúp mỗi chuyến đi an toàn và hiệu quả hơn.",
 "Is there any problem with the fleet operations?": "Vận hành đội xe đang gặp vấn đề gì?",
 "Yes, and it’s more fragmented than it seems.": "Có, và rời rạc hơn chúng ta tưởng.",
 "Managing truck operations is complex and fragmented": "Quản lý vận hành xe tải phức tạp và rời rạc",
 "Businesses spend significant time and resources managing fleets across regions, with limited real-time visibility into drivers, vehicles, and shipments.": "Doanh nghiệp tốn nhiều thời gian và nguồn lực để quản lý đội xe ở nhiều khu vực, trong khi khó nắm được tình trạng tài xế, xe và hàng hóa theo thời gian thực.",
 "Paperwork and compliance create heavy operational overhead": "Giấy tờ và quy định tuân thủ tạo gánh nặng vận hành",
 "Cross-border shipping involves manual logs, inspections, and documentation, making booking, communication, and compliance slow and error-prone.": "Vận chuyển xuyên biên giới cần ghi nhật ký, kiểm tra xe và chứng từ thủ công, khiến việc đặt chuyến, trao đổi và tuân thủ chậm và dễ sai sót.",
 "Drivers struggle with data-heavy, hard-to-use tools": "Tài xế vất vả với công cụ nhiều dữ liệu, khó dùng",
 "Existing apps are filled with logs, charts, and regulations, requiring drivers to interpret complex information while on the road.": "Các ứng dụng hiện có đầy nhật ký, biểu đồ và quy định, buộc tài xế phải tự diễn giải thông tin phức tạp ngay khi đang chạy xe.",
 "Disconnected workflows reduce efficiency": "Quy trình rời rạc làm giảm hiệu quả",
 "Key tasks such as inspection, logging, and delivery documentation are spread across multiple screens and systems, breaking the natural flow of work.": "Những việc chính như kiểm tra xe, ghi nhật ký và chứng từ giao hàng nằm rải rác ở nhiều màn hình và hệ thống, làm đứt mạch công việc.",
 "A driver-centered redesign that reorganizes the app around tasks (driving status, trips, inspections and log submission), so drivers act on clear guidance instead of interpreting raw compliance data.": "Bản thiết kế lại lấy tài xế làm trung tâm, sắp xếp ứng dụng theo từng công việc (trạng thái lái xe, chuyến đi, kiểm tra xe và nộp nhật ký) để tài xế làm theo hướng dẫn rõ ràng thay vì tự đọc dữ liệu tuân thủ thô.",
 "Time to complete a pre-trip inspection": "Thời gian hoàn tất kiểm tra xe trước chuyến",
 "Log submission errors": "Số lỗi khi nộp nhật ký",
 "How often drivers leave a flow to look for information": "Tần suất tài xế phải rời khỏi luồng thao tác để tìm thông tin",
 "With limited access to drivers, I relied on competitor reviews and domain research. The next step would be testing the driving-status view with real drivers, since that screen carries the most risk if it is misread on the road.": "Vì ít có cơ hội tiếp cận tài xế, tôi dựa vào việc đánh giá đối thủ và nghiên cứu nghiệp vụ. Bước tiếp theo là thử nghiệm màn hình trạng thái lái xe với tài xế thật, vì đây là màn hình rủi ro nhất nếu bị đọc sai khi đang trên đường.",
 "Sendo Farm App Redesign": "Thiết kế lại ứng dụng Sendo Farm",
 "Building a Recurring Grocery Habit to Increase Purchases": "Xây dựng thói quen mua thực phẩm định kỳ để tăng đơn hàng",
 "Team lead on a UX research project. I led the team from research planning through synthesis to the redesign direction.": "Trưởng nhóm trong một dự án nghiên cứu UX. Tôi dẫn dắt nhóm từ lập kế hoạch nghiên cứu, tổng hợp kết quả đến định hướng thiết kế lại.",
 "Introduction to Sendo Farm": "Giới thiệu Sendo Farm",
 "– An online fresh market with convenient neighborhood pickup points (6,000+ locations).": "– Chợ thực phẩm tươi trực tuyến với hơn 6.000 điểm nhận hàng tiện lợi trong khu dân cư.",
 "Sourced from VietGAP/OCOP-certified farms and delivered via cold-chain logistics to ensure freshness like traditional markets.": "Nguồn hàng từ các nông trại đạt chuẩn VietGAP/OCOP, vận chuyển bằng chuỗi lạnh để giữ độ tươi như ở chợ truyền thống.",
 "Order vegetables, meat, and fruits tonight – pick them up at your nearby neighborhood point the next afternoon": "Đặt rau, thịt, trái cây tối nay – chiều mai nhận tại điểm gần nhà",
 ". Simple, reliable, and fits your daily routine.": ". Đơn giản, đáng tin cậy và hợp với nhịp sống hằng ngày.",
 "A prioritized redesign of the full purchase loop (onboarding, search, checkout, order tracking and loyalty), with every solution traced back to findings from heuristic evaluation, usability testing and the customer journey.": "Bản thiết kế lại có thứ tự ưu tiên cho toàn bộ hành trình mua hàng (làm quen ứng dụng, tìm kiếm, thanh toán, theo dõi đơn và tích điểm). Mỗi giải pháp đều bắt nguồn từ kết quả đánh giá heuristic, kiểm thử với người dùng và hành trình khách hàng.",
 "First-order conversion for new users": "Tỷ lệ khách mới đặt đơn đầu tiên",
 "Repeat purchases within 30 days": "Tỷ lệ mua lại trong 30 ngày",
 "Search-to-cart rate": "Tỷ lệ từ tìm kiếm đến thêm vào giỏ",
 "Leading the team taught me to keep every idea tied to evidence. The Effort Matrix made it easier to say no to features that were exciting but not grounded in what users actually struggled with.": "Dẫn dắt nhóm dạy tôi luôn gắn mỗi ý tưởng với bằng chứng. Ma trận công sức (Effort Matrix) giúp cả nhóm dễ từ chối những tính năng hấp dẫn nhưng không xuất phát từ khó khăn thật của người dùng.",
 "Sendo Farm App · Usability Testing": "Ứng dụng Sendo Farm · Kiểm thử khả năng sử dụng",
 "Identifying Key UX Gaps through Usability Testing": "Tìm ra các điểm yếu chính về UX qua kiểm thử với người dùng",
 "A usability study to uncover key friction points in Sendo Farm’s user experience.": "Một nghiên cứu kiểm thử nhằm tìm ra những điểm gây khó khăn chính trong trải nghiệm của Sendo Farm.",
 "Focused on discoverability, comprehension, and navigation.": "Tập trung vào khả năng tìm thấy, mức độ dễ hiểu và cách điều hướng.",
 "My Role": "Vai trò",
 "Timeline": "Thời gian",
 "2 Weeks": "2 tuần",
 "Method": "Phương pháp",
 "Remote Usability Test": "Kiểm thử từ xa",
 "Research Overview": "Tổng quan nghiên cứu",
 "Research Methodology": "Phương pháp nghiên cứu",
 "Method:": "Phương pháp:",
 "Moderator:": "Người điều phối:",
 "Sample:": "Số người tham gia:",
 "5 people": "5 người",
 "Usability Results": "Kết quả kiểm thử",
 "Other Projects": "Dự án khác",
 "Web Design · Design Engineering": "Thiết kế web · Design engineering",
 "A website for a notary office in Ghent that turns complex legal procedures into clear answers. I designed it, then built it end-to-end with AI-assisted coding.": "Website cho một văn phòng công chứng ở Ghent (Bỉ), biến thủ tục pháp lý phức tạp thành câu trả lời dễ hiểu. Tôi thiết kế và tự xây dựng toàn bộ với sự hỗ trợ của AI.",
 "Client": "Khách hàng",
 "Verschaffel & Callens, Ghent (BE)": "Verschaffel & Callens, Ghent (Bỉ)",
 "Design engineer, end-to-end": "Design engineer, phụ trách toàn bộ",
 "Scope": "Phạm vi",
 "IA, content structure, UI, front-end build": "Kiến trúc thông tin, cấu trúc nội dung, UI, dựng giao diện",
 "Stack": "Công nghệ",
 "People rarely visit a notary's website for fun. They arrive at a decisive moment (buying a home, settling an inheritance, starting a company) with one specific question and little legal background.": "Hiếm ai vào website công chứng cho vui. Người ta tìm đến vào những thời điểm quan trọng (mua nhà, nhận thừa kế, thành lập công ty) với một câu hỏi cụ thể và ít kiến thức pháp lý.",
 "The office's two notaries and their team of seven needed a site that answers that question first, in plain language, in Dutch, French and English, and then makes it easy to book an appointment.": "Hai công chứng viên và đội ngũ bảy người của văn phòng cần một website trả lời câu hỏi đó trước tiên, bằng ngôn ngữ dễ hiểu, bằng tiếng Hà Lan, Pháp và Anh, rồi giúp khách đặt lịch hẹn thật dễ dàng.",
 "I owned the project from structure to production. I designed the information architecture, content model and UI, then built the site myself using AI-assisted coding (vibe coding), turning design decisions directly into a deployed Next.js website.": "Tôi phụ trách dự án từ cấu trúc đến khi đưa vào sử dụng: thiết kế kiến trúc thông tin, cấu trúc nội dung và giao diện, rồi tự dựng website bằng cách lập trình với sự hỗ trợ của AI (vibe coding), biến các quyết định thiết kế thành website hoạt động thật.",
 "The challenge": "Thách thức",
 "Clients come with a life event and a question, but notary information is organized around legal procedures. They have to translate their situation into legal terms before they can even find the right page, and then they still have to call the office to book.": "Khách hàng đến với một sự kiện trong đời và một câu hỏi, nhưng thông tin công chứng lại được sắp xếp theo thủ tục pháp lý. Họ phải tự \"dịch\" hoàn cảnh của mình sang thuật ngữ pháp lý mới tìm được đúng trang, rồi vẫn phải gọi điện để đặt lịch.",
 "Costs cause anxiety,": "Chi phí khiến khách lo lắng,",
 "but a notary cannot publish fixed prices for every case.": "nhưng văn phòng công chứng không thể công bố giá cố định cho mọi trường hợp.",
 "Three languages,": "Ba ngôn ngữ,",
 "with every page needing to stay in sync.": "mọi trang đều phải luôn được cập nhật đồng bộ.",
 "Booking by phone or email": "Đặt lịch qua điện thoại hoặc email",
 "meant back-and-forth before the office even knew the topic.": "nghĩa là phải trao đổi qua lại nhiều lần trước khi văn phòng biết khách cần gì.",
 "Approach": "Cách tiếp cận",
 "Three principles guided every page, and they became the office's own “Our approach” section on the site.": "Ba nguyên tắc định hướng cho mọi trang và trở thành phần \"Cách chúng tôi làm việc\" của chính văn phòng trên website.",
 "Clarity first": "Rõ ràng trước tiên",
 "Explain the rules in everyday language and define legal terms right where they appear.": "Giải thích quy định bằng ngôn ngữ đời thường và giải nghĩa thuật ngữ pháp lý ngay tại chỗ.",
 "Answer, then act": "Trả lời trước, hành động sau",
 "Every page answers the question first and ends with a clear way to book.": "Mỗi trang trả lời câu hỏi trước rồi kết thúc bằng một cách đặt lịch rõ ràng.",
 "Trust through transparency": "Minh bạch để tạo niềm tin",
 "Cite official sources, show the real team, and say exactly where costs are calculated.": "Dẫn nguồn chính thức, giới thiệu đội ngũ thật và nói rõ chi phí được tính ở đâu.",
 "A trilingual website with six service pages built on one template, a question-led knowledge base, a two-step booking form and team and jobs pages, designed and shipped by one person.": "Một website ba ngôn ngữ với sáu trang dịch vụ dùng chung một khuôn mẫu, phần hỏi đáp theo câu hỏi thường gặp, form đặt lịch hai bước, cùng các trang đội ngũ và tuyển dụng, do một người thiết kế và đưa vào hoạt động.",
 "Appointment requests submitted through the form": "Số lượt đặt lịch qua form",
 "Share of visitors who reach a service page from the homepage": "Tỷ lệ khách đi từ trang chủ đến trang dịch vụ",
 "Visibility in search and AI answers for local notary questions": "Mức độ xuất hiện trên công cụ tìm kiếm và câu trả lời của AI cho các câu hỏi về công chứng tại địa phương",
 "AI-assisted coding removes the gap between designing and building, which makes design judgment more important, not less. The speed only paid off because the tokens, templates and content structure were decided first. Writing for a legal audience also taught me to simplify without ever becoming inaccurate.": "Lập trình với AI xóa đi khoảng cách giữa thiết kế và xây dựng, nên khả năng ra quyết định thiết kế càng quan trọng hơn. Tốc độ chỉ phát huy tác dụng vì hệ thống thiết kế, khuôn mẫu và cấu trúc nội dung đã được quyết định từ trước. Viết cho lĩnh vực pháp lý cũng dạy tôi cách đơn giản hóa mà không làm sai lệch thông tin.",
 "UX Audit · Concept Design": "Đánh giá UX · Thiết kế concept",
 "A self-initiated UX audit of the order management tool I use every day to run my handmade shop, plus two concepts to remove the manual work between a chat and a delivered parcel.": "Bài tự đánh giá UX công cụ quản lý đơn hàng tôi dùng mỗi ngày để vận hành shop đồ handmade, cùng hai concept giúp bỏ bớt thao tác thủ công từ lúc chốt đơn trong tin nhắn đến khi giao hàng xong.",
 "Context": "Bối cảnh",
 "Self-audit on a live business account": "Tự đánh giá trên tài khoản kinh doanh thật",
 "Shop owner & product designer": "Chủ shop & product designer",
 "Audit, problem framing, concept design": "Đánh giá, xác định vấn đề, thiết kế concept",
 "Prototypes": "Prototype",
 "Built in HTML & CSS": "Dựng bằng HTML & CSS",
 "I run Chalo Handmade Studio, a small shop selling handmade pouches and wallets. Most sales close in Instagram direct messages, while inventory, orders and payments live in Sapo, a popular Vietnamese retail management platform.": "Tôi điều hành Chalo Handmade Studio, một shop nhỏ bán túi và ví handmade. Phần lớn đơn được chốt qua tin nhắn Instagram, trong khi tồn kho, đơn hàng và thanh toán được quản lý trên Sapo, nền tảng quản lý bán hàng phổ biến ở Việt Nam.",
 "Using a product every day as a real customer gave me something a designer rarely has: first-hand, repeated evidence of where it breaks. So I audited my own workflow, from the moment a customer says “I'll take it” to the moment the parcel arrives.": "Dùng sản phẩm mỗi ngày với tư cách khách hàng thật cho tôi điều mà designer hiếm khi có: bằng chứng trực tiếp, lặp đi lặp lại về những chỗ sản phẩm chưa ổn. Vì vậy tôi đánh giá chính quy trình của mình, từ lúc khách nói \"chốt\" đến lúc hàng tới tay.",
 "Note:": "Lưu ý:",
 "This is a self-initiated audit of a product I use, not client work for Sapo. Screenshots come from my own store account, with all customer details blurred. The concepts are my own designs.": "Đây là bài tự đánh giá một sản phẩm tôi đang dùng, không phải dự án làm cho Sapo. Ảnh chụp lấy từ tài khoản cửa hàng của tôi, mọi thông tin khách hàng đã được làm mờ. Các concept do tôi tự thiết kế.",
 "The problem": "Vấn đề",
 "For small sellers who close orders on social media, there is no clear path from where the order is agreed (Instagram) to where it is run (Sapo). The seller becomes the bridge, remembering and retyping. And once the order exists, its delivery status in Sapo can't be trusted, so tracking moves to a third place.": "Với người bán nhỏ chốt đơn qua mạng xã hội, chưa có con đường rõ ràng từ nơi chốt đơn (Instagram) đến nơi quản lý đơn (Sapo). Người bán phải tự làm cầu nối, nhớ và gõ lại. Và khi đơn đã tạo, trạng thái giao hàng trong Sapo lại không đáng tin, nên việc theo dõi phải chuyển sang một nơi thứ ba.",
 "to copy each order from a chat into Sapo. Products, variants, customer and address are all retyped by hand.": "để chép mỗi đơn từ tin nhắn sang Sapo. Sản phẩm, phân loại, khách hàng và địa chỉ đều phải gõ lại bằng tay.",
 "3–5 min": "3–5 phút",
 "< 10 orders / week": "< 10 đơn / tuần",
 "come through Instagram. Small volume, but every one of them goes through the same manual bridge.": "đến từ Instagram. Số lượng nhỏ, nhưng đơn nào cũng phải đi qua cùng một bước thủ công.",
 "2 places": "2 nơi",
 "to follow one parcel: Sapo for the order, and the carrier's own app for where it actually is.": "để theo dõi một kiện hàng: Sapo cho đơn hàng, và app của hãng vận chuyển để biết hàng đang ở đâu.",
 "Expected impact": "Tác động dự kiến",
 "These are estimates to validate, not measured results.": "Đây là ước tính cần kiểm chứng, chưa phải kết quả đo thực tế.",
 "Order entry from about 3–5 minutes to under a minute of checking": "Thời gian nhập đơn giảm từ khoảng 3–5 phút xuống dưới 1 phút kiểm tra",
 "Correct channel data for every Instagram order, without extra effort": "Mọi đơn Instagram đều ghi đúng kênh bán mà không tốn thêm công",
 "One place to follow a parcel, with timestamps that match reality": "Một nơi duy nhất để theo dõi kiện hàng, với mốc thời gian đúng thực tế",
 "How I would validate it": "Cách tôi sẽ kiểm chứng",
 "Time order entry for two weeks before and after, on my own shop": "Bấm giờ nhập đơn trong hai tuần trước và sau, ngay trên shop của tôi",
 "Test the paste flow with 3–5 other small sellers who sell through social media": "Thử luồng dán tin nhắn với 3–5 người bán nhỏ khác bán hàng qua mạng xã hội",
 "Compare how often the order source is left as “Admin”": "So sánh tần suất nguồn đơn bị để mặc định là \"Admin\"",
 "Auditing a tool I depend on showed me the gap between a feature being available and a feature being usable at the moment it's needed. Every piece Sapo needs is already there; the design work is in connecting them along the path a real seller actually walks.": "Đánh giá chính công cụ mình phụ thuộc cho tôi thấy khoảng cách giữa một tính năng có sẵn và một tính năng dùng được đúng lúc cần. Sapo đã có đủ mọi mảnh ghép; việc của thiết kế là nối chúng lại theo đúng con đường người bán thật sự đi qua.",
 "“Employees don’t struggle because of a lack of tools.": "“Nhân viên không gặp khó vì thiếu công cụ.",
 "They struggle because their workflows are fragmented across too many places.”": "Họ gặp khó vì quy trình làm việc bị phân tán ở quá nhiều nơi.”"
};
    var BLOCK = {
 "A UX/UI Designer who starts with users and turns insights into simple, meaningful experiences.": "Một UX/UI Designer bắt đầu từ người dùng, biến những hiểu biết đó thành trải nghiệm đơn giản và ý nghĩa.",
 "Hi again.": "Chào bạn lần nữa.",
 "If you’re here… so I guess something caught your attention.": "Nếu bạn đang ở đây… chắc hẳn có điều gì đó đã thu hút bạn.",
 "Thanks for spending a few minutes with me.": "Cảm ơn bạn đã dành vài phút cùng tôi.",
 "Let me show you who I am.": "Để tôi kể bạn nghe tôi là ai.",
 "Thanks for spending a few minutes with me. Let me show you who I am.": "Cảm ơn bạn đã dành vài phút cùng tôi. Để tôi kể bạn nghe tôi là ai.",
 "Legal language first. Terms like compromis, erfpacht or opschortende voorwaarde stop people before they understand what they need.": "Thuật ngữ pháp lý xuất hiện trước. Những từ như compromis, erfpacht hay opschortende voorwaarde khiến người đọc dừng lại trước khi hiểu mình cần gì."
};
    var STORE = 'site-lang';

    var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
    var squash = function (s) { return s.replace(/\s+/g, ''); };
    var BLOCK_KEYS = {};
    Object.keys(BLOCK).forEach(function (k) { BLOCK_KEYS[squash(k)] = BLOCK[k]; });

    // General Sans has no Vietnamese glyphs (accents stack badly), so in VI the
    // elements that render in General Sans switch to Be Vietnam Pro.
    var VI_FONT = '"Be Vietnam Pro", "Inter", sans-serif';
    var fontOrig = new Map();       // element -> original inline font-family value + priority
    var fontLoaded = false;
    function loadViFont() {
      if (fontLoaded) return; fontLoaded = true;
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap';
      document.head.appendChild(l);
    }
    function applyFont(root) {
      var els = [root].concat(Array.prototype.slice.call(root.querySelectorAll ? root.querySelectorAll('*') : []));
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.nodeType !== 1 || fontOrig.has(el) || el.closest('.lang-switch')) continue;
        if (getComputedStyle(el).fontFamily.indexOf('General Sans') === -1) continue;
        fontOrig.set(el, [el.style.getPropertyValue('font-family'), el.style.getPropertyPriority('font-family')]);
        el.style.setProperty('font-family', VI_FONT, 'important');
      }
    }
    function restoreFont() {
      fontOrig.forEach(function (v, el) {
        if (v[0]) el.style.setProperty('font-family', v[0], v[1]); else el.style.removeProperty('font-family');
      });
      fontOrig.clear();
    }

    var textOrig = new WeakMap();   // text node -> original English value
    var blockOrig = new WeakMap();  // element  -> original English innerHTML
    var touchedBlocks = new Set();
    var touchedTexts = new Set();
    var lang = 'en';

    function applyBlocks(root) {
      var els = root.querySelectorAll ? root.querySelectorAll('h1,h2,h3,h4,p,li') : [];
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (blockOrig.has(el)) continue;
        var vi = BLOCK_KEYS[squash(el.textContent)];
        if (!vi) continue;
        blockOrig.set(el, el.innerHTML);
        touchedBlocks.add(el);
        el.textContent = vi;
      }
    }

    function applyTexts(root) {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        if (textOrig.has(node)) continue;
        var p = node.parentNode;
        if (p && (p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE')) continue;
        var raw = node.nodeValue;
        var vi = TEXT[norm(raw)];
        if (!vi) continue;
        textOrig.set(node, raw);
        touchedTexts.add(node);
        node.nodeValue = raw.match(/^\s*/)[0] + vi + raw.match(/\s*$/)[0];
      }
    }

    function translate(root) {
      if (lang !== 'vi' || !root) return;
      applyBlocks(root);
      applyTexts(root);
      loadViFont();
      applyFont(root.nodeType === 1 ? root : document.body);
    }

    function restore() {
      touchedTexts.forEach(function (n) { n.nodeValue = textOrig.get(n); textOrig.delete(n); });
      touchedTexts.clear();
      touchedBlocks.forEach(function (el) { el.innerHTML = blockOrig.get(el); blockOrig.delete(el); });
      touchedBlocks.clear();
      restoreFont();
    }

    function setLang(next, save) {
      if (next !== 'vi') next = 'en';
      if (next === lang) { syncButtons(); return; }
      lang = next;
      if (lang === 'vi') translate(document.body); else restore();
      document.documentElement.setAttribute('lang', lang);
      if (save) { try { localStorage.setItem(STORE, lang); } catch (e) {} }
      syncButtons();
    }

    // ---- Switch UI ----------------------------------------------------------
    var css = '' +
      '.lang-switch{z-index:1000;display:flex;gap:2px;padding:4px;border-radius:999px;width:max-content;' +
      'background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.08);' +
      'font-family:"Inter","Inter Placeholder",sans-serif}' +
      /* lives at the bottom of the menu bar (below the divider), where LinkedIn used to be */
      '.lang-switch--menu{position:relative;flex:none;align-self:flex-start;margin:0 0 0 4px;background:#f5f5f5;border-color:transparent}' +
      /* tablet icon-only sidebar: EN over VI, centered under the icons */
      '.lang-switch--narrow{flex-direction:column;align-self:center;margin:0 auto;border-radius:14px}' +
      '.lang-switch--narrow button{padding:7px 8px;border-radius:10px}' +
      '.lang-switch button{appearance:none;border:0;margin:0;cursor:pointer;padding:6px 12px;border-radius:999px;' +
      'background:transparent;color:#555;font:600 13px/1 "Inter","Inter Placeholder",sans-serif;letter-spacing:.02em}' +
      '.lang-switch button[aria-pressed="true"]{background:#111;color:#fff}' +
      '.lang-switch button:focus-visible{outline:2px solid #3b6fe0;outline-offset:2px}';
    var style = document.createElement('style');
    style.setAttribute('data-lang-switch', '');
    style.textContent = css;
    document.head.appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'lang-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language / Ngôn ngữ');
    [['en', 'EN', 'English'], ['vi', 'VI', 'Tiếng Việt']].forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-lang', o[0]);
      b.setAttribute('lang', o[0]);
      b.setAttribute('aria-label', o[2]);
      b.textContent = o[1];
      b.addEventListener('click', function () { setLang(o[0], true); });
      wrap.appendChild(b);
    });
    // The switch sits at the bottom of the menu bar, in the "Social Media" slot below
    // the divider (LinkedIn moved up into the menu list): in the sticky sidebar on
    // desktop/tablet, and inside the opened hamburger menu on mobile. When the
    // breakpoint changes or the mobile menu opens, it moves along.
    function placeSwitch() {
      var snap = Array.prototype.find.call(document.querySelectorAll('.snap'), function (s) {
        return getComputedStyle(s).display !== 'none';
      });
      var nav = snap && snap.querySelector('nav');
      var slot = nav && nav.querySelector('[data-framer-name="Social Media"]');
      if (!slot) return;                          // mobile menu closed: nothing to do
      if (wrap.parentNode !== slot) slot.appendChild(wrap);
      var narrow = nav.getBoundingClientRect().width < 200;    // tablet icon-only sidebar
      wrap.className = 'lang-switch lang-switch--menu' + (narrow ? ' lang-switch--narrow' : '');
    }
    placeSwitch();
    var placeTimer;
    function schedulePlace() { clearTimeout(placeTimer); placeTimer = setTimeout(placeSwitch, 50); }
    addEventListener('resize', schedulePlace);

    function syncButtons() {
      var bs = wrap.querySelectorAll('button');
      for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', String(bs[i].getAttribute('data-lang') === lang));
    }

    // Content added later (e.g. the mobile menu swapping in) gets translated too.
    new MutationObserver(function (records) {
      schedulePlace();                            // e.g. the mobile menu just opened
      if (lang !== 'vi') return;
      records.forEach(function (r) {
        r.addedNodes.forEach(function (n) {
          if (n.nodeType === 1) translate(n);
          else if (n.nodeType === 3 && n.parentNode) translate(n.parentNode);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });

    // Initial language: ?lang= beats saved choice; default English.
    var initial = 'en';
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'vi' || q === 'en') { initial = q; localStorage.setItem(STORE, q); }
      else initial = localStorage.getItem(STORE) || 'en';
    } catch (e) {}
    syncButtons();
    setLang(initial, false);
  } catch (e) {
    /* Never break the page if the switch fails. */
  }
})();
