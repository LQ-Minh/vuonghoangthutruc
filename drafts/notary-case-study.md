# Case study (sườn) — Website cho văn phòng công chứng Verschaffel & Callens

> Bản nháp, chưa đưa lên site. Phần chữ tiếng Anh là nội dung dự kiến đặt trên portfolio. Các ô **[ĐIỀN]** cần thông tin từ bạn. Các ô **[KIỂM TRA]** là điều tôi suy ra từ website, bạn cần xác nhận.
>
> Nguồn tham khảo: bản preview `notary-landing-…vercel.app` (đọc ngày 2026-12-01).

---

## 0. Trước khi viết — cần bạn xác nhận

- [ ] **Quyền dùng tên client:** được ghi "Verschaffel & Callens" không, hay phải ẩn tên như case Fleet (ví dụ "a notary office in Ghent, Belgium")?
- [ ] **Bối cảnh:** dự án làm ở Visiblie (URL nằm dưới `visiblie-devbots`)? Làm cho client thật hay bản pitch/demo? Site đã chạy chính thức chưa?
- [ ] **Vai trò:** bạn làm những phần nào (IA, nội dung, UI, design system, build front-end, SEO/GEO)? Làm một mình hay cùng ai (PM, dev, copywriter)?
- [ ] **Thời gian:** bắt đầu và kết thúc khi nào, mất bao nhiêu tuần?
- [ ] **Site cũ:** có ảnh chụp site cũ để làm "before" không?
- [ ] **Số liệu:** có dữ liệu nào không (số lượt đặt lịch qua form, thời gian ở trang, thứ hạng/tần suất xuất hiện trong câu trả lời AI, điểm Lighthouse)?

---

## 1. Hero

- **Title (draft):** Rebuilding a Notary Office's Website Around the Questions Clients Actually Ask
- **Subtitle (draft):** A trilingual website for a notary office in Ghent that turns complex legal procedures into clear answers, and makes booking an appointment a two-step task.
- **Category:** Web Design · Website build **[KIỂM TRA]**
- **My role:** **[ĐIỀN]** — ví dụ: *Product designer, end-to-end: information architecture, content structure, UI and front-end build, working directly with the notaries.*
- **Ảnh hero:** mockup trang chủ trên desktop + mobile.

---

## 2. Overview

- **Client:** Văn phòng công chứng ở Gent, Bỉ. Có 2 công chứng viên liên kết và đội ngũ 7 người.
- **What they do:** Tư vấn và lập văn bản công chứng cho 6 lĩnh vực: bất động sản, lập kế hoạch thừa kế, di sản, gia đình/kết hôn/sống chung, doanh nghiệp, ly hôn.
- **Đối tượng:** người dân và doanh nghiệp ở Gent, nói tiếng Hà Lan, Pháp hoặc Anh, thường đến vào những thời điểm quan trọng (mua nhà, nhận thừa kế, lập công ty).
- **Đoạn mở đầu (draft):**
  *People rarely visit a notary's website for fun. They arrive at a decisive moment — buying a home, settling an inheritance, starting a company — with a specific question and little legal background. The goal was a site that answers that question first, in plain language, and then makes it easy to book an appointment.*

---

## 3. The problem

**[ĐIỀN]** Mô tả site cũ hoặc tình trạng trước dự án. Gợi ý các vấn đề thường gặp (giữ lại những gì đúng):

- Thông tin pháp lý viết bằng thuật ngữ, khách khó biết mình cần làm gì.
- Nội dung xếp theo cách văn phòng làm việc, không theo tình huống của khách.
- Đặt lịch chỉ qua điện thoại hoặc email, phải trao đổi qua lại nhiều lần.
- Không đủ 3 ngôn ngữ, hoặc các bản dịch không đồng bộ.
- Khó xuất hiện trên Google và trong câu trả lời của công cụ AI cho câu hỏi kiểu "notaris Gent erfenis".

**Problem statement (draft):**
> *Clients come with a life event and a question, but notary information is organised around legal procedures. They have to translate their situation into legal terms before they can even find the right page — and then still call the office to book.*

