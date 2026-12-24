# Cách thêm và cập nhật bài học

Web đọc danh sách bài từ file `content/manifest.json`. File này được **tạo tự động** mỗi khi bạn đẩy bài mới lên GitHub, nên bạn chỉ cần thêm file bài học. Người đang mở web sẽ thấy thông báo "Có bài mới" trong khoảng 1–2 phút sau khi GitHub đăng xong, không cần tải lại trang.

## Cách 1: Soạn trên web rồi tải lên GitHub (dễ nhất)

1. Mở trang **Soạn bài**, điền thông tin, viết nội dung, xem trước bên phải.
2. Bấm **Tải file .md**.
3. Trên GitHub, mở repo → vào thư mục `content/lessons/ly-thuyet` hoặc `content/lessons/thuc-hanh`.
4. Chọn **Add file → Upload files**, kéo file vừa tải vào, bấm **Commit changes**.
5. Chờ khoảng 1–2 phút (xem tiến độ ở tab **Actions**). Web tự cập nhật.

## Cách 2: Viết trực tiếp trên GitHub

Vào thư mục bài học → **Add file → Create new file** → đặt tên `th-09-ten-bai.md` → dán nội dung theo mẫu dưới → **Commit changes**.

## Cách 3: Làm trên máy

```bash
node scripts/build-manifest.mjs --watch   # tự tạo lại manifest khi bạn lưu file
python -m http.server 8000                # mở http://localhost:8000
```

Sau đó `git add`, `git commit`, `git push` như bình thường.

## Cấu trúc một file bài học

Đầu file là phần thông tin nằm giữa hai dòng `---`:

```text
---
id: th-09
title: Tên bài học
type: thuc-hanh
stage: 2
order: 1
topic: Mô hình hóa
level: Trung cấp
duration: 60 phút
tools: [Draw.io]
sources: [OMG, BABOK]
tags: [ERD, dữ liệu]
summary: Một câu tóm tắt bài học.
---
```

| Trường | Bắt buộc | Ghi chú |
|---|---|---|
| id | Có | Không trùng với bài khác. Quy ước: `lt-xx` cho lý thuyết, `th-xx` cho thực hành |
| title | Có | Có dấu `:` thì đặt trong ngoặc kép |
| type | Có | `ly-thuyet` hoặc `thuc-hanh` |
| stage | Có | 1 đến 4 |
| order | Có | Thứ tự trong giai đoạn |
| summary | Có | Hiện trên thẻ bài học |
| sources | Có | Ký hiệu trong bảng Nguồn chuẩn (`content/sources.json`) |
| topic, level, duration, tools, tags | Không | Dùng cho bộ lọc |

## Cú pháp đặc biệt trong nội dung

| Muốn có | Gõ |
|---|---|
| Nhãn nguồn ngay trong câu | `[[BABOK]]`, `[[ISO]]`, `[[—]]` |
| Khung ghi nhớ | dòng đầu blockquote là `> [!NOTE]` (hoặc `TIP`, `WARNING`, `SOURCE`, `EXAMPLE`) |
| Checklist bài tập (lưu trạng thái) | `- [ ] Việc cần làm` |
| Sơ đồ | khối code ngôn ngữ `mermaid` |
| Liên kết sang bài khác | `[tên bài](#/bai/lt-12)` |

Ví dụ khung ghi nhớ:

```text
> [!TIP]
> Nội dung mẹo.
```

> [!WARNING]
> **Quy tắc nội dung**: chỉ viết từ nguồn đã công bố, diễn giải lại bằng tiếng Việt, không chép nguyên đoạn. Mỗi bài kết thúc bằng mục **Nguồn tham khảo** ghi rõ chương, mục. Với văn bản pháp luật, ghi số hiệu và kiểm tra bản đang có hiệu lực.

## Thêm một nguồn mới

Mở `content/sources.json`, thêm một dòng theo mẫu có sẵn:

```json
{ "code": "PMI", "name": "PMI Guide to Business Analysis", "url": "https://www.pmi.org/" }
```

## Khi bài không hiện lên

- Mở tab **Actions** trên GitHub, xem bước *Tao danh sach bai hoc*: dòng `⚠ bỏ qua` cho biết file nào thiếu trường gì.
- Kiểm tra tên file có đuôi `.md` và không bắt đầu bằng dấu `_` (file bắt đầu bằng `_` được coi là bản nháp, không hiện lên web).

## Thêm bộ câu hỏi phỏng vấn

Mỗi bộ câu hỏi là một file `.md` trong thư mục `content/interview/`. Web tự đếm số câu, tự nhận loại câu và tự hiện bộ mới, giống như bài học.

```text
---
id: pv-10
title: Tên bộ câu hỏi
topic: Chủ đề (dùng để lọc, ví dụ: Tài liệu, Tình huống)
level: Trung cấp
order: 10
summary: Một câu mô tả bộ câu hỏi.
sources: [BABOK, ISO]
related: [lt-14, lt-15]
---

Đoạn giới thiệu ngắn (không bắt buộc).

### [Kiến thức] Nội dung câu hỏi?

**Người phỏng vấn muốn biết:** ...

**Ý chính nên nêu**
- ...

**Trả lời mẫu**

> "..."

**Nên tránh:** ...

**Ôn lại:** [LT-14](#/bai/lt-14)
```

| Quy ước | Ghi chú |
|---|---|
| Mỗi câu hỏi bắt đầu bằng `### ` | Web tách câu hỏi theo dòng này |
| Loại câu trong ngoặc vuông | `[Kiến thức]`, `[Tình huống]`, `[Hành vi]` (có màu riêng); loại khác cũng được |
| `related` | Mã các bài học liên quan; bộ câu hỏi sẽ hiện trong trang những bài đó |
| Kết quả tự chấm | Lưu theo nội dung câu hỏi; sửa câu chữ của câu hỏi thì kết quả tự chấm của câu đó sẽ bắt đầu lại |
