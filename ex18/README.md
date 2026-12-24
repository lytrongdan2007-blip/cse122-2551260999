# Bài tập 18: Bông điên điển và món ăn miền sông nước

## Giới thiệu

Trang bài viết về bông điên điển mùa nước nổi và các món ăn miền Nam,
luyện bố cục Grid hai cột tỉ lệ 65/35, chữ cái đầu đoạn lớn và danh
sách hai cột.

## Đặc tả giao diện

- Tiêu đề `h1` màu cam đỏ `#e64926`, cỡ 36px, kèm dòng phụ
  "Món ngon mùa nước nổi", phông Times New Roman
- Nội dung Grid hai cột 65% – 35%: đoạn mở đầu in đậm với drop cap
  màu cam, ảnh điên điển bọc trong `figure` kèm `figcaption` chú thích
- Hộp "Hương vị miền Nam" viền xanh lá, nền xanh rất nhạt, danh sách
  món ăn chia hai cột với dấu chấm tròn tự tạo bằng `::before`

## Responsive và giao diện tối

- Màn hình từ 760px trở xuống: bố cục chuyển thành một cột, ảnh thu
  nhỏ tối đa 220px, danh sách món ăn còn một cột
- Hỗ trợ `prefers-color-scheme: dark`: nền và khung chuyển tối, chữ
  chuyển sáng, tiêu đề và hộp danh sách giữ tông cam – xanh lá

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── diendien.jpg
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `ex18/index.html` bằng trình duyệt. Trong Visual Studio
Code có thể dùng Live Server, không cần cài đặt máy chủ riêng.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, `article`, `header`, `section`,
  `figure`, `figcaption`)
- CSS3 (CSS variables, Grid, `::first-letter`, `::before`,
  media query, dark mode)

## Ảnh mô tả bài 18

<img src="images/screenshot.png" alt="Ảnh mô tả bài 18" width="750" loading="lazy">

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
