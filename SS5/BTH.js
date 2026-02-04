let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

let choice;
do {
    choice = +prompt(`
--- THƯ VIỆN KHOA HỌC ---
    1. Xem danh sách
    2. Thêm sách
    3. Mượn sách (Xóa)
    4. Cập nhật tên sách
    5. Sắp xếp A-Z
    0. Thoát
Nhập lựa chọn của bạn:
`)

        switch (choice) {
            case 0:
                alert("Đang thoát chương trình...");
                break;
            case 1:
                console.log("Số lượng sách trong kho: ", books.length);
                console.log("Danh sách các quyển sách trong kho: ");
                for (let i = 0; i < books.length; i++) {
                    console.log(`${i + 1}. ${books[i]}`);
                }
                alert("Xem danh sách tại Console F12");
                break;
            case 2:
                const bookNameAdd = prompt("Nhập tên sách cần thêm: ");
                books.push(bookNameAdd);

                alert("Thêm sách thành công");
                break;
            case 3:
                const bookBorrow = prompt("Nhập tên cuốn sách cần mượn");

                const resultSearch = books.indexOf(bookBorrow);

                if (resultSearch !== -1) {
                    alert(`Đã mượn cuốn sách ${bookBorrow}`);

                    books.splice(resultSearch, 1);
                } else {
                    alert(`Không có sách ${bookBorrow} trong kho`);
                }
                break;
            case 4:
                // Nhập tên sách cũ cần cập nhật
                const bookNameOld = prompt("Vui lòng nhập tên sách cần cập nhật:");

                // Tìm kiếm cuốn sách dựa vào tên
                const searchBookNameOld = books.indexOf(bookNameOld);

                // Xử lý kết quả trả về
                if (searchBookNameOld !== -1) {
                    const bookNameNew = prompt("Vui lòng nhập tên sách mới");

                    books[searchBookNameOld] = bookNameNew;
                    alert("Cập nhật sách thành công!")
                } else {

                }
                break;
            case 5:
                // Sắp xếp sách theo tên
                books.sort();
                for (let i = 0; i < books.length; i++) {
                    console.log(`${i + 1}. ${books[i]}`);
                }
                console.log("Danh sách sau khi sắp xếp: ", books);
                break;
        
            default:
                alert("Không hợp lệ, vui lòng chọn lại");
                break;
        }
} while (choice !== 0);