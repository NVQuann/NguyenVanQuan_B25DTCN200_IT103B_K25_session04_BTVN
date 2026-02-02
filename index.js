// câu 1:
let number = Number(prompt("Nhập số cần tính toán"));
let tongFizz = 0;

console.log(`${number} là số ${number % 2 === 0 ? "chẵn" : "lẻ"}`);
if (number > 0) {
  console.log(`${number} là số dương`);
} else if (number < 0) {
  console.log(`${number} là số âm`);
} else {
  console.log("Đây là số 0");
}
if (number > 0) {
  for (let i = 1; i <= number; i++) {
    console.log(i);
  }
} else {
  console.log("Giá trị n không hợp lệ để tạo dãy số");
}

// câu 2:
let sumFizz = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else console.log(i);
}
console.log(`Tổng của tất cả các chữ số đã in ra chữ 'Fizz" là: ${sumFizz}`);
