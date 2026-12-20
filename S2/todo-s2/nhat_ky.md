# Nhật ký bài S2 - việc nhỏ: báo cáo việc đã xong

Công cụ thực tế: OpenCode (dùng AI, không tự nhận AI-0). Đề S2 nhắc Claude Code và nhờ bạn cùng lớp đóng vai chị Linh; trong môi trường làm bài này tôi không mở được Claude Code, không có bạn cùng lớp và không tự chạy shell hay Git. Vì vậy mọi hội thoại dưới đây là **Mô phỏng**, không phải phỏng vấn thật hay phiên Claude Code thật. Các kết quả ghi "dự kiến" chưa phải bằng chứng chạy thật; phần đối chiếu kết quả dự kiến với bằng chứng chạy thật và các bước chưa thực hiện nằm ở `ket_qua_tool.md` của thư mục bài làm.

## Trước khi giao

### Câu người mới sẽ hỏi

1. Báo cáo việc đã xong khác gì báo cáo tuần và báo cáo riêng đang có?
2. Người dùng gọi báo cáo mới bằng lệnh nào?
3. Ngày dùng để lập báo cáo lấy từ đâu?
4. Mỗi việc đã xong được in ra sao?
5. Nếu chưa có việc nào đã xong thì báo cáo in gì?
6. Có được sửa tệp test cũ, thêm test hay thêm thư viện không?
7. Lệnh cũ và kết quả báo cáo tuần cũ có được giữ nguyên không?
8. Chia việc thành mấy bước và cần kiểm những gì sau mỗi bước?

### Mô phỏng hỏi đáp với bạn cùng lớp đóng vai chị Linh

Lưu ý: đây là hội thoại giả định, không phải phỏng vấn thật.

- Hỏi: Báo cáo việc đã xong khác gì hai báo cáo đang có?
  Chị Linh (Mô phỏng): Báo cáo tuần và báo cáo riêng giữ nguyên; báo cáo mới chỉ liệt kê những việc có `done: true`.
- Hỏi: Gọi bằng lệnh nào?
  Chị Linh (Mô phỏng): `node src/app.js <ngày> xong`, ví dụ `node src/app.js 2026-12-11 xong`.
- Hỏi: Ngày lấy từ đâu?
  Chị Linh (Mô phỏng): Lấy từ tham số ngày giống lệnh cũ; không truyền ngày thì dùng ngày hiện tại.
- Hỏi: Mỗi việc in thế nào?
  Chị Linh (Mô phỏng): Cùng định dạng dòng việc đang dùng: tiêu đề, người phụ trách hoặc `Chưa giao`, ngày tháng dạng `dd/mm`.
- Hỏi: Không có việc nào đã xong thì sao?
  Chị Linh (Mô phỏng): Vẫn in tiêu đề và dòng `Đã xong: 0`, không in thêm dòng việc.
- Hỏi: Có được sửa test cũ, thêm test hay thêm thư viện không?
  Chị Linh (Mô phỏng): Không sửa tệp test cũ, không thêm test, không thêm thư viện; chỉ sửa mã ứng dụng.
- Hỏi: Lệnh cũ có đổi không?
  Chị Linh (Mô phỏng): Không; `node src/app.js 2026-12-11` phải vẫn giống `ban_luu.txt`, báo cáo riêng theo tên vẫn như cũ.
- Hỏi: Chia mấy bước?
  Chị Linh (Mô phỏng): Một bước là đủ: thêm hàm báo cáo, nối lệnh, rồi kiểm test, diff và chạy ứng dụng.

## Yêu cầu

Mục tiêu: Thêm báo cáo việc đã xong cho ứng dụng Todo, gọi bằng `node src/app.js <ngày> xong`.

Bối cảnh: Ứng dụng Todo đã có báo cáo tuần chung và báo cáo riêng theo tên người. Nhóm cần xem nhanh các việc đã hoàn thành mà không làm thay đổi hai báo cáo cũ.

Ràng buộc: Chỉ sửa mã ứng dụng trong repo `todo-s2` (dự kiến `src/report.js` và `src/app.js`); giữ nguyên dữ liệu 7 việc T1-T7, nhóm An/Bình/Hà/Nam, `.gitignore`, `ban_luu.txt` và hai tệp test cũ; không sửa kỳ vọng test, không thêm test, không thêm thư viện; dùng JavaScript chạy bằng Node theo kiểu CommonJS, thụt lề 2 khoảng trắng, tên biến và tên hàm tiếng Anh.

