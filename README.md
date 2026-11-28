# TH Catering Hà Nội

Website tĩnh tiếng Việt với bốn mục Trang chủ, Sự kiện, Menu tiệc và Liên hệ. Thư mục `su-kien/` có 31 trang chi tiết. Thư mục `menu/` có các trang Teabreak, Fingerfood và Meal Box. Toàn bộ ảnh và phông chữ dùng trên trang được lưu trong `assets/`.

## Xem ngay trên máy tính

Mở `index.html` bằng Chrome, Edge, Firefox hoặc Safari. Giữ nguyên `assets/`, `su-kien/` và `menu/` bên cạnh tệp này. Website chạy trực tiếp từ thư mục sau khi giải nén.

## Đăng mã lên GitHub

Kho mã nguồn là [EdwardDo69/thcatering](https://github.com/EdwardDo69/thcatering). Nhánh mặc định hiện tại là `master`.

Trong bản sao cục bộ của kho, đặt các tệp website ở thư mục gốc rồi chạy:

```bash
git add .nojekyll README.md index.html lien-he.html menu.html su-kien.html assets/ menu/ su-kien/
git commit -m "Cập nhật website TH Catering"
git push origin master
```

Khi chỉ sửa hướng dẫn, dùng `git add README.md` trước khi commit.

## Bật GitHub Pages và mở website

**Địa chỉ website sau khi triển khai** [https://edwarddo69.github.io/thcatering/](https://edwarddo69.github.io/thcatering/)

Kho hiện để **Private**. GitHub Free hỗ trợ Pages cho kho **Public**. Nếu muốn giữ kho **Private**, tài khoản cá nhân cần GitHub Pro để bật Pages.

1. Mở [Settings → Pages](https://github.com/EdwardDo69/thcatering/settings/pages) trong kho.
2. Trong **Build and deployment → Source**, chọn **Deploy from a branch**.
3. Chọn nhánh **master**, thư mục **/(root)** rồi bấm **Save**.
4. Theo dõi lần triển khai trong tab [Actions](https://github.com/EdwardDo69/thcatering/actions). Khi hoàn tất, bấm **Visit site** trong **Settings → Pages** hoặc mở địa chỉ website ở trên.

[Hướng dẫn cấu hình nguồn triển khai của GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Website trình bày các sự kiện đã thực hiện, thực đơn tham khảo và thông tin liên hệ. Biểu mẫu soạn nội dung để khách chủ động gửi qua email hoặc Zalo. GitHub Pages giới hạn các trang chủ yếu dùng để thực hiện giao dịch thương mại. [Giới hạn của GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## Chỉnh nội dung

- Sửa `index.html` cho phần giới thiệu và sự kiện nổi bật.
- Sửa `su-kien.html` cho danh sách và `su-kien/<ten-su-kien>.html` cho từng bài.
- Sửa `menu.html` và các trang trong `menu/` cho thực đơn.
- Sửa `lien-he.html` cho các kênh liên hệ. Hotline và liên kết đặt tiệc cũng xuất hiện trong phần đầu và cuối các trang.
- Kiểu chữ, màu sắc và bố cục nằm trong `assets/site.css`. Điều hướng điện thoại, bộ lọc, thư viện ảnh và mẫu tư vấn dùng `assets/site.js`.

Ảnh sử dụng từ tư liệu TH Catering. Phông chữ có kèm giấy phép SIL Open Font License trong `assets/fonts/`.
