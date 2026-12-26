# Bài tập 12: In lịch theo ngày

## Giới thiệu

Trang in lịch vạn niên: nhập ngày, tháng, năm rồi bấm "In lịch" để
hiển thị tờ lịch gồm năm, tháng, ngày và thứ trong tuần, kèm lời chào
theo buổi trong ngày. JavaScript kiểm tra tính hợp lệ của ngày nhập
và báo lỗi cụ thể ngay dưới biểu mẫu thay vì dùng `alert()`.

## Đặc tả giao diện

- Khung bài rộng tối đa 420px, nền trắng mờ trên nền `Nen.gif` lặp,
  bo góc 10px, bóng đổ nhẹ, căn giữa bằng Flexbox
- Tờ lịch xếp Grid một cột: năm màu đỏ `#C62828`, tháng và thứ màu
  xanh `#1565C0`, ngày phóng lớn 52px in đậm màu đỏ
- Biểu mẫu viền xanh 2px, ba ô nhập số rộng 70px căn giữa, nút
  "In lịch" nền xanh; ô nhập có `inputmode="numeric"` để điện thoại
  hiện bàn phím số và liên kết `aria-describedby` tới dòng báo lỗi
- Trạng thái `:focus-visible` viền rõ cho ô nhập và nút khi dùng
  bàn phím, nút có hiệu ứng hover/active

## Responsive, giao diện tối và in ấn

- Màn hình từ 420px trở xuống: biểu mẫu tự xuống dòng bằng
  `flex-wrap`
- Hỗ trợ `prefers-color-scheme: dark`: khung và tờ lịch chuyển nền
  tối, chữ chuyển sáng, vẫn giữ tông xanh/đỏ chủ đạo
- Stylesheet in ấn: chỉ in tờ lịch, ẩn biểu mẫu và lời chào

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif
    └── screenshot.png
```

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, `header`, `section`, `form`, `label`)
- CSS3 (CSS variables, Grid, Flexbox, media query, dark mode, print)
- JavaScript (kiểm tra ngày hợp lệ, tính thứ trong tuần)

## Ảnh mô tả bài 12
<img src="images/screenshot.png" alt="Ảnh mô tả bài 12" width="750" loading="lazy">

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục bài bằng trình duyệt.
Trong Visual Studio Code có thể dùng Live Server, không cần cài đặt
máy chủ riêng.

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
