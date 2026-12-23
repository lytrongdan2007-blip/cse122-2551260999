# Bài tập 27: Danh lam thắng cảnh

## Giới thiệu

Trang giới thiệu danh lam thắng cảnh dùng Card, Dialog và Accordion
(theo phong cách Bootstrap), luyện bố cục lưới responsive và
JavaScript điều khiển hộp thoại, mục mở/đóng.

## Đặc tả giao diện

- Ba thẻ địa danh (Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động
  Phong Nha) xếp lưới `col-md-4`, ảnh bìa cao 112px, `object-fit: cover`
- Thẻ có đổ bóng nhẹ, bo góc 7px; di chuột thẻ nhấc lên 3px bằng
  `transition`, tắt hiệu ứng khi người dùng chọn giảm chuyển động
- Nút Chi tiết nền đỏ hồng `#ef1f3a`, chữ trắng, khai báo
  `aria-haspopup="dialog"`; bấm mở `<dialog>` bằng `showModal()`,
  đóng bằng nút Đóng, phím Esc hoặc bấm ra ngoài hộp thoại
- Accordion hai mục (Kinh nghiệm du lịch, Chi phí dự kiến) mở một
  mục tại một thời điểm, đồng bộ `aria-expanded` cho trình đọc màn hình
- Mọi nút bấm có viền focus rõ khi điều hướng bằng bàn phím

## Responsive và giao diện tối

- Màn hình dưới 768px: thẻ xếp một cột, ảnh bìa cao 180px
- Hỗ trợ `prefers-color-scheme: dark`: nền, thẻ và accordion chuyển
  tối, chữ chuyển sáng, giữ màu đỏ hồng làm điểm nhấn

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `ex27/index.html` bằng trình duyệt. Trong Visual Studio
Code có thể dùng Live Server, không cần cài đặt máy chủ riêng.

## Công nghệ sử dụng

- HTML5 (`<dialog>`, thẻ ngữ nghĩa, ARIA)
- CSS3 (CSS variables, media query, dark mode, reduced motion)
- JavaScript (mở/đóng dialog và accordion)

## Ảnh mô tả bài 27

<img src="images/screenshot.png" alt="Ảnh mô tả bài 27" width="655" loading="lazy">

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
