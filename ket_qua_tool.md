# Kiểm tra lại sau commit 5288567

```text
$ npm.cmd test

> test
> node --test

✔ 17:00 ngày 11/12: T1, T2, T3, T6 quá hạn (1.0515ms)
✔ báo cáo tuần: tổng số việc (0.4752ms)
✔ báo cáo tuần: số việc đã xong (0.0756ms)
✔ báo cáo tuần: số việc quá hạn (0.066ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 100.2867
exit 0

$ node src/app.js 2026-12-11
Báo cáo tuần đến 11/12/2026
Tổng số việc: 7
Đã xong: 1
Quá hạn: 4
Việc trễ theo người:
- Nam: 2
- An: 1
- Bình: 0
- Hà: 0
- Chưa giao: 1
Sắp đến hạn (thứ Bảy – thứ Hai):
- Chuẩn bị demo · Bình · 14/12
exit 0

$ node src/app.js 2026-12-11 Nam
Báo cáo tuần của Nam đến 11/12/2026
Quá hạn: 2
- Gửi báo cáo tuần · Nam · 09/12
- Sửa lỗi đăng nhập · Nam · 10/12
Sắp đến hạn (thứ Bảy – thứ Hai):
exit 0

$ node src/app.js 2026-12-11 xong
Báo cáo việc đã xong đến 11/12/2026
Đã xong: 1
- Duyệt giao diện · Hà · 07/12
exit 0

$ node src/app.js xong
Báo cáo việc đã xong đến 21/12/2026
Đã xong: 1
- Duyệt giao diện · Hà · 07/12
exit 0

$ node -e "const {tasks}=require('./src/tasks');const s=require('./src/report').completedReport(tasks.map(t=>({...t,done:false})),new Date('2026-12-11T17:00:00'));console.log(s);require('assert/strict').equal(s,'Báo cáo việc đã xong đến 11/12/2026\nĐã xong: 0')"
Báo cáo việc đã xong đến 11/12/2026
Đã xong: 0
exit 0

$ git diff 963cc2a:S2/todo-s2/test HEAD:test
exit 0

```
