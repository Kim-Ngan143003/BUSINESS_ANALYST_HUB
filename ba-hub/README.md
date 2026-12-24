# BA Hub – Web học Business Analyst bằng tiếng Việt

Web tĩnh chạy trên GitHub Pages. Bài học là các file Markdown trong `content/lessons/`. Mỗi lần đẩy bài mới lên nhánh `main`, GitHub Actions tự tạo lại danh sách bài (`content/manifest.json`) và đăng web; trang đang mở sẽ tự báo có bài mới.

## Cấu trúc thư mục

```
index.html                  Trang web (ứng dụng một trang)
assets/css/style.css        Giao diện
assets/js/app.js            Router, danh sách, bộ lọc, trang bài, soạn bài, tự kiểm tra bài mới
assets/vendor/              marked (Markdown), DOMPurify (lọc HTML an toàn), mermaid (sơ đồ)
content/lessons/ly-thuyet/  Bài lý thuyết (.md)
content/lessons/thuc-hanh/  Bài thực hành (.md)
content/sources.json        Bảng ký hiệu nguồn
content/manifest.json       Danh sách bài (tạo tự động, không sửa tay)
content/HUONG-DAN.md        Hướng dẫn thêm bài (hiện trong web ở mục "Cách thêm bài")
scripts/build-manifest.mjs  Script tạo manifest (Node 18+, không cần cài thư viện)
.github/workflows/deploy.yml  Tự tạo manifest và đăng lên GitHub Pages
```

## Đưa lên GitHub Pages (làm một lần)

1. Tạo repo mới trên GitHub, ví dụ `ba-hub` (chọn Public nếu dùng gói GitHub Free).
2. Tải toàn bộ thư mục này lên repo, nhánh `main`. Cách nhanh nhất khi chưa quen git: trên trang repo chọn **Add file → Upload files**, kéo cả thư mục vào. Lưu ý phải có cả thư mục ẩn `.github` (nếu kéo thả không lấy được, dùng GitHub Desktop hoặc lệnh git bên dưới).
3. Vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
4. Vào tab **Actions**, chạy workflow *Cap nhat bai hoc va dang web* (hoặc đẩy một thay đổi bất kỳ).
5. Sau 1–2 phút, web có địa chỉ `https://<tên-tài-khoản>.github.io/ba-hub/`.

Bằng lệnh git:

```bash
cd ba-hub
git init -b main
git add .
git commit -m "Khoi tao BA Hub"
git remote add origin https://github.com/<tên-tài-khoản>/ba-hub.git
git push -u origin main
```

## Chạy thử trên máy

Trình duyệt không cho đọc file khi mở trực tiếp `index.html`, nên cần một máy chủ nhỏ:

```bash
node scripts/build-manifest.mjs --watch    # cửa sổ 1: tự cập nhật manifest khi sửa bài
python -m http.server 8000                 # cửa sổ 2: mở http://localhost:8000
```

## Thêm bài

Xem `content/HUONG-DAN.md` hoặc mục **Cách thêm bài** trên web. Ngắn gọn: dùng trang **Soạn bài** → tải file `.md` → upload vào `content/lessons/<loại>/` trên GitHub.

## Ghi chú

- Tiến độ học và checklist bài tập lưu trong trình duyệt (localStorage) của từng người, không gửi đi đâu.
- Web kiểm tra bài mới mỗi 90 giây và khi bạn quay lại tab. Sửa `CHECK_EVERY_MS` trong `assets/js/app.js` nếu muốn đổi.
- Thư viện bên thứ ba giữ giấy phép gốc trong `assets/vendor/LICENSE-*`.
