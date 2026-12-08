const formLich = document.getElementById("form-lich");
const ngayNhap = document.getElementById("ngay-nhap");
const thangNhap = document.getElementById("thang-nhap");
const namNhap = document.getElementById("nam-nhap");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
});

function vietHoaChuoi(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function hienThiLoiChao() {
    const gio = new Date().getHours();
    let loiChao;

    if (gio < 12) {
        loiChao = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao = "Chào buổi chiều!";
    } else {
        loiChao = "Chào buổi tối!";
    }

    document.getElementById("loi-chao").textContent = loiChao;
}

function capNhatLich(ngay, thang, nam) {
    const ngayHopLe = Number.isInteger(ngay)
        && Number.isInteger(thang)
        && Number.isInteger(nam)
        && nam >= 1
        && thang >= 1
        && thang <= 12
        && ngay >= 1;

    if (!ngayHopLe) {
        return false;
    }

    const date = new Date(nam, thang - 1, ngay);
    if (
        date.getFullYear() !== nam
        || date.getMonth() !== thang - 1
        || date.getDate() !== ngay
    ) {
        return false;
    }

    document.getElementById("nam").textContent = String(nam);
    document.getElementById("thang").textContent = `Tháng ${thang}`;
    document.getElementById("ngay").textContent = String(ngay);
    document.getElementById("thu").textContent =
        vietHoaChuoi(dinhDangThu.format(date));

    return true;
}

const homNay = new Date();
ngayNhap.value = homNay.getDate();
thangNhap.value = homNay.getMonth() + 1;
namNhap.value = homNay.getFullYear();

hienThiLoiChao();
capNhatLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());

formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = Number(ngayNhap.value);
    const thang = Number(thangNhap.value);
    const nam = Number(namNhap.value);

    if (!capNhatLich(ngay, thang, nam)) {
        alert("Ngày, tháng hoặc năm không hợp lệ.");
    }
});
