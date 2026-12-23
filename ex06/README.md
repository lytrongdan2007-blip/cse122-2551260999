# Bài tập 06: Các món ngon Hà Nội

## Giới thiệu

Trang giới thiệu 8 món ăn đặc sản Hà Nội dưới dạng bảng, kèm ảnh minh họa
ở cột trái. Bài tập luyện bố cục hai cột bằng CSS Grid, định dạng bảng
(table) và thiết kế responsive cho màn hình nhỏ.

## Đặc tả giao diện

- Khung trang rộng tối đa 780px, căn giữa màn hình bằng Flexbox,
  nền trang `#FAF3E0`, phông chữ Times New Roman
- Tiêu đề `h1` màu cam `#E65100`, cỡ 26px, căn giữa
- Bố cục Grid hai cột: cột ảnh 220px và cột bảng chiếm phần còn lại,
  khoảng cách giữa hai cột 24px
- Bảng nền trắng, đổ bóng nhẹ; hàng tiêu đề nền `#E65100` chữ trắng,
  các hàng dữ liệu xen kẽ màu trắng và `#FDF8EF`, di chuột qua hàng
  đổi nền `#FBEED3`
- Bảng có `<caption>` "Danh sách các món ngon Hà Nội" và thuộc tính
  `scope="col"` cho ô tiêu đề để hỗ trợ trình đọc màn hình
- Cột STT rộng 60px căn giữa, cột tên món ăn căn trái
- Ảnh minh họa co theo chiều rộng cột, giữ tỉ lệ gốc (`height: auto`),
  bo góc 6px, tải lười bằng `loading="lazy"`

## Responsive

- Màn hình từ 700px trở xuống: bố cục chuyển thành một cột, ảnh nằm
  trên bảng, chiều cao ảnh tối đa 260px với `object-fit: cover`
- Bảng cho phép cuộn ngang (`overflow-x: auto`) để không vỡ bố cục
  trên điện thoại hẹp

## Cấu trúc thư mục

```text
ex06/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Bat.gif
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `ex06/index.html` bằng trình duyệt. Trong Visual Studio
Code có thể dùng Live Server, không cần cài đặt máy chủ riêng.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, bảng có `caption`, `thead`, `tbody`)
- CSS3 (CSS variables, Grid, Flexbox, media query)

## Ảnh mô tả bài 06

<img src="images/screenshot.png" alt="Ảnh mô tả bài 06" width="750" loading="lazy">

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
