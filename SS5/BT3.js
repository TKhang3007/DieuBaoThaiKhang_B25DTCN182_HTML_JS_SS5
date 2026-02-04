const booksId = [];
const booksName = [];
const inventoryQuantity = [];

let input = +prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?");
if (input > 0) {
    for (let i = 0; i < input; i++) {
        const inputBooksId = prompt("Nhập mã sách: ");
        const inputBooksName = prompt("Nhập tên sách: ");
        const inputInventoryQuantity = prompt("Nhập số lượng tồn kho hiện tại (số nguyên ≥ 0): ");

        booksId.push(inputBooksId);
        booksName.push(inputBooksName);
        inventoryQuantity.push(inputInventoryQuantity);
    }

    console.log(`Danh sách cần xem xét bổ xung (${input} loại)`);
    
    for (i = 0; i < input; i++) {
        console.log(`${i + 1}. Mã: ${booksId[i]} - Tên: ${booksName[i]} - Còn: ${inventoryQuantity[i]} bản`);
        let count = 0;
        for (let i = 0; i < inventoryQuantity.length; i++) {
        if (inventoryQuantity[i].length <= 5) {
            count++;
            }
        }
        console.log(`Số sách có tồn kho <= 5 bản: ${count} loại`);
    }
}