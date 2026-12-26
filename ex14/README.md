# Bài tập 14: 6 kỳ quan thiên nhiên Việt Nam

## Giới thiệu

Trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam dạng lưới thẻ (card).
Danh sách kỳ quan được JavaScript dựng từ dữ liệu gồm tên, mô tả và
ảnh, nên HTML chỉ chứa khung lưới rỗng kèm thông báo `noscript` khi
trình duyệt tắt JavaScript.

## Đặc tả giao diện

- Đầu trang nền xanh lá `#2E7D32`, tiêu đề vàng `#FFEB3B` 30px căn
  giữa; dòng giới thiệu in nghiêng, ngăn bởi đường kẻ xanh
- Lưới Grid 3 cột, khoảng cách 18px; mỗi thẻ nền trắng, bo góc 8px,
  bóng đổ nhẹ, ảnh cao 150px với `object-fit: cover` và viền dưới
  xanh 3px
- Thẻ nhấc lên `translateY(-4px)` và đậm bóng khi hover hoặc khi
  phần tử bên trong nhận focus (`:focus-within`), chuyển động mượt
  bằng `transition` 0.25s
- Tên kỳ quan màu xanh lá 19px, mô tả giãn dòng 1.5

## Responsive và giao diện tối

- Màn hình từ 760px trở xuống: lưới còn 2 cột; từ 520px trở xuống:
  1 cột và tiêu đề nhỏ lại còn 24px
- Tôn trọng `prefers-reduced-motion`: tắt hiệu ứng nhấc thẻ
- Hỗ trợ `prefers-color-scheme: dark`: nền trang và thẻ chuyển tối,
  chữ chuyển sáng, vẫn giữ tông xanh lá chủ đạo

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── screenshot.png
```

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `header`, `main`, `section`)
- CSS3 (CSS variables, Grid, `object-fit`, `transition`, media query,
  dark mode)
- JavaScript (dựng danh sách thẻ kỳ quan từ dữ liệu)

## Ảnh mô tả bài 14
<img src="images/screenshot.png" alt="Ảnh mô tả bài 14" width="750" loading="lazy">

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục bài bằng trình duyệt.
Trong Visual Studio Code có thể dùng Live Server, không cần cài đặt
máy chủ riêng.

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
