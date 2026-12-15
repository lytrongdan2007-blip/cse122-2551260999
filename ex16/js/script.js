const formThem = document.querySelector('#form-them');
const inputNoiDung = document.querySelector('#noi-dung-moi');
const danhSachViet = document.querySelector('#danh-sach-viec');
const soViecConLai = document.querySelector('#so-viec-con-lai');

let idTiepTheo = 4;
let danhSach = [
    { id: 1, noiDung: 'Đọc chương HTML5 cơ bản', hoanThanh: true },
    { id: 2, noiDung: 'Làm bài tập CSS Grid', hoanThanh: false },
    { id: 3, noiDung: 'Quay video OBS nộp bài', hoanThanh: false },
];

function taoMucViec(viec) {
    const muc = document.createElement('li');
    muc.className = `muc-viec${viec.hoanThanh ? ' hoan-thanh' : ''}`;
    muc.dataset.id = String(viec.id);

    const nhan = document.createElement('label');
    nhan.className = 'nhan-viec';

    const checkBox = document.createElement('input');
    checkBox.type = 'checkbox';
    checkBox.checked = viec.hoanThanh;
    checkBox.setAttribute('aria-label', `Đánh dấu hoàn thành: ${viec.noiDung}`);

    const vanBan = document.createElement('span');
    vanBan.className = 'phan-van-ban';
    vanBan.textContent = viec.noiDung;

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut xoa';
    nutXoa.dataset.action = 'xoa';
    nutXoa.textContent = 'Xóa';
    nutXoa.setAttribute('aria-label', `Xóa việc: ${viec.noiDung}`);

    nhan.append(checkBox, vanBan);
    muc.append(nhan, nutXoa);
    return muc;
}

function capNhatSoLuong() {
    const soViecChuaHoanThanh = danhSach.filter((viec) => !viec.hoanThanh).length;

    if (soViecChuaHoanThanh === 0) {
        soViecConLai.textContent = 'Không còn việc chưa hoàn thành';
    } else if (soViecChuaHoanThanh === 1) {
        soViecConLai.textContent = 'Còn 1 việc chưa hoàn thành';
    } else {
        soViecConLai.textContent = `Còn ${soViecChuaHoanThanh} việc chưa hoàn thành`;
    }
}

function hienThiDanhSach() {
    danhSachViet.replaceChildren();

    if (danhSach.length === 0) {
        const mucTrong = document.createElement('li');
        mucTrong.className = 'muc-trong';
        mucTrong.textContent = 'Chưa có việc nào cần làm.';
        danhSachViet.append(mucTrong);
    } else {
        danhSachViet.append(...danhSach.map(taoMucViec));
    }

    capNhatSoLuong();
}

formThem.addEventListener('submit', (suKien) => {
    suKien.preventDefault();
    const noiDung = inputNoiDung.value.trim();

    if (!noiDung) {
        inputNoiDung.focus();
        return;
    }

    danhSach.push({ id: idTiepTheo++, noiDung, hoanThanh: false });
    inputNoiDung.value = '';
    hienThiDanhSach();
    inputNoiDung.focus();
});

inputNoiDung.addEventListener('keydown', (suKien) => {
    if (suKien.key === 'Enter' && !suKien.isComposing) {
        suKien.preventDefault();
        formThem.requestSubmit();
    }
});

danhSachViet.addEventListener('change', (suKien) => {
    const checkBox = suKien.target.closest('input[type="checkbox"]');

    if (!checkBox) {
        return;
    }

    const muc = checkBox.closest('.muc-viec');
    const viec = danhSach.find((item) => item.id === Number(muc.dataset.id));

    if (!viec) {
        return;
    }

    viec.hoanThanh = checkBox.checked;
    muc.classList.toggle('hoan-thanh', viec.hoanThanh);
    capNhatSoLuong();
});

danhSachViet.addEventListener('click', (suKien) => {
    const nutXoa = suKien.target.closest('button[data-action="xoa"]');

    if (!nutXoa) {
        return;
    }

    const muc = nutXoa.closest('.muc-viec');
    const id = Number(muc.dataset.id);
    danhSach = danhSach.filter((viec) => viec.id !== id);
    hienThiDanhSach();
    inputNoiDung.focus();
});

hienThiDanhSach();
