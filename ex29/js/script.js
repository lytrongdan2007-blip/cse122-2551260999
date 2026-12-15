const cacTrang = [...document.querySelectorAll('.page-item:not(.disabled)')];

cacTrang.forEach((muc) => {
    muc.addEventListener('click', (suKien) => {
        suKien.preventDefault();

        if (muc.querySelector('.page-link')?.textContent?.trim().match(/^[123]$/)) {
            document.querySelectorAll('.page-item').forEach((phanTu) => {
                phanTu.classList.remove('active');
            });
            muc.classList.add('active');
        }
    });
});
