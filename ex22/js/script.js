const nutCongGat = document.querySelector('#cong-gat');
const trangThai = document.querySelector('#trang-thai');

function apDungCheDo(toi) {
    document.body.classList.toggle('toi', toi);
    nutCongGat.setAttribute('aria-checked', String(toi));
    nutCongGat.setAttribute(
        'aria-label',
        toi ? 'Tắt chế độ tối' : 'Bật chế độ tối'
    );
    trangThai.innerHTML = toi
        ? 'Đây là giao diện ở chế độ <strong>TỐI</strong> (đang bật).'
        : 'Đây là giao diện ở chế độ <strong>SÁNG</strong> (đang bật).';

    localStorage.setItem('che-do-bai-22', toi ? 'toi' : 'sang');
}

nutCongGat.addEventListener('click', () => {
    apDungCheDo(!document.body.classList.contains('toi'));
});

const cheDoDaLuu = localStorage.getItem('che-do-bai-22');
apDungCheDo(
    cheDoDaLuu
        ? cheDoDaLuu === 'toi'
        : window.matchMedia('(prefers-color-scheme: dark)').matches
);
