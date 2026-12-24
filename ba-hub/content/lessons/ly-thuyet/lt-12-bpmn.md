---
id: lt-12
title: BPMN 2.0 căn bản cho BA
type: ly-thuyet
stage: 1
order: 12
topic: Mô hình hóa
level: Cơ bản
duration: 60 phút
tools: [Draw.io, Lucidchart]
sources: [OMG, BABOK, ISO, —]
tags: [BPMN, quy trình, gateway, pool, lane, AS-IS, TO-BE]
summary: Bốn nhóm ký hiệu của BPMN 2.0, ba loại gateway hay dùng, quy tắc sequence flow và message flow, và các lỗi khiến sơ đồ BPMN sai chuẩn.
---

## Mục tiêu bài học

- Nhận ra và dùng đúng các ký hiệu BPMN cơ bản.
- Chọn đúng loại gateway.
- Biết khi nào dùng sequence flow, khi nào dùng message flow.
- Tự kiểm tra một sơ đồ BPMN theo danh sách lỗi thường gặp.

## BPMN là gì?

BPMN (Business Process Model and Notation) là bộ ký hiệu chuẩn để vẽ quy trình nghiệp vụ, do OMG ban hành. Bản 2.0 ra năm 2011, bản 2.0.2 năm 2013 và cũng được công nhận thành tiêu chuẩn ISO/IEC 19510:2013 [[OMG]] [[ISO]]. BABOK xếp việc vẽ quy trình vào kỹ thuật 10.35 *Process Modelling* [[BABOK]].

Ưu điểm lớn nhất: người nghiệp vụ đọc hiểu được, còn đội kỹ thuật thì có quy tắc chặt để không hiểu sai.

## Bốn nhóm ký hiệu

### 1. Đối tượng luồng (Flow objects)

| Ký hiệu | Hình | Dùng cho |
|---|---|---|
| Start event | Vòng tròn viền mảnh | Điểm bắt đầu quy trình |
| Intermediate event | Vòng tròn viền đôi | Điều xảy ra giữa chừng (chờ thời gian, nhận tin nhắn) |
| End event | Vòng tròn viền đậm | Điểm kết thúc |
| Task (Activity) | Hình chữ nhật bo góc | Một công việc. Đặt tên **động từ + đối tượng**: "Kiểm tra hồ sơ" |
| Sub-process | Hình chữ nhật bo góc có dấu + | Một cụm công việc được vẽ chi tiết ở sơ đồ khác |
| Gateway | Hình thoi | Điểm rẽ nhánh hoặc gộp nhánh |

Event có thể gắn biểu tượng bên trong để rõ loại: phong bì (message), đồng hồ (timer), tia sét (error)…

### 2. Đối tượng kết nối (Connecting objects)

| Ký hiệu | Hình | Dùng cho |
|---|---|---|
| Sequence flow | Mũi tên nét liền | Thứ tự công việc **trong cùng một pool** |
| Message flow | Mũi tên nét đứt, đầu là vòng tròn rỗng | Trao đổi thông tin **giữa hai pool** |
| Association | Đường chấm | Gắn ghi chú hoặc dữ liệu vào đối tượng |

### 3. Làn bơi (Swimlanes)

- **Pool**: một bên tham gia độc lập (khách hàng, ngân hàng, đối tác).
- **Lane**: một vai trò hoặc bộ phận bên trong pool (giao dịch viên, kiểm soát viên).

### 4. Dữ liệu và chú thích (Data, Artifacts)

Data object (tờ giấy gấp góc), data store (hình trụ), text annotation (ngoặc vuông mở), group (khung nét đứt).

## Ba loại gateway hay dùng

| Gateway | Ký hiệu trong hình thoi | Khi tách nhánh | Khi gộp nhánh |
|---|---|---|---|
| Exclusive (XOR) | Dấu X (hoặc để trống) | Chỉ **một** nhánh được đi, theo điều kiện | Đi tiếp khi **một** nhánh tới |
| Parallel (AND) | Dấu + | **Tất cả** nhánh chạy song song, không có điều kiện | Chờ **tất cả** nhánh tới |
| Inclusive (OR) | Vòng tròn | **Một hoặc nhiều** nhánh có điều kiện đúng | Chờ các nhánh đã được kích hoạt |

