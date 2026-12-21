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
        const dangChon = viTri === slideDangChon;
        nut.classList.toggle('active', dangChon);
        if (dangChon) {
            nut.setAttribute('aria-current', 'true');
        } else {
            nut.removeAttribute('aria-current');
        }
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
                const dangChon = viTriNut === indexGanNhat;
                nut.classList.toggle('active', dangChon);
                if (dangChon) {
                    nut.setAttribute('aria-current', 'true');
                } else {
                    nut.removeAttribute('aria-current');
                }
            });
        }
    }
});

document.querySelectorAll('[data-tab]').forEach((nut) => {
    nut.addEventListener('click', () => {
        document.querySelectorAll('[data-tab]').forEach((tab) => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        });
        document.querySelectorAll('.tab-pane').forEach((pane) => {
            pane.classList.remove('active');
        });

        nut.classList.add('active');
        nut.setAttribute('aria-selected', 'true');
        document.getElementById(nut.dataset.tab).classList.add('active');
    });
});
