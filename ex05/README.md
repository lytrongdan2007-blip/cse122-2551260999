# Bài tập 05: Công ty Hoa tươi Nhân Ái

## Giới thiệu

Trang giới thiệu Công ty Hoa tươi Nhân Ái, luyện bố cục hai cột bằng
CSS Grid, danh sách có dấu đầu dòng (square/circle) và responsive.

## Đặc tả giao diện

- Khung trang rộng tối đa 780px, căn giữa bằng Flexbox, nền trắng,
  viền hồng `#f48fb1`, bo góc 8px, phông Times New Roman
- Tiêu đề `h1` màu hồng đậm `#C2185B`, cỡ 26px, căn giữa
- Bố cục Grid hai cột: cột ảnh 220px và cột nội dung, khoảng cách 24px;
  ảnh co theo cột và giữ tỉ lệ gốc (`height: auto`)
- Hai mục Giới thiệu và Liên hệ nền hồng `#FFC0CB`; danh sách giới
  thiệu dùng dấu vuông, danh sách liên hệ dùng dấu tròn
- Số điện thoại là liên kết `tel:` bấm gọi được, có viền focus rõ
  khi điều hướng bằng bàn phím

## Responsive và giao diện tối

- Màn hình từ 700px trở xuống: bố cục chuyển thành một cột, ảnh nằm
  trên nội dung, chiều cao ảnh tối đa 260px với `object-fit: cover`
- Hỗ trợ `prefers-color-scheme: dark`: nền trang và khung chuyển tối,
  chữ chuyển sáng, vẫn giữ tông hồng chủ đạo

## Cấu trúc thư mục

```text
ex05/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Rose.gif
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `ex05/index.html` bằng trình duyệt. Trong Visual Studio
Code có thể dùng Live Server, không cần cài đặt máy chủ riêng.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, `article`, `section`, liên kết `tel:`)
- CSS3 (CSS variables, Grid, Flexbox, media query, dark mode)

## Ảnh mô tả bài 05

<img src="images/screenshot.png" alt="Ảnh mô tả bài 05" width="750" loading="lazy">

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