---

## 4. Research & insights

**[ĐIỀN]** Bạn đã làm những gì? Gợi ý:

- Trao đổi với công chứng viên: những câu khách hỏi nhiều nhất là gì?
- Xem xét website của các văn phòng công chứng khác và notaris.be (nguồn tham chiếu chính thức).
- Audit site cũ: nội dung, SEO, mobile, khả năng truy cập.

**Insights có thể rút ra từ cách site được dựng [KIỂM TRA]:**

1. **Khách nghĩ theo sự kiện, không theo luật.** → Điều hướng chính là 6 lĩnh vực đời sống, ví dụ "Scheiden en uit elkaar gaan", thay cho tên thủ tục.
2. **Khách cần biết các bước trước khi gặp công chứng viên.** → Mỗi trang dịch vụ có quy trình đánh số, ví dụ mua nhà: Compromis → Opzoekingen → Akte → Overschrijving.
3. **Chi phí là nỗi lo lớn, nhưng văn phòng không thể báo giá trên web.** → Không ghi số tiền, dẫn sang công cụ tính phí chính thức của notaris.be.
4. **Câu hỏi được tìm bằng chính câu chữ của khách.** → Tiêu đề viết dạng câu hỏi, câu đầu tiên trả lời thẳng (phục vụ cả người đọc lẫn công cụ AI).

---

## 5. Strategy

Ba nguyên tắc (draft, khớp với phần "Onze aanpak" trên site):

| Nguyên tắc | Thể hiện trên site |
|---|---|
| **Clarity first** — giải thích bằng ngôn ngữ thường | Định nghĩa thuật ngữ ngay trong bài (hypotheek, ontlener, erfpacht…) |
| **Answer, then act** — trả lời trước, mời hành động sau | Mỗi trang kết thúc bằng CTA đặt lịch, trang chủ có 2 CTA: đặt lịch / xem lĩnh vực |
| **Trust through transparency** — minh bạch để tạo niềm tin | Dẫn nguồn notaris.be, giới thiệu đội ngũ thật, nói rõ chi phí được tính ở đâu |

---

## 6. Information architecture

**Ảnh:** sitemap dạng sơ đồ.

```
Home
├── Diensten (6 lĩnh vực)
│   ├── Vastgoed · Successieplanning · Erfenis en nalatenschap
│   └── Familie · Vennootschappen · Scheiden
├── Kennis / FAQ (câu hỏi → trang trả lời riêng)
├── Immo (nhà đang bán, liên kết immo.notaris.be)
├── Team · Over ons · Jobs
├── Nieuws (tin từ notaris.be)
└── Contact (form đặt lịch 2 bước)
Mỗi trang có 3 bản: NL / FR / EN
```

**Điểm cần nói [KIỂM TRA]:** URL giữ nguyên cấu trúc giữa các ngôn ngữ (`/diensten-vastgoed` → `/fr/diensten-vastgoed`), nên khi đổi ngôn ngữ, người dùng vẫn ở đúng trang.

---

## 7. Key design decisions

Mỗi mục: ảnh chụp màn hình + 2–4 chú thích ngắn (giống format các case hiện tại).

### 7.1 Homepage — from life moment to the right domain
- Hero nói về khách ("We begeleiden je door de beslissende momenten van je leven"), không nói về văn phòng.
- 2 CTA rõ ràng: *Maak een afspraak* / *Bekijk onze domeinen*.
- Khối "De notaris" giải thích vai trò công chứng viên (trung lập, độc lập) trước khi giới thiệu dịch vụ.

### 7.2 Service page template — one question, one answer
- Breadcrumb + mục lục "Op deze pagina" (Kopen, Verkopen, Kosten…) để đi thẳng tới phần cần đọc.
- Tiêu đề dạng câu hỏi, câu đầu trả lời trực tiếp.
- Quy trình đánh số từng bước, khung thuật ngữ, khối "Wettelijk kader" (khung pháp lý).
- **[ĐIỀN]** Vì sao dùng 1 template cho cả 6 lĩnh vực (dễ bảo trì, nhất quán, dễ dịch).

