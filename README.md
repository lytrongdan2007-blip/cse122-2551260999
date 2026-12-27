# CSE122 - Bài tập HTML/CSS

Repository chứa các bài tập thực hành HTML/CSS của môn CSE122.

## Tác giả

- Họ tên: Lý Trọng Đàn
- Mã sinh viên: `2551260999`
- GitHub: [@lytrongdan2007-blip](https://github.com/lytrongdan2007-blip)

## Cấu trúc thư mục

```text
cse122-2551260999/
├── ex01/    # Bài 01: Trang thơ "Bốn mùa"
├── ex02/
├── ex03/
├── ...
└── ex30/
```

Mỗi thư mục `exXX/` là một bài tập riêng, thường gồm `index.html`,
thư mục `css/` chứa tệp định dạng và `README.md` mô tả bài tập đó.

## Bài 01: Trang thơ "Bốn mùa"

Trang thơ được xây dựng bằng HTML5 và CSS3 thuần, không dùng thư viện ngoài:

- Khung thơ rộng tối đa 640px, nền `#FFFDE7`, viền `1px solid #9E9E9E`
- Tiêu đề nền `#FFD9E6`, chữ `#D40000`, in đậm và căn giữa
- Khổ 1 và khổ 3 màu xanh `#0033CC`, khổ 2 màu đỏ `#D40000`
- Đường kẻ ngang rộng 55%, màu xanh đồng bộ với màu chữ
- Giao diện responsive, hiển thị tốt trên màn hình điện thoại

Chi tiết xem tại [`ex01/README.md`](ex01/README.md).

## Các bài đã rà soát và bổ sung tài liệu

- [Bài 06: Các món ngon Hà Nội](ex06/README.md) — bảng danh sách món ăn,
  bố cục Grid hai cột, responsive một cột trên điện thoại
- [Bài 07: Khuyến mãi dầu gội Double Rich](ex07/README.md) — trang quảng
  cáo hai cột ngăn bởi đường kẻ dọc, ảnh sản phẩm nổi trong cột
- [Bài 28: Khám phá điểm đến](ex28/README.md) — carousel ảnh scroll-snap
  và tab hành trình điều khiển bằng JavaScript, hỗ trợ bàn phím
- [Bài 05: Công ty Hoa tươi Nhân Ái](ex05/README.md) — bố cục Grid hai
  cột, danh sách square/circle, responsive và giao diện tối
- [Bài 10: Biểu mẫu liên hệ khách hàng](ex10/README.md) — form HTML5
  hai cột, trạng thái focus và `:user-invalid`, giao diện tối
- [Bài 27: Danh lam thắng cảnh](ex27/README.md) — Card, Dialog và
  Accordion, đóng hộp thoại bằng phím Esc hoặc bấm ra ngoài
- [Bài 04: Đà Nẵng – Thành phố đáng sống](ex04/README.md) — bài viết
  drop cap, ảnh `figure` có chú thích, giao diện tối và giảm chuyển động
- [Bài 09: CV Online](ex09/README.md) — CV hai cột Grid, liên kết liên
  hệ bấm được, stylesheet riêng cho in ấn
- [Bài 18: Bông điên điển](ex18/README.md) — bố cục Grid 65/35, hộp
  danh sách món ăn hai cột, giao diện tối
- [Bài 12: In lịch theo ngày](ex12/README.md) — tờ lịch Grid, form
  kiểm tra ngày hợp lệ, giao diện tối và stylesheet in ấn
- [Bài 13: Đồng hồ điện tử](ex13/README.md) — đồng hồ ảnh chữ số cập
  nhật mỗi giây, dấu hai chấm nhấp nháy, giảm chuyển động
- [Bài 14: 6 kỳ quan thiên nhiên Việt Nam](ex14/README.md) — lưới thẻ
  Grid 3 cột dựng bằng JavaScript, hiệu ứng hover, giao diện tối
- [Bài 19: Mũi Né – Huyền bí và quyến rũ](ex19/README.md) — bố cục
  Grid hai cột, ảnh có chú thích, giao diện tối và giảm chuyển động
- [Bài 20: Hiệu ứng ảnh CSS3 và SVG Filter](ex20/README.md) — 13
  hiệu ứng ảnh bằng CSS filter, thanh nút Flexbox, giao diện tối
- [Bài 24: Bảng giá khoá học](ex24/README.md) — ba thẻ gói Grid,
  gói Pro nổi bật, hover nhấc thẻ, giao diện tối

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục bài tập bằng trình duyệt,
hoặc dùng Live Server trong Visual Studio Code. Không cần cài đặt
máy chủ hay thư viện bổ sung.

Ví dụ, để xem Bài 01, mở tệp `ex01/index.html`.

## Công nghệ sử dụng

- HTML5
- CSS3
