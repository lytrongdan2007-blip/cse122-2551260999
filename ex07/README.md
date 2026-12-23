# Bài tập 07: Khuyến mãi dầu gội Double Rich

## Giới thiệu

Trang quảng cáo chương trình khuyến mãi dầu gội Double Rich với dải
tiêu đề, dải khẩu hiệu và nội dung chia hai cột ngăn bởi đường kẻ dọc.
Bài tập luyện bố cục Grid nhiều cột, ảnh nổi (float) trong cột nội dung
và định dạng danh sách.

## Đặc tả giao diện

- Khung trang rộng tối đa 860px, nền trắng, viền `#e0e0e0`, đổ bóng
  `0 12px 30px rgba(0, 0, 0, 0.15)`, nền trang `#f4f4f4`
- Dải tiêu đề chính nền đỏ thương hiệu `#C8102E`, chữ trắng 22px,
  in đậm, căn giữa
- Dải khẩu hiệu "TỎA SÁNG CÙNG DOUBLE RICH" nền hồng nhạt `#FBE3E8`,
  chữ đỏ `#C8102E` 18px, giãn chữ 0.5px
- Thân trang Grid ba cột `1fr 1px 1fr`: hai cột nội dung ngăn bởi
  đường kẻ dọc 1px màu đỏ, đệm trong 20px, khoảng cách cột 20px
- Ảnh sản phẩm `images/DoubleRich.jpg` rộng 130px, nổi ở góc phải
  cột trái (`float: right`), bo góc 4px, tải lười `loading="lazy"`
- Tiêu đề mục `h2` màu đỏ 16px, có ký hiệu "□" đứng trước bằng
  `::before`; nội dung danh sách 14px, căn đều hai bên (justify)
- Thẻ ngữ nghĩa `article`, `header`, `section`; đường kẻ phân cách
  trang trí được đánh dấu `aria-hidden="true"`

## Responsive

- Màn hình từ 700px trở xuống: hai cột xếp dọc thành một cột,
  đường kẻ dọc chuyển thành đường kẻ ngang, ảnh sản phẩm bỏ float
  và căn giữa, tiêu đề giảm còn 19px, khẩu hiệu còn 16px

## Cấu trúc thư mục

```text
ex07/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── DoubleRich.jpg
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `ex07/index.html` bằng trình duyệt. Trong Visual Studio
Code có thể dùng Live Server, không cần cài đặt máy chủ riêng.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa, meta description, favicon)
- CSS3 (CSS variables, Grid, float, media query)

## Ảnh mô tả bài 07

<img src="images/screenshot.png" alt="Ảnh mô tả bài 07" width="750" loading="lazy">

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
