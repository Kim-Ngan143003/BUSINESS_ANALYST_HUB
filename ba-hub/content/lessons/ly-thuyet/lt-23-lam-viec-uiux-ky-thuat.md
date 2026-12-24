---
id: lt-23
title: "Phối hợp với UI/UX và đội kỹ thuật: thiết kế, API, sơ đồ tuần tự"
type: ly-thuyet
stage: 2
order: 7
topic: Làm việc với đội dự án
level: Trung cấp
duration: 75 phút
tools: [Figma, Draw.io, Postman]
sources: [BABOK, OMG, IETF, —]
tags: [UI/UX, design review, heuristic, API, REST, JSON, HTTP, sequence diagram, tích hợp]
summary: BA trao đổi gì với UI/UX và rà soát thiết kế theo tiêu chí nào; kiến thức API, REST, JSON, mã trạng thái HTTP đủ để đọc và viết yêu cầu tích hợp; vẽ sơ đồ tuần tự UML và mẫu đặc tả yêu cầu API cho BA.
---

## Mục tiêu bài học

- Biết BA đưa gì cho UI/UX, nhận lại gì, và rà soát thiết kế theo tiêu chí nào.
- Hiểu API, REST, JSON, mã trạng thái HTTP ở mức đủ để làm việc với đội kỹ thuật.
- Vẽ sơ đồ tuần tự cho một luồng tích hợp.
- Viết yêu cầu tích hợp đủ các trường hợp lỗi.

JD ghi BA "phối hợp với UI/UX và Technical để hoàn thiện thiết kế chức năng". BA là người giữ **yêu cầu**; UI/UX giữ **trải nghiệm**; đội kỹ thuật giữ **cách xây**. BA không cần thiết kế giao diện đẹp hay viết code, nhưng phải nói được ngôn ngữ của cả hai bên.

## Phần 1: Làm việc với UI/UX

### BA đưa gì, nhận lại gì

