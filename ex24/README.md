# Bài tập 24: Bảng giá khoá học

## Giới thiệu

Bảng giá ba gói khoá học HTML/CSS/JavaScript: Starter miễn phí,
Pro phổ biến nhất và Team nâng cao. Gói Pro được làm nổi bật bằng
viền chàm, bóng đậm và nhấc cao hơn hai gói còn lại.

## Đặc tả giao diện

- Lưới Grid ba cột bằng nhau, khoảng cách 24px, khung rộng tối đa
  1080px; mỗi thẻ cao tối thiểu 430px, bo góc 12px, bóng đổ nhẹ
- Thẻ gói Pro viền chàm `#4f46e5` 2px, `translateY(-10px)`; hover
  thẻ nhấc thêm và đậm bóng, chuyển động mượt `transition` 0.25s
- Giá 36px in đậm, nhãn cấp gói chữ hoa giãn `letter-spacing`
  0.08em; quyền lợi có dấu ✓ chàm và kẻ dưới từng dòng
- Nút gói cao 44px, hover tô nền chàm chữ trắng, viền focus rõ khi
  dùng bàn phím (`:focus-visible`), bấm xuống nhích 1px

## Responsive và giao diện tối

- Màn hình từ 768px trở xuống: một cột rộng tối đa 420px, gói Pro
  không còn nhấc cao, hover không dịch chuyển thẻ
- Tôn trọng `prefers-reduced-motion`: tắt hiệu ứng nhấc thẻ và nút
- Hỗ trợ `prefers-color-scheme: dark`: nền trang và thẻ chuyển tối,
  chữ chuyển sáng, tông chàm sáng hơn để đủ tương phản

## Cấu trúc thư mục

```text
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── screenshot.png
```

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, `header`, `section`, `article`)
- CSS3 (CSS variables, Grid, Flexbox, `transition`, media query,
  dark mode)

## Ảnh mô tả bài 24
<img src="images/screenshot.png" alt="Ảnh mô tả bài 24" width="672" loading="lazy">

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục bài bằng trình duyệt.
Trong Visual Studio Code có thể dùng Live Server, không cần cài đặt
máy chủ riêng.

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
