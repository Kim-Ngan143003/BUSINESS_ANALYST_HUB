---
id: th-06
title: SQL cho BA qua dữ liệu giao dịch ngân hàng
type: thuc-hanh
stage: 1
order: 6
topic: Dữ liệu cho BA
level: Cơ bản
duration: 90 phút
tools: [SQL]
sources: [W3S, ISO]
tags: [SQL, SELECT, JOIN, GROUP BY, CASE, kiểm tra dữ liệu]
summary: Dựng một cơ sở dữ liệu ngân hàng nhỏ, rồi viết các câu SQL BA hay dùng để tự kiểm tra số liệu, trả lời câu hỏi nghiệp vụ và chuẩn bị dữ liệu cho UAT.
---

## Bạn sẽ làm gì?

Chạy một bộ dữ liệu mẫu gồm khách hàng, tài khoản và giao dịch, rồi viết 10 câu truy vấn để trả lời câu hỏi nghiệp vụ. Phần cú pháp cơ bản bạn có thể ôn lại trên W3Schools SQL Tutorial (có trình chạy thử "Try it Yourself") [[W3S]].

SQL là ngôn ngữ được chuẩn hóa trong bộ tiêu chuẩn ISO/IEC 9075 [[ISO]]. Mỗi hệ quản trị (SQL Server, Oracle, MySQL, PostgreSQL, SQLite) có thêm cú pháp riêng; các câu trong bài này chạy được trên SQLite và đa số hệ khác.

## Vì sao BA cần SQL?

- Tự kiểm tra số liệu thay vì chờ đội dữ liệu.
- Tìm hiểu hiện trạng: bao nhiêu khách, bao nhiêu giao dịch lỗi, phân bố theo kênh.
- Chuẩn bị và kiểm tra dữ liệu cho UAT.
- Viết yêu cầu báo cáo rõ hơn vì hiểu dữ liệu nằm ở bảng nào.

## Bước 1. Chọn chỗ chạy SQL

Chọn một trong các cách:

- **DB Browser for SQLite** (cài trên máy, miễn phí).
- Trình chạy SQL trực tuyến hỗ trợ SQLite (ví dụ sqliteonline.com hoặc DB Fiddle chọn SQLite).
- Nếu đã có SQL Server, MySQL hoặc BigQuery thì dùng luôn; chỉnh nhẹ kiểu dữ liệu ngày tháng nếu báo lỗi.

## Bước 2. Tạo dữ liệu mẫu

Dán và chạy toàn bộ đoạn dưới:

```sql
CREATE TABLE khach_hang (
  cif        TEXT PRIMARY KEY,
  ho_ten     TEXT NOT NULL,
  ngay_sinh  DATE,
  tinh       TEXT,
  kenh_mo    TEXT,          -- 'QUAY' hoặc 'EKYC'
  ngay_mo    DATE
);
CREATE TABLE tai_khoan (
  so_tk      TEXT PRIMARY KEY,
  cif        TEXT REFERENCES khach_hang(cif),
  loai       TEXT,          -- 'THANH_TOAN' hoặc 'TIET_KIEM'
  so_du      NUMERIC,
  trang_thai TEXT           -- 'HOAT_DONG', 'KHOA'
);
CREATE TABLE giao_dich (
  ma_gd      INTEGER PRIMARY KEY,
  so_tk      TEXT REFERENCES tai_khoan(so_tk),
  ngay_gd    DATE,
  loai_gd    TEXT,          -- 'CHUYEN_DI', 'NHAN_VE', 'THANH_TOAN_QR'
  so_tien    NUMERIC,
  kenh       TEXT,          -- 'APP', 'QUAY'
  ket_qua    TEXT           -- 'THANH_CONG', 'THAT_BAI'
);

INSERT INTO khach_hang VALUES
('C001','Nguyễn Văn An','1990-03-12','TP.HCM','QUAY','2024-05-02'),
('C002','Trần Thị Bình','1998-07-25','Hà Nội','EKYC','2026-01-15'),
('C003','Lê Minh Châu','1985-11-03','TP.HCM','EKYC','2026-02-20'),
('C004','Phạm Thu Dung','2001-01-30','Đà Nẵng','EKYC','2026-03-08'),
('C005','Hoàng Gia Huy','1979-09-09','TP.HCM','QUAY','2023-10-11');

INSERT INTO tai_khoan VALUES
('1001','C001','THANH_TOAN',15200000,'HOAT_DONG'),
('1002','C002','THANH_TOAN',820000,'HOAT_DONG'),
('1003','C003','THANH_TOAN',45000000,'HOAT_DONG'),
('1004','C004','THANH_TOAN',0,'KHOA'),
('1005','C005','THANH_TOAN',3100000,'HOAT_DONG'),
('2001','C001','TIET_KIEM',100000000,'HOAT_DONG');

INSERT INTO giao_dich VALUES
(1,'1001','2026-03-01','CHUYEN_DI',2000000,'APP','THANH_CONG'),
(2,'1001','2026-03-01','THANH_TOAN_QR',150000,'APP','THANH_CONG'),
(3,'1002','2026-03-02','NHAN_VE',1000000,'APP','THANH_CONG'),
(4,'1003','2026-03-02','CHUYEN_DI',12000000,'APP','THANH_CONG'),
(5,'1003','2026-03-03','CHUYEN_DI',9500000,'APP','THAT_BAI'),
(6,'1005','2026-03-03','CHUYEN_DI',500000,'QUAY','THANH_CONG'),
(7,'1002','2026-03-04','THANH_TOAN_QR',85000,'APP','THANH_CONG'),
(8,'1003','2026-03-02','CHUYEN_DI',11000000,'APP','THANH_CONG'),
(9,'1001','2026-03-05','CHUYEN_DI',300000,'APP','THAT_BAI'),
(10,'1005','2026-03-05','NHAN_VE',2500000,'QUAY','THANH_CONG');
```