### 7.3 Booking — two steps instead of a phone call
- Bước 1: chọn chủ đề (6 lựa chọn) + hình thức gặp. Bước 2: thông tin liên hệ.
- Văn phòng gọi lại để chốt giờ, không cần lịch online phức tạp.
- **[ĐIỀN]** Vì sao chọn 2 bước (hỏi ít trước, tăng tỷ lệ hoàn thành; văn phòng biết trước chủ đề để chuẩn bị).

### 7.4 Knowledge & FAQ — content that works for search and AI answers
- Mỗi câu hỏi có trang riêng (`/faq/erfenis-aanvaarden`…), trả lời ngắn trước, sau đó mới "Lees meer".
- **[ĐIỀN / KIỂM TRA]** Nếu dự án làm ở Visiblie: nói rõ cách cấu trúc nội dung theo GEO (câu hỏi rõ, trả lời trực tiếp, dẫn nguồn chính thức, dữ liệu có cấu trúc). Đây là điểm khác biệt mạnh nhất của case.

### 7.5 Trust signals — team, sources, empty states
- Trang Team giới thiệu đủ 7 người, kèm chức danh.
- Empty state cho mục Immo ("Nog geen woningen online") dẫn sang immo.notaris.be thay vì để trống.
- Tin tức lấy từ notaris.be để site luôn có nội dung mới.

### 7.6 Multilingual by design
- Chọn ngôn ngữ NL / FR / EN luôn hiện trên header.
- **[ĐIỀN]** Ai dịch, quy trình đồng bộ nội dung giữa 3 ngôn ngữ.

---

## 8. Visual system

**Ảnh:** bảng màu + typography + một vài component.

- **Màu [KIỂM TRA]:** teal đậm `#012B30` (nền tối), teal `#3E8E99` (nhấn), `#2F6A73`, xanh nhạt `#BCE7ED` / `#EEF6F7` (nền phụ).
- **Font:** General Sans (tiêu đề) + Assistant (nội dung).
- **Tinh thần:** điềm tĩnh, đáng tin, không "corporate" lạnh — hợp với ngành pháp lý nhưng vẫn gần gũi.
- **Components:** card lĩnh vực, khối quy trình đánh số, khung thuật ngữ, accordion FAQ, form nhiều bước, card thành viên.

---

## 9. Build & handoff

**[ĐIỀN]**
- Công nghệ: **[KIỂM TRA]** site có vẻ dựng bằng Tailwind và biến CSS (`--gutter`, `--section-py`), deploy trên Vercel.
- Bạn tự build hay giao cho dev? Có dùng AI (ví dụ Claude Code) trong quá trình dựng không? Nếu có, đây là điểm nên nói rõ.
- Cách làm việc với client: số vòng feedback, ai duyệt nội dung pháp lý.

---

## 10. Outcome & Reflection

Dùng cùng format với 3 case hiện tại.

- **What I delivered (draft):** *A trilingual website with six service pages built on one template, a question-led knowledge base, a two-step booking form and a team section — designed so clients can understand their situation before they ever call the office.*
- **How I would measure success** (thay bằng số thật nếu có):
  - Appointment requests submitted through the form
  - Share of visitors who reach a service page from the homepage
  - Visibility in search and AI answers for local notary questions
- **What I learned [ĐIỀN]:** gợi ý — viết cho lĩnh vực pháp lý buộc mình đơn giản hoá mà không được sai; hoặc làm việc trực tiếp với client không có nền tảng digital.

---

## 11. Ảnh cần chuẩn bị

- [ ] Mockup trang chủ (desktop + mobile)
- [ ] Ảnh "before" của site cũ (nếu có)
- [ ] Sitemap
- [ ] Trang dịch vụ Vastgoed: mục lục, quy trình 4 bước, khung thuật ngữ
- [ ] Form đặt lịch: bước 1 và bước 2
- [ ] FAQ: danh sách + một trang trả lời
- [ ] Bộ chuyển ngôn ngữ NL/FR/EN
- [ ] Bảng màu + typography
