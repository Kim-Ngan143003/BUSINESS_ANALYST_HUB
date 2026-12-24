---
id: lt-02
title: "BABOK tổng quan: BACCM và 6 vùng kiến thức"
type: ly-thuyet
stage: 1
order: 2
topic: Nền tảng nghề BA
level: Cơ bản
duration: 50 phút
tools: []
sources: [BABOK]
tags: [BABOK, BACCM, knowledge area, kỹ năng nền]
summary: Sáu khái niệm cốt lõi của BACCM, sáu vùng kiến thức cùng các task chính, và sáu nhóm năng lực nền tảng mà BABOK mô tả.
---

## Mục tiêu bài học

- Nhớ và giải thích sáu khái niệm trong mô hình BACCM.
- Gọi tên sáu vùng kiến thức (knowledge area) và biết mỗi vùng gồm những task nào.
- Hiểu BABOK được tổ chức thế nào để tra cứu nhanh khi đi làm.

## BABOK được tổ chức ra sao?

BABOK v3 gồm các phần lớn sau [[BABOK]]:

- **Chương 2 – Khái niệm chính**: mô hình BACCM, thuật ngữ, cách phân loại yêu cầu, bên liên quan, yêu cầu và thiết kế.
- **Chương 3 đến 8 – Sáu vùng kiến thức**: mỗi vùng là một nhóm task.
- **Chương 9 – Năng lực nền tảng** (underlying competencies).
- **Chương 10 – 50 kỹ thuật** (phỏng vấn, workshop, use case, user story, mô hình quy trình…).
- **Chương 11 – Các góc nhìn** (Agile, Business Intelligence, Information Technology, Business Architecture, Business Process Management).

> [!TIP]
> Khi gặp một kỹ thuật lạ trong công việc, tra Chương 10 trước. Mỗi kỹ thuật được trình bày theo cùng một khung: mục đích, mô tả, các thành phần, cân nhắc khi dùng.

## BACCM: sáu khái niệm cốt lõi

BACCM (Business Analysis Core Concept Model) là bộ sáu khái niệm dùng để suy nghĩ về bất kỳ thay đổi nào [[BABOK]]. Sáu khái niệm này liên quan chặt với nhau: đổi một cái thì các cái còn lại cũng phải xem lại.

| Khái niệm | Hiểu ngắn gọn | Ví dụ: mở tài khoản online bằng eKYC |
|---|---|---|
| Change (Thay đổi) | Việc chuyển từ cách làm cũ sang cách làm mới để đáp ứng nhu cầu | Chuyển việc mở tài khoản từ quầy sang app |
| Need (Nhu cầu) | Vấn đề hoặc cơ hội cần giải quyết | Khách không muốn ra quầy; ngân hàng muốn tăng số tài khoản mới |
| Solution (Giải pháp) | Cách cụ thể để đáp ứng nhu cầu | Luồng eKYC trên app: chụp CCCD, đối chiếu khuôn mặt |
| Stakeholder (Bên liên quan) | Người hoặc nhóm có liên quan tới thay đổi | Khách hàng, khối bán lẻ, pháp chế, CNTT, nhà cung cấp eKYC |
| Value (Giá trị) | Mức độ có ích, quan trọng của giải pháp với bên liên quan | Thời gian mở tài khoản giảm từ 30 phút xuống 5 phút |
| Context (Bối cảnh) | Những gì xung quanh có ảnh hưởng tới thay đổi | Quy định của NHNN về mở tài khoản, thói quen dùng điện thoại |

```mermaid
flowchart LR
  N[Need<br/>Nhu cầu] --> C[Change<br/>Thay đổi]
  C --> S[Solution<br/>Giải pháp]
  S --> V[Value<br/>Giá trị]
  V --> SH[Stakeholder<br/>Bên liên quan]
  SH --> N
  CX[(Context<br/>Bối cảnh)] -.ảnh hưởng.- C
```

> [!NOTE]
> Sơ đồ trên chỉ để dễ nhớ. Trong BABOK, sáu khái niệm được vẽ như một mạng liên kết, không phải một chuỗi có thứ tự.

## Sáu vùng kiến thức và các task

