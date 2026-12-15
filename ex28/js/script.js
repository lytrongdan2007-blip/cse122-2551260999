const carousel = document.querySelector('#carousel-anh');
const slides = [...carousel.querySelectorAll('.slide')];
const nutDau = [...document.querySelectorAll('[data-slide]')];
let slideDangChon = 0;

function hienThiSlide(index) {
    slideDangChon = (index + slides.length) % slides.length;
    carousel.scrollTo({
        left: slides[slideDangChon].offsetLeft,
        behavior: 'smooth',
    });

    nutDau.forEach((nut, viTri) => {
        nut.classList.toggle('active', viTri === slideDangChon);
    });
}

document.querySelectorAll('[data-carousel]').forEach((nut) => {
    nut.addEventListener('click', () => {
        hienThiSlide(slideDangChon + (nut.dataset.carousel === 'next' ? 1 : -1));
    });
});

nutDau.forEach((nut) => {
    nut.addEventListener('click', () => hienThiSlide(Number(nut.dataset.slide)));
});

carousel.addEventListener('scroll', () => {
    const viTri = carousel.scrollLeft / slides[0].offsetWidth;

    if (Number.isFinite(viTri)) {
        const indexGanNhat = Math.round(viTri);

        if (indexGanNhat >= 0 && indexGanNhat < slides.length) {
            slideDangChon = indexGanNhat;
            nutDau.forEach((nut, viTriNut) => {
                nut.classList.toggle('active', viTriNut === indexGanNhat);
            });
        }
    }
});

document.querySelectorAll('[data-tab]').forEach((nut) => {
    nut.addEventListener('click', () => {
        document.querySelectorAll('[data-tab]').forEach((tab) => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-pane').forEach((pane) => {
            pane.classList.remove('active');
        });

        nut.classList.add('active');
        document.getElementById(nut.dataset.tab).classList.add('active');
    });
});
