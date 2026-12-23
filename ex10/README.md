# Bài tập 10: Biểu mẫu liên hệ khách hàng

## Giới thiệu

Trang biểu mẫu liên hệ bằng HTML5, luyện các trường nhập liệu
(`text`, `email`, `tel`, `select`, `textarea`, `checkbox`), bố cục
hai cột bằng CSS Grid và trạng thái focus của trường nhập.

## Đặc tả giao diện

- Thẻ form rộng tối đa 660px, căn giữa, bo góc 12px, đổ bóng nhẹ;
  đầu thẻ nền xanh ngọc `#0f766e`, chữ trắng
- Họ tên/Email và Số điện thoại/Chủ đề xếp hai cột bằng Grid,
  khoảng cách 16px; các trường có nhãn `label` liên kết bằng `for`
- Trường nhập viền `#cbd5e1`, bo góc 6px; khi focus viền chuyển xanh
  ngọc kèm vòng sáng `box-shadow`, chuyển mượt bằng `transition`
- Trường bắt buộc nhập sai định dạng đổi viền đỏ qua `:user-invalid`
  (chỉ hiện sau khi người dùng đã tương tác)
- Ô nội dung cao tối thiểu 110px, chỉ kéo giãn theo chiều dọc;
  hộp kiểm dùng `accent-color` đồng bộ màu chủ đạo
- Nút Gửi liên hệ nền xanh ngọc, nút Nhập lại nền xám; cả hai có
  viền focus rõ khi dùng bàn phím

## Responsive và giao diện tối

- Màn hình từ 600px trở xuống: các hàng hai cột chuyển thành một cột,
  hai nút bấm xếp dọc và rộng toàn khung
- Hỗ trợ `prefers-color-scheme: dark` và tôn trọng
  `prefers-reduced-motion` bằng cách tắt transition

## Cấu trúc thư mục

```text
ex10/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `ex10/index.html` bằng trình duyệt. Trong Visual Studio
Code có thể dùng Live Server, không cần cài đặt máy chủ riêng.

## Công nghệ sử dụng

- HTML5 (form, `autocomplete`, `inputmode`, `required`)
- CSS3 (CSS variables, Grid, Flexbox, `:focus`, `:user-invalid`,
  media query, dark mode)

## Ảnh mô tả bài 10

<img src="images/screenshot.png" alt="Ảnh mô tả bài 10" width="750" loading="lazy">

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
