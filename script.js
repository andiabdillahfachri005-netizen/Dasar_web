document.addEventListener('DOMContentLoaded', function () {

    // ========== CURSOR ==========
    const cursor = document.getElementById('cursor');
    const trail = document.getElementById('cursorTrail');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('a, button, .skill-card, .contact-item').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '16px';
            cursor.style.height = '16px';
            trail.style.width = '48px';
            trail.style.height = '48px';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '';
            cursor.style.height = '';
            trail.style.width = '';
            trail.style.height = '';
        });
    });

    // ========== HEADER HIDE/SHOW ==========
    let lastScrollTop = 0;
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        const st = window.pageYOffset;
        if (st > lastScrollTop && st > 80) {
            header.style.top = '-64px';
        } else {
            header.style.top = '0';
        }
        lastScrollTop = st;
    }, { passive: true });

    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 64,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== GREETING BUTTON ==========
    const greetingBtn = document.getElementById('greetingBtn');
    if (greetingBtn) {
        greetingBtn.addEventListener('click', function () {
            const name = prompt('Siapa nama Anda?');
            if (name && name.trim()) {
                const label = this.querySelector('.btn-label');
                label.textContent = `Hai, ${name}! ✦`;
                showNotification(`Selamat datang, ${name}! Selamat belajar 🎉`, 'success');
                setTimeout(() => { label.textContent = 'Klik Saya'; }, 4000);
            }
        });
    }

    // ========== FORM ==========
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name) return showNotification('Mohon isi nama Anda', 'error');
            if (!email || !emailReg.test(email)) return showNotification('Email tidak valid', 'error');
            if (!message) return showNotification('Mohon isi pesan Anda', 'error');

            const btn = this.querySelector('button[type="submit"]');
            const label = btn.querySelector('.btn-label');
            label.textContent = 'Mengirim...';
            btn.disabled = true;

            setTimeout(() => {
                showNotification(`Pesan terkirim, ${name}! Terima kasih ✦`, 'success');
                contactForm.reset();
                label.textContent = 'Kirim Pesan';
                btn.disabled = false;
            }, 1200);
        });
    }

    // ========== NOTIFICATIONS ==========
    function showNotification(message, type = 'success') {
        const container = document.getElementById('notification-container');
        const el = document.createElement('div');
        el.className = `notification${type === 'error' ? ' error' : ''}`;
        el.textContent = message;
        container.appendChild(el);
        setTimeout(() => {
            el.style.animation = 'notifOut 0.4s ease forwards';
            setTimeout(() => el.remove(), 400);
        }, 3200);
    }

    // ========== PROGRESS BARS (INTERSECTION) ==========
    const statBars = document.querySelectorAll('.stat-bar');
    const barObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const fill = bar.querySelector('.stat-fill');
                const width = bar.dataset.width + '%';
                setTimeout(() => { fill.style.width = width; }, 150);
                barObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    statBars.forEach(bar => barObserver.observe(bar));

    // ========== SCROLL REVEAL ==========
    const revealEls = document.querySelectorAll(
        '.skill-card, .contact-item, .about-numbers, .contact-left, .contact-right, .form-group'
    );

    revealEls.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 60);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealEls.forEach(el => revealObserver.observe(el));

    console.log('[KANDA] System online ✦');
});