| BA đưa cho UI/UX | UI/UX đưa lại |
|---|---|
| Persona, bối cảnh sử dụng (bài [Bên liên quan](#/bai/lt-04)) | Luồng màn hình (user flow) |
| User story, use case có đủ luồng lỗi | Wireframe, rồi thiết kế chi tiết (mockup) |
| Quy tắc nghiệp vụ, danh sách trường và quy tắc kiểm tra | Prototype bấm thử được |
| Nội dung thông báo lỗi (bản nháp) | Bộ thành phần giao diện (design system) |
| Ràng buộc pháp lý (ví dụ phải hiển thị điều khoản trước khi đồng ý) | Kết quả kiểm thử với người dùng |

### Rà soát thiết kế: BA kiểm tra gì?

BA không chấm thiết kế đẹp hay xấu. BA kiểm tra **thiết kế có đáp ứng yêu cầu không** (đây là việc xác nhận yêu cầu, task 7.3 của BABOK) [[BABOK]]:

- [ ] Mỗi bước trong use case có màn hình hoặc trạng thái tương ứng.
- [ ] Có màn hình cho **mọi luồng lỗi**: hết thời gian, mất mạng, sai OTP, vượt hạn mức.
- [ ] Mọi trường bắt buộc, quy tắc kiểm tra trong FSD đều thể hiện được trên thiết kế.
- [ ] Nội dung thông báo khớp danh mục thông báo.
- [ ] Thông tin bắt buộc theo quy định (phí, điều khoản, cảnh báo) được hiển thị trước khi khách xác nhận.
- [ ] Trạng thái trống, đang tải, không có dữ liệu đã được thiết kế.

Để góp ý về khả năng sử dụng có căn cứ, có thể dựa trên **10 nguyên tắc khả dụng** của Jakob Nielsen (1994), được giới UX dùng rộng rãi [[—]]. Diễn giải vài nguyên tắc hay dùng khi rà soát app ngân hàng:

| Nguyên tắc (diễn giải) | Câu hỏi khi rà soát |
|---|---|
| Cho người dùng biết hệ thống đang làm gì | Khi chuyển tiền đang xử lý, khách có thấy trạng thái không? |
| Dùng ngôn ngữ của người dùng | Có từ chuyên môn nội bộ nào lọt ra màn hình không ("CIF", "hạch toán")? |
| Cho phép quay lại, hủy | Khách có hủy được trước bước xác thực không? |
| Phòng lỗi hơn báo lỗi | Có ngăn khách nhập số tiền sai định dạng ngay từ đầu không? |
| Thông báo lỗi giúp khắc phục | Thông báo có nói khách nên làm gì tiếp không? |

## Phần 2: Kiến thức API cho BA

### API là gì

API (Application Programming Interface) là "hợp đồng" để hai hệ thống nói chuyện với nhau: hệ thống A gửi **yêu cầu** theo định dạng đã thỏa thuận, hệ thống B trả **phản hồi**. Phần lớn API ngày nay theo kiểu **REST**, truyền qua giao thức **HTTP** và dùng định dạng dữ liệu **JSON**. HTTP và JSON đều được chuẩn hóa trong các tài liệu RFC của IETF [[IETF]].

### Phương thức HTTP thường gặp

Ý nghĩa của các phương thức được định nghĩa trong RFC 9110 [[IETF]]:

| Phương thức | Dùng để | Ví dụ |
|---|---|---|
| GET | Lấy dữ liệu, không làm thay đổi gì | Lấy danh sách tài khoản của khách |
| POST | Gửi dữ liệu để xử lý, thường tạo mới | Tạo lệnh chuyển tiền |
| PUT | Thay thế toàn bộ một tài nguyên | Cập nhật toàn bộ thông tin người nhận |
| PATCH | Sửa một phần tài nguyên | Đổi tên gợi nhớ của người nhận |
| DELETE | Xóa tài nguyên | Xóa người nhận khỏi danh bạ |

### Mã trạng thái HTTP

Mã trạng thái chia thành 5 nhóm theo chữ số đầu [[IETF]]:

| Nhóm | Ý nghĩa | Mã hay gặp |
|---|---|---|
| 1xx | Thông tin | Ít gặp với BA |
| 2xx | Thành công | 200 OK; 201 Created |
| 3xx | Chuyển hướng | Ít gặp với BA |
| 4xx | Lỗi phía bên gọi | 400 dữ liệu gửi sai; 401 chưa xác thực; 403 không có quyền; 404 không tìm thấy; 409 xung đột; 422 dữ liệu đúng định dạng nhưng không xử lý được; 429 gọi quá nhiều |
| 5xx | Lỗi phía máy chủ | 500 lỗi nội bộ; 503 dịch vụ tạm không sẵn sàng; 504 hết thời gian chờ hệ thống phía sau |

> [!NOTE]
> Mã HTTP chỉ cho biết lỗi thuộc nhóm nào. Nghiệp vụ ngân hàng còn cần **mã lỗi nghiệp vụ** riêng trong phần thân phản hồi, ví dụ "số dư không đủ", "vượt hạn mức". BA phải định nghĩa danh sách mã lỗi nghiệp vụ này và thông báo tương ứng cho khách.

### Đọc một yêu cầu và phản hồi JSON

```text
POST /v1/transfers/interbank
{
  "sourceAccount": "1001234567",
  "beneficiaryBankCode": "970XXX",
  "beneficiaryAccount": "0123456789",
  "amount": 3000000,
  "currency": "VND",
  "description": "Nguyen Van A chuyen tien",
  "requestId": "a1b2c3d4-0001"
}
```

```text
HTTP 422
{
  "errorCode": "TRF_LIMIT_EXCEEDED",
  "message": "Daily limit exceeded",
  "remainingLimit": 2000000
}
```

BA đọc được: đây là lệnh chuyển liên ngân hàng 3 triệu; hệ thống từ chối vì vượt hạn mức ngày và trả về hạn mức còn lại để app hiển thị cho khách. Mã ngân hàng và số tài khoản trong ví dụ là giả định.

### Hai khái niệm BA hay phải hỏi

- **Đồng bộ hay bất đồng bộ**: bên gọi có chờ kết quả ngay không? Chuyển tiền nhanh thường đồng bộ; đẩy dữ liệu sang kho dữ liệu thường bất đồng bộ.
- **Gọi lại có an toàn không (idempotency)**: nếu mạng chập chờn và app gửi lại cùng một lệnh, liệu khách có bị trừ tiền hai lần? Trường `requestId` ở ví dụ trên là cách thông dụng để hệ thống nhận ra lệnh trùng. Với giao dịch tiền, BA **luôn** phải nêu yêu cầu này.

## Phần 3: Sơ đồ tuần tự

Sơ đồ tuần tự (sequence diagram) là một loại sơ đồ UML [[OMG]], thể hiện các bên trao đổi thông điệp theo thứ tự thời gian. BABOK mô tả ở kỹ thuật 10.42 *Sequence Diagrams* [[BABOK]]. Đây là ngôn ngữ chung tốt nhất giữa BA và đội kỹ thuật khi bàn luồng tích hợp. Sơ đồ dưới lược bỏ API Gateway cho gọn.

```mermaid
sequenceDiagram
  actor KH as Khách
  participant APP as App
  participant TRF as DV chuyển tiền
  participant CORE as Core banking
  participant IBT as TT liên NH
  KH->>APP: Xác nhận chuyển
  APP->>TRF: POST /transfers (requestId)
  TRF->>CORE: Kiểm tra, tạm giữ tiền
  CORE-->>TRF: Đã tạm giữ
  TRF->>IBT: Gửi lệnh chuyển
  alt Thành công trong 60 giây
    IBT-->>TRF: Thành công
    TRF->>CORE: Hạch toán
    TRF-->>APP: 200 Thành công
    APP-->>KH: Hiển thị kết quả
  else Lỗi từ ngân hàng nhận
    IBT-->>TRF: Lỗi
    TRF->>CORE: Hủy tạm giữ
    TRF-->>APP: Lỗi nghiệp vụ
  else Hết thời gian chờ
    TRF-->>APP: Đang xử lý
    Note over TRF,IBT: Đối soát sau, chưa hủy tạm giữ
  end
```

> [!TIP]
> Khi vẽ sơ đồ tuần tự, luôn thêm các khối `alt` cho **lỗi** và **hết thời gian chờ**. Phần lớn sự cố tiền trong ngân hàng nằm ở những nhánh này, không phải ở luồng thành công.

## Mẫu yêu cầu tích hợp cho BA

BA không viết đặc tả kỹ thuật API (việc đó của đội kỹ thuật, thường theo chuẩn OpenAPI [[—]]), nhưng nên viết **yêu cầu nghiệp vụ** cho mỗi tích hợp:

| Mục | Nội dung |
|---|---|
| Mã, tên | IF-TRF-01 Gửi lệnh chuyển tiền liên ngân hàng |
| Bên gọi → bên nhận | Dịch vụ chuyển tiền → Hệ thống thanh toán liên ngân hàng |
| Mục đích nghiệp vụ | Chuyển tiền tới tài khoản ở ngân hàng khác, nhận kết quả ngay |
| Thời điểm gọi | Sau khi khách xác thực thành công |
| Dữ liệu gửi đi | Tài khoản nguồn, ngân hàng nhận, tài khoản nhận, số tiền, nội dung, mã yêu cầu |
| Dữ liệu nhận về | Kết quả, mã tham chiếu giao dịch, mã lỗi nghiệp vụ |
| Đồng bộ / bất đồng bộ | Đồng bộ, thời gian chờ tối đa theo thỏa thuận (ví dụ 60 giây) |
| Gửi trùng | Cùng mã yêu cầu thì không được xử lý hai lần |
| Xử lý lỗi | Bảng mã lỗi nghiệp vụ → hành động của hệ thống → thông báo cho khách |
| Xử lý hết thời gian chờ | Đặt trạng thái chờ đối soát; quy trình đối soát cuối ngày |
| Ghi nhật ký | Lưu yêu cầu, phản hồi, thời điểm; che các trường nhạy cảm |
| Đội phụ trách | Đội Thanh toán |

## Bài tập

- [ ] Rà soát một màn hình chuyển tiền của app ngân hàng bạn đang dùng theo danh sách kiểm tra và 5 nguyên tắc khả dụng ở trên; ghi 5 góp ý.
- [ ] Cài Postman, gọi thử một API công khai miễn phí bất kỳ bằng GET, đọc mã trạng thái và phần thân JSON trả về.
- [ ] Vẽ sơ đồ tuần tự cho luồng **khóa thẻ tạm thời trên app**, có nhánh lỗi và hết thời gian chờ.
- [ ] Viết yêu cầu tích hợp theo mẫu cho luồng đó.

## Nguồn tham khảo

- IETF, RFC 9110 *HTTP Semantics* (2022); RFC 8259 *The JavaScript Object Notation (JSON) Data Interchange Format* (2017), rfc-editor.org.
- Object Management Group, *UML 2.5.1*, Chương 17 Interactions (sơ đồ tuần tự).
- IIBA, *BABOK Guide v3*, task 7.3 (Validate Requirements); kỹ thuật 10.24 (Interface Analysis), 10.36 (Prototyping), 10.42 (Sequence Diagrams).
- Jakob Nielsen, "10 Usability Heuristics for User Interface Design", Nielsen Norman Group, nngroup.com.
- OpenAPI Initiative, *OpenAPI Specification*, spec.openapis.org.
