const returnedBookArray = [];

const input = +prompt("Bạn muốn trả bao nhiêu cuốn sách?");

if (input > 0 ) {
    for (let i = 0; i < input; i++) {
        const bookAdd = prompt(`Nhập tên cuốn sách thứ ${i + 1}`);
        returnedBookArray.push(bookAdd);
    }
    console.log(`Tổng số sách đã được trả: ${input}`);
    console.log("Danh sách đã trả: ");
    for (i = 0; i < input; i++) {
        console.log(`${i+1}. ${returnedBookArray[i]}`);
    }
}