const anh = document.querySelector('#anh-hieu-ung');
const cacNut = document.querySelectorAll('.nut-hieu-ung');

function xoaHieuUngCu() {
    [...anh.classList]
        .filter((tenLop) => tenLop.startsWith('hieu-ung-'))
        .forEach((tenLop) => anh.classList.remove(tenLop));
}

function chonHieuUng(nut) {
    cacNut.forEach((phanTu) => phanTu.classList.remove('chon'));
    nut.classList.add('chon');

    xoaHieuUngCu();
    anh.classList.add(`hieu-ung-${nut.dataset.effect}`);
}

cacNut.forEach((nut) => {
    nut.addEventListener('click', () => chonHieuUng(nut));
});

cacNut[0].classList.add('chon');
anh.classList.add('hieu-ung-gray');
