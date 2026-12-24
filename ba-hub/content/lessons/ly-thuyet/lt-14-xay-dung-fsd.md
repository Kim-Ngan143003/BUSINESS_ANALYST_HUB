---
id: lt-14
title: "Xây dựng tài liệu FSD (đặc tả chức năng) từng phần"
type: ly-thuyet
stage: 1
order: 14
topic: Cấu trúc tài liệu
level: Cơ bản
duration: 75 phút
tools: [Word, Confluence]
sources: [ISO, BABOK, —]
tags: [FSD, FRD, đặc tả chức năng, đặc tả màn hình, quy tắc nghiệp vụ, phân quyền, trạng thái]
summary: FSD khác BRD, SRS ở đâu, dàn ý một bộ FSD hoàn chỉnh dựa trên ISO/IEC/IEEE 29148 và các kỹ thuật BABOK, cách viết từng phần cho một chức năng (luồng xử lý, đặc tả trường, thông báo, trạng thái, phân quyền) qua ví dụ chuyển tiền liên ngân hàng.
---

## Mục tiêu bài học

- Phân biệt FSD với BRD, FRD và SRS, và biết khi nào cần viết FSD.
- Nắm dàn ý một tài liệu FSD và biết mỗi mục lấy căn cứ từ đâu.
- Viết được phần đặc tả cho một chức năng: luồng xử lý, quy tắc, đặc tả màn hình, thông báo, trạng thái, phân quyền.
- Tự rà soát FSD bằng danh sách kiểm tra trước khi gửi duyệt.

## FSD là gì? Khác gì BRD, FRD, SRS?

**FSD** (Functional Specification Document, tài liệu đặc tả chức năng) mô tả **hệ thống sẽ hoạt động cụ thể thế nào** để đáp ứng yêu cầu: màn hình có gì, người dùng bấm gì, hệ thống kiểm tra gì, trả về gì, lưu gì, gửi đi đâu. Đọc xong FSD, lập trình viên phải đủ thông tin để làm và kiểm thử viên phải đủ thông tin để viết ca kiểm thử.

> [!WARNING]
> Không có tiêu chuẩn quốc tế nào tên là "FSD". Đây là tên gọi thông dụng trong ngành, và mỗi công ty hiểu hơi khác nhau [[—]]. Khi vào công ty mới, việc đầu tiên là **xin mẫu tài liệu đang dùng** và hỏi FSD ở đó nằm ở tầng nào.

Một cách chia tầng phổ biến:

| Tài liệu | Trả lời | Người đọc chính | Căn cứ chuẩn gần nhất |
|---|---|---|---|
| BRD | Vì sao làm, đạt mục tiêu kinh doanh gì | Lãnh đạo, nghiệp vụ | BRS trong ISO/IEC/IEEE 29148 [[ISO]] |
| FRD | Hệ thống phải có những chức năng gì (nhìn từ phía người dùng) | Nghiệp vụ, PO, đội dự án | Yêu cầu bên liên quan và yêu cầu chức năng [[BABOK]] |
| FSD | Từng chức năng hoạt động chi tiết ra sao: màn hình, trường, quy tắc, xử lý lỗi, dữ liệu | Lập trình viên, kiểm thử, thiết kế | Nội dung SRS trong ISO/IEC/IEEE 29148 [[ISO]] |
| SRS | Toàn bộ yêu cầu phần mềm, gồm cả phi chức năng, giao diện, dữ liệu | Đội kỹ thuật | SRS trong ISO/IEC/IEEE 29148 [[ISO]] |

Ở nhiều công ty Việt Nam, **FRD và FSD gộp làm một**, hoặc FSD chính là phần "Yêu cầu chức năng" của SRS. Bài này coi FSD là tài liệu đi sâu nhất về chức năng, nằm sau BRD.

```mermaid
flowchart LR
  BRD[BRD<br/>Vì sao, mục tiêu] --> FRD[FRD<br/>Cần chức năng gì]
  FRD --> FSD[FSD<br/>Chức năng chạy thế nào]
  FSD --> DEV[Thiết kế kỹ thuật<br/>và lập trình]
  FSD --> TC[Ca kiểm thử<br/>và UAT]
```

