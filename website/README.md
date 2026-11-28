# TH Catering Hà Nội

Website tĩnh tiếng Việt với bốn mục Trang chủ, Sự kiện, Menu tiệc và Liên hệ. Thư mục `su-kien/` có 31 trang chi tiết. Thư mục `menu/` có các trang Teabreak, Fingerfood và Meal Box. Toàn bộ ảnh và phông chữ dùng trên trang được lưu trong `assets/`.

## Xem ngay trên máy tính

Mở `index.html` bằng Chrome, Edge, Firefox hoặc Safari. Giữ nguyên `assets/`, `su-kien/` và `menu/` bên cạnh tệp này. Website chạy trực tiếp từ thư mục sau khi giải nén.

## Đăng mã lên GitHub

1. Đăng nhập GitHub, bấm **New repository** và tạo một repository trống có tên `th-catering`. Nếu dùng GitHub Free, chọn **Public** để dùng GitHub Pages.
2. Giải nén gói website vào một thư mục riêng. Mở Terminal hoặc Git Bash tại thư mục có `index.html`.
3. Thay `TEN_GITHUB_CUA_BAN` bằng tên tài khoản GitHub của bạn rồi chạy các lệnh dưới đây.

```bash
git init -b main
git add .
git commit -m "Publish TH Catering website"
git remote add origin https://github.com/TEN_GITHUB_CUA_BAN/th-catering.git
git push -u origin main
```

Sau khi tải lên, tab **Code** của repository sẽ hiển thị `index.html`, `assets/`, `menu/` và `su-kien/` ở cấp đầu tiên. Nếu bạn dùng GitHub Desktop, có thể thêm thư mục đã giải nén dưới dạng repository cục bộ, tạo bản commit đầu tiên rồi chọn **Publish repository**.

## Bật GitHub Pages và mở website

1. Trong repository, vào **Settings → Pages**.
2. Ở **Build and deployment → Source**, chọn **Deploy from a branch**.
3. Chọn nhánh **main** và thư mục **/(root)**, rồi bấm **Save**.
4. Khi triển khai xong, bấm **Visit site** ở trang **Settings → Pages**. Với tên repository ở trên, địa chỉ sẽ có dạng `https://TEN_GITHUB_CUA_BAN.github.io/th-catering/`.

[Hướng dẫn cấu hình nguồn triển khai của GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Website trình bày các sự kiện đã thực hiện, thực đơn tham khảo và thông tin liên hệ. Biểu mẫu soạn nội dung để khách chủ động gửi qua email hoặc Zalo. GitHub Pages giới hạn các trang chủ yếu dùng để thực hiện giao dịch thương mại. [Giới hạn của GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## Chỉnh nội dung

- Sửa `index.html` cho phần giới thiệu và sự kiện nổi bật.
- Sửa `su-kien.html` cho danh sách và `su-kien/<ten-su-kien>.html` cho từng bài.
- Sửa `menu.html` và các trang trong `menu/` cho thực đơn.
- Sửa `lien-he.html` cho các kênh liên hệ. Hotline và liên kết đặt tiệc cũng xuất hiện trong phần đầu và cuối các trang.
- Kiểu chữ, màu sắc và bố cục nằm trong `assets/site.css`. Điều hướng điện thoại, bộ lọc, thư viện ảnh và mẫu tư vấn dùng `assets/site.js`.

Ảnh sử dụng từ tư liệu TH Catering. Phông chữ có kèm giấy phép SIL Open Font License trong `assets/fonts/`.