Tiêu chí hoàn thành:
- `node src/app.js 2026-12-11 xong` in ra đúng ba dòng: `Báo cáo việc đã xong đến 11/12/2026`, `Đã xong: 1`, `- Duyệt giao diện · Hà · 07/12`.
- Khi dữ liệu không có việc nào đã xong, báo cáo in tiêu đề và `Đã xong: 0`, không in dòng việc nào.
- `npm test` vẫn có 4 test và cả 4 đạt (`# tests 4`, `# fail 0`).
- `node src/app.js 2026-12-11` vẫn cho kết quả giống `ban_luu.txt`; `node src/app.js 2026-12-11 Nam` vẫn là báo cáo riêng của Nam như trước.
- Diff chỉ đụng tới mã ứng dụng và nhật ký; không đụng hai tệp test cũ.

Chia bước: 1 bước (thêm `completedReport` trong `src/report.js` và nối nhánh `xong` trong `src/app.js`, sau đó kiểm rồi commit nếu đạt). Bản lưu `ban_luu.txt` đã có trong repo và được giữ nguyên để so sánh lệnh cũ.

## Bước 1

Lượt gửi: 1 (Mô phỏng OpenCode; chưa gửi thật).

Lời báo của agent (Mô phỏng): Đã thêm hàm `completedReport` vào `src/report.js`, xuất hàm này trong `module.exports` và nối nhánh `name === 'xong'` trong `src/app.js` để gọi báo cáo mới; không sửa test, dữ liệu hay hành vi hai lệnh cũ. Mời bạn kiểm bằng test, diff và chạy ứng dụng.

Kiểm chứng (cột "Kết quả thật" ghi rõ phần chưa chạy thật; số liệu chỉ là dự kiến từ việc đọc mã, chưa có bằng chứng thực thi):

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | Chưa chạy thật. Dự kiến: `# tests 4`, `# pass 4`, `# fail 0` | Đạt theo dự kiến, chưa xác nhận thật |
| Diff | `git diff --stat` | Chưa chạy thật. Dự kiến chỉ đổi `src/app.js`, `src/report.js` và thêm `nhat_ky.md` | Đúng phạm vi theo dự kiến, chưa xác nhận thật |
| Diff | `git diff` (phần mã) | Chưa chạy thật. Dự kiến chỉ thêm `completedReport`, xuất hàm và nhánh `xong`; không đổi test, dữ liệu hay mã nền | Đạt theo dự kiến, chưa xác nhận thật |
| Ứng dụng - lệnh cũ | `node src/app.js 2026-12-11 \| diff ban_luu.txt -` | Chưa chạy thật. Dự kiến: không có khác biệt, kết quả giống từng dòng `ban_luu.txt` | Đạt theo dự kiến, chưa xác nhận thật |
| Ứng dụng - báo cáo riêng cũ | `node src/app.js 2026-12-11 Nam` | Chưa chạy thật. Dự kiến: `Báo cáo tuần của Nam đến 11/12/2026`, `Quá hạn: 2`, `- Gửi báo cáo tuần · Nam · 09/12`, `- Sửa lỗi đăng nhập · Nam · 10/12`, `Sắp đến hạn (thứ Bảy – thứ Hai):` | Đạt theo dự kiến, chưa xác nhận thật |
| Ứng dụng - lệnh mới | `node src/app.js 2026-12-11 xong` | Chưa chạy thật. Dự kiến: `Báo cáo việc đã xong đến 11/12/2026`, `Đã xong: 1`, `- Duyệt giao diện · Hà · 07/12` | Đạt theo dự kiến, chưa xác nhận thật |
| Ứng dụng - không có việc đã xong | `node src/app.js 2026-12-11 xong` với danh sách toàn `done: false` | Chưa chạy thật. Dự kiến: tiêu đề và `Đã xong: 0`, không có dòng việc | Đạt theo dự kiến, chưa xác nhận thật |
| Git | `git add src/app.js src/report.js nhat_ky.md` và `git commit` | Chưa chạy thật; chưa tạo commit thật | Chỉ commit khi kết quả thật đạt; hiện chưa xác nhận |

## Sau khi duyệt

Đã đối chiếu đủ ba nguồn theo yêu cầu: test, diff và chạy ứng dụng (gồm cả lệnh cũ, báo cáo riêng cũ và lệnh mới). Theo dự kiến, cả ba nguồn đều đạt, test cũ giữ nguyên 4 test, dữ liệu và `ban_luu.txt` không đổi. Tuy nhiên trong môi trường này tôi chưa chạy được các lệnh trên, chưa tạo được lịch sử Git thật và chưa có bằng chứng thực thi; vì vậy chưa thể khẳng định `git status` sạch hay commit đã hoàn tất. Các bước chưa thực hiện: phỏng vấn bạn cùng lớp thật, mở Claude Code và gửi lượt thật, chạy `npm test`, `git diff`, các lệnh ứng dụng và `git commit`. Cần chạy lại các lệnh đó trong môi trường có Node và Git để xác nhận trước khi nộp.

Tổng số lượt gửi: 1