## Dàn ý một tài liệu FSD

Dàn ý dưới đây ghép từ nội dung SRS của ISO/IEC/IEEE 29148 [[ISO]] và các kỹ thuật trong Chương 10 của BABOK [[BABOK]]. Cột cuối cho biết bạn tra cứu thêm ở đâu khi viết mục đó.

| # | Mục | Viết gì | Tra cứu thêm |
|---|---|---|---|
| 0 | Thông tin tài liệu | Tên dự án, mã tài liệu, phiên bản, người soạn, người duyệt, lịch sử thay đổi | — |
| 1 | Giới thiệu | Mục đích, phạm vi chức năng, đối tượng đọc, quy ước (phải/nên), tài liệu tham chiếu (BRD, FRD) | 29148: SRS mục 1, 2 |
| 2 | Tổng quan hệ thống | Sơ đồ ngữ cảnh, danh sách module, danh sách chức năng có mã | 29148: Tổng quan sản phẩm |
| 3 | Người dùng và phân quyền | Nhóm người dùng, ma trận vai trò – chức năng – quyền | BABOK 10.39 Roles and Permissions Matrix |
| 4 | Đặc tả chức năng | Mỗi chức năng một mục con theo khung chuẩn (xem phần sau) | 29148: SRS 3.1; BABOK 10.47 Use Cases |
| 5 | Quy tắc nghiệp vụ | Danh mục quy tắc có mã, dùng chung cho nhiều chức năng | BABOK 10.9 Business Rules Analysis |
| 6 | Dữ liệu | Từ điển dữ liệu, danh mục dùng chung, vòng đời trạng thái của đối tượng | BABOK 10.12 Data Dictionary, 10.44 State Modelling |
| 7 | Giao tiếp hệ thống | Các API, tệp trao đổi, tần suất, định dạng, xử lý lỗi kết nối | BABOK 10.24 Interface Analysis; 29148: SRS 3.4 |
| 8 | Báo cáo, thông báo | Mẫu báo cáo, mẫu email/SMS/thông báo đẩy | — |
| 9 | Yêu cầu phi chức năng liên quan | Hiệu năng, bảo mật, nhật ký, lưu trữ của riêng các chức năng trong FSD | 29148: SRS 3.2, 3.7; ISO/IEC 25010 |
| 10 | Phụ lục | Thuật ngữ, danh mục thông báo lỗi, câu hỏi mở, ma trận truy vết | BABOK 10.23 Glossary; 5.1 Trace Requirements |

> [!TIP]
> Mục 5 và mục 6 là chỗ người mới hay bỏ qua. Khi quy tắc nằm rải rác trong từng chức năng, một quy tắc đổi là phải sửa mười chỗ. Gom quy tắc và danh mục thông báo về một nơi, các chức năng chỉ ghi mã tham chiếu.

## Khung đặc tả cho một chức năng

Mỗi chức năng trong mục 4 nên có cùng một khung. Cùng khung thì người đọc biết thông tin nằm ở đâu, và bạn khó bỏ sót.

| Phần | Nội dung |
|---|---|
| 4.x.1 Thông tin chung | Mã, tên, mô tả ngắn, mức ưu tiên, nguồn yêu cầu (mã BRD/FRD) |
| 4.x.2 Người dùng, điều kiện | Ai được dùng; tiền điều kiện; điều kiện kích hoạt; kết quả khi thành công |
| 4.x.3 Luồng xử lý | Luồng chính đánh số bước; luồng thay thế; luồng lỗi. Có thể kèm sơ đồ hoạt động |
| 4.x.4 Quy tắc áp dụng | Danh sách mã quy tắc từ mục 5 |
| 4.x.5 Đặc tả màn hình | Hình wireframe + bảng đặc tả từng trường + bảng đặc tả nút |
| 4.x.6 Thông báo | Mã thông báo, nội dung, khi nào hiển thị |
| 4.x.7 Dữ liệu, trạng thái | Dữ liệu được tạo/sửa; trạng thái đối tượng thay đổi thế nào |
| 4.x.8 Giao tiếp hệ thống | API nào được gọi, khi nào, xử lý khi lỗi hoặc hết thời gian chờ |
| 4.x.9 Ghi chú, câu hỏi mở | Điều chưa chốt, giả định |

