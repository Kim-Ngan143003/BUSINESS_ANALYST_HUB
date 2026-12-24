---
id: lt-03
title: "SDLC, Waterfall, Agile, Scrum và Kanban"
type: ly-thuyet
stage: 1
order: 3
topic: Quy trình phát triển
level: Cơ bản
duration: 55 phút
tools: []
sources: [Scrum, Agile, Kanban, ISO, —]
tags: [SDLC, Waterfall, Agile, Scrum, Kanban, sprint]
summary: Vòng đời phát triển phần mềm, khác biệt giữa cách làm tuần tự và lặp, các thành phần của Scrum theo Scrum Guide 2020, ba thực hành của Kanban và vị trí của BA trong từng cách làm.
---

## Mục tiêu bài học

- Mô tả các giai đoạn thường gặp của vòng đời phát triển phần mềm (SDLC).
- Phân biệt cách làm tuần tự (Waterfall) và cách làm lặp, tăng dần (Agile).
- Nắm đủ các thành phần của Scrum theo Scrum Guide 2020 và ba thực hành của Kanban.
- Biết BA làm gì trong từng cách làm.

## SDLC là gì?

SDLC (Software Development Life Cycle) là cách gọi chung cho chuỗi hoạt động từ lúc có ý tưởng đến lúc phần mềm được dùng và ngừng dùng. Đây là thuật ngữ thông dụng [[—]]. Bộ tiêu chuẩn mô tả chính thức các quá trình trong vòng đời phần mềm là ISO/IEC/IEEE 12207 [[ISO]].

Các giai đoạn thường được nhắc tới:

| Giai đoạn | BA tham gia thế nào |
|---|---|
| Lập kế hoạch, khởi tạo | Làm rõ vấn đề kinh doanh, phạm vi, lợi ích kỳ vọng |
| Phân tích yêu cầu | Thu thập, phân tích, viết tài liệu yêu cầu (BRD, SRS, user story) |
| Thiết kế | Cùng đội thiết kế xem xét giải pháp có đáp ứng yêu cầu không, làm wireframe |
| Xây dựng | Trả lời câu hỏi của lập trình viên, xử lý thay đổi yêu cầu |
| Kiểm thử | Hỗ trợ viết kịch bản kiểm thử, tổ chức UAT |
| Triển khai | Hướng dẫn người dùng, chuẩn bị yêu cầu chuyển đổi (transition) |
| Vận hành, đánh giá | Đo kết quả, ghi nhận vấn đề, đề xuất cải tiến |

## Waterfall: làm tuần tự

Trong cách làm tuần tự, mỗi giai đoạn hoàn thành rồi mới sang giai đoạn sau. Yêu cầu được chốt sớm trong một bộ tài liệu đầy đủ.

- **Hợp khi**: yêu cầu rõ và ít đổi, có ràng buộc pháp lý chặt, phải duyệt tài liệu nhiều cấp (ví dụ nâng cấp core banking theo quy định mới).
- **Rủi ro**: phát hiện hiểu sai yêu cầu rất muộn, khi đã code xong; đổi yêu cầu tốn kém.

> [!SOURCE]
> Mô hình thác nước thường được gắn với bài báo năm 1970 của Winston Royce. Thực ra trong bài đó Royce đã cảnh báo rủi ro của việc chỉ đi một lượt và đề xuất có vòng phản hồi. Đây là chi tiết lịch sử hay bị hiểu sai [[—]].

## Agile: làm lặp và tăng dần

Agile là một **tư tưởng**, được tóm trong Tuyên ngôn Agile năm 2001 với bốn giá trị [[Agile]]. Diễn giải lại:

1. Coi trọng con người và sự tương tác hơn quy trình và công cụ.
2. Coi trọng phần mềm chạy được hơn tài liệu đầy đủ.
3. Coi trọng cộng tác với khách hàng hơn đàm phán hợp đồng.
4. Coi trọng phản hồi với thay đổi hơn bám theo kế hoạch.

Tuyên ngôn nói rõ: các mục bên phải vẫn có giá trị, chỉ là các mục bên trái được coi trọng hơn. Vì vậy **Agile không có nghĩa là không viết tài liệu**. Tài liệu vẫn cần, chỉ viết vừa đủ và đúng lúc.

Đi kèm bốn giá trị là 12 nguyên tắc. Bạn nên đọc bản tiếng Việt chính thức trên agilemanifesto.org.

## Scrum theo Scrum Guide 2020

Scrum là một **khung làm việc** (framework) nhẹ để thực hiện tư tưởng Agile [[Scrum]]. Scrum dựa trên ba trụ cột: **minh bạch, thanh tra, thích nghi**; và năm giá trị: **cam kết, tập trung, cởi mở, tôn trọng, can đảm**.

### Nhóm Scrum: 3 trách nhiệm

