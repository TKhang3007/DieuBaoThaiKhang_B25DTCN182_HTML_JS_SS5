let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let input = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?");

if (input > 0) {
    for (let i = 1; i <= input; i++) {
        let inputreaderCardIds = prompt(`Nhập mã thẻ bạn đọc thứ ${i}: `);
        readerCardIds.push(inputreaderCardIds);
        let id = "";
        for (let j = 0; j < readerCardIds.length; j++) {
        if (readerCardIds[j] === id) {
        id = "";
        }
        }
        if (inputreaderCardIds != "") {
            let inputReaderNames = prompt(`Nhập tên bạn đọc thứ ${i}: `);
            readerNames.push(inputReaderNames);
            if (inputReaderNames != "") {
                let inputBorrowedBookCodes = prompt(`Nhập chuỗi các mã sách của bạn đọc thứ ${i}: `);
                borrowedBookCodes.push(inputBorrowedBookCodes);
                let inputOverdueDays = +prompt(`Nhập số ngày quá hạn của bạn đọc thứ ${i}: `);
                if (inputOverdueDays >= 0) {
                    overdueDays.push(inputOverdueDays);
                }
            }
        }
    }
    let countExpired = 0;
    for (let i = 0; i < overdueDays.length; i++) {
        if (overdueDays[i] >= 10) {
        countExpired++;
        }
    }
    console.log(`Danh sách bạn đọc quá hạn (${input} người)`);
    for (i = 0; i < input; i++) {
        console.log(`${i+1}. Mã thẻ: ${readerCardIds[i]} | Tên: ${readerNames[i]} | Sách đang mượn: ${borrowedBookCodes[i]} | Quá hạn: ${overdueDays[i]}`);
    }
    console.log("...");
    console.log("");
    console.log(`Tổng số bạn đọc quá hạn ≥ 10 ngày: ${countExpired} người`);
    console.log("Các bạn đọc đang mượn cả sách JS và PYT :");
    for (let i = 0; i < borrowedBookCodes.length; i++) {
        if (borrowedBookCodes[i].toLowerCase().indexOf("JS") !== -1 && borrowedBookCodes[i].toLowerCase.indexOf("PYT") !== -1) {
            console.log(readerCardIds[i]);
        }
    }
    let maxIndex = 0;
    for (let i = 1; i < overdueDays.length; i++) {
        if (overdueDays[i] > overdueDays[maxIndex]) {
            maxIndex = i;
        }
    }
    console.log(`Bạn đọc có số ngày quá hạn cao nhất: ${readerNames[maxIndex]} (${readerNames[overdueDays]} ngày)`);
    let countDay7 = 0;
    for (let i = 0; i < overdueDays.length; i++) {
        if (overdueDays[i] >= 7) {
            countDay7++;
        }
    }
    if (countDay7 === 0) {
      console.log("Tình hình trả sách hôm nay khá tốt!");
    } else if (countDay7 <= 4) {
      console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
    } else {
      console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
    }
}