## Ví dụ: chức năng chuyển tiền liên ngân hàng

> [!NOTE]
> Các con số (hạn mức, độ dài, thời gian chờ) trong ví dụ là **giả định để minh họa**. Khi viết thật, lấy từ chính sách của ngân hàng và văn bản pháp luật đang có hiệu lực.

### 4.3.1 Thông tin chung

| Mục | Nội dung |
|---|---|
| Mã | FN-TRF-02 |
| Tên | Chuyển tiền nhanh liên ngân hàng tới số tài khoản |
| Mô tả | Khách chuyển tiền từ tài khoản thanh toán của mình tới tài khoản tại ngân hàng khác, nhận kết quả ngay |
| Ưu tiên | Bắt buộc (Must) |
| Nguồn | BR-04, FR-TRF-02 |

### 4.3.2 Người dùng và điều kiện

- **Người dùng**: Khách hàng cá nhân đã đăng nhập Mobile Banking.
- **Tiền điều kiện**: Khách có ít nhất một tài khoản thanh toán ở trạng thái Hoạt động.
- **Kích hoạt**: Khách chọn **Chuyển tiền → Đến ngân hàng khác**.
- **Kết quả thành công**: Tài khoản khách bị trừ tiền và phí; giao dịch ở trạng thái Thành công; khách nhận thông báo biến động số dư.

### 4.3.3 Luồng xử lý

**Luồng chính**

1. Hệ thống hiển thị màn hình SCR-TRF-02-01, mặc định chọn tài khoản nguồn có số dư lớn nhất.
2. Khách chọn ngân hàng nhận và nhập số tài khoản nhận.
3. Hệ thống truy vấn tên người nhận từ hệ thống thanh toán liên ngân hàng và hiển thị tên (BRU-TRF-03).
4. Khách nhập số tiền và nội dung chuyển khoản, bấm **Tiếp tục**.
5. Hệ thống kiểm tra số tiền theo BRU-TRF-01, BRU-TRF-02 và hiển thị màn hình xác nhận SCR-TRF-02-02 kèm phí.
6. Khách bấm **Xác nhận**; hệ thống yêu cầu xác thực theo BRU-TRF-04.
7. Khách xác thực thành công; hệ thống gửi lệnh chuyển tiền và hiển thị kết quả SCR-TRF-02-03.

**Luồng thay thế**

- 2a. Khách chọn người nhận từ danh bạ đã lưu: hệ thống điền sẵn ngân hàng và số tài khoản, tiếp tục bước 3.

**Luồng lỗi**

- 3a. Không tìm thấy tài khoản nhận: hiển thị MSG-TRF-05, giữ khách ở bước 2.
- 5a. Số tiền vượt hạn mức còn lại trong ngày: hiển thị MSG-TRF-07, giữ khách ở bước 4.
- 7a. Hết thời gian chờ phản hồi 60 giây: giao dịch chuyển sang trạng thái **Chờ đối soát**, hiển thị MSG-TRF-09.

```mermaid
flowchart TD
  A([Chọn chuyển liên ngân hàng]) --> B[Nhập ngân hàng, số TK nhận]
  B --> C{Tìm thấy<br/>người nhận?}
  C -- Không --> M5[MSG-TRF-05] --> B
  C -- Có --> D[Nhập số tiền, nội dung]
  D --> E{Trong hạn mức?}
  E -- Không --> M7[MSG-TRF-07] --> D
  E -- Có --> F[Xác nhận và xác thực]
  F --> G{Phản hồi trong 60s?}
  G -- Có --> H([Hiển thị kết quả])
  G -- Không --> I([Chờ đối soát, MSG-TRF-09])
```

### 4.3.4 Quy tắc áp dụng

