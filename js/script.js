// Hamburger

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});


// Image slider portfolio

document.addEventListener('DOMContentLoaded', function () {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');

    let activeIndex = 2;
    const totalSlides = slides.length;


    updateSlider();


    function updateSlider() {

        slides.forEach(slide => slide.classList.remove('active'));
        if (slides[activeIndex]) {
            slides[activeIndex].classList.add('active');
        }

        slides.forEach((slide, index) => {
            let position = index - activeIndex;

            slide.style.transform = '';
            slide.style.opacity = '1';
            slide.style.zIndex = '1';

            if (position === 0) {
                slide.style.transform = 'translateX(0)';
                slide.style.zIndex = '10';
            } else if (position === -1) {
                slide.style.transform = 'translateX(-380px)';
            } else if (position === -2) {
                slide.style.transform = 'translateX(-720px)';
            } else if (position === 1) {
                slide.style.transform = 'translateX(380px)';
            } else if (position === 2) {
                slide.style.transform = 'translateX(720px)';
            } else {
                slide.style.opacity = '0';
                slide.style.pointerEvents = 'none';

                if (position < 0) {
                    slide.style.transform = 'translateX(-1000px)';
                } else {
                    slide.style.transform = 'translateX(1000px)';
                }
            }

            if (window.innerWidth <= 992) {
                if (position === -1) slide.style.transform = 'translateX(-320px)';
                if (position === -2) slide.style.transform = 'translateX(-600px)';
                if (position === 1) slide.style.transform = 'translateX(320px)';
                if (position === 2) slide.style.transform = 'translateX(600px)';
            }

            if (window.innerWidth <= 768) {
                if (position === -1) slide.style.transform = 'translateX(-280px)';
                if (position === -2) slide.style.transform = 'translateX(-520px)';
                if (position === 1) slide.style.transform = 'translateX(280px)';
                if (position === 2) slide.style.transform = 'translateX(520px)';
            }

            if (window.innerWidth <= 576) {
                if (position === -1) slide.style.transform = 'translateX(-220px)';
                if (position === -2) {
                    slide.style.transform = 'translateX(-400px)';
                    slide.style.opacity = '0';
                }
                if (position === 1) slide.style.transform = 'translateX(220px)';
                if (position === 2) {
                    slide.style.transform = 'translateX(400px)';
                    slide.style.opacity = '0';
                }
            }

            if (window.innerWidth <= 400) {
                if (position === -1) slide.style.transform = 'translateX(-180px)';
                if (position === 1) slide.style.transform = 'translateX(180px)';
                if (Math.abs(position) >= 2) {
                    slide.style.display = 'none';
                } else {
                    slide.style.display = 'block';
                }
            }
        });
    }

    prevBtn.addEventListener('click', function () {
        if (activeIndex > 0) {
            activeIndex--;
            updateSlider();
        }
    });

    nextBtn.addEventListener('click', function () {
        if (activeIndex < totalSlides - 1) {
            activeIndex++;
            updateSlider();
        }
    });

    window.addEventListener('resize', updateSlider);

    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;

        if (touchEndX < touchStartX - swipeThreshold) {
            if (activeIndex < totalSlides - 1) {
                activeIndex++;
                updateSlider();
            }
        } else if (touchEndX > touchStartX + swipeThreshold) {
            if (activeIndex > 0) {
                activeIndex--;
                updateSlider();
            }
        }
    }
});


// frequently asked


const items = document.querySelectorAll('.accordion-item');

items.forEach(item => {
  const header = item.querySelector('.accordion-header');
  header.addEventListener('click', () => {
    items.forEach(i => {
      if (i !== item) {
        i.classList.remove('active');
        i.querySelector('.accordion-header').classList.remove('active');
        i.querySelector('.accordion-header .icon').innerHTML = '<i class="fas fa-plus"></i>';
        i.querySelector('.accordion-content').classList.remove('open');
      }
    });

    const isActive = item.classList.contains('active');
    header.classList.toggle('active');
    item.classList.toggle('active');
    item.querySelector('.accordion-content').classList.toggle('open');
    header.querySelector('.icon').innerHTML = isActive
      ? '<i class="fas fa-plus"></i>'
      : '<i class="fas fa-minus"></i>';
  });
});
