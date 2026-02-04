const overdueBook = [];

let input = +prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?");

if (input > 0) {
    for (let i = 0; i < input; i++) {
        const bookAdd = prompt(`Nhập tên cuốn sách thứ ${i + 1}`);
        overdueBook.push(bookAdd);
    }
    console.log(`Tổng số sách bị trả muộn: ${input}`);
    console.log("Danh sách sách bị trả muộn:");
    
    for (i = 0; i < input; i++) {
        console.log(`${i+1}. ${overdueBook[i]}`);
    }

    let count = 0;
    for (let i = 0; i < overdueBook.length; i++) {
    if (overdueBook[i].length > 20) {
    count++;
    }
    }
    console.log(`Số lượng sách có hơn 20 ký tự là: ${count}`);
}