| Trách nhiệm | Làm gì |
|---|---|
| Product Owner | Chịu trách nhiệm tối đa hóa giá trị sản phẩm; quản lý Product Backlog (đặt Product Goal, viết và sắp xếp các mục backlog). Là **một người**, không phải một hội đồng |
| Scrum Master | Giúp nhóm và tổ chức hiểu, áp dụng đúng Scrum; gỡ trở ngại |
| Developers | Những người cam kết tạo ra phần Increment dùng được trong mỗi Sprint |

Scrum Guide 2020 cho biết một nhóm Scrum thường có từ 10 người trở xuống.

### 5 sự kiện

| Sự kiện | Mục đích | Giới hạn thời gian (Sprint 1 tháng) |
|---|---|---|
| Sprint | Vỏ bọc chứa mọi sự kiện khác; độ dài cố định | Tối đa 1 tháng |
| Sprint Planning | Chọn việc cho Sprint, đặt Sprint Goal, lên cách làm | Tối đa 8 giờ |
| Daily Scrum | Nhóm Developers xem tiến độ hướng tới Sprint Goal | 15 phút |
| Sprint Review | Xem kết quả cùng bên liên quan, điều chỉnh hướng đi | Tối đa 4 giờ |
| Sprint Retrospective | Cải tiến cách làm việc của nhóm | Tối đa 3 giờ |

Sprint ngắn hơn thì các sự kiện thường ngắn hơn tương ứng.

### 3 artifact và 3 cam kết

| Artifact | Cam kết đi kèm |
|---|---|
| Product Backlog | Product Goal |
| Sprint Backlog | Sprint Goal |
| Increment | Definition of Done |

> [!NOTE]
> Scrum Guide **không** quy định phải viết user story. User story là kỹ thuật bổ sung mà nhiều nhóm chọn dùng cho Product Backlog [[Scrum]]. Việc tinh chỉnh backlog (refinement) là hoạt động liên tục, không phải một sự kiện chính thức.

### BA ở đâu trong Scrum?

Tùy tổ chức, BA thường:

- Hỗ trợ PO viết và làm rõ các mục backlog, tham gia refinement.
- Nằm trong nhóm Developers và chịu trách nhiệm phân tích, làm rõ yêu cầu.
- Kiêm luôn vai trò PO ở công ty nhỏ.

## Kanban

Theo Kanban Guide, Kanban là chiến lược tối ưu dòng chảy giá trị bằng một hệ thống trực quan, theo cơ chế kéo (pull) [[Kanban]]. Kanban gồm ba thực hành chạy cùng nhau:

1. **Định nghĩa và trực quan hóa luồng công việc**: các cột trên bảng, điểm bắt đầu và kết thúc, giới hạn số việc đang làm (WIP limit).
2. **Chủ động quản lý các việc trong luồng**: không để việc bị kẹt, kéo việc mới khi có chỗ.
3. **Cải tiến luồng công việc**: dùng số đo để điều chỉnh.

Bốn số đo dòng chảy được Kanban Guide nêu: **WIP** (số việc đang làm), **throughput** (số việc xong trong một khoảng thời gian), **work item age** (tuổi của việc đang làm), **cycle time** (thời gian từ lúc bắt đầu đến lúc xong).

```mermaid
flowchart LR
  A[Backlog] --> B["Phân tích<br/>WIP ≤ 3"] --> C["Đang làm<br/>WIP ≤ 4"] --> D["Kiểm thử<br/>WIP ≤ 2"] --> E[Xong]
```

## So sánh nhanh

| | Waterfall | Scrum | Kanban |
|---|---|---|---|
| Nhịp làm việc | Theo giai đoạn | Sprint độ dài cố định | Liên tục |
| Thay đổi yêu cầu | Qua quy trình quản lý thay đổi | Đưa vào backlog, xét ở Sprint sau | Đưa vào backlog, kéo khi có chỗ |
| Tài liệu yêu cầu | Đầy đủ, chốt sớm | Vừa đủ, làm dần | Vừa đủ, làm dần |
| Vai trò bắt buộc | Không quy định chung | PO, Scrum Master, Developers | Không quy định |

## Bài tập

- [ ] Vẽ lại bảng 5 sự kiện Scrum mà không nhìn bài, rồi tự chấm.
- [ ] Chọn một dự án bạn biết. Lập luận vì sao nên làm Waterfall hay Scrum cho dự án đó (3–5 câu).
- [ ] Thiết kế bảng Kanban cho nhóm BA của bạn: các cột và WIP limit mỗi cột.

## Nguồn tham khảo

- Ken Schwaber, Jeff Sutherland, *The Scrum Guide* (11/2020), scrumguides.org.
- *Manifesto for Agile Software Development* (2001), agilemanifesto.org (có bản tiếng Việt).
- Daniel Vacanti, John Coleman, *The Kanban Guide* (12/2020), kanbanguides.org.
- ISO/IEC/IEEE 12207:2017, *Systems and software engineering — Software life cycle processes*.
