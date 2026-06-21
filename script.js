// ===== BOHÈME — Script =====

document.addEventListener('DOMContentLoaded', () => {
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');

    // --- Float-In Scroll Animations ---
    const floatEls = document.querySelectorAll('.float-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 130);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    floatEls.forEach(el => observer.observe(el));

    // --- Mobile Menu ---
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    // --- Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // --- Color Selector ---
    document.querySelectorAll('.product-card').forEach(card => {
        const dots = card.querySelectorAll('.color-dot');
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                dots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                // Animate the card border
                const color = dot.dataset.color;
                card.style.borderColor = color;
                card.style.transition = 'border-color 0.4s ease';
            });
        });
    });

    // --- Size Selector ---
    document.querySelectorAll('.product-card').forEach(card => {
        const sizeBtns = card.querySelectorAll('.size-btn');
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sizeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    });

    // --- Add to Cart ---
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            cartCount++;
            cartCountEl.textContent = cartCount;

            // Bounce effect on count
            cartCountEl.style.transform = 'scale(1.5) rotate(15deg)';
            cartCountEl.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            setTimeout(() => {
                cartCountEl.style.transform = 'scale(1) rotate(0deg)';
            }, 300);

            // Button feedback
            const original = btn.textContent;
            btn.textContent = '✦ Added!';
            btn.style.background = '#87A878';
            btn.style.color = '#fff';
            btn.style.borderColor = '#87A878';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 1400);
        });
    });

    // --- Parallax-like effect on hero flower ---
    window.addEventListener('scroll', () => {
        const flower = document.querySelector('.hero-flower');
        if (flower) {
            flower.style.transform = `translateY(${window.scrollY * -0.2}px) rotate(${window.scrollY * 0.1}deg)`;
        }
    });
});
