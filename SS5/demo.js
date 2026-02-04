// Cú pháp khai báo mảng
const numbers = [1, 2, 3, 4, 5, 6];
console.log("number: ", numbers);


// Các thông tin cơ bản của mảng
// 1. Cách lấy độ dài của mảng
console.log("Độ dài của mảng: ", numbers);


// 2.index bắt đầu ở vị trí 0 và kết thúc ở vị trí: độ dài mảng -1

// 3. Cách truy xuất phần tử trong mảng
console.log("Phần tử đầu tiên của mảng: ", numbers[0]);

// 4 Duyệt mảng
for (let i = 0; i< numbers.length; i++) {
    console.log("i: ", i);
    // i đại diện cho chỉ số của phần tử trong mảng
    // Giá trị của phần tử
    console.log("number: ", numbers[i]);
}

// Các thao tác làm việc với mảng (CRUD)
// C: Create (thêm phần tử vào mảng)
// 5.1. Thêm phần tử vào cuối mảng
numbers.push(7, 8, 9, 10);
console.log("number sau khi push: ", numbers);


// 5.2. Thêm phần tử vào một mảng
numbers.unshift(-1, 0);
console.log("number sau khi unshift: ", numbers);

// 5.3. Thêm phần tử vào 1 vị trí chỉ định
numbers.splice(1, 0, 100);


// 6. R: Read (duyệt mảng)

// 7 U: Update (cập nhật phần tử trong mảng)
numbers[1] = 200;
console.log("number sau khi cập nhật", numbers);


// 8. Xóa phần tử trong mảng
// 8.1 Xóa phần tử ở đầu mảng
const numberDeleteStart = numbers.shift();

console.log("number sau khi shift: ", numbers);
console.log("Phần tử vừa xóa là: ", numberDeleteStart);


// 8.2. Xóa phần tử ở cuối mảng
const numberDeleteEnd = numbers.pop();
console.log("number sau khi pop: ", numbers);
console.log("Phần tử vừa xóa là: ", numberDeleteEnd);

// 8.3. Xóa phần tử ở một vị trí chỉ định
numbers.splice(1, 3);
console.log("number sau khi xóa tại vị trí 1: ", numbers);

// 9. Tìm kiếm phần tử
const resultSearch = numbers.includes(6);
console.log("", resultSearch);


// 10. Nối mảng
const firstArray = [1, 2, 3, 4, 5];
const secondArray = [6, 7, 8, 9, 10];

const thirdArray = firstArray.concat(secondArray);

console.log("Mảng sau khi nối: ", thirdArray);


// Chuyển đổi từ chuỗi thành mảng
const fullName = "Nguyễn Văn Nam Khánh An Tâm";
const fullNameArray = fullName.split("");

console.log("Chuỗi sau khi chuyển đổi: ", fullNameArray[fullNameArray.length - 1]);


// Chuyển đổi từ mảng thành chuỗi
const str = ["H", "e", "l", 'l', "o"];

console.log(str.join(""));
