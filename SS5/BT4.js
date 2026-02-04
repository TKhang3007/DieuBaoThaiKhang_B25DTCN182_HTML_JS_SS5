const booksId = [];
const booksName = [];
const bookStatus = [];

let input = +prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay? ");

if (input > 0) {
    for (let i = 0; i < input; i++) {
        let inputBooksId = prompt("Nhập mã sách: ");
        let inputBooksName = prompt("Nhập tên sách: ");
        let inputBookStatus = prompt("Nhập tình trạng ban đầu (chọn số 1-3):");
        bookStatus[1] = "Hỏng nhẹ";
        bookStatus[2] = "Hỏng nặng";
        bookStatus[3] = "Cần sửa gấp";
        booksId.push(inputBooksId);
        booksName.push(inputBooksName);
        bookStatus.push(inputBookStatus);

        console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[inputBookStatus]}`);    
    }

    let choice;

    do {
        choice = +prompt(`
1: Sửa tình trạng một cuốn sách
2: Loại bỏ (xóa) một cuốn sách khỏi danh sách
0: Kết thúc và in báo cáo cuối`)
        switch (choice) {
            case 1:
                const bookCodeToBeCorrected = prompt("Nhập mã sách cần sửa: ");
                const resultSearch = booksId.indexOf(bookCodeToBeCorrected);

                if (resultSearch !== -1) {
                    for (i = 0; i < input; i++) {
                        const newCondition = +prompt("Nhập tình trạng mới (1-5)");
                        bookStatus[1] = "Hỏng nhẹ";
                        bookStatus[2] = "Hỏng nặng";
                        bookStatus[3] = "Cần sửa gấp";
                        bookStatus[4] = "Đã sửa xong";
                        bookStatus[5] = "Loại bỏ";
                        bookStatus.push(newCondition);
                        console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[newCondition]}`);
                    }
                } else {
                    console.log("Không tìm thấy mã sách!")
                }
                break;
            case 2:
                let id = prompt("Nhập mã sách cần xóa:");
                for (let i = 0; i < booksId.length; i++) {
                    if (booksId[i] === id) {
                        booksId.splice(i, 1);
                        booksName.splice(i, 1);
                        bookStatus.splice(i, 1);
                       break;
                    }
                }
                break;
            case 0:
                let done = 0;
                let remove = 0;
                for (let i = 0; i < bookStatus.length; i++) {
                    if (bookStatus[i] === "Đã sửa xong") {
                        done++;
                    }
                    if (bookStatus[i] === "Loại bỏ") {
                        remove++;
                    }
                }
                console.log("Tổng số sách còn lại:", booksId.length);
                console.log("Số sách đã sửa xong:", done);
                console.log("Số sách loại bỏ:", remove);
                break;
            default:
                alert("Không hợp lệ, vui lòng chọn lại!")
                break;
        }
        
    } while (choice !== 0);
}