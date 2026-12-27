# Bài tập 20: Hiệu ứng ảnh CSS3 và SVG Filter

## Giới thiệu

Phòng thí nghiệm hiệu ứng ảnh: một bức ảnh hoa hồng trên khung tối
và 13 nút chọn hiệu ứng (Gray, Xray, Invert, Flip H/V, Glow,
Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha).
JavaScript gắn lớp hiệu ứng tương ứng lên ảnh khi bấm nút; khi tắt
JavaScript trang hiện thông báo `noscript`.

## Đặc tả giao diện

- Khung ảnh nền tối `#1c2226`, rộng tối đa 680px, bo góc 12px; ảnh
  320×240px `object-fit: contain`, chuyển hiệu ứng mượt bằng
  `transition` 400ms trên `filter`, `transform`, `opacity`,
  `clip-path` và `box-shadow`
- Dòng chữ "Special For You" font thư pháp, chữ gradient vàng bằng
  `background-clip: text` kèm bóng đổ
- Thanh 13 nút Flexbox chia đều; nút đang chọn nền xanh `#0d6efd`
  chữ trắng, hover đổi nền, bấm xuống nhích 1px, viền focus rõ khi
  dùng bàn phím (`:focus-visible`)

## Responsive và giao diện tối

- Màn hình từ 820px trở xuống: nút xuống hàng, mỗi nút 22% bề rộng;
  từ 420px trở xuống: mỗi nút 30%, khung ảnh và chữ nhỏ lại
- Tôn trọng `prefers-reduced-motion`: tắt chuyển động của ảnh và nút
- Hỗ trợ `prefers-color-scheme: dark`: nền trang và nút chuyển tối,
  nút đang chọn vẫn giữ nền xanh

## Cấu trúc thư mục

```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── hoahong.gif
    └── screenshot.png
```

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, `section`, `nav`, `noscript`)
- CSS3 (CSS variables, Flexbox, Grid, `filter`, `clip-path`,
  `transition`, media query, dark mode)
- JavaScript (chuyển hiệu ứng ảnh theo nút được chọn)

## Ảnh mô tả bài 20
<img src="images/screenshot.png" alt="Ảnh mô tả bài 20" width="750" loading="lazy">

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục bài bằng trình duyệt.
Trong Visual Studio Code có thể dùng Live Server, không cần cài đặt
máy chủ riêng.

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
