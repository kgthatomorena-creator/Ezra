// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 110;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Quote Form Handler
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = quoteForm.querySelector('input[name="name"]').value;
        const phone = quoteForm.querySelector('input[name="phone"]').value;
        const service = quoteForm.querySelector('select[name="service"]').value;
        const details = quoteForm.querySelector('textarea[name="details"]').value;
        
        const whatsappMessage = `Hi Ezra Pools!%0A%0A` +
            `Name: ${encodeURIComponent(name)}%0A` +
            `Phone: ${encodeURIComponent(phone)}%0A` +
            `Service: ${encodeURIComponent(service)}%0A` +
            `Details: ${encodeURIComponent(details || 'None')}`;
        
        window.open(`https://wa.me/27628151067?text=${whatsappMessage}`, '_blank');
        quoteForm.reset();
        alert('Opening WhatsApp...');
    });
}

// Video Background - Mobile Optimization
const videoBg = document.getElementById('videoBg');
if (videoBg) {
    // Force play on load
    videoBg.play().catch(err => {
        console.log('Video autoplay prevented:', err);
    });
    
    // Retry play on user interaction (mobile fix)
    document.addEventListener('touchstart', () => {
        if (videoBg.paused) {
            videoBg.play();
        }
    }, { once: true });
    
    document.addEventListener('click', () => {
        if (videoBg.paused) {
            videoBg.play();
        }
    }, { once: true });
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .gallery-item, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

console.log('🏊‍♂️ Ezra Pools - Transform Your Backyard Oasis 💧');
