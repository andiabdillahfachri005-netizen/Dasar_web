// Menunggu hingga DOM selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== 1. EVENT HANDLER UNTUK TOMBOL GREETING ==========
    const greetingBtn = document.getElementById('greetingBtn');
    
    if (greetingBtn) {
        greetingBtn.addEventListener('click', function() {
            const userName = prompt('Halo! Siapa nama Anda?');
            if (userName && userName.trim() !== '') {
                // Animasi sukses
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
                
                alert(`Halo ${userName}! Selamat belajar membuat website! 🎉\n\nSemangat terus ya! 💪`);
                
                // Mengubah teks tombol
                this.textContent = `Terima kasih ${userName}! ✨`;
                
                // Kembalikan teks setelah 3 detik
                setTimeout(() => {
                    this.textContent = '✨ Klik Saya! ✨';
                }, 3000);
            } else if (userName === '') {
                alert('Halo! Senang berkenalan dengan Anda! 😊');
            }
        });
    }
    
    // ========== 2. FORM HANDLING ==========
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Mengambil nilai dari form
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validasi sederhana
            if (!name) {
                showNotification('Mohon isi nama Anda!', 'error');
                return;
            }
            
            if (!email) {
                showNotification('Mohon isi email Anda!', 'error');
                return;
            }
            
            // Validasi format email sederhana
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Mohon masukkan email yang valid!', 'error');
                return;
            }
            
            if (!message) {
                showNotification('Mohon isi pesan Anda!', 'error');
                return;
            }
            
            // Simulasi pengiriman data
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Mengirim... ✉️';
            submitBtn.disabled = true;
            
            // Simulasi loading
            setTimeout(() => {
                showNotification(`Terima kasih ${name}! Pesan Anda telah terkirim.`, 'success');
                
                // Reset form
                contactForm.reset();
                
                // Kembalikan tombol
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
    
    // ========== 3. NOTIFICATION SYSTEM ==========
    function showNotification(message, type = 'success') {
        // Buat elemen notifikasi
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'success' ? '#4caf50' : '#f44336'};
            color: white;
            border-radius: 10px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        `;
        
        document.body.appendChild(notification);
        
        // Hapus notifikasi setelah 3 detik
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Tambahkan animasi CSS untuk notifikasi
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // ========== 4. SMOOTH SCROLL ==========
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========== 5. HEADER HIDE/SHOW ON SCROLL ==========
    let lastScrollTop = 0;
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scroll ke bawah - sembunyikan header
            header.style.top = '-80px';
        } else {
            // Scroll ke atas - tampilkan header
            header.style.top = '0';
        }
        lastScrollTop = scrollTop;
    });
    
    // ========== 6. EFEK TYPING DI HOME ==========
    const homeTitle = document.querySelector('#home h1');
    if (homeTitle) {
        const originalText = homeTitle.textContent;
        homeTitle.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                homeTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 80);
            }
        }
        
        // Jalankan efek typing setelah 500ms
        setTimeout(typeWriter, 500);
    }
    
    // ========== 7. DARK MODE TOGGLE ==========
    const darkModeBtn = document.createElement('button');
    darkModeBtn.textContent = '🌙';
    darkModeBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        transition: all 0.3s;
    `;
    
    darkModeBtn.addEventListener('mouseenter', () => {
        darkModeBtn.style.transform = 'scale(1.1)';
    });
    
    darkModeBtn.addEventListener('mouseleave', () => {
        darkModeBtn.style.transform = 'scale(1)';
    });
    
    document.body.appendChild(darkModeBtn);
    
    let isDarkMode = false;
    darkModeBtn.addEventListener('click', function() {
        if (!isDarkMode) {
            // Dark mode aktif
            document.body.style.backgroundColor = '#1a1a2e';
            document.querySelectorAll('section').forEach(section => {
                if (section.id !== 'home') {
                    section.style.backgroundColor = 'rgba(22, 33, 62, 0.9)';
                }
            });
            darkModeBtn.textContent = '☀️';
            darkModeBtn.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
            showNotification('Dark mode aktif!', 'success');
            isDarkMode = true;
        } else {
            // Light mode (kembali ke background gambar)
            document.body.style.backgroundColor = '';
            document.querySelectorAll('section').forEach(section => {
                section.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
            });
            darkModeBtn.textContent = '🌙';
            darkModeBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            showNotification('Light mode aktif!', 'success');
            isDarkMode = false;
        }
    });
    
    // ========== 8. ANIMASI PROGRESS BAR ==========
    const progressBars = document.querySelectorAll('.progress');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 100);
                observer.unobserve(progressBar);
            }
        });
    }, observerOptions);
    
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
    
    // ========== 9. SCROLL REVEAL ANIMATION ==========
    const revealElements = document.querySelectorAll('.skill-card, .info-item');
    
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.5s ease';
        revealObserver.observe(el);
    });
    
    // ========== 10. CEK FILE GAMBAR ==========
    function checkImage() {
        const img = new Image();
        img.onload = function() {
            console.log('✅ Background image loaded successfully!');
        };
        img.onerror = function() {
            console.warn('⚠️ Background image not found! Make sure img.1 file exists in the same folder.');
            console.warn('Tips: Check if the file name is correct and has proper extension (jpg, png, etc.)');
        };
        img.src = 'img.1';
    }
    
    checkImage();
    
    console.log('🎉 Website loaded successfully! Selamat belajar!');
});