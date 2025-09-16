// Main JavaScript for Pedri Landing Page

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            // Toggle icon between bars and times
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    const mobileMenuLinks = mobileMenu?.querySelectorAll('a');
    mobileMenuLinks?.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
    
    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // Animation speed
    
    const animateCounters = () => {
        counters.forEach(counter => {
            const animate = () => {
                const value = +counter.getAttribute('data-target');
                const data = +counter.innerText;
                const time = value / speed;
                
                if (data < value) {
                    counter.innerText = Math.ceil(data + time);
                    setTimeout(animate, 10);
                } else {
                    counter.innerText = value;
                }
            }
            animate();
        });
    }
    
    // Skill Progress Bars Animation
    const animateSkills = () => {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width;
            }, 500);
        });
    }
    
    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };
    
    // Observer for counter animations
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                // Unobserve after animation
                counters.forEach(counter => {
                    counterObserver.unobserve(counter);
                });
            }
        });
    }, observerOptions);
    
    // Start observing counters
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
    
    // Observer for skill bars
    const skillsSection = document.querySelector('#stats');
    if (skillsSection) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkills();
                    skillObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        skillObserver.observe(skillsSection);
    }
    
    // Fade in animation for sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Active Navigation Link Highlighting
    const updateActiveNav = () => {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all links
                navLinks.forEach(link => {
                    link.classList.remove('text-yellow-400');
                });
                
                // Add active class to current section link
                const activeLinks = document.querySelectorAll(`a[href="#${sectionId}"]`);
                activeLinks.forEach(link => {
                    link.classList.add('text-yellow-400');
                });
            }
        });
    };
    
    // Update active nav on scroll
    window.addEventListener('scroll', updateActiveNav);
    
    // Navbar background on scroll
    const navbar = document.querySelector('nav');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-2xl');
        } else {
            navbar.classList.remove('shadow-2xl');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Gallery Lightbox (simplified version)
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Create lightbox overlay
            const overlay = document.createElement('div');
            overlay.className = 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4';
            overlay.innerHTML = `
                <div class="relative max-w-4xl w-full">
                    <button class="absolute top-4 right-4 text-white text-3xl hover:text-yellow-400">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="bg-gradient-to-br from-blue-900 to-red-900 rounded-lg p-8 text-white text-center">
                        <h3 class="text-2xl mb-4">صورة ${index + 1}</h3>
                        <div class="aspect-video bg-white/10 rounded flex items-center justify-center">
                            <i class="fas fa-image text-6xl"></i>
                        </div>
                        <p class="mt-4">بيدري في المباراة</p>
                    </div>
                </div>
            `;
            
            document.body.appendChild(overlay);
            
            // Close lightbox
            const closeBtn = overlay.querySelector('button');
            closeBtn.addEventListener('click', () => {
                overlay.remove();
            });
            
            // Close on overlay click
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    overlay.remove();
                }
            });
        });
    });
    
    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }
    
    // Stats hover effect
    const statBoxes = document.querySelectorAll('.stat-box');
    statBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Lazy loading for images (placeholder since we're using icons)
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // Touch support for mobile devices
    let touchStartX = 0;
    let touchEndX = 0;
    
    function handleGesture() {
        if (touchEndX < touchStartX - 50) {
            // Swipe left - could be used for gallery navigation
            console.log('Swiped left');
        }
        if (touchEndX > touchStartX + 50) {
            // Swipe right - could be used for gallery navigation
            console.log('Swiped right');
        }
    }
    
    document.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleGesture();
    });
    
    // Performance optimization - Debounce scroll events
    let scrollTimeout;
    const debounceScroll = (callback, delay = 100) => {
        return function() {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(callback, delay);
        };
    };
    
    window.addEventListener('scroll', debounceScroll(() => {
        updateActiveNav();
        handleScroll();
    }));
    
    // Add loading animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
    
    // Print stats to console (for debugging)
    console.log('بيدري - Pedri Landing Page Loaded Successfully');
    console.log('مرحباً بك في صفحة بيدري الرسمية');
    
    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
        // Press 'H' to go home
        if (e.key === 'h' || e.key === 'H') {
            window.location.href = '#home';
        }
        // Press 'G' to go to gallery
        if (e.key === 'g' || e.key === 'G') {
            window.location.href = '#gallery';
        }
    });
    
    // Add smooth reveal animation for achievement cards
    const achievementCards = document.querySelectorAll('.achievement-card');
    const achievementObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                achievementObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    achievementCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        achievementObserver.observe(card);
    });
    
});

// Service Worker Registration (for PWA support - optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered'))
            .catch(err => console.log('SW registration failed'));
    });
}