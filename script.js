// Portfolio DA - JavaScript Functionality
document.addEventListener('DOMContentLoaded', function() {
            const testResults = document.getElementById('test-results');
            const projectCards = document.querySelectorAll('.project-card');
            const projectArrows = document.querySelectorAll('.project-arrow');
            
            let testCount = 0;
            let passedTests = 0;
});
const offsetTop = targetSection.offsetTop - 120; // Account for fixed navbar

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileNavigation();
    initSmoothScrolling();
    initScrollAnimations();
    initProjectInteractions();
    initLoadingAnimations();
    initImageLoading();
});

// Mobile Navigation Toggle
function initMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 120; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.project-card, .process-step, .tool-icon, .about-content');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Project Card Interactions
function initProjectInteractions() {
    const projectCards = document.querySelectorAll('.project-card');
    const projectArrows = document.querySelectorAll('.project-arrow');

    // Project card hover effects
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            
            // Enhance overlay visibility on hover
            const overlay = this.querySelector('.project-overlay');
            if (overlay) {
                overlay.style.background = 'rgba(255, 255, 255, 0.98)';
                overlay.style.transform = 'translate(-50%, -50%) scale(1.05)';
            }
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            
            // Reset overlay on mouse leave
            const overlay = this.querySelector('.project-overlay');
            if (overlay) {
                overlay.style.background = 'rgba(255, 255, 255, 0.95)';
                overlay.style.transform = 'translate(-50%, -50%) scale(1)';
            }
        });
    });

    // Project arrow click interactions
    projectArrows.forEach(arrow => {
        arrow.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Get project information
            const projectCard = this.closest('.project-card');
            const projectTitle = projectCard.querySelector('.project-overlay h3');
            const projectDesc = projectCard.querySelector('.project-overlay p');
            
            if (projectTitle) {
                console.log('Project clicked:', projectTitle.textContent);
                console.log('Description:', projectDesc ? projectDesc.textContent : 'No description');
                
                // Here you can add navigation to project details
                // For example: window.location.href = `/projects/${projectTitle.textContent.toLowerCase().replace(/\s+/g, '-')}`;
            }
        });
    });

    // Add touch support for mobile devices
    projectCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Loading Animations
function initLoadingAnimations() {
    // Add loading class to elements
    const loadingElements = document.querySelectorAll('.hero-content, .projects-grid, .about-content, .process-steps, .skills-content, .footer-content');
    
    loadingElements.forEach((el, index) => {
        el.classList.add('loading');
        
        // Stagger the loading animations
        setTimeout(() => {
            el.classList.add('loaded');
        }, index * 200);
    });
}

// Image Loading Handler
function initImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading state
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        
        // Handle successful image load
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Handle image load errors
        img.addEventListener('error', function() {
            console.error('Failed to load image:', this.src);
            this.style.opacity = '1';
            // You can add a fallback image here if needed
        });
        
        // Set opacity to 1 for already loaded images
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
}

// Parallax Effect for Hero Section
function initParallaxEffect() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Typing Effect for Hero Text
function initTypingEffect() {
    const heroHello = document.querySelector('.hero-hello');
    const heroName = document.querySelector('.hero-name');
    const heroTagline = document.querySelector('.hero-tagline');
    
    if (heroHello && heroName && heroTagline) {
        // Animate HELLO text
        setTimeout(() => {
            heroHello.style.opacity = '1';
            heroHello.style.transform = 'translateY(0)';
        }, 500);

        // Animate name
        setTimeout(() => {
            heroName.style.opacity = '1';
            heroName.style.transform = 'translateY(0)';
        }, 1000);

        // Animate tagline
        setTimeout(() => {
            heroTagline.style.opacity = '1';
            heroTagline.style.transform = 'translateY(0)';
        }, 1500);
    }
}

// Skills Animation
function initSkillsAnimation() {
    const toolIcons = document.querySelectorAll('.tool-icon');
    
    toolIcons.forEach((icon, index) => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Process Steps Counter Animation
function initProcessCounterAnimation() {
    const stepNumbers = document.querySelectorAll('.step-number');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target;
                const finalNumber = number.textContent;
                
                // Animate the number
                animateCounter(number, finalNumber);
                observer.unobserve(number);
            }
        });
    }, { threshold: 0.5 });

    stepNumbers.forEach(number => {
        observer.observe(number);
    });
}

function animateCounter(element, finalNumber) {
    const startNumber = 0;
    const duration = 1000;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const currentNumber = Math.floor(startNumber + (parseInt(finalNumber) - startNumber) * progress);
        element.textContent = currentNumber.toString().padStart(2, '0');
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Social Button Interactions
function initSocialInteractions() {
    const socialButtons = document.querySelectorAll('.social-btn');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.textContent.toLowerCase();
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Handle different social platforms
            switch(platform) {
                case 'linkedin':
                    window.open('https://linkedin.com/in/yourprofile', '_blank');
                    break;
                case 'github':
                    window.open('https://github.com/yourusername', '_blank');
                    break;
                case 'mail':
                    window.open('mailto:your.email@example.com', '_blank');
                    break;
                default:
                    console.log('Social link clicked:', platform);
            }
        });
    });
}

// Scroll Progress Indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #FFFFFF, #171717);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        
        progressBar.style.width = scrollPercent + '%';
    });
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    // Add CSS for scroll progress bar
    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #FFFFFF, #171717);
            z-index: 9999;
            transition: width 0.1s ease;
        }
        
        .animate-in {
            animation: slideInUp 0.8s ease-out forwards;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .hero-hello,
        .hero-name,
        .hero-tagline {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        
        /* Fix for image loading */
        img {
            transition: opacity 0.3s ease;
        }
        
        /* Ensure proper button sizing */
        .social-btn {
            box-sizing: border-box;
            height: auto;
            line-height: 1.5;
            white-space: nowrap;
        }
    `;
    document.head.appendChild(style);
    
    // Initialize additional features
    initParallaxEffect();
    initTypingEffect();
    initSkillsAnimation();
    initProcessCounterAnimation();
    initSocialInteractions();
    initScrollProgress();
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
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

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function() {
    // Scroll-based animations can go here
}, 16)); // ~60fps

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
    
    // Tab navigation support
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

// Remove keyboard navigation class on mouse use
document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

// Add CSS for keyboard navigation
const keyboardStyle = document.createElement('style');
keyboardStyle.textContent = `
    .keyboard-navigation .nav-link:focus,
    .keyboard-navigation .social-btn:focus,
    .keyboard-navigation .project-arrow:focus {
        outline: 3px solid #FFFFFF;
        outline-offset: 2px;
    }
`;
document.head.appendChild(keyboardStyle);

// Fix for mobile touch interactions
document.addEventListener('touchstart', function() {
    // Add touch class for mobile-specific styles
    document.body.classList.add('touch-device');
}, { once: true });

// Ensure images are properly loaded
window.addEventListener('load', function() {
    // Force reflow for any remaining loading images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.style.opacity === '0') {
            img.style.opacity = '1';
        }
    });
});
