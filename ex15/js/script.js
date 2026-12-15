const phepTinh = document.querySelector('#phep-tinh');
const ketQua = document.querySelector('#ket-qua');
const banPhim = document.querySelector('.ban-phim');

let bieuThuc = '';
let ketQuaHienTai = '0';
let giaTriHienTai = null;
let vuaTinhXong = false;

function tinhGiaTri(bieuThucCanTinh) {
    const nguon = bieuThucCanTinh
        .replaceAll('×', '*')
        .replaceAll('÷', '/')
        .replaceAll('−', '-')
        .replace(/\s/g, '');
    const tokens = nguon.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);

    if (!tokens || tokens.join('') !== nguon || tokens.length === 0) {
        return null;
    }

    let viTri = 0;

    function docBieuThuc() {
        let giaTri = docSoHang();

        while (tokens[viTri] === '+' || tokens[viTri] === '-') {
            const toanTu = tokens[viTri++];
            const soBenPhai = docSoHang();
            giaTri = toanTu === '+' ? giaTri + soBenPhai : giaTri - soBenPhai;
        }

        return giaTri;
    }

    function docSoHang() {
        let giaTri = docDau();

        while (tokens[viTri] === '*' || tokens[viTri] === '/') {
            const toanTu = tokens[viTri++];
            const soBenPhai = docDau();

            if (toanTu === '/' && soBenPhai === 0) {
                throw new Error('Không thể chia cho 0');
            }

            giaTri = toanTu === '*' ? giaTri * soBenPhai : giaTri / soBenPhai;
        }

        return giaTri;
    }

    function docDau() {
        if (tokens[viTri] === '+') {
            viTri++;
            return docDau();
        }

        if (tokens[viTri] === '-') {
            viTri++;
            return -docDau();
        }

        return docHauTo();
    }

    function docHauTo() {
        let giaTri = docSoChinh();

        while (tokens[viTri] === '%') {
            viTri++;
            giaTri /= 100;
        }

        return giaTri;
    }

    function docSoChinh() {
        const token = tokens[viTri++];

        if (token === '(') {
            const giaTri = docBieuThuc();

            if (tokens[viTri++] !== ')') {
                throw new Error('Thiếu dấu đóng ngoặc');
            }

            return giaTri;
        }

        if (token === undefined || !/^(?:\d+\.?\d*|\.\d+)$/.test(token)) {
            throw new Error('Biểu thức không hợp lệ');
        }

        return Number(token);
    }

    try {
        const ketQuaCuoi = docBieuThuc();

        if (viTri !== tokens.length || !Number.isFinite(ketQuaCuoi)) {
            return null;
        }

        return Number(ketQuaCuoi.toPrecision(12));
    } catch {
        return null;
    }
}

function dinhDangSo(giaTri) {
    if (Math.abs(giaTri) >= 1e12 || (giaTri !== 0 && Math.abs(giaTri) < 1e-9)) {
        return giaTri.toExponential(6).replace('e+', 'e');
    }

    return new Intl.NumberFormat('vi-VN', {
        maximumFractionDigits: 10,
    }).format(giaTri);
}

function capNhatManHinh() {
    phepTinh.textContent = bieuThuc || '0';
    phepTinh.scrollLeft = phepTinh.scrollWidth;

    if (!bieuThuc) {
        ketQuaHienTai = '0';
        giaTriHienTai = null;
    } else {
        const giaTriMoi = tinhGiaTri(bieuThuc);

        if (giaTriMoi !== null) {
            giaTriHienTai = giaTriMoi;
            ketQuaHienTai = dinhDangSo(giaTriMoi);
        }
    }

    ketQua.textContent = ketQuaHienTai;
}