## Bước 3. Mười câu hỏi nghiệp vụ

Tự viết câu SQL trước, rồi mới mở đáp án.

**Câu 1.** Liệt kê khách mở tài khoản qua eKYC, mới nhất lên trước.

```sql
SELECT cif, ho_ten, ngay_mo
FROM khach_hang
WHERE kenh_mo = 'EKYC'
ORDER BY ngay_mo DESC;
```

**Câu 2.** Đếm số khách theo kênh mở.

```sql
SELECT kenh_mo, COUNT(*) AS so_khach
FROM khach_hang
GROUP BY kenh_mo;
```

**Câu 3.** Tổng số dư tài khoản thanh toán đang hoạt động.

```sql
SELECT SUM(so_du) AS tong_so_du
FROM tai_khoan
WHERE loai = 'THANH_TOAN' AND trang_thai = 'HOAT_DONG';
```

**Câu 4.** Ghép tên khách vào từng giao dịch (JOIN 3 bảng).

```sql
SELECT g.ma_gd, k.ho_ten, g.ngay_gd, g.loai_gd, g.so_tien, g.ket_qua
FROM giao_dich g
JOIN tai_khoan t ON t.so_tk = g.so_tk
JOIN khach_hang k ON k.cif = t.cif
ORDER BY g.ngay_gd;
```

**Câu 5.** Tỷ lệ giao dịch thất bại theo kênh.

```sql
SELECT kenh,
       COUNT(*) AS tong,
       SUM(CASE WHEN ket_qua = 'THAT_BAI' THEN 1 ELSE 0 END) AS that_bai,
       ROUND(100.0 * SUM(CASE WHEN ket_qua = 'THAT_BAI' THEN 1 ELSE 0 END) / COUNT(*), 1) AS ty_le_pct
FROM giao_dich
GROUP BY kenh;
```

**Câu 6.** Giao dịch chuyển đi thành công từ 10 triệu trở lên (nhóm phải xác thực sinh trắc học).

```sql
SELECT ma_gd, so_tk, ngay_gd, so_tien
FROM giao_dich
WHERE loai_gd = 'CHUYEN_DI' AND ket_qua = 'THANH_CONG' AND so_tien >= 10000000;
```

**Câu 7.** Tài khoản có tổng tiền chuyển đi thành công trong một ngày vượt 20 triệu.

```sql
SELECT so_tk, ngay_gd, SUM(so_tien) AS tong_ngay
FROM giao_dich
WHERE loai_gd = 'CHUYEN_DI' AND ket_qua = 'THANH_CONG'
GROUP BY so_tk, ngay_gd
HAVING SUM(so_tien) > 20000000;
```

**Câu 8.** Khách **chưa** có giao dịch nào (LEFT JOIN).

```sql
SELECT k.cif, k.ho_ten
FROM khach_hang k
LEFT JOIN tai_khoan t ON t.cif = k.cif
LEFT JOIN giao_dich g ON g.so_tk = t.so_tk
GROUP BY k.cif, k.ho_ten
HAVING COUNT(g.ma_gd) = 0;
```

**Câu 9.** Xếp nhóm khách theo tuổi (tính tại 01/01/2027).

```sql
SELECT ho_ten,
       CASE
         WHEN ngay_sinh > '2001-01-01' THEN 'Dưới 26'
         WHEN ngay_sinh > '1987-01-01' THEN '26-40'
         ELSE 'Trên 40'
       END AS nhom_tuoi
FROM khach_hang;
```

**Câu 10.** Kiểm tra chất lượng dữ liệu: tài khoản bị khóa nhưng vẫn có giao dịch thành công.

```sql
SELECT t.so_tk, g.ma_gd, g.ngay_gd
FROM tai_khoan t
JOIN giao_dich g ON g.so_tk = t.so_tk
WHERE t.trang_thai = 'KHOA' AND g.ket_qua = 'THANH_CONG';
```

> [!TIP]
> Câu 10 trả về rỗng là **tốt**. Những câu kiểm tra kiểu này rất hữu ích khi UAT: viết sẵn, chạy sau mỗi đợt kiểm thử để phát hiện dữ liệu sai quy tắc nghiệp vụ.

> [!NOTE]
> Câu 7 dùng ngưỡng "trên 20 triệu" cho dễ minh họa. Khi viết yêu cầu thật, quy tắc tính hạn mức (tính giao dịch thất bại không, tính theo giờ nào, gồm loại giao dịch nào) phải lấy đúng từ văn bản quy định và chính sách nội bộ.

## Bài tập

- [ ] Viết câu SQL: số giao dịch và tổng tiền theo **loại giao dịch**, sắp giảm dần theo tổng tiền.
- [ ] Viết câu SQL: khách nào có **nhiều hơn một** tài khoản?
- [ ] Viết câu SQL: số khách mở qua eKYC theo **tháng** (gợi ý: `strftime('%Y-%m', ngay_mo)` trên SQLite).
- [ ] Làm hết phần bài tập SQL trên W3Schools đến mục JOIN.

## Nguồn tham khảo

- W3Schools, *SQL Tutorial*, w3schools.com/sql (SELECT, WHERE, GROUP BY, HAVING, JOIN, CASE).
- ISO/IEC 9075, *Information technology — Database languages — SQL*.
- SQLite, *SQL As Understood By SQLite* và tài liệu hàm ngày giờ, sqlite.org/lang.html.
