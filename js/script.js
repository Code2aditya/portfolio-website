// ===== PORTFOLIO JAVASCRIPT =====

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== GLOBAL VARIABLES =====
    let currentTheme = localStorage.getItem('theme') || 'light';
    let isMenuOpen = false;
    let typingTextIndex = 0;
    let typingCharIndex = 0;
    let isTypingDeleting = false;
    
    const typingTexts = [
        'Full Stack Developer',
        'UI/UX Designer',
        'Problem Solver',
        'Creative Thinker',
        'Tech Enthusiast'
    ];
    
    // ===== LOADING SCREEN =====
    function hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                // Remove from DOM after animation completes
                setTimeout(() => {
                    loadingScreen.remove();
                }, 500);
            }, 1500); // Show loading screen for 1.5 seconds
        }
    }
    
    // ===== THEME SWITCHING =====
    function initTheme() {
        const themeToggle = document.getElementById('theme-toggle');
        const themeIcon = document.getElementById('theme-icon');
        
        // Apply saved theme
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateThemeIcon(themeIcon, currentTheme);
        
        if (themeToggle) {
            themeToggle.addEventListener('click', function() {
                currentTheme = currentTheme === 'light' ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', currentTheme);
                localStorage.setItem('theme', currentTheme);
                updateThemeIcon(themeIcon, currentTheme);
            });
        }
    }
    
    function updateThemeIcon(icon, theme) {
        if (icon) {
            if (theme === 'dark') {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        }
    }
    
    // ===== NAVIGATION =====
    function initNavigation() {
        const hamburger = document.getElementById('nav-hamburger');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');
        const header = document.getElementById('header');
        
        // Mobile menu toggle
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function() {
                isMenuOpen = !isMenuOpen;
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                
                // Prevent body scroll when menu is open
                document.body.style.overflow = isMenuOpen ? 'hidden' : '';
            });
        }
        
        // Close mobile menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (isMenuOpen) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    isMenuOpen = false;
                    document.body.style.overflow = '';
                }
            });
        });
        
        // Header scroll effect
        if (header) {
            let lastScrollTop = 0;
            
            window.addEventListener('scroll', function() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                // Add/remove scrolled class
                if (scrollTop > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                
                lastScrollTop = scrollTop;
            });
        }
        
        // Active navigation highlighting
        updateActiveNavigation();
        window.addEventListener('scroll', updateActiveNavigation);
    }
    
    function updateActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // ===== SMOOTH SCROLLING =====
    function initSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const targetPosition = targetSection.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // ===== TYPING ANIMATION =====
    function initTypingAnimation() {
        const typingElement = document.getElementById('typing-text');
        if (!typingElement) return;
        
        function typeText() {
            const currentText = typingTexts[typingTextIndex];
            
            if (isTypingDeleting) {
                typingElement.textContent = currentText.substring(0, typingCharIndex - 1);
                typingCharIndex--;
                
                if (typingCharIndex === 0) {
                    isTypingDeleting = false;
                    typingTextIndex = (typingTextIndex + 1) % typingTexts.length;
                    setTimeout(typeText, 500); // Pause before typing next text
                } else {
                    setTimeout(typeText, 50);
                }
            } else {
                typingElement.textContent = currentText.substring(0, typingCharIndex + 1);
                typingCharIndex++;
                
                if (typingCharIndex === currentText.length) {
                    setTimeout(() => {
                        isTypingDeleting = true;
                        typeText();
                    }, 2000); // Pause before deleting
                } else {
                    setTimeout(typeText, 100);
                }
            }
        }
        
        // Start typing animation
        setTimeout(typeText, 1000);
    }
    
    // ===== STATS COUNTER ANIMATION =====
    function initStatsAnimation() {
        const stats = document.querySelectorAll('.stat-number');
        let animated = false;
        
        function animateStats() {
            if (animated) return;
            
            const aboutSection = document.getElementById('about');
            if (!aboutSection) return;
            
            const rect = aboutSection.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                animated = true;
                
                stats.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-count'));
                    let current = 0;
                    const increment = target / 50; // Animate over ~1 second
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        stat.textContent = Math.ceil(current);
                    }, 20);
                });
            }
        }
        
        window.addEventListener('scroll', animateStats);
        animateStats(); // Check on initial load
    }
    
    // ===== SKILLS PROGRESS BARS =====
    function initSkillsAnimation() {
        const skillBars = document.querySelectorAll('.skill-progress');
        let skillsAnimated = false;
        
        function animateSkills() {
            if (skillsAnimated) return;
            
            const skillsSection = document.getElementById('skills');
            if (!skillsSection) return;
            
            const rect = skillsSection.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                skillsAnimated = true;
                
                skillBars.forEach((bar, index) => {
                    const width = bar.getAttribute('data-width');
                    setTimeout(() => {
                        bar.style.width = `${width}%`;
                    }, index * 200); // Stagger animations
                });
            }
        }
        
        window.addEventListener('scroll', animateSkills);
        animateSkills(); // Check on initial load
    }
    
    // ===== PROJECT FILTERING =====
    function initProjectFiltering() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active filter button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter projects
                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        card.classList.remove('hidden');
                        setTimeout(() => {
                            card.style.display = 'block';
                        }, 10);
                    } else {
                        card.classList.add('hidden');
                        setTimeout(() => {
                            if (card.classList.contains('hidden')) {
                                card.style.display = 'none';
                            }
                        }, 300);
                    }
                });
            });
        });
    }
    
    // ===== PROJECT MODAL =====
    function initProjectModal() {
        const modal = document.getElementById('project-modal');
        const modalBody = document.getElementById('modal-body');
        const modalClose = document.getElementById('modal-close');
        const modalOverlay = document.getElementById('modal-overlay');
        const detailButtons = document.querySelectorAll('.project-details-btn');
        
        // Project data
        const projectData = {
            project1: {
                title: "E-commerce Platform",
                description: "A comprehensive e-commerce solution built with modern technologies including React for the frontend, Node.js for the backend, and MongoDB for data storage. Features include user authentication, product catalog, shopping cart, payment integration, order management, and admin panel.",
                longDescription: "This full-featured e-commerce platform was designed to provide a seamless shopping experience for both customers and administrators. The project involved creating a responsive web application that handles everything from product browsing to payment processing.",
                technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe API", "JWT", "Cloudinary"],
                features: [
                    "User authentication and authorization",
                    "Product catalog with search and filtering",
                    "Shopping cart and wishlist functionality",
                    "Secure payment processing with Stripe",
                    "Order tracking and history",
                    "Admin dashboard for inventory management",
                    "Responsive design for all devices",
                    "Image upload and optimization"
                ],
                images: ["images/project1-1.jpg", "images/project1-2.jpg", "images/project1-3.jpg"],
                liveUrl: "https://example-ecommerce.com",
                githubUrl: "https://github.com/yourusername/ecommerce-platform",
                duration: "3 months",
                role: "Full Stack Developer"
            },
            project2: {
                title: "Task Management App",
                description: "A React Native mobile application for project and task management with real-time collaboration features. Built with Firebase for backend services, Redux for state management, and includes features like drag-and-drop task organization, team collaboration, and push notifications.",
                longDescription: "This mobile-first task management application was created to help teams collaborate more effectively on projects. The app provides intuitive task organization, real-time updates, and seamless synchronization across devices.",
                technologies: ["React Native", "Firebase", "Redux", "Expo", "React Navigation", "Push Notifications"],
                features: [
                    "Drag and drop task organization",
                    "Real-time collaboration",
                    "Project and team management",
                    "Push notifications",
                    "Offline functionality",
                    "File attachments",
                    "Time tracking",
                    "Progress analytics"
                ],
                images: ["images/project2-1.jpg", "images/project2-2.jpg", "images/project2-3.jpg"],
                liveUrl: "https://play.google.com/store/apps/details?id=com.example.taskapp",
                githubUrl: "https://github.com/yourusername/task-management-app",
                duration: "4 months",
                role: "Mobile App Developer"
            },
            project3: {
                title: "UI/UX Design System",
                description: "A comprehensive design system created for modern web applications using Figma, Adobe XD, and Sketch. Includes component libraries, style guides, design tokens, and documentation for consistent user experiences across multiple platforms and products.",
                longDescription: "This design system was developed to ensure consistency and efficiency in design and development processes. It includes a complete set of reusable components, guidelines, and best practices for creating cohesive user interfaces.",
                technologies: ["Figma", "Adobe XD", "Sketch", "Principle", "Zeplin", "Abstract"],
                features: [
                    "Component library with 100+ components",
                    "Design tokens and variables",
                    "Responsive grid system",
                    "Color palettes and typography scales",
                    "Icon library",
                    "Animation guidelines",
                    "Accessibility standards",
                    "Documentation and usage guidelines"
                ],
                images: ["images/project3-1.jpg", "images/project3-2.jpg", "images/project3-3.jpg"],
                liveUrl: "https://design-system.example.com",
                githubUrl: "https://github.com/yourusername/design-system",
                duration: "2 months",
                role: "UI/UX Designer"
            }
        };
        
        // Open modal
        detailButtons.forEach(button => {
            button.addEventListener('click', function() {
                const projectId = this.getAttribute('data-project');
                const project = projectData[projectId];
                
                if (project && modal && modalBody) {
                    renderProjectModal(project, modalBody);
                    modal.classList.add('show');
                    document.body.style.overflow = 'hidden';
                }
            });
        });
        
        // Close modal
        function closeModal() {
            if (modal) {
                modal.classList.remove('show');
                document.body.style.overflow = '';
            }
        }
        
        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }
        
        if (modalOverlay) {
            modalOverlay.addEventListener('click', closeModal);
        }
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal && modal.classList.contains('show')) {
                closeModal();
            }
        });
    }
    
    function renderProjectModal(project, container) {
        const modalContent = `
            <div class="project-modal-header">
                <h2 class="project-modal-title">${project.title}</h2>
                <div class="project-modal-meta">
                    <span class="project-duration">Duration: ${project.duration}</span>
                    <span class="project-role">Role: ${project.role}</span>
                </div>
            </div>
            
            <div class="project-modal-content">
                <div class="project-description">
                    <h3>Project Overview</h3>
                    <p>${project.longDescription}</p>
                </div>
                
                <div class="project-technologies">
                    <h3>Technologies Used</h3>
                    <div class="tech-tags">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
                
                <div class="project-features">
                    <h3>Key Features</h3>
                    <ul class="features-list">
                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="project-actions">
                    <a href="${project.liveUrl}" target="_blank" class="btn btn-primary">
                        <i class="fas fa-external-link-alt"></i>
                        View Live Demo
                    </a>
                    <a href="${project.githubUrl}" target="_blank" class="btn btn-secondary">
                        <i class="fab fa-github"></i>
                        View Source Code
                    </a>
                </div>
            </div>
        `;
        
        container.innerHTML = modalContent;
    }
    
    // ===== FORM VALIDATION =====
    function initFormValidation() {
        const form = document.getElementById('contact-form');
        const formSuccess = document.getElementById('form-success');
        
        if (!form) return;
        
        const fields = {
            name: {
                element: document.getElementById('name'),
                error: document.getElementById('name-error'),
                validate: (value) => {
                    if (!value.trim()) return 'Name is required';
                    if (value.trim().length < 2) return 'Name must be at least 2 characters';
                    return '';
                }
            },
            email: {
                element: document.getElementById('email'),
                error: document.getElementById('email-error'),
                validate: (value) => {
                    if (!value.trim()) return 'Email is required';
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) return 'Please enter a valid email address';
                    return '';
                }
            },
            subject: {
                element: document.getElementById('subject'),
                error: document.getElementById('subject-error'),
                validate: (value) => {
                    if (!value.trim()) return 'Subject is required';
                    if (value.trim().length < 5) return 'Subject must be at least 5 characters';
                    return '';
                }
            },
            message: {
                element: document.getElementById('message'),
                error: document.getElementById('message-error'),
                validate: (value) => {
                    if (!value.trim()) return 'Message is required';
                    if (value.trim().length < 10) return 'Message must be at least 10 characters';
                    return '';
                }
            }
        };
        
        // Real-time validation
        Object.keys(fields).forEach(fieldName => {
            const field = fields[fieldName];
            if (field.element) {
                field.element.addEventListener('blur', () => validateField(fieldName, field));
                field.element.addEventListener('input', () => clearFieldError(field));
            }
        });
        
        function validateField(fieldName, field) {
            const value = field.element.value;
            const errorMessage = field.validate(value);
            
            if (errorMessage) {
                showFieldError(field, errorMessage);
                return false;
            } else {
                clearFieldError(field);
                return true;
            }
        }
        
        function showFieldError(field, message) {
            if (field.error) {
                field.error.textContent = message;
                field.error.classList.add('show');
            }
            field.element.style.borderColor = 'var(--error-color)';
        }
        
        function clearFieldError(field) {
            if (field.error) {
                field.error.classList.remove('show');
            }
            field.element.style.borderColor = '';
        }
        
        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate all fields
            Object.keys(fields).forEach(fieldName => {
                const field = fields[fieldName];
                if (!validateField(fieldName, field)) {
                    isValid = false;
                }
            });
            
            if (isValid) {
                // Simulate form submission
                const submitButton = form.querySelector('button[type="submit"]');
                const originalText = submitButton.innerHTML;
                
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitButton.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    // Reset form
                    form.reset();
                    
                    // Show success message
                    if (formSuccess) {
                        formSuccess.classList.add('show');
                        setTimeout(() => {
                            formSuccess.classList.remove('show');
                        }, 5000);
                    }
                    
                    // Reset button
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                }, 2000);
            }
        });
    }
    
    // ===== BACK TO TOP BUTTON =====
    function initBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        
        if (!backToTopBtn) return;
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== SCROLL ANIMATIONS =====
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationDelay = '0.1s';
                    entry.target.style.animationFillMode = 'both';
                    entry.target.style.animationDuration = '0.8s';
                    entry.target.style.animationName = 'fadeInUp';
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll('.project-card, .timeline-item, .skill-item, .about-content, .contact-content');
        animateElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    // ===== PERFORMANCE OPTIMIZATIONS =====
    function initPerformanceOptimizations() {
        // Lazy load images
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        }
        
        // Preload critical resources
        const criticalResources = [
            'images/profile.svg',
            'images/about.svg'
        ];
        
        criticalResources.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }
    
    // ===== ACCESSIBILITY ENHANCEMENTS =====
    function initAccessibility() {
        // Skip to main content link
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--primary-color);
            color: white;
            padding: 8px;
            border-radius: 4px;
            text-decoration: none;
            z-index: 9999;
            transition: top 0.3s;
        `;
        
        skipLink.addEventListener('focus', function() {
            this.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', function() {
            this.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
        
        // Enhanced keyboard navigation
        const focusableElements = document.querySelectorAll(
            'a, button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'
        );
        
        focusableElements.forEach(element => {
            element.addEventListener('keydown', function(e) {
                // Add visual focus indicators for keyboard users
                if (e.key === 'Tab') {
                    this.classList.add('keyboard-focus');
                }
            });
            
            element.addEventListener('mousedown', function() {
                this.classList.remove('keyboard-focus');
            });
        });
    }
    
    // ===== ERROR HANDLING =====
    function initErrorHandling() {
        window.addEventListener('error', function(e) {
            console.error('Portfolio Error:', e.error);
            // You could send this to an error tracking service
        });
        
        window.addEventListener('unhandledrejection', function(e) {
            console.error('Unhandled Promise Rejection:', e.reason);
            // You could send this to an error tracking service
        });
    }
    
    // ===== INITIALIZATION =====
    function init() {
        try {
            hideLoadingScreen();
            initTheme();
            initNavigation();
            initSmoothScrolling();
            initTypingAnimation();
            initStatsAnimation();
            initSkillsAnimation();
            initProjectFiltering();
            initProjectModal();
            initFormValidation();
            initBackToTop();
            initScrollAnimations();
            initPerformanceOptimizations();
            initAccessibility();
            initErrorHandling();
            
            console.log('Portfolio initialized successfully!');
        } catch (error) {
            console.error('Error initializing portfolio:', error);
        }
    }
    
    // Start the application
    init();
    
});

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        
        if (callNow) func.apply(context, args);
    };
}

// Throttle function for scroll events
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
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Smooth scroll polyfill for older browsers
if (!window.CSS || !CSS.supports('scroll-behavior: smooth')) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/iamdustan/smoothscroll@master/dist/smoothscroll.min.js';
    document.head.appendChild(script);
}
