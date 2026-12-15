const formDangKy = document.querySelector('#form-dang-ky');
const hoTen = document.querySelector('#ho-ten');
const email = document.querySelector('#email');
const matKhau = document.querySelector('#mat-khau');
const xacNhanMatKhau = document.querySelector('#xac-nhan-mat-khau');

function datTrangThai(input, thongBao, hopLe, loi) {
    input.classList.toggle('loi', !hopLe);
    input.classList.toggle('ok', hopLe);
    input.setAttribute('aria-invalid', hopLe ? 'false' : 'true');
    thongBao.className = `thong-bao tb ${hopLe ? 'ok' : 'loi'}`;
    thongBao.textContent = hopLe ? '✓ Hợp lệ' : `✗ ${loi}`;
}

function kiemTraHoTen() {
    const giaTri = hoTen.value.trim();
    let loi = '';

    if (!giaTri) {
        loi = 'Họ và tên không được để trống';
    } else if (giaTri.length < 2) {
        loi = 'Họ và tên phải có ít nhất 2 ký tự';
    }

    datTrangThai(hoTen, document.querySelector('#loi-ho-ten'), !loi, loi);
    return !loi;
}

function kiemTraEmail() {
    const giaTri = email.value.trim();
    const bieuThucEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let loi = '';

    if (!giaTri) {
        loi = 'Email không được để trống';
    } else if (!bieuThucEmail.test(giaTri)) {
        loi = 'Email không hợp lệ (thiếu tên miền)';
    }

    datTrangThai(email, document.querySelector('#loi-email'), !loi, loi);
    return !loi;
}

function kiemTraMatKhau() {
    const giaTri = matKhau.value;
    let loi = '';

    if (!giaTri) {
        loi = 'Mật khẩu không được để trống';
    } else if (giaTri.length < 6) {
        loi = 'Mật khẩu phải có ít nhất 6 ký tự';
    }

    datTrangThai(matKhau, document.querySelector('#loi-mat-khau'), !loi, loi);

    if (xacNhanMatKhau.value || xacNhanMatKhau.classList.length > 0) {
        kiemTraXacNhanMatKhau();
    }

    return !loi;
}

function kiemTraXacNhanMatKhau() {
    const giaTri = xacNhanMatKhau.value;
    let loi = '';

    if (!giaTri) {
        loi = 'Vui lòng xác nhận mật khẩu';
    } else if (giaTri !== matKhau.value) {
        loi = 'Mật khẩu xác nhận không khớp';
    }

    datTrangThai(xacNhanMatKhau, document.querySelector('#loi-xac-nhan'), !loi, loi);
    return !loi;
}

function kiemTraToanBo() {
    return [
        kiemTraHoTen(),
        kiemTraEmail(),
        kiemTraMatKhau(),
        kiemTraXacNhanMatKhau(),
    ].every(Boolean);
}

hoTen.addEventListener('input', kiemTraHoTen);
email.addEventListener('input', kiemTraEmail);
matKhau.addEventListener('input', kiemTraMatKhau);
xacNhanMatKhau.addEventListener('input', kiemTraXacNhanMatKhau);

formDangKy.addEventListener('submit', (suKien) => {
    suKien.preventDefault();
    kiemTraToanBo();
});

kiemTraToanBo();
