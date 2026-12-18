# Color Studio v1.2.1 — GitHub + Netlify

## Deploy GitHub → Netlify
1. Giải nén ZIP. Đưa **nội dung bên trong** thư mục Color-Studio-v1.2.1 lên repository GitHub (index.html, images/, scripts/, netlify.toml...).
2. Tại Netlify, chọn Add new project → Import an existing project → GitHub → chọn repository.
3. Build command: `node scripts/generate-gallery.mjs`; Publish directory: `dist`. Hai trường này đã được cấu hình trong netlify.toml.
4. Deploy. Website sẽ hiển thị thư viện ảnh cùng nguồn, không cần Google Drive API, Apps Script hay backend.

## Thêm tranh
Sao chép ảnh vào `images/`, ví dụ `images/002.jpg`, hoặc tạo nhóm `images/Xe tải/003.jpg`. Commit và push lên GitHub. Khi Netlify build lại, script tự tạo danh sách images.json, tự nhận danh mục từ thư mục con, sắp xếp theo tên và sao chép ảnh sang dist/. Không cần sửa HTML hay JSON.

Một ảnh mẫu 001.jpg được cung cấp. Các ảnh 002–011 trong Drive chưa có trong gói; hãy tải từ Google Drive của bạn rồi đưa vào images/.

## Dùng offline
Mở index.html trực tiếp để tô tranh mẫu, kéo thả ảnh, hoặc bấm Thư viện tranh → Thư mục máy tính để chọn nhiều ảnh từ thư mục. Thư viện online tự nạp images.json khi chạy qua HTTP/HTTPS, không phải khi mở file://.

## Kiểm thử build tại máy tính
Cài Node.js, chạy:
```sh
node scripts/generate-gallery.mjs
```
Thư mục dist/ có đủ index.html, images.json và images/. Có thể dùng dist/ để deploy thủ công, hoặc push mã nguồn lên GitHub để Netlify tự build.

Ứng dụng xử lý ảnh trên trình duyệt và giữ nguyên ảnh gốc. Hình trong thư viện online có thể được xem bởi người truy cập website công khai; chỉ đưa tranh muốn chia sẻ vào images/.