| Mã | Quy tắc |
|---|---|
| BRU-TRF-01 | Số tiền tối thiểu mỗi giao dịch là 10.000 VND |
| BRU-TRF-02 | Tổng tiền chuyển trong ngày không vượt hạn mức ngày khách đã đăng ký |
| BRU-TRF-03 | Chỉ cho đi tiếp khi đã truy vấn được tên người nhận |
| BRU-TRF-04 | Phương thức xác thực theo giá trị giao dịch, theo quy định hiện hành của NHNN về xác thực giao dịch trực tuyến (ví dụ: sinh trắc học khi vượt ngưỡng quy định) |

### 4.3.5 Đặc tả màn hình SCR-TRF-02-01

Bảng đặc tả trường là phần quan trọng nhất của FSD. BABOK gọi tập hợp định nghĩa các phần tử dữ liệu là **từ điển dữ liệu** (data dictionary) [[BABOK]].

| # | Tên trường | Loại điều khiển | Kiểu, độ dài | Bắt buộc | Mặc định | Kiểm tra / quy tắc | Nguồn dữ liệu |
|---|---|---|---|---|---|---|---|
| 1 | Tài khoản nguồn | Danh sách chọn | — | Có | TK có số dư lớn nhất | Chỉ hiện TK thanh toán đang Hoạt động | Core banking |
| 2 | Số dư khả dụng | Chữ chỉ đọc | Số, định dạng 1.000.000 | — | — | Cập nhật khi đổi tài khoản nguồn | Core banking |
| 3 | Ngân hàng nhận | Danh sách chọn có tìm kiếm | — | Có | Trống | — | Danh mục ngân hàng |
| 4 | Số tài khoản nhận | Ô nhập | Chỉ chữ số | Có | Trống | Độ dài theo quy tắc của ngân hàng nhận; truy vấn tên khi rời ô | Người dùng nhập |
| 5 | Tên người nhận | Chữ chỉ đọc | Chữ in hoa | — | — | Lấy từ kết quả truy vấn | Hệ thống thanh toán |
| 6 | Số tiền | Ô nhập số | Số nguyên, VND | Có | Trống | BRU-TRF-01, 02; tự thêm dấu phân cách hàng nghìn | Người dùng nhập |
| 7 | Nội dung | Ô nhập | Chữ, tối đa 100 ký tự (giả định) | Có | "[Họ tên khách] chuyen tien" | Bỏ dấu tiếng Việt khi gửi đi | Người dùng nhập |
| 8 | Lưu người nhận | Ô tích | — | Không | Không tích | — | — |

| Nút | Trạng thái | Hành động |
|---|---|---|
| Tiếp tục | Chỉ bật khi trường 1, 3, 4, 6, 7 hợp lệ và đã có tên người nhận | Sang bước 5 của luồng chính |
| Quay lại | Luôn bật | Về màn hình Chuyển tiền, không lưu dữ liệu đã nhập |

### 4.3.6 Thông báo

| Mã | Nội dung | Khi nào |
|---|---|---|
| MSG-TRF-05 | Không tìm thấy tài khoản nhận. Vui lòng kiểm tra lại số tài khoản và ngân hàng. | Bước 3a |
| MSG-TRF-06 | Số dư khả dụng không đủ ({số dư khả dụng} VND). | Bước 5, khi số tiền lớn hơn số dư |
| MSG-TRF-07 | Số tiền vượt hạn mức còn lại trong ngày ({hạn mức còn lại} VND). | Bước 5a |
| MSG-TRF-08 | Số tiền tối thiểu cho mỗi lần chuyển là 10.000 VND. | Bước 5, khi vi phạm BRU-TRF-01 |
| MSG-TRF-09 | Giao dịch đang được xử lý. Ngân hàng sẽ thông báo kết quả qua SMS. | Bước 7a |

Viết thông báo bằng ngôn ngữ của người dùng, nói rõ **chuyện gì xảy ra** và **họ nên làm gì tiếp**. Biến trong ngoặc nhọn `{}` cho lập trình viên biết chỗ nào thay bằng dữ liệu thật.