> [!TIP]
> Ghi câu hỏi lên gateway tách nhánh ("Hồ sơ hợp lệ?") và ghi điều kiện lên từng mũi tên đi ra ("Có", "Không"). Người đọc sẽ hiểu ngay mà không cần đoán.

## Ví dụ: duyệt hồ sơ mở tài khoản tại quầy (AS-IS)

```mermaid
flowchart LR
  S((Bắt đầu)) --> T1[Tiếp nhận CCCD<br/>và phiếu đăng ký]
  T1 --> T2[Nhập thông tin<br/>vào hệ thống]
  T2 --> G1{Hồ sơ<br/>hợp lệ?}
  G1 -- Không --> T3[Hướng dẫn khách<br/>bổ sung] --> T1
  G1 -- Có --> P1{{+}}
  P1 --> T4[Kiểm soát viên<br/>duyệt hồ sơ]
  P1 --> T5[In hợp đồng<br/>cho khách ký]
  T4 --> P2{{+}}
  T5 --> P2
  P2 --> T6[Kích hoạt tài khoản] --> E(((Kết thúc)))
```

> [!NOTE]
> Hình trên dùng công cụ flowchart để minh họa logic. Trên BPMN thật, gateway song song là hình thoi có dấu +, và quy trình sẽ có lane "Giao dịch viên", "Kiểm soát viên". Bài thực hành sẽ vẽ đúng ký hiệu trên draw.io.

## Quy tắc của chuẩn và thói quen tốt

Quy tắc số 1 là quy định của đặc tả BPMN [[OMG]]. Các mục còn lại là thói quen tốt được giới thực hành khuyên dùng để sơ đồ dễ đọc [[—]].

1. **Sequence flow không được đi qua ranh giới pool.** Giữa hai pool chỉ dùng message flow.
2. Mỗi quy trình nên có **ít nhất một start event và một end event** rõ ràng.
3. Mỗi task có **một đường vào và một đường ra**. Muốn rẽ nhánh thì dùng gateway, đừng cho nhiều mũi tên đi ra từ một task.
4. Tách bằng loại gateway nào thì **gộp bằng loại đó** (tách AND thì gộp AND).
5. Không dùng gateway để ra quyết định. Quyết định là một **task** ("Đánh giá hồ sơ"), gateway chỉ rẽ nhánh theo kết quả của task đó.

## AS-IS và TO-BE

- **AS-IS**: quy trình hiện tại, vẽ đúng như đang làm (kể cả chỗ chưa tốt). Đánh dấu điểm nghẽn bằng ghi chú.
- **TO-BE**: quy trình mong muốn sau thay đổi.

So sánh hai sơ đồ giúp mọi người thấy rõ bước nào bị bỏ, bước nào tự động hóa, vai trò nào thay đổi. Đây là đầu vào cho phân tích khoảng cách (gap analysis) ở giai đoạn 2.

## Danh sách tự kiểm tra sơ đồ

- [ ] Có start và end event.
- [ ] Tên task bắt đầu bằng động từ.
- [ ] Không có sequence flow đi qua ranh giới pool.
- [ ] Gateway tách nhánh có câu hỏi; mũi tên ra có điều kiện.
- [ ] Gateway gộp cùng loại với gateway tách.
- [ ] Không có task "treo" (không đường vào hoặc không đường ra).
- [ ] Một sơ đồ không quá khoảng 15–20 task; nhiều hơn thì tách sub-process.

## Bài tập

- [ ] Vẽ tay quy trình AS-IS "Cấp phát vật tư y tế cho khoa" có ít nhất 2 lane và 1 gateway.
- [ ] Vẽ TO-BE cho cùng quy trình khi có phần mềm, đánh dấu những bước thay đổi.

## Nguồn tham khảo

- Object Management Group, *Business Process Model and Notation (BPMN) Version 2.0.2*, 2013, omg.org/spec/BPMN/2.0.2. Chương 7 (Overview) và 10 (Process).
- ISO/IEC 19510:2013, *Information technology — Object Management Group Business Process Model and Notation*.
- IIBA, *BABOK Guide v3*, kỹ thuật 10.35 (Process Modelling).
