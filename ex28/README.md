# Bài tập 28: Khám phá điểm đến

## Giới thiệu

Trang du lịch gồm trình chiếu ảnh (carousel) 3 điểm đến — Vịnh Hạ Long,
Hang Sơn Đoòng, Thác Bản Giốc — và hệ thống tab thông tin hành trình
(Giới thiệu, Lịch trình, Chi phí). Bài tập kết hợp Bootstrap qua CDN với
CSS tùy chỉnh và JavaScript thuần để điều khiển carousel và tab.

## Đặc tả giao diện

- Khung trang rộng tối đa 860px, căn giữa, tiêu đề `h1` màu `#0878bd`
  cỡ 24px
- Carousel rộng tối đa 520px, cao 190px, bo góc 8px; mỗi slide chiếm
  toàn bộ chiều rộng, ảnh `object-fit: cover`, cuộn ngang có
  scroll-snap để dừng đúng từng ảnh và ẩn thanh cuộn
- Chú thích ảnh phủ trên slide: nền `rgba(15, 23, 42, 0.68)`, chữ
  trắng, căn giữa phía dưới, giới hạn chiều rộng để không che nút
  chuyển ảnh trên màn hình hẹp
- Nút chuyển ảnh trước/sau ở hai bên, chấm chỉ báo slide ở góc dưới
  phải; chấm đang chọn có `aria-current="true"`
- Tab dạng viên thuốc (nav-pills): tab đang chọn nền `#0ea5e9` chữ
  trắng, nội dung tab trong khung viền `#dbe4ef` bo góc 7px
- Trạng thái focus bàn phím rõ ràng (`:focus-visible`) cho nút chuyển
  ảnh, chấm chỉ báo và tab; tôn trọng `prefers-reduced-motion` bằng
  cách tắt cuộn mượt

## Tương tác (JavaScript)

- Nút trước/sau và chấm chỉ báo chuyển slide có hiệu ứng cuộn mượt,
  vòng lặp từ slide cuối về slide đầu và ngược lại
- Khi người dùng tự vuốt/cuộn carousel, chấm chỉ báo tự đồng bộ theo
  slide gần nhất
- Tab chuyển bằng chuột hoặc bàn phím: phím mũi tên trái/phải di
  chuyển giữa các tab, Home/End nhảy tới tab đầu/cuối, kèm cập nhật
  `aria-selected` theo chuẩn tablist

## Responsive

- Màn hình từ 540px trở xuống: khung trang thu hẹp còn cách mép 10px
  mỗi bên, carousel giảm chiều cao còn 180px

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `ex28/index.html` bằng trình duyệt. Trong Visual Studio
Code có thể dùng Live Server, không cần cài đặt máy chủ riêng. Trang
dùng Bootstrap qua CDN nên cần kết nối Internet để tải thư viện.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa, ARIA cho carousel và tablist)
- CSS3 (CSS variables, Flexbox, scroll-snap, media query)
- JavaScript thuần (điều khiển carousel và tab)
- Bootstrap 6 (qua CDN)

## Ảnh mô tả bài 28

<img src="images/screenshot.png" alt="Ảnh mô tả bài 28" width="655" loading="lazy">

## Tác giả

- Mã sinh viên: `2551260999`
- Họ tên: Lý Trọng Đàn
