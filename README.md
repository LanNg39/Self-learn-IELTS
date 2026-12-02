# 🎯 IELTS Tự Học – Speaking & Writing

Web luyện IELTS miễn phí, chạy hoàn toàn trên trình duyệt (không cần server):

- **Speaking**: 229 câu Part 1 (51 chủ đề), 60 cue card Part 2 (6 nhóm), 240 câu Part 3 (7 dạng). Có nhận giọng nói, bấm giờ, chấm 4 tiêu chí, sửa lỗi, câu mẫu để shadowing, thi thử 3 phần.
- **Writing** (kiểu Cambridge Write & Improve):
  - Task 2: 112 đề, đủ 9 dạng × 13 chủ đề, có khung bài, phương pháp ý, từ vựng, paraphrase.
  - Task 1 Academic: 31 đề có biểu đồ thật (line, bar, pie, table, mixed, process, map).
  - Task 1 General: 15 đề viết thư.
  - Viết tự do: chấm theo CEFR.
  - Mỗi lần chấm: band 4 tiêu chí, **gạch chân từng lỗi** (ngữ pháp, từ vựng, chính tả, kết hợp từ, cấu trúc câu…), nâng cấp câu, kiểm tra số liệu Task 1, bài mẫu band 8, so sánh điểm giữa các bản nháp.
- **Học**: toàn bộ nội dung sổ ôn 30 ngày (6 họ dạng đề, khung 9 dạng, 10 phương pháp ý, quy trình Task 1, từ vựng 13 chủ đề, paraphrase, lỗi hay gặp).
- **Tiến độ & Sổ lỗi**: biểu đồ band theo thời gian. Mọi lỗi được tự động lưu vào sổ lỗi, có flashcard để ôn.

Phần AI chấm điểm dùng **Google Gemini API (gói miễn phí)**. Mỗi người tự dán key của mình trong tab ⚙️ Cài đặt. Key chỉ lưu trong trình duyệt của người đó, **không nằm trong code**.

> Đề bài theo dạng thi thật nhưng không phải đề chính thức. Số liệu Task 1 là số tự lập để luyện. Điểm do AI chấm chỉ mang tính tham khảo.

---

## Đưa lên GitHub Pages (miễn phí, không cần cài gì)

1. Đăng ký tài khoản tại https://github.com (nếu chưa có).
2. Bấm **+** (góc trên phải) → **New repository**.
   - Repository name: `ielts-tu-hoc` (hoặc tên bạn thích)
   - Chọn **Public**
   - Bấm **Create repository**
3. Ở trang repo mới, bấm link **uploading an existing file**.
4. Mở thư mục đã giải nén, chọn **tất cả bên trong** (`index.html`, `assets`, `data`, `README.md`, `.nojekyll`) rồi kéo thả vào trang GitHub.
   - Không kéo cả thư mục ngoài cùng: `index.html` phải nằm ngay ở gốc repo.
   - File `.nojekyll` bị ẩn trên Mac/Windows. Nếu không thấy thì bỏ qua cũng được.
5. Bấm **Commit changes**.
6. Vào **Settings** → **Pages** (menu bên trái).
   - Source: **Deploy from a branch**
   - Branch: **main**, thư mục **/ (root)** → **Save**
7. Đợi 1–2 phút rồi tải lại trang Settings → Pages. Link sẽ hiện ra dạng:
   `https://<tên-tài-khoản>.github.io/ielts-tu-hoc/`
8. Mở link bằng **Chrome** hoặc **Edge**, vào ⚙️ Cài đặt, dán Gemini API key → **Lưu** → **Thử kết nối**.

### Lấy Gemini API key miễn phí
https://aistudio.google.com/apikey → đăng nhập Gmail → **Create API key** → copy.

### Cập nhật web sau này
Vào repo → **Add file → Upload files** → kéo file mới vào (ghi đè file cũ) → **Commit**. Khoảng 1 phút sau web tự cập nhật.

### ⚠️ Không bao giờ
- Dán API key vào bất kỳ file nào trong repo. Repo public thì ai cũng đọc được.

---

## Chạy trên máy (không cần mạng để mở, chỉ cần mạng khi chấm)

```bash
cd ielts-tu-hoc
python -m http.server 8000
```
Mở http://localhost:8000

## Thêm đề
- Trong web: nút **📋 Dán đề của tôi** hoặc **✨ AI tạo đề mới**. Đề lưu trong trình duyệt.
- Sửa thẳng file: `data/speaking-data.js` (Speaking), `data/writing-data.js` (Writing).

## Sao lưu
Tab ⚙️ Cài đặt → **Xuất file sao lưu**. Dùng khi đổi máy hoặc đổi trình duyệt.
