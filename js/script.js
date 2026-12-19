// Плавный скролл по якорным ссылкам + подсветка активного пункта меню
document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-links a');

    // 1. Плавный скролл при клике по пункту меню
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href'); // например "#about"
            if (!targetId || !targetId.startsWith('#')) return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();

            // Прокручиваем к секции с небольшим отступом сверху
            window.scrollTo({
                top: targetElement.offsetTop - 20,
                behavior: 'smooth'
            });

            // Сразу подсвечиваем выбранный пункт
            setActiveLink(targetId);
        });
    });

    // 2. Подсветка активного пункта при прокрутке
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', function () {
        const scrollPos = window.scrollY + 100; // запас под шапку

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                setActiveLink('#' + section.id);
            }
        });
    });

    // Вспомогательная функция: делает активным один пункт меню
    function setActiveLink(targetId) {
        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });
    }
});