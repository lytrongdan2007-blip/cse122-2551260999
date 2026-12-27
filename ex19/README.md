# Bài tập 19: Mũi Né – Huyền bí và quyến rũ

## Giới thiệu

Trang giới thiệu địa danh Mũi Né (Phan Thiết) với ảnh bãi biển bên
trái và hai đoạn văn giới thiệu bên phải. Tên địa danh trong bài
được làm nổi bật bằng thẻ `span` tô nền vàng nhạt.

## Đặc tả giao diện

- Bố cục Grid hai cột `300px 1fr`, khoảng cách 24px, khung rộng tối
  đa 980px
- Ảnh 300×220px, bo góc 8px, bóng đổ, `object-fit: cover`, kèm chú
  thích `figcaption` in nghiêng; hover phóng nhẹ `scale(1.02)`
- Tiêu đề vàng đồng `#c9a227` 28px kèm `text-shadow` hai lớp
- Khung nội dung viền đứt nét cam `#e07b00` 2px, nền vàng nhạt
  `#fffdf6`, chữ Times New Roman 17px giãn dòng 1.65 căn đều hai bên
- Tên địa danh màu nâu cam `#a54100` in đậm trên nền `#fff1ba`

## Responsive và giao diện tối

- Màn hình từ 720px trở xuống: một cột, ảnh rộng hết khung, tiêu đề
  còn 24px, đoạn văn căn trái
- Tôn trọng `prefers-reduced-motion`: tắt hiệu ứng phóng ảnh khi hover
- Hỗ trợ `prefers-color-scheme: dark`: nền trang và khung chuyển
  nâu tối, chữ chuyển sáng, vẫn giữ tông vàng đồng chủ đạo

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── muine.jpg
    └── screenshot.png
```

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, `section`, `figure`, `figcaption`)
- CSS3 (CSS variables, Grid, `object-fit`, `transition`, media query,
  dark mode)

## Ảnh mô tả bài 19
<img src="images/screenshot.png" alt="Ảnh mô tả bài 19" width="750" loading="lazy">

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục bài bằng trình duyệt.
Trong Visual Studio Code có thể dùng Live Server, không cần cài đặt
máy chủ riêng.

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
