document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyElement = document.body;

    themeToggleBtn.addEventListener('click', () => {
        if (bodyElement.classList.contains('light-theme')) {
            bodyElement.classList.remove('light-theme');
            bodyElement.classList.add('dark-theme');
        } else {
            bodyElement.classList.remove('dark-theme');
            bodyElement.classList.add('light-theme');
        }
    });

    // 2. Mobile Hamburger Menu Toggle Logic
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinksItems = document.querySelectorAll('nav.journal-nav .nav-links a');

    hamburgerBtn.addEventListener('click', () => {
        bodyElement.classList.toggle('menu-open');
    });

    // Close mobile menu automatically when a link is clicked
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            bodyElement.classList.remove('menu-open');
        });
    });

    // 3. Active Sidebar Link Highlighting (Fixed for bottom/contact sections)
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('nav.journal-nav .nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset + 200;
        const documentHeight = document.documentElement.scrollHeight;

        if ((window.innerHeight + window.pageYOffset) >= documentHeight - 20) {
            current = sections[sections.length - 1].getAttribute('id');
        } else {
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                    current = section.getAttribute('id');
                }
            });
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (current && link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});