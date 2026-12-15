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
