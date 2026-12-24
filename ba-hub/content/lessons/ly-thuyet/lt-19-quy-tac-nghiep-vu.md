---
id: lt-19
title: "Phân tích quy tắc nghiệp vụ và bảng quyết định"
type: ly-thuyet
stage: 2
order: 3
topic: Viết yêu cầu
level: Trung cấp
duration: 60 phút
tools: [Excel]
sources: [BABOK, OMG]
tags: [business rule, quy tắc nghiệp vụ, decision table, bảng quyết định, DMN, cây quyết định]
summary: Phân biệt quy tắc định nghĩa và quy tắc hành vi theo BABOK, cách viết quy tắc tách khỏi quy trình, và dùng bảng quyết định để mô tả các tổ hợp điều kiện phức tạp mà không bỏ sót trường hợp.
---

## Mục tiêu bài học

- Nhận ra quy tắc nghiệp vụ trong lời kể của người dùng.
- Phân biệt quy tắc định nghĩa và quy tắc hành vi.
- Viết quy tắc ngắn, độc lập, có nguồn.
- Lập bảng quyết định đầy đủ, không sót tổ hợp.

## Quy tắc nghiệp vụ là gì?

Quy tắc nghiệp vụ (business rule) là điều kiện, giới hạn hay cách tính **do tổ chức hoặc pháp luật đặt ra**, không phụ thuộc vào phần mềm nào. BABOK mô tả việc phân tích chúng ở kỹ thuật 10.9 *Business Rules Analysis* [[BABOK]].

Một dấu hiệu dễ nhận: khi người dùng nói "trường hợp này thì phải…", "không được…", "tối đa…", "được tính bằng…" là đang nói quy tắc.

## Hai loại quy tắc

BABOK chia quy tắc nghiệp vụ thành hai loại [[BABOK]]:

| Loại | Bản chất | Ví dụ |
|---|---|---|
| **Quy tắc định nghĩa** (definitional) | Định nghĩa, phân loại, cách tính; luôn đúng theo định nghĩa, không thể "vi phạm" | Khách hàng ưu tiên là khách có số dư bình quân 3 tháng từ 500 triệu đồng trở lên. Phí chuyển tiền = mức phí theo biểu phí hiện hành của hạng khách |
| **Quy tắc hành vi** (behavioural) | Điều người hay tổ chức được làm, phải làm, không được làm; **có thể bị vi phạm** nên cần cơ chế kiểm soát | Không cho giải ngân khi hồ sơ vay chưa đủ chữ ký phê duyệt. Giao dịch viên không được tự duyệt giao dịch do chính mình nhập |

Với quy tắc hành vi, BA cần hỏi thêm: **khi bị vi phạm thì sao?** Hệ thống chặn hẳn, cảnh báo nhưng cho đi tiếp, hay cho đi tiếp và ghi nhật ký để hậu kiểm?

## Cách viết quy tắc

1. **Mỗi quy tắc một câu, một ý**, có mã riêng.
2. **Tách khỏi quy trình**: quy tắc không nói "bước 3 thì kiểm tra…", mà nói điều luôn đúng. Quy trình chỉ tham chiếu mã quy tắc.
3. **Dùng thuật ngữ đã định nghĩa** trong bảng thuật ngữ ("khách hàng ưu tiên", "số dư khả dụng").
4. **Ghi nguồn**: văn bản pháp luật, chính sách nội bộ, quyết định của ai.
5. **Ghi người sở hữu**: ai có quyền đổi quy tắc này.

| Mã | Quy tắc | Loại | Nguồn | Chủ sở hữu | Khi vi phạm |
|---|---|---|---|---|---|
| BRU-LN-01 | Khách vay tiêu dùng phải đủ 18 tuổi tại ngày nộp hồ sơ | Hành vi | Chính sách tín dụng bán lẻ | Khối Rủi ro | Chặn, không cho nộp hồ sơ |
| BRU-LN-02 | Tỷ lệ nợ trên thu nhập (DTI) = tổng tiền trả nợ hằng tháng / thu nhập hằng tháng | Định nghĩa | Chính sách tín dụng bán lẻ | Khối Rủi ro | — |
| BRU-LN-03 | Người nhập hồ sơ không được là người phê duyệt hồ sơ đó | Hành vi | Quy chế kiểm soát nội bộ | Kiểm soát nội bộ | Chặn |

> [!TIP]
> Gom quy tắc vào **một danh mục chung** (một trang Confluence hoặc một mục trong FSD). Quy tắc đổi thì chỉ sửa một chỗ, và đội kỹ thuật có thể cân nhắc cho cấu hình thay vì viết cứng vào code.

## Bảng quyết định