### 4.3.7 Trạng thái giao dịch

Mô hình trạng thái (state model) cho biết một đối tượng đi qua những trạng thái nào và sự kiện nào làm nó đổi trạng thái [[BABOK]]. Đây là phần kiểm thử viên rất cần để viết ca kiểm thử.

```mermaid
stateDiagram-v2
  state "Khởi tạo" as KhoiTao
  state "Chờ xác thực" as ChoXacThuc
  state "Đang xử lý" as DangXuLy
  state "Chờ đối soát" as ChoDoiSoat
  state "Thành công" as ThanhCong
  state "Thất bại" as ThatBai
  state "Đã hủy" as Huy
  [*] --> KhoiTao: Khách bấm Xác nhận
  KhoiTao --> ChoXacThuc: Gửi yêu cầu xác thực
  ChoXacThuc --> Huy: Khách hủy hoặc quá 3 phút
  ChoXacThuc --> DangXuLy: Xác thực đúng
  DangXuLy --> ThanhCong: Nhận phản hồi thành công
  DangXuLy --> ThatBai: Nhận phản hồi lỗi
  DangXuLy --> ChoDoiSoat: Quá 60 giây
  ChoDoiSoat --> ThanhCong: Đối soát khớp
  ChoDoiSoat --> ThatBai: Đối soát không khớp, hoàn tiền
  ThanhCong --> [*]
  ThatBai --> [*]
  Huy --> [*]
```

### Ma trận phân quyền (mục 3)

| Chức năng | Khách cá nhân | Giao dịch viên | Kiểm soát viên | Quản trị hệ thống |
|---|---|---|---|---|
| FN-TRF-02 Chuyển liên ngân hàng | Thực hiện | — | — | — |
| Tra cứu giao dịch của khách | Xem của mình | Xem | Xem | — |
| Xử lý giao dịch Chờ đối soát | — | — | Duyệt | — |
| Cấu hình hạn mức mặc định | — | — | — | Sửa (cần duyệt 2 người) |

## Danh sách kiểm tra trước khi gửi duyệt

- [ ] Mọi chức năng đều có mã và truy vết được về BRD/FRD.
- [ ] Mỗi chức năng có đủ luồng chính, luồng thay thế, luồng lỗi.
- [ ] Mọi trường trên màn hình có kiểu dữ liệu, bắt buộc hay không, quy tắc kiểm tra.
- [ ] Mọi nút có điều kiện bật/tắt và hành động.
- [ ] Mọi thông báo lỗi có mã, nội dung và thời điểm hiển thị.
- [ ] Quy tắc nghiệp vụ nằm ở danh mục chung, chức năng chỉ tham chiếu mã.
- [ ] Có mô hình trạng thái cho đối tượng chính.
- [ ] Mọi API được gọi có ghi rõ xử lý khi lỗi và khi hết thời gian chờ.
- [ ] Từng yêu cầu qua được các đặc tính của ISO/IEC/IEEE 29148 (rõ ràng, đơn nhất, kiểm chứng được…).
- [ ] Không còn câu hỏi mở nào chưa có người chịu trách nhiệm và hạn trả lời.

## Bài tập

- [ ] Viết đủ 9 phần đặc tả cho chức năng **Chuyển tiền trong cùng ngân hàng**.
- [ ] Viết đặc tả màn hình và mô hình trạng thái cho chức năng **Cấp phát vật tư cho khoa** (HIS).
- [ ] Đổi FSD với bạn học, dùng danh sách kiểm tra ở trên để chấm chéo.

## Nguồn tham khảo

- ISO/IEC/IEEE 29148:2018, mục 8.5 và 9.6 (nội dung SRS).
- IIBA, *BABOK Guide v3*, kỹ thuật 10.9 (Business Rules Analysis), 10.12 (Data Dictionary), 10.23 (Glossary), 10.24 (Interface Analysis), 10.39 (Roles and Permissions Matrix), 10.44 (State Modelling), 10.47 (Use Cases and Scenarios); task 5.1 (Trace Requirements).
