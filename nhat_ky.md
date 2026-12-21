# Nhật ký S03-S2 · Báo cáo việc đã xong

## Trước khi giao

Bản nộp 963cc2a đã có hàm completedReport và lệnh có ngày. Lần sửa này dùng Codex để kiểm tra lại và sửa lỗi. Các câu trả lời dưới đây lấy từ yêu cầu cũ và mã nguồn, chưa được bạn cùng lớp đóng vai chị Linh xác nhận.

- Việc nào được tính? Chỉ việc có done bằng true. Ngày ở cuối mỗi dòng là hạn của việc.
- Nếu bỏ ngày thì sao? Dùng ngày hiện tại của máy.
- Nếu chưa hoàn thành việc nào? Chỉ in tiêu đề và số 0.
- Làm sao biết lệnh cũ vẫn đúng? So báo cáo tuần với bản lưu và chạy báo cáo riêng của Nam.
- Bản lưu ở đâu? .gitignore loại ban_luu*.txt nên bản clone thiếu tệp. Đã chạy `node tao_repo.js` trong bản sao riêng của S2, lấy ban_luu.txt từ repo mẫu 73f5642 trước khi sửa mã.

## Yêu cầu

Mục tiêu: Chạy Todo ngay từ gốc repo và xem việc đã xong bằng lệnh xong có hoặc không có ngày.

Bối cảnh: Người chấm cần chạy được npm test và đối chiếu báo cáo với bản lưu khi vừa clone.

Ràng buộc: Giữ nguyên hai tệp test, dữ liệu, ba dòng tổng hợp của báo cáo tuần và lệnh theo tên. Không thêm thư viện.

Tiêu chí hoàn thành: Cả 4 test đạt. Báo cáo tuần khớp bản lưu. Nam có 2 việc quá hạn. Lệnh xong liệt kê đúng một việc của Hà trên dữ liệu mẫu và không in dòng việc khi số lượng bằng 0.

Chia hai bước: chuẩn bị repo và bản lưu, sau đó sửa cách nhận tham số ngày.

## Bước 1

Codex báo đã chuyển ứng dụng ra gốc và đưa bản lưu vào Git bằng `git add -f ban_luu.txt`.

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | 4 pass, 0 fail, 132.6199 ms | Giữ nguyên test |
| Diff | `git diff --cached --stat` trước khi cập nhật README | 10 tệp di chuyển nguyên nội dung, thêm 12 dòng bản lưu | Chấp nhận |
| Ứng dụng | `node src/app.js 2026-12-11` | 7 việc, 1 đã xong, 4 quá hạn. So toàn văn bằng assert.equal sau khi chuẩn hóa CRLF trả về weekly OK | Đạt |
| Ứng dụng | `node src/app.js 2026-12-11 Nam` | Gửi báo cáo tuần 09/12 và Sửa lỗi đăng nhập 10/12 | Đạt |
| Ứng dụng | `node src/app.js 2026-12-11 xong` | 1 việc Duyệt giao diện · Hà · 07/12 | Đạt |
| Ứng dụng | `node src/app.js xong` | Báo cáo tuần đến Invalid Date, 6 việc quá hạn | Chuyển lỗi sang bước 2 |

Duyệt phần cấu trúc và bản lưu tại commit d4fdbd8. Lỗi bỏ ngày xảy ra vì chương trình hiểu xong là ngày.

## Bước 2

Codex báo đã nhận diện xong ở vị trí đầu tiên và dùng ngày hiện tại trong trường hợp đó.

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | 4 pass, 0 fail, 153.0194 ms | Đạt |
| Diff | `git diff --cached` và `git diff --cached --check` | Chỉ README.md và src/app.js, thêm 3 dòng, bỏ 1 dòng. Không lỗi khoảng trắng | Đạt |
| Ứng dụng | `node src/app.js xong` | Báo cáo việc đã xong đến 21/12/2026, 1 việc của Hà | Đạt |
| Ứng dụng | Chạy lại ba lệnh có ngày ở bước 1 | Báo cáo tuần vẫn khớp toàn văn, Nam có 2 việc trễ, xong có 1 việc | Đạt |
| Biên | Gọi completedReport với bản sao 7 việc đều có done bằng false | assert.equal đạt, chỉ có tiêu đề và Đã xong: 0 | Đạt |

Duyệt thay đổi tại commit 5288567.

## Sau khi duyệt

`git status --short` không in gì sau commit bước 2. `git diff 963cc2a:S2/todo-s2/test HEAD:test` không có khác biệt. Xem [đầu ra kiểm tra lại](ket_qua_tool.md) với Node.js v24.14.1 và npm 11.11.0.

Codex chạy các lệnh và ghi nhật ký. Chưa có phiên Claude Code, phỏng vấn bạn cùng lớp hay xác nhận kiểm tra độc lập của sinh viên.

Tổng số lượt gửi: 0 (Claude Code)
