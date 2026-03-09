// SB Hair & Beauty Clinic - Main Script

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Scrolled State
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = 'var(--shadow-md)';
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1rem 0';
        }
    });

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            e.preventDefault();
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80; // Height of the fixed navbar
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 3. Intersection Observer for Fade-Up Animations
    // This adds a premium, dynamic feel to the website as elements scroll into view.
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once faded in to avoid re-triggering
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // 4. Mobile Menu Toggle (Basic Placeholder Behavior)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            alert('Mobile navigation toggler would expand a slide-out menu here.');
        });
    }

    // 5. WhatsApp Form Submission
    const consultationForm = document.getElementById('consultationForm');
    if (consultationForm) {
        consultationForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('waName').value;
            const phone = document.getElementById('waPhone').value;
            const service = document.getElementById('waService').value;

            const message = `Hello! My name is ${name}. I would like to request a consultation for: ${service}. My contact number is ${phone}.`;
            const encodedMessage = encodeURIComponent(message);

            const clinicPhone = '916360882487';
            // Use the whatsapp:// protocol to force opening the native app directly
            const whatsappUrl = `whatsapp://send?phone=${clinicPhone}&text=${encodedMessage}`;

            window.location.href = whatsappUrl;
        });
    }
});
