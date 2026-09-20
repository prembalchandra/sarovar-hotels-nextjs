document.addEventListener('DOMContentLoaded', function () {
    var togglerBtn = document.querySelector('.sarovar-hotels-toggler-btn');
    var navBox = document.querySelector('.header-col-conter');
    var menuItems = document.querySelectorAll('.sarovar-hotels-menu-itme');
    var MOBILE_BREAKPOINT = 1200;

    menuItems.forEach(function (item) {
        if (item.querySelector('.sarovar-hotels-submenu-area')) {
            item.classList.add('has-submenu');
        }
    });

    function isMobile() {
        return window.innerWidth <= MOBILE_BREAKPOINT;
    }

    function openMenu() {
        navBox.classList.add('active');
        togglerBtn.classList.add('active');
        togglerBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navBox.classList.remove('active');
        togglerBtn.classList.remove('active');
        togglerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        menuItems.forEach(function (item) {
            item.classList.remove('submenu-open');
        });
    }

    togglerBtn.addEventListener('click', function () {
        if (navBox.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    menuItems.forEach(function (item) {
        if (!item.classList.contains('has-submenu')) {
            return;
        }
        var link = item.querySelector('.sarovar-hotels-menu-link');
        link.addEventListener('click', function (e) {
            if (!isMobile()) {
                return;
            }
            e.preventDefault();
            var isOpen = item.classList.contains('submenu-open');
            menuItems.forEach(function (other) {
                if (other !== item) {
                    other.classList.remove('submenu-open');
                }
            });
            item.classList.toggle('submenu-open', !isOpen);
        });
    });

    window.addEventListener('resize', function () {
        if (!isMobile()) {
            closeMenu();
        }
    });
});




 const expTabs = document.querySelectorAll(".experience-tabs li");
        const expMainImg = document.getElementById("expMainImg");
        const expCaption = document.getElementById("expCaption");

        expTabs.forEach(function (tab) {

            tab.addEventListener("click", function () {

                if (tab.classList.contains("active")) return;

                expTabs.forEach(function (t) {
                    t.classList.remove("active");
                });

                tab.classList.add("active");

                expMainImg.style.opacity = 0;

                setTimeout(function () {
                    expMainImg.src = tab.dataset.img;
                    expMainImg.alt = tab.textContent.trim();
                    expCaption.textContent = tab.dataset.text;
                    expMainImg.style.opacity = 1;
                }, 300);

            });

        });

        new Swiper(".wedding-thumbs", {

            loop: true,

            speed: 800,

            spaceBetween: 15,

            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },

            breakpoints: {

                0: {
                    slidesPerView: 2
                },

                576: {
                    slidesPerView: 3
                },

                992: {
                    slidesPerView: 3
                }

            }

        });

        let swiper;

        function initSwiper() {
            if (window.innerWidth <= 991) {
                if (!swiper) {
                    swiper = new Swiper(".instagramSlider", {
                        loop: true,
                        speed: 800,
                        spaceBetween: 15,
                        autoplay: {
                            delay: 2500,
                            disableOnInteraction: false,
                        },

                        breakpoints: {

                            0: {
                                slidesPerView: 2
                            },

                            768: {
                                slidesPerView: 2
                            }

                        }

                    });

                }

            } else {

                if (swiper) {
                    swiper.destroy(true, true);
                    swiper = null;
                }

            }

        }

        initSwiper();

        window.addEventListener("resize", initSwiper);
