const booksId = [];
const booksName = [];
const booksCategory = [];
const inventoryQuantity = [];

let input = +prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?");

if (input > 0) {
    for (let i = 1; i <= input; i++) {
        let inputBooksId = prompt(`Nhập mã sách thứ ${i}: `);
        booksId.push(inputBooksId);
        for (let j = 0; j < booksId.length; j++) {
        if (booksId[j] === id) {
        id = "";
        }
        }
        if (inputBooksId != "") {
            let inputBooksName = prompt(`Nhập tên sách thứ ${i}: `);
            booksName.push(inputBooksName);
            if (inputBooksName != "") {
                let inputBooksCategory = prompt(`Nhập các thể loại của sách thứ ${i}: `);
                booksCategory.push(inputBooksCategory);
                let inputInventoryQuantity = +prompt(`Nhập số lượng tồn kho của sách thứ ${i}: `);
                if (inputInventoryQuantity >= 0) {
                    inventoryQuantity.push(inputInventoryQuantity);
                }
            }
        }
    }
    let count = 0;
    for (let i = 0; i < booksCategory.length; i++) {
        if (booksCategory[i].toLowerCase().indexOf("lập trình") !== -1) {
        count++;
        }
    }
    console.log("Tổng số sách thuộc thể loại 'Lập trình':", count);

    console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
    for (let i = 0; i < booksCategory.length; i++) {
        if (booksCategory[i].toLowerCase().indexOf("JavaScript") !== -1 && booksCategory[i].toLowerCase().indexOf("Web") !== -1) {
        console.log(`${booksId[i]}`);
        }
    }

    let minIndex = 0;
    for (let i = 1; i < inventoryQuantity.length; i++) {
        if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
        minIndex = i;
        }
    }

    console.log("Loại sách có số lượng tồn kho thấp nhất:");
    console.log(`Mã sách: ${booksId[minIndex]}, Tên sách: ${booksName[minIndex]}, Tồn kho: ${inventoryQuantity[minIndex]}`);

}