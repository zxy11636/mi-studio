document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. MOBILE MENU (BURGER)
    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('nav-menu');

    if (burgerBtn && navMenu) {
        // Открытие/закрытие по клику на бургер
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Закрытие меню при клике на любую ссылку
        const navLinks = navMenu.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // =========================================
    // 2. SCROLL ANIMATIONS (REVEAL)
    // =========================================
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');

                // Запуск анимации изображений с маской
                const imgReveal = reveal.querySelector('.image-reveal');
                if (imgReveal) imgReveal.classList.add('revealed');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Запуск при загрузке для Hero

    // =========================================
    // 3. SMOOTH SCROLL WITH HEADER OFFSET
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            const header = document.querySelector('.header');
            const headerHeight = header ? header.offsetHeight : 80;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });

    // =========================================
    // 4. AMBIENT GLOW (Свечение за курсором)
    // =========================================
    const glow = document.querySelector('.ambient-glow');
    if (glow) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let glowX = mouseX;
        let glowY = mouseY;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateGlow() {
            glowX += (mouseX - glowX) * 0.08;
            glowY += (mouseY - glowY) * 0.08;

            glow.style.setProperty('--x', `${glowX}px`);
            glow.style.setProperty('--y', `${glowY}px`);

            requestAnimationFrame(animateGlow);
        }
        animateGlow();
    }

    // =========================================
    // 5. MAGNETIC BUTTONS
    // =========================================
    const magneticButtons = document.querySelectorAll('.btn');

    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const distanceX = e.clientX - centerX;
            const distanceY = e.clientY - centerY;

            const strength = 0.35;

            this.style.transform = `translate(${distanceX * strength}px, ${distanceY * strength}px)`;
        });

        btn.addEventListener('mouseleave', function () {
            this.style.transform = 'translate(0px, 0px)';
            this.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
        });

        btn.addEventListener('mouseenter', function () {
            this.style.transition = 'none';
        });
    });

    // =========================================
    // 6. 3D TILT EFFECT (Карточки)
    // =========================================
    document.querySelectorAll('.service-card, .contact-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            card.style.transition = 'transform 0.5s ease';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

    // =========================================
    // 7. COUNT-UP ANIMATION (Исправленная версия)
    // =========================================
    // =========================================
    // 7. COUNT-UP ANIMATION (FIXED v2)
    // =========================================
    function animateCounter(element, target, duration = 2000, suffix = '') {
        // Гарантируем, что начинаем с 0 + суффикс
        element.textContent = '0' + suffix;

        let start = 0;
        const increment = target / (duration / 16);
        let startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Easing для плавного старта и финиша
            const easeProgress = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            const current = Math.floor(easeProgress * target);
            element.textContent = current.toLocaleString('ru-RU') + suffix;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                // Финальное значение точно в цель
                element.textContent = target.toLocaleString('ru-RU') + suffix;
            }
        }
        requestAnimationFrame(step);
    }

    // Запуск счётчиков: поддерживаем работу внутри .reveal
    const counters = document.querySelectorAll('.counter');

    function initCounter(el) {
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const duration = parseInt(el.dataset.duration) || 2000;

        if (!isNaN(target)) {
            // Небольшая задержка, чтобы элемент успел стать видимым
            setTimeout(() => {
                animateCounter(el, target, duration, suffix);
            }, 100);
        }
    }

    // Вариант 1: Если счётчик уже виден — запускаем сразу
    // Вариант 2: Если нет — ждём, пока появится через IntersectionObserver
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                initCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    counters.forEach(counter => {
        // Проверка: если элемент уже в области видимости — запускаем сразу
        const rect = counter.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (isVisible) {
            initCounter(counter);
        } else {
            counterObserver.observe(counter);
        }
    });

    // Перепроверка при изменении размера окна (на случай, если пользователь ресайзит)
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            counters.forEach(counter => {
                if (!counter.textContent.includes('0') && !counter.dataset.animated) {
                    const rect = counter.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        initCounter(counter);
                    }
                }
            });
        }, 200);
    });
    // =========================================
    // 8. PULSE CTA (Опционально — для главной кнопки)
    // =========================================
    // Добавь класс .btn--pulse к нужной кнопке в HTML, анимация уже в CSS

});