Khi một kết quả phụ thuộc vào nhiều điều kiện cùng lúc, viết thành câu văn sẽ rất dễ sót tổ hợp. **Bảng quyết định** (decision table) liệt kê điều kiện ở cột trái, mỗi dòng là một tổ hợp và kết quả tương ứng. BABOK mô tả bảng quyết định và cây quyết định ở kỹ thuật 10.17 *Decision Modelling* [[BABOK]]. OMG có chuẩn **DMN** (Decision Model and Notation) để mô hình hóa quyết định, trong đó bảng quyết định là thành phần trung tâm [[OMG]].

### Ví dụ: cấp phê duyệt khoản vay tiêu dùng (giả định)

Điều kiện: số tiền vay, có tài sản bảo đảm hay không, điểm tín dụng nội bộ.

| # | Số tiền vay | Có TSBĐ | Điểm tín dụng | → Cấp phê duyệt |
|---|---|---|---|---|
| 1 | ≤ 100 triệu | — (bất kỳ) | ≥ 700 | Tự động |
| 2 | ≤ 100 triệu | — | 500–699 | Trưởng phòng chi nhánh |
| 3 | ≤ 100 triệu | — | < 500 | Từ chối |
| 4 | > 100 triệu đến 1 tỷ | Có | ≥ 500 | Giám đốc chi nhánh |
| 5 | > 100 triệu đến 1 tỷ | Không | ≥ 700 | Giám đốc chi nhánh |
| 6 | > 100 triệu đến 1 tỷ | Không | < 700 | Hội sở thẩm định |
| 7 | > 100 triệu đến 1 tỷ | Có | < 500 | Từ chối |
| 8 | > 1 tỷ | — | — | Hội sở thẩm định |

### Kiểm tra bảng có đủ và không chồng chéo

- **Đủ**: mọi tổ hợp có thể xảy ra đều rơi vào ít nhất một dòng. Cách kiểm: nhân số giá trị của từng điều kiện để biết có bao nhiêu tổ hợp, rồi đánh dấu từng tổ hợp vào dòng tương ứng.
- **Không chồng chéo**: một tổ hợp không rơi vào hai dòng cho hai kết quả khác nhau. Trong DMN, quy ước dòng nào thắng khi trùng gọi là *hit policy*; cách an toàn nhất cho người mới là mỗi tổ hợp chỉ khớp **đúng một dòng** [[OMG]].

> [!WARNING]
> Ở ví dụ trên, thử tổ hợp "500 triệu, có TSBĐ, điểm 600": dòng 4 khớp. Thử "500 triệu, không TSBĐ, điểm 650": dòng 6 khớp. Hãy tự thử thêm các ranh giới như đúng 100 triệu, đúng 700 điểm. Phần lớn lỗi nằm ở các giá trị biên.

### Cây quyết định

Cùng logic trên có thể vẽ thành cây, dễ trình bày cho lãnh đạo:

```mermaid
flowchart TD
  A{Số tiền vay?} -- "≤ 100 triệu" --> B{Điểm tín dụng?}
  B -- "≥ 700" --> R1([Tự động])
  B -- "500–699" --> R2([Trưởng phòng CN])
  B -- "< 500" --> R3([Từ chối])
  A -- "> 1 tỷ" --> R8([Hội sở thẩm định])
  A -- "> 100 triệu đến 1 tỷ" --> C{Có TSBĐ?}
  C -- Có --> D{Điểm ≥ 500?}
  D -- Có --> R4([Giám đốc CN])
  D -- Không --> R7([Từ chối])
  C -- Không --> E{Điểm ≥ 700?}
  E -- Có --> R5([Giám đốc CN])
  E -- Không --> R6([Hội sở thẩm định])
```

## Quy tắc và kiểm thử

Mỗi dòng của bảng quyết định là **ít nhất một ca kiểm thử**, cộng thêm các ca ở giá trị biên. Gửi bảng này cho đội kiểm thử sớm sẽ tiết kiệm rất nhiều thời gian viết kịch bản.

## Bài tập

- [ ] Đọc lại một quy trình bạn từng làm (ví dụ cấp phát vật tư), tách ra ít nhất 8 quy tắc, xếp loại và ghi nguồn.
- [ ] Lập bảng quyết định cho **phí chuyển tiền** theo 3 điều kiện: kênh (app/quầy), hạng khách (thường/ưu tiên), cùng hay khác ngân hàng. Kiểm tra đủ 8 tổ hợp.
- [ ] Vẽ cây quyết định tương ứng.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, kỹ thuật 10.9 (Business Rules Analysis), 10.17 (Decision Modelling).
- Object Management Group, *Decision Model and Notation (DMN)*, omg.org/dmn.
