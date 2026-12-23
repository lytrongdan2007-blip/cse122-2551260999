document.querySelectorAll('[data-dialog]').forEach((nut) => {
    nut.addEventListener('click', () => {
        const dialog = document.getElementById(nut.dataset.dialog);

        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        }
    });
});

document.querySelectorAll('[data-close]').forEach((nut) => {
    nut.addEventListener('click', () => nut.closest('dialog').close());
});

// Bấm ra ngoài vùng nội dung (lớp backdrop) cũng đóng hộp thoại.
document.querySelectorAll('dialog.dialog-dia-danh').forEach((dialog) => {
    dialog.addEventListener('click', (suKien) => {
        const khung = dialog.getBoundingClientRect();
        const ngoaiKhung = suKien.clientX < khung.left || suKien.clientX > khung.right
            || suKien.clientY < khung.top || suKien.clientY > khung.bottom;

        if (ngoaiKhung) {
            dialog.close();
        }
    });
});

document.querySelectorAll('[data-accordion]').forEach((nut) => {
    nut.addEventListener('click', () => {
        const noiDung = document.getElementById(nut.dataset.accordion);
        const dangMo = noiDung.classList.contains('show');

        document.querySelectorAll('.accordion-collapse').forEach((phan) => {
            phan.classList.remove('show');
        });

        document.querySelectorAll('.accordion-button').forEach((nutAccordion) => {
            nutAccordion.classList.add('collapsed');
            nutAccordion.setAttribute('aria-expanded', 'false');
        });

        if (!dangMo) {
            noiDung.classList.add('show');
            nut.classList.remove('collapsed');
            nut.setAttribute('aria-expanded', 'true');
        }
    });
});
