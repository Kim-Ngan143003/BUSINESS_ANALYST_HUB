---
id: lt-04
title: Xác định và phân tích bên liên quan (stakeholder)
type: ly-thuyet
stage: 1
order: 4
topic: Thu thập yêu cầu
level: Cơ bản
duration: 40 phút
tools: [Excel]
sources: [BABOK]
tags: [stakeholder, RACI, ma trận ảnh hưởng, persona]
summary: Cách lập danh sách bên liên quan, xếp họ lên ma trận mức ảnh hưởng và mức tác động, dùng bảng RACI và persona theo kỹ thuật 10.43 của BABOK.
---

## Mục tiêu bài học

- Lập được danh sách bên liên quan cho một dự án.
- Xếp bên liên quan lên ma trận và chọn cách làm việc phù hợp với từng nhóm.
- Lập bảng RACI cho các sản phẩm phân tích.

## Vì sao phải phân tích bên liên quan?

Phần lớn yêu cầu bị sót không phải vì BA hỏi sai câu, mà vì **hỏi thiếu người**. Quên khối pháp chế thì luồng mở tài khoản online có thể làm xong rồi mới phát hiện vi phạm quy định. Quên đội vận hành thì không ai biết xử lý hồ sơ eKYC bị nghi ngờ.

BABOK đặt việc này trong task "Lên kế hoạch làm việc với bên liên quan" (mục 3.2) và mô tả công cụ trong kỹ thuật 10.43 *Stakeholder List, Map, or Personas* [[BABOK]].

## Bước 1: Lập danh sách

Cách tìm cho đủ người:

- Đi theo quy trình: ai khởi tạo, ai xử lý, ai duyệt, ai nhận kết quả ở từng bước?
- Đi theo dữ liệu: ai tạo, ai sửa, ai đọc, ai chịu trách nhiệm về dữ liệu?
- Hỏi ngược: "Ngoài anh/chị ra, còn ai cần biết về thay đổi này?"
- Đối chiếu danh sách vai trò chuẩn trong BABOK mục 2.4: sponsor, chuyên gia nghiệp vụ, người dùng cuối, khách hàng, chuyên gia triển khai, kiểm thử, vận hành, cơ quan quản lý, nhà cung cấp, PM.

Mẫu bảng danh sách:

| Bên liên quan | Vai trò | Quan tâm điều gì | Mức ảnh hưởng | Mức tác động | Cách liên lạc |
|---|---|---|---|---|---|
| Giám đốc khối Bán lẻ | Sponsor | Số tài khoản mới, chi phí | Cao | Cao | Họp tháng |
| Phòng Pháp chế | Regulator nội bộ | Tuân thủ quy định NHNN | Cao | Trung bình | Email, họp duyệt |
| Giao dịch viên | Domain SME, End user | Bớt việc nhập tay | Thấp | Cao | Phỏng vấn, quan sát |
| Khách hàng cá nhân | Customer | Nhanh, dễ, an toàn | Thấp | Cao | Khảo sát, kiểm thử với người dùng |
| Đối tác eKYC | Supplier | Phạm vi tích hợp API | Trung bình | Trung bình | Họp kỹ thuật |

## Bước 2: Xếp lên ma trận

BABOK mô tả ma trận theo hai trục: **mức ảnh hưởng** của bên liên quan lên thay đổi, và **mức tác động** của thay đổi lên họ [[BABOK]].

```mermaid
quadrantChart
  title Ma trận bên liên quan
  x-axis "Tác động thấp" --> "Tác động cao"
  y-axis "Ảnh hưởng thấp" --> "Ảnh hưởng cao"
  quadrant-1 "Làm việc chặt chẽ"
  quadrant-2 "Giữ cho hài lòng"
  quadrant-3 "Theo dõi"
  quadrant-4 "Giữ thông tin"
  "Sponsor": [0.85, 0.9]
  "Pháp chế": [0.3, 0.78]
  "Giao dịch viên": [0.8, 0.25]
  "Khách hàng": [0.9, 0.15]
  "Đối tác eKYC": [0.6, 0.62]
```

| Ô | Cách làm việc |
|---|---|
| Ảnh hưởng cao, tác động cao | Mời tham gia sớm, họp định kỳ, cùng ra quyết định |
| Ảnh hưởng cao, tác động thấp | Báo cáo ngắn gọn, xin ý kiến ở các mốc quan trọng |
| Ảnh hưởng thấp, tác động cao | Lắng nghe kỹ nhu cầu, cập nhật thường xuyên, mời kiểm thử |
| Ảnh hưởng thấp, tác động thấp | Theo dõi, cập nhật khi cần |

> [!TIP]
> Vị trí trên ma trận thay đổi theo thời gian. Ví dụ giao dịch viên ít ảnh hưởng lúc phân tích, nhưng ảnh hưởng rất lớn lúc triển khai vì họ sẽ hướng dẫn khách. Xem lại ma trận ở mỗi mốc dự án.

## Bước 3: Bảng RACI

RACI là một dạng bảng trách nhiệm mà BABOK đưa vào cùng kỹ thuật 10.43 [[BABOK]]:

- **R – Responsible**: người làm việc đó.
- **A – Accountable**: người chịu trách nhiệm cuối cùng, ra quyết định. Mỗi việc chỉ nên có **một** A.
- **C – Consulted**: người được hỏi ý kiến (trao đổi hai chiều).
- **I – Informed**: người được thông báo kết quả (một chiều).

| Việc | BA | PO/Sponsor | Pháp chế | Trưởng nhóm dev | QA |
|---|---|---|---|---|---|
| Viết BRD | R | A | C | C | I |
| Duyệt yêu cầu tuân thủ | C | I | A/R | I | I |
| Viết SRS | R | A | C | C | C |
| Viết kịch bản UAT | C | A | I | I | R |

## Persona

Persona là chân dung giả định của một nhóm người dùng: tên, bối cảnh, mục tiêu, khó khăn. Persona giúp cả nhóm nhớ mình đang làm cho ai [[BABOK]].

> [!EXAMPLE]
> **Chị Lan, 34 tuổi, nhân viên văn phòng ở TP.HCM.** Dùng điện thoại Android tầm trung. Muốn mở tài khoản để nhận lương mà không phải xin nghỉ ra quầy. Sợ bị lộ thông tin CCCD. Hay bỏ ngang nếu một bước bắt chờ quá lâu.

## Bài tập

- [ ] Lập danh sách ít nhất 8 bên liên quan cho dự án "Quản lý giường bệnh trên HIS" theo mẫu bảng ở Bước 1.
- [ ] Xếp 8 bên liên quan đó lên ma trận và ghi cách làm việc với từng người.
- [ ] Lập bảng RACI cho 4 sản phẩm: BRD, SRS, wireframe, kịch bản UAT.
- [ ] Viết 2 persona cho hai nhóm người dùng khác nhau.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, mục 2.4 (Stakeholders), 3.2 (Plan Stakeholder Engagement), 4.5 (Manage Stakeholder Collaboration), 10.43 (Stakeholder List, Map, or Personas).
