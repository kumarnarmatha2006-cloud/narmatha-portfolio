// Wait Until HTML Loads
document.addEventListener('DOMContentLoaded', function () {

    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    // 1. Smooth Scroll and Close Mobile Menu
    document.querySelectorAll('.nav-links a').forEach(link => {

        link.addEventListener('click', function (e) {

            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }

            if (navLinks) {
                navLinks.classList.remove('active');
            }
        });
    });


    // 2. Mobile Navigation Menu
    if (menuToggle && navLinks) {

        menuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');
        });

    }


    // 3. Scroll to Top Button
    if (scrollTopBtn) {

        scrollTopBtn.addEventListener('click', function () {

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

        });

    }


    // 4. Active Navigation Link
    function updateActiveLink() {

        const sections = document.querySelectorAll('section[id]');

        let currentSection = '';

        const scrollPosition = window.scrollY + 180;

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY;

            if (scrollPosition >= sectionTop) {
                currentSection = section.id;
            }

        });

        document.querySelectorAll('.nav-links a').forEach(link => {

            const isActive =
                link.getAttribute('href') === '#' + currentSection;

            link.classList.toggle('active-link', isActive);

        });

    }


    // 5. Scroll Events
    window.addEventListener('scroll', function () {

        if (scrollTopBtn) {
            scrollTopBtn.style.display =
                window.scrollY > 300 ? 'block' : 'none';
        }

        updateActiveLink();

    });

    // Update When Page Loads
    updateActiveLink();

});