/**
 * La Barbería - Main JavaScript
 * Handles navigation, form validation, and interactions
 */

(function() {
    'use strict';

    // ========================================
    // DOM Elements
    // ========================================
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    // ========================================
    // Navigation
    // ========================================

    /**
     * Toggle mobile menu
     */
    function toggleNav() {
        navToggle.classList.toggle('is-active');
        navMenu.classList.toggle('is-active');
        document.body.style.overflow = navMenu.classList.contains('is-active') ? 'hidden' : '';
    }

    /**
     * Close mobile menu
     */
    function closeNav() {
        navToggle.classList.remove('is-active');
        navMenu.classList.remove('is-active');
        document.body.style.overflow = '';
    }

    /**
     * Handle scroll effects
     */
    function handleScroll() {
        if (window.scrollY > 50) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    }

    /**
     * Handle active nav link on scroll
     */
    function handleActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }

    // Event listeners for navigation
    if (navToggle) {
        navToggle.addEventListener('click', toggleNav);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', closeNav);
    });

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleActiveNavLink);

    // ========================================
    // Form Handling
    // ========================================

    /**
     * Show form feedback message
     * @param {string} message - Message to display
     * @param {string} type - 'success' or 'error'
     */
    function showFeedback(message, type) {
        formFeedback.textContent = message;
        formFeedback.className = 'form__feedback is-visible';
        
        if (type === 'success') {
            formFeedback.classList.add('is-success');
        } else {
            formFeedback.classList.add('is-error');
        }

        // Auto-hide after 5 seconds
        setTimeout(() => {
            formFeedback.classList.remove('is-visible');
        }, 5000);
    }

    /**
     * Validate form field
     * @param {HTMLElement} field - Form field element
     * @returns {boolean} - Is valid
     */
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;

        // Remove previous error state
        field.classList.remove('is-invalid');
        
        // Check required fields
        if (field.required && !value) {
            isValid = false;
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
            }
        }

        // Phone validation (optional)
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[\d\s\-\(\)\+]+$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
            }
        }

        // Show error state if invalid
        if (!isValid) {
            field.classList.add('is-invalid');
        }

        return isValid;
    }

    /**
     * Validate entire form
     * @returns {boolean} - Is form valid
     */
    function validateForm() {
        const fields = contactForm.querySelectorAll('[required]');
        let isFormValid = true;

        fields.forEach(field => {
            if (!validateField(field)) {
                isFormValid = false;
            }
        });

        return isFormValid;
    }

    /**
     * Handle form submission
     * @param {Event} e - Submit event
     */
    function handleFormSubmit(e) {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;

        // Validate form
        if (!validateForm()) {
            showFeedback('Por favor, completa todos los campos requeridos correctamente.', 'error');
            return;
        }

        // Simulate loading state
        submitBtn.classList.add('is-loading');
        submitBtn.disabled = true;

        // Collect form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());
        
        // Log form data (in production, send to server)
        console.log('Form submitted:', data);

        // Simulate API call
        setTimeout(() => {
            submitBtn.classList.remove('is-loading');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;

            // Show success message
            showFeedback('¡Gracias! Tu mensaje ha sido enviado. Te contactaremos pronto.', 'success');

            // Reset form
            contactForm.reset();
        }, 1500);
    }

    // Form event listeners
    if (contactForm) {
        // Validate on blur
        contactForm.querySelectorAll('input, textarea, select').forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            
            // Clear error on input
            field.addEventListener('input', () => {
                if (field.classList.contains('is-invalid')) {
                    field.classList.remove('is-invalid');
                }
            });
        });

        // Submit handler
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // ========================================
    // Smooth Scroll
    // ========================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // Intersection Observer for Animations
    // ========================================

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.service-card, .testimonial, .contact__item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // ========================================
    // Initialize
    // ========================================

    function init() {
        handleScroll();
        handleActiveNavLink();
        console.log('La Barbería - Page initialized');
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
