# Bài tập 09: CV Online

## Giới thiệu

Trang hồ sơ cá nhân (CV) trực tuyến hai cột, luyện bố cục CSS Grid,
danh sách thẻ kỹ năng dạng viên thuốc (chip) và liên kết liên hệ bấm
được.

## Đặc tả giao diện

- Khung CV rộng tối đa 860px, căn giữa, bo góc 12px, bóng đổ nhẹ,
  phông Arial
- Cột trái 280px nền chuyển sắc xanh `#1565C0` → `#0d3f7a`, chứa
  avatar chữ tròn, họ tên, chức danh và danh sách liên hệ
- Email, số điện thoại và GitHub là liên kết `mailto:`, `tel:` và
  `https:` bấm được; mọi liên kết có viền focus rõ khi dùng bàn phím
- Cột phải gồm các mục Giới thiệu, Kỹ năng, Học vấn, Liên kết; kỹ
  năng hiển thị dạng chip nền xanh nhạt, hover đổi nền xanh đậm

## Responsive và in ấn

- Màn hình từ 768px trở xuống: bố cục chuyển thành một cột, cột thông
  tin nằm trên nội dung
- Có stylesheet riêng cho in (`@media print`): bỏ bóng đổ và đệm
  trang, giữ nguyên màu cột trái và chip kỹ năng khi in CV
- Tôn trọng `prefers-reduced-motion`: tắt hiệu ứng chuyển màu chip

## Cấu trúc thư mục

```text
ex09/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `ex09/index.html` bằng trình duyệt. Trong Visual Studio
Code có thể dùng Live Server, không cần cài đặt máy chủ riêng.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `article`, `aside`, `main`, `section`,
  liên kết `mailto:`/`tel:`)
- CSS3 (CSS variables, Grid, Flexbox, media query, print stylesheet)

## Ảnh mô tả bài 09

<img src="images/screenshot.png" alt="Ảnh mô tả bài 09" width="750" loading="lazy">

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
