let n = 20;
if (n % 2 === 0) {
  console.log(`Số ${n} là số chẵn`);
} else {
  console.log(`Số ${n} là số lẻ`);
}
if (n > 0) {
  console.log("Số dương");
} else if (n < 0) {
  console.log("Số âm");
} else {
  console.log("Bằng 0");
}
if (n > 0) {
  for (let i = 1; i <= n; i++) {
    console.log(i);
  }
} else {
  console.log("Giá trị không hợp lệ để tạo dãy số");
}
