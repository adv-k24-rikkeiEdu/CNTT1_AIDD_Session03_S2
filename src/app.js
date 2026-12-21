const { tasks } = require('./tasks');
const { weeklyReport, personalReport, completedReport } = require('./report');

// node src/app.js [ngày] [tên|xong]: không có tên thì in báo cáo chung; xong in báo cáo việc đã xong.
const [first, second] = process.argv.slice(2);
const [date, name] = first === 'xong' ? [undefined, first] : [first, second];
const now = date ? new Date(date + 'T17:00:00') : new Date();
if (name === 'xong') console.log(completedReport(tasks, now));
else console.log(name ? personalReport(tasks, now, name) : weeklyReport(tasks, now));
