// ===== SCROLL ANIMATION SYSTEM =====
class ScrollAnimator {
    constructor() {
        this.animatedElements = [];
        this.init();
    }

    init() {
        // Find all elements that should be animated
        this.animatedElements = document.querySelectorAll(
            '.hero-title, .hero-subtitle, .hero-actions, .bento-item, .testimonial-card, .pricing-card, .section-title'
        );

        // Set initial state
        this.setInitialState();

        // Add scroll event listener
        window.addEventListener('scroll', this.handleScroll.bind(this));
        
        // Trigger initial animation for hero elements
        this.animateHeroElements();
    }

    setInitialState() {
        this.animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translate3d(0px, 45px, 0px) scale3d(0.96, 0.96, 1)';
            element.style.transition = 'opacity 1000ms cubic-bezier(0.215, 0.61, 0.355, 1), transform 1000ms cubic-bezier(0.215, 0.61, 0.355, 1)';
        });
    }

    animateHeroElements() {
        // Animate hero elements immediately
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-actions');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                this.animateElement(element);
            }, index * 200); // Stagger the animations
        });
    }

    handleScroll() {
        this.animatedElements.forEach(element => {
            if (this.isElementInViewport(element) && !element.classList.contains('animated')) {
                this.animateElement(element);
                element.classList.add('animated');
            }
        });
    }

    isElementInViewport(element) {
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        
        // Trigger animation when element is 20% visible
        return rect.top <= windowHeight * 0.8 && rect.bottom >= 0;
    }

    animateElement(element) {
        element.style.opacity = '1';
        element.style.transform = 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1)';
    }
}

// ===== NAVIGATION INTERACTIONS =====
class NavigationManager {
    constructor() {
        this.navBar = document.querySelector('.nav-bar');
        this.lastScrollTop = 0;
        this.init();
    }

    init() {
        window.addEventListener('scroll', this.handleScroll.bind(this));
        this.setupSmoothScrolling();
    }

    handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class for styling
        if (scrollTop > 100) {
            this.navBar.classList.add('scrolled');
        } else {
            this.navBar.classList.remove('scrolled');
        }

        // Hide/show navigation on scroll
        if (scrollTop > this.lastScrollTop && scrollTop > 200) {
            this.navBar.style.transform = 'translateY(-100%)';
        } else {
            this.navBar.style.transform = 'translateY(0)';
        }

        this.lastScrollTop = scrollTop;
    }

    setupSmoothScrolling() {
        const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const navHeight = this.navBar.offsetHeight;
                    const targetPosition = targetElement.offsetTop - navHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ===== FORM HANDLING =====
class FormManager {
    constructor() {
        this.newsletterForm = document.querySelector('.newsletter-form');
        this.init();
    }

    init() {
        if (this.newsletterForm) {
            this.newsletterForm.addEventListener('submit', this.handleSubmit.bind(this));
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        const emailInput = this.newsletterForm.querySelector('.newsletter-input');
        const email = emailInput.value.trim();

        if (this.validateEmail(email)) {
            this.showSuccessMessage();
            emailInput.value = '';
        } else {
            this.showErrorMessage();
        }
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showSuccessMessage() {
        const button = this.newsletterForm.querySelector('button');
        const originalText = button.textContent;
        
        button.textContent = 'Subscribed!';
        button.style.backgroundColor = '#10B981';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '#000000';
        }, 2000);
    }

    showErrorMessage() {
        const input = this.newsletterForm.querySelector('.newsletter-input');
        input.style.borderColor = '#EF4444';
        input.style.boxShadow = '0 0 0 1px #EF4444';
        
        setTimeout(() => {
            input.style.borderColor = '#e2e2e2';
            input.style.boxShadow = 'none';
        }, 3000);
    }
}

// ===== INTERACTIVE CARDS =====
class CardInteractions {
    constructor() {
        this.init();
    }

    init() {
        this.setupCardHoverEffects();
        this.setupPricingCardSelection();
    }

    setupCardHoverEffects() {
        const cards = document.querySelectorAll('.bento-item, .testimonial-card, .pricing-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });
    }

    setupPricingCardSelection() {
        const pricingCards = document.querySelectorAll('.pricing-card');
        
        pricingCards.forEach(card => {
            card.addEventListener('click', () => {
                // Remove selected class from all cards
                pricingCards.forEach(c => c.classList.remove('selected'));
                
                // Add selected class to clicked card
                card.classList.add('selected');
                
                // Add visual feedback
                card.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    card.style.transform = 'scale(1)';
                }, 200);
            });
        });
    }
}

// ===== PERFORMANCE OPTIMIZATIONS =====
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.optimizeImages();
    }

    setupIntersectionObserver() {
        // Use Intersection Observer for better performance if supported
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            // Observe animated elements
            document.querySelectorAll('.bento-item, .testimonial-card, .pricing-card').forEach(el => {
                observer.observe(el);
            });
        }
    }

    optimizeImages() {
        // Lazy load images if Intersection Observer is supported
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }
}

// ===== UTILITY FUNCTIONS =====
class Utils {
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all managers
    new ScrollAnimator();
    new NavigationManager();
    new FormManager();
    new CardInteractions();
    new PerformanceOptimizer();

    // Add loading animation
    document.body.classList.add('loaded');
});

// ===== ADDITIONAL STYLING FOR ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    .nav-bar {
        transition: transform 300ms ease;
    }
    
    .nav-bar.scrolled {
        background-color: hsla(0, 0%, 100%, 0.95);
        backdrop-filter: blur(20px);
    }
    
    .pricing-card.selected {
        border-color: #3898ec;
        box-shadow: 0 0 0 2px rgba(56, 152, 236, 0.2);
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 300ms ease;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
    
    body:not(.loaded) .hero-title,
    body:not(.loaded) .hero-subtitle,
    body:not(.loaded) .hero-actions {
        opacity: 0;
    }
    
    .in-view {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(style); 