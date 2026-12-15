const formDangKy = document.querySelector('#frmClb');
const ketQua = document.querySelector('#ketQua');

formDangKy.addEventListener('submit', (suKien) => {
    suKien.preventDefault();

    if (!formDangKy.checkValidity()) {
        formDangKy.reportValidity();
        return;
    }

    const hoTen = formDangKy.elements.hoTen.value.trim();
    const maSv = formDangKy.elements.maSv.value.trim();
    const lop = formDangKy.elements.lop.value;
    const kyNang = formDangKy.querySelector('input[name="kn"]:checked')?.value || '';

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove('d-none');
});

formDangKy.addEventListener('reset', () => {
    window.requestAnimationFrame(() => {
        ketQua.classList.add('d-none');
        ketQua.textContent = '';
    });
});
