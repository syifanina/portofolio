// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    initHeroAnimations();
    initScrollAnimations();
    initExperienceFilter();
});

// ==========================================================================
// Hero Animations
// ==========================================================================
function initHeroAnimations() {
    const tl = gsap.timeline();

    // Intro text animation
    tl.from('.hero-subtitle', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    })
    .from('.hero-title', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, "-=0.4")
    .from('.hero-cta a', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: 'power3.out'
    }, "-=0.6");

    // Floating items parallax on mouse move (Desktop)
    if(window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            gsap.to('.item-laptop', { x: x * -30, y: y * -30, duration: 2, ease: 'power2.out' });
            gsap.to('.item-camera', { x: x * 40, y: y * 40, duration: 2, ease: 'power2.out' });
            gsap.to('.item-notebook', { x: x * -20, y: y * 20, duration: 2, ease: 'power2.out' });
            gsap.to('.item-flower', { x: x * 25, y: y * -25, duration: 2, ease: 'power2.out' });
        });
    }

    // Subtle continuous floating for hero items
    gsap.to('.item-laptop', { y: "+=15", rotation: -2, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.item-camera', { y: "-=20", rotation: 2, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.5 });
    gsap.to('.item-notebook', { y: "+=10", rotation: 1, duration: 2.5, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 });
    gsap.to('.item-flower', { y: "-=15", rotation: -1, duration: 3.5, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.5 });
}

// ==========================================================================
// Scroll Animations
// ==========================================================================
function initScrollAnimations() {
    // Fade in sections on scroll
    const sections = gsap.utils.toArray('section:not(.hero)');
    
    sections.forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%', // trigger when top of section hits 80% down viewport
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // Animate masonry items separately
    const masonryItems = gsap.utils.toArray('.masonry-item');
    masonryItems.forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: '.works',
                start: 'top 70%'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out'
        });
    });
}

// ==========================================================================
// Experience Filter
// ==========================================================================
function initExperienceFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.exp-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if(filter === 'all' || filter === category) {
                    gsap.to(card, {
                        scale: 1,
                        opacity: 1,
                        display: 'block',
                        duration: 0.4,
                        ease: 'power2.out'
                    });
                } else {
                    gsap.to(card, {
                        scale: 0.8,
                        opacity: 0,
                        display: 'none',
                        duration: 0.4,
                        ease: 'power2.in'
                    });
                }
            });
        });
    });
}
