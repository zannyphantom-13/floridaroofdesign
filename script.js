document.addEventListener('DOMContentLoaded', () => {
    
    // Sticky Header Logic
    const header = document.getElementById('header');
    const topBarHeight = 40; // var(--topbar-height) from CSS

    window.addEventListener('scroll', () => {
        if (window.scrollY > topBarHeight) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Hero Carousel Logic (Auto-fade with manual override)
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.nav-dot');
    let currentSlide = 0;
    let slideInterval;
    const intervalTime = 5000; // 5 seconds

    const goToSlide = (n) => {
        // Reset classes
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Add active class to target
        slides[n].classList.add('active');
        dots[n].classList.add('active');
        
        currentSlide = n;
    };

    const nextSlide = () => {
        let n = currentSlide + 1;
        if (n >= slides.length) n = 0;
        goToSlide(n);
    };

    // Initialize Auto-advance
    const startCarousel = () => {
        slideInterval = setInterval(nextSlide, intervalTime);
    };

    const resetCarousel = () => {
        clearInterval(slideInterval);
        startCarousel();
    };

    // Dot click events (Manual navigation)
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetCarousel(); // Reset the timer when user interacts
        });
    });

    // Start on load
    if(slides.length > 0) {
        startCarousel();
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach((element) => {
        observer.observe(element);
    });

});