| Chương | Vùng kiến thức | Các task (diễn giải) |
|---|---|---|
| 3 | Business Analysis Planning and Monitoring | Lên cách tiếp cận phân tích; lên kế hoạch làm việc với bên liên quan; lên cơ chế quản trị (ai duyệt, duyệt thế nào); lên cách quản lý thông tin phân tích; tìm cách cải thiện hiệu quả công việc phân tích |
| 4 | Elicitation and Collaboration | Chuẩn bị thu thập; tiến hành thu thập; xác nhận kết quả thu thập; truyền đạt thông tin phân tích; quản lý cộng tác với bên liên quan |
| 5 | Requirements Life Cycle Management | Truy vết yêu cầu; duy trì yêu cầu; ưu tiên hóa yêu cầu; đánh giá thay đổi yêu cầu; phê duyệt yêu cầu |
| 6 | Strategy Analysis | Phân tích hiện trạng; xác định trạng thái tương lai; đánh giá rủi ro; xác định chiến lược thay đổi |
| 7 | Requirements Analysis and Design Definition | Đặc tả và mô hình hóa yêu cầu; kiểm tra (verify) yêu cầu; xác nhận (validate) yêu cầu; định nghĩa kiến trúc yêu cầu; định nghĩa các phương án thiết kế; phân tích giá trị tiềm năng và đề xuất giải pháp |
| 8 | Solution Evaluation | Đo hiệu quả giải pháp; phân tích số đo; đánh giá hạn chế của giải pháp; đánh giá hạn chế của tổ chức; đề xuất hành động tăng giá trị |

> [!WARNING]
> Sáu vùng kiến thức **không phải sáu giai đoạn** làm tuần tự. BABOK nói rõ các task có thể làm song song, lặp lại, theo bất kỳ thứ tự nào hợp với dự án.

### Verify khác validate thế nào?

Hai chữ này hay bị nhầm, và cả hai đều nằm trong Chương 7 [[BABOK]]:

- **Verify (kiểm tra)**: yêu cầu có được viết đúng không? Có rõ ràng, nhất quán, đủ chi tiết, đúng chuẩn trình bày không.
- **Validate (xác nhận)**: yêu cầu có đúng cái tổ chức cần không? Nó có góp phần đạt mục tiêu kinh doanh không.

Ví dụ: "Hệ thống phải xử lý nhanh" không qua được verify vì không đo được. "Hệ thống cho phép mở tài khoản USD online" có thể viết rất rõ nhưng không qua được validate nếu ngân hàng chưa được phép làm việc đó.

## Năng lực nền tảng (Chương 9)

BABOK nhóm các năng lực BA cần thành sáu nhóm [[BABOK]]:

1. **Tư duy phân tích và giải quyết vấn đề**: sáng tạo, ra quyết định, học hỏi, giải quyết vấn đề, tư duy hệ thống, tư duy khái niệm, tư duy trực quan.
2. **Đặc điểm hành vi**: đạo đức, trách nhiệm cá nhân, đáng tin cậy, tổ chức và quản lý thời gian, khả năng thích nghi.
3. **Hiểu biết kinh doanh**: nhạy bén kinh doanh, hiểu ngành, hiểu tổ chức, hiểu giải pháp, hiểu phương pháp luận.
4. **Kỹ năng giao tiếp**: nói, viết, phi ngôn ngữ, lắng nghe.
5. **Kỹ năng tương tác**: điều phối, lãnh đạo, làm việc nhóm, đàm phán và giải quyết xung đột, giảng dạy.
6. **Công cụ và công nghệ**: công cụ văn phòng, công cụ phân tích chuyên dụng, công cụ giao tiếp.

## Bài tập

- [ ] Chọn một dự án bạn từng tham gia (ví dụ dự án HIS quản lý giường bệnh). Điền đủ 6 ô BACCM cho dự án đó.
- [ ] Với mỗi vùng kiến thức, ghi ra một việc bạn đã từng làm thuộc vùng đó.
- [ ] Viết một yêu cầu qua được verify nhưng không qua được validate, và giải thích vì sao.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, Chương 1.4 (cấu trúc), 2.1 (BACCM), Chương 3–8 (các vùng kiến thức), Chương 9 (Underlying Competencies), 7.2 và 7.3 (Verify, Validate).
