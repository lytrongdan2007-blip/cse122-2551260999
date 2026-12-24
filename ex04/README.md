# Bài tập 04: Đà Nẵng – Thành phố đáng sống

## Giới thiệu

Trang bài viết giới thiệu thành phố Đà Nẵng và Cầu Rồng, luyện bố cục
bài báo bằng thẻ ngữ nghĩa, chữ cái đầu đoạn lớn (drop cap) và hiệu ứng
hover trên ảnh.

## Đặc tả giao diện

- Khung bài viết rộng tối đa 820px, căn giữa bằng Flexbox, nền trắng,
  bo góc 10px, bóng đổ nhẹ, phông Times New Roman
- Tiêu đề `h1` màu xanh `#1565C0`, in hoa, căn giữa; dòng phụ
  "Thành phố đáng sống" nằm trong `span` hiển thị dạng block
- Ảnh Cầu Rồng bọc trong `figure` kèm `figcaption` chú thích, cao tối
  đa 280px với `object-fit: cover`, hover phóng nhẹ `scale(1.02)`
- Tiêu đề phụ `h2` nền xanh, chữ trắng, căn phải; đoạn văn căn đều
  hai bên, chữ cái đầu mỗi đoạn phóng lớn màu đỏ `#C62828`

## Responsive và giao diện tối

- Màn hình từ 700px trở xuống: giảm đệm trang, tiêu đề nhỏ lại còn 21px
- Hỗ trợ `prefers-color-scheme: dark`: nền và khung chuyển tối, chữ
  chuyển sáng, vẫn giữ tông xanh chủ đạo
- Tôn trọng `prefers-reduced-motion`: tắt hiệu ứng phóng ảnh khi hover

## Cấu trúc thư mục

```text
ex04/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── danang.jpg
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `ex04/index.html` bằng trình duyệt. Trong Visual Studio
Code có thể dùng Live Server, không cần cài đặt máy chủ riêng.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, `article`, `header`, `figure`,
  `figcaption`)
- CSS3 (CSS variables, Flexbox, `::first-letter`, media query,
  dark mode)

## Ảnh mô tả bài 04

<img src="images/screenshot.png" alt="Ảnh mô tả bài 04" width="750" loading="lazy">

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
