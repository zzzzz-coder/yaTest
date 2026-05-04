window.requestAnimationFrame = window.requestAnimationFrame 
    || window.webkitRequestAnimationFrame 
    || function (cb) { return setTimeout(cb, 16); };

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;

        e.preventDefault();

        if ('scrollBehavior' in document.documentElement.style) {
            target.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo(0, target.offsetTop);
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
    const plane = document.querySelector(".details__transformation_table__plane_img");
    if (plane) {
        let currentX = 0;
        let currentY = 0;

        function movePlane() {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 10 - 5;
            const duration = 1000 + Math.random() * 1000;

            plane.style.transition = `transform ${duration}ms ease-in-out`;
            plane.style.transform = `translate(${randomX}px, ${randomY}px)`;
        }
        movePlane();
        setInterval(() => {
            movePlane();
        }, 1800);
    }

    const sloganTexts = [
        "Дело помощи утопающим — дело рук самих утопающих!",
        "Шахматы двигают вперед не только культуру, но и экономику!",
        "Лед тронулся, господа присяжные заседатели!"
    ];

    const lentBlocks = document.querySelectorAll(".slogans_lent");

    lentBlocks.forEach((lent) => {
        const track = document.createElement("div");
        track.className = "slogans_lent__track";

        function createSet() {
            const fragment = document.createDocumentFragment();

            sloganTexts.forEach(text => {
                const span = document.createElement("span");
                span.className = "slogans_lent__slogan";
                span.textContent = text;
                fragment.appendChild(span);
            });

            return fragment;
        }

        for (let i = 0; i < 6; i++) {
            track.appendChild(createSet());
        }

        lent.appendChild(track);

        let pos = 0;
        const speed = 1; 

        function animate() {
            pos -= speed;

            const firstSetWidth = track.scrollWidth / 6;

            if (Math.abs(pos) >= firstSetWidth) {
                pos = 0;
            }

            track.style.transform = `translateX(${pos}px)`;
            requestAnimationFrame(animate);
        }

        animate();
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const layout = document.querySelector(".details__transformation_layout");
    const groups = document.querySelectorAll(".details__transformation_group");
    const btnLeft = document.querySelector(".details__scroll_controllers__button_left");
    const btnRight = document.querySelector(".details__scroll_controllers__button_right");
    const counter = document.querySelector(".details__scroll_controllers__lists_nums");

    if (!layout || !groups.length || !btnLeft || !btnRight) return;

    let currentIndex = 0;

    function getSlideWidth() {
        const first = groups[0];
        const gap = 25; 
        return first.offsetWidth + gap;
    }

    function updateSlider() {
        if (window.innerWidth > 900) {
            layout.style.transform = "translateX(0)";
            counter.innerHTML = "";
            return;
        }

        const moveX = -(currentIndex * getSlideWidth());
        layout.style.transform = `translateX(${moveX}px)`;

        counter.innerHTML = "";

        groups.forEach((_, index) => {
            const dot = document.createElement("span");
            dot.classList.add("details__dot");

            if (index === currentIndex) {
                dot.classList.add("details__dot_active");
            }

            counter.appendChild(dot);
        });

        btnLeft.classList.toggle(
            "details__scroll_controllers__button_disabled",
            currentIndex === 0
        );

        btnRight.classList.toggle(
            "details__scroll_controllers__button_disabled",
            currentIndex === groups.length - 1
        );

        btnLeft.disabled = currentIndex === 0;
        btnRight.disabled = currentIndex === groups.length - 1;
    }

    function equalizeTransformationHeights() {
        const groups = document.querySelectorAll(".details__transformation_group");

        if (window.innerWidth > 900) {
            groups.forEach(group => {
                group.style.height = "";
            });
            return;
        }

        if (window.innerWidth <= 500) {
            groups.forEach(group => {
                group.style.height = "243px";
            });
            return;
        }

        let maxHeight = 0;

        groups.forEach(group => {
            group.style.height = "auto";
            if (group.offsetHeight > maxHeight) {
                maxHeight = group.offsetHeight;
            }
        });

        groups.forEach(group => {
            group.style.height = `${maxHeight}px`;
        });
    }

    btnRight.addEventListener("click", () => {
        if (window.innerWidth > 900) return;
        if (currentIndex < groups.length - 1) {
            currentIndex++;
            updateSlider();
        }
    });

    btnLeft.addEventListener("click", () => {
        if (window.innerWidth > 900) return;
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    window.addEventListener("resize", () => {
        updateSlider();
        equalizeTransformationHeights();
    });

    updateSlider();
    equalizeTransformationHeights();
});

document.addEventListener("DOMContentLoaded", () => {
    const slider = document.querySelector(".players_slider");
    const track = document.querySelector(".players__slider_lent");
    const slides = document.querySelectorAll(".players__slider_lent__player_data");
    const btnLeft = document.querySelector(".players__scroll_controllers__button_left");
    const btnRight = document.querySelector(".players__scroll_controllers__button_right");
    const currentNum = document.querySelector(".players__scroll_controllers__viev_list");
    const totalNum = document.querySelectorAll(".players__scroll_controllers__total_list")[1];

    if (!slider || !track || !slides.length) return;

    let currentIndex = 0;

    function getVisibleSlides() {
        if (window.innerWidth <= 900) return 1;
        if (window.innerWidth <= 1380) return 2;
        return 3;
    }

    function getMaxIndex() {
        return slides.length - getVisibleSlides();
    }

    function updateSlider() {
        const visible = getVisibleSlides();
        const maxIndex = getMaxIndex();

        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        const slideWidth = slides[0].getBoundingClientRect().width;
        const moveX = -(currentIndex * slideWidth);

        track.style.transform = `translateX(${moveX}px)`;

        currentNum.textContent = Math.min(currentIndex + visible, slides.length);
        totalNum.textContent = slides.length;

        btnLeft.classList.toggle(
            "players__scroll_controllers__button_disabled",
            currentIndex === 0
        );

        btnRight.classList.toggle(
            "players__scroll_controllers__button_disabled",
            currentIndex === maxIndex
        );

        btnLeft.disabled = currentIndex === 0;
        btnRight.disabled = currentIndex === maxIndex;
    }

    let autoSlideInterval;

    function startAutoSlide() {
        stopAutoSlide();

        autoSlideInterval = setInterval(() => {
            currentIndex++;

            if (currentIndex > getMaxIndex()) {
                currentIndex = 0; // зацикливание
            }

            updateSlider();
        }, 4000);
    }

    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }

    btnRight.addEventListener("click", () => {
        if (currentIndex < getMaxIndex()) {
            currentIndex++;
            updateSlider();
        }
    });

    btnLeft.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    window.addEventListener("resize", updateSlider);

    updateSlider();
    startAutoSlide();
    slider.addEventListener("mouseenter", stopAutoSlide);
    slider.addEventListener("mouseleave", startAutoSlide);
});