function themKyTu(kyTu) {
    if (vuaTinhXong) {
        if (/^[0-9.]$/.test(kyTu) || kyTu === '(') {
            bieuThuc = '';
            ketQuaHienTai = '0';
        } else if (/^[+−×÷%]$/.test(kyTu)) {
            bieuThuc = giaTriHienTai === null ? '' : String(giaTriHienTai);
        }

        vuaTinhXong = false;
    }

    const kyTuCuoi = bieuThuc.at(-1) || '';

    if (/^[0-9]$/.test(kyTu)) {
        if (kyTuCuoi === ')' || kyTuCuoi === '%') {
            bieuThuc += '×';
        }

        bieuThuc += kyTu;
    } else if (kyTu === '.') {
        if (kyTuCuoi === ')' || kyTuCuoi === '%') {
            bieuThuc += '×0.';
        } else {
            const soHienTai = bieuThuc.split(/[+−×÷()%]/).at(-1);

            if (soHienTai.includes('.')) {
                return;
            }

            bieuThuc += soHienTai ? '.' : '0.';
        }
    } else if (['+', '−', '×', '÷'].includes(kyTu)) {
        if (!bieuThuc && kyTu !== '−') {
            return;
        }

        if (/[+−×÷]/.test(kyTuCuoi)) {
            if (kyTu === '−' && kyTuCuoi !== '−') {
                bieuThuc += kyTu;
            } else {
                bieuThuc = bieuThuc.slice(0, -1) + kyTu;
            }
        } else {
            bieuThuc += kyTu;
        }
    } else if (kyTu === '(') {
        if (/[0-9)%]/.test(kyTuCuoi)) {
            bieuThuc += '×';
        }

        bieuThuc += kyTu;
    } else if (kyTu === ')') {
        const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
        const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;

        if (soNgoacMo > soNgoacDong && /[0-9)%]/.test(kyTuCuoi)) {
            bieuThuc += kyTu;
        }
    } else if (kyTu === '%') {
        if (/[0-9)%]/.test(kyTuCuoi)) {
            bieuThuc += kyTu;
        }
    }

    capNhatManHinh();
}

function tinhKetQua() {
    if (!bieuThuc) {
        return;
    }

    const giaTri = tinhGiaTri(bieuThuc);

    if (giaTri === null) {
        ketQuaHienTai = 'Lỗi';
        giaTriHienTai = null;
    } else {
        giaTriHienTai = giaTri;
        ketQuaHienTai = dinhDangSo(giaTri);
    }

    vuaTinhXong = true;
    ketQua.textContent = ketQuaHienTai;
}

function xoaManHinh() {
    bieuThuc = '';
    ketQuaHienTai = '0';
    giaTriHienTai = null;
    vuaTinhXong = false;
    capNhatManHinh();
}

function xuLyGiaTri(giaTri) {
    if (giaTri === 'C') {
        xoaManHinh();
    } else if (giaTri === '=') {
        tinhKetQua();
    } else {
        themKyTu(giaTri);
    }
}

banPhim.addEventListener('click', (suKien) => {
    const nut = suKien.target.closest('button[data-value]');

    if (nut) {
        xuLyGiaTri(nut.dataset.value);
    }
});

document.addEventListener('keydown', (suKien) => {
    if (suKien.ctrlKey || suKien.metaKey || suKien.altKey) {
        return;
    }

    let giaTri = suKien.key;

    if (giaTri === 'Enter' || giaTri === '=') {
        giaTri = '=';
    } else if (giaTri === 'Escape' || giaTri === 'Delete') {
        giaTri = 'C';
    } else if (giaTri === 'Backspace') {
        suKien.preventDefault();
        bieuThuc = bieuThuc.slice(0, -1);
        vuaTinhXong = false;
        capNhatManHinh();
        return;
    } else if (giaTri === '*') {
        giaTri = '×';
    } else if (giaTri === '/') {
        giaTri = '÷';
    } else if (giaTri === '-') {
        giaTri = '−';
    } else if (giaTri.toLowerCase() === 'c') {
        giaTri = 'C';
    }

    if (/^[0-9.+−×÷%()=]$/.test(giaTri) || giaTri === 'C') {
        suKien.preventDefault();
        xuLyGiaTri(giaTri);
    }
});

capNhatManHinh();
