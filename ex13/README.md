# Bài tập 13: Đồng hồ điện tử

## Giới thiệu

Đồng hồ số hiển thị giờ, phút, giây theo thời gian thực bằng các ảnh
chữ số `00.gif`–`09.gif` ngăn bởi dấu hai chấm nhấp nháy, kèm lời
chào thay đổi theo buổi trong ngày. JavaScript cập nhật đồng hồ mỗi
giây.

## Đặc tả giao diện

- Khung đồng hồ nền trắng, bo góc 12px, bóng đổ nhẹ, căn giữa bằng
  Flexbox; tiêu đề 24px
- Mặt đồng hồ nền đen, viền 4px, các chữ số xếp Flexbox với khoảng
  cách co giãn `clamp()` theo bề rộng màn hình
- Dấu hai chấm nhấp nháy mỗi giây bằng `@keyframes` và được đánh dấu
  `aria-hidden` vì chỉ mang tính trang trí
- Hộp lời chào viền nhạt, chữ đỏ `#c62828` in đậm, cập nhật qua
  `aria-live="polite"`

## Responsive và giao diện tối

- Màn hình từ 700px trở xuống: giảm đệm trang và kích thước chữ số
  để đồng hồ vừa bề ngang điện thoại
- Tôn trọng `prefers-reduced-motion`: tắt hiệu ứng nhấp nháy của dấu
  hai chấm
- Hỗ trợ `prefers-color-scheme: dark`: nền trang và khung chuyển
  tối, chữ chuyển sáng, mặt đồng hồ giữ nền đen

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif
    ├── 01.gif
    ├── 02.gif
    ├── 03.gif
    ├── 04.gif
    ├── 05.gif
    ├── 06.gif
    ├── 07.gif
    ├── 08.gif
    ├── 09.gif
    ├── haicham.gif
    └── screenshot.png
```

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, `section`)
- CSS3 (CSS variables, Flexbox, `clamp()`, `@keyframes`, media query,
  dark mode)
- JavaScript (cập nhật thời gian thực mỗi giây, lời chào theo buổi)

## Ảnh mô tả bài 13
<img src="images/screenshot.png" alt="Ảnh mô tả bài 13" width="750" loading="lazy">

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục bài bằng trình duyệt.
Trong Visual Studio Code có thể dùng Live Server, không cần cài đặt
máy chủ riêng.

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
