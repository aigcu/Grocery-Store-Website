if (typeof window.particlesJS !== 'undefined' &&
        document.getElementById('particles-hero')) {
    window.particlesJS('particles-hero', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: '#7933e1' },
            shape: { type: 'circle' },
            opacity: { value: 0.5 },
            size: { value: 3 },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#7933e1',
                opacity: 0.4,
                width: 1
            },
            move: { enable: true, speed: 2 }
        },
        interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'repulse' } },
            modes: { repulse: { distance: 100, duration: 0.4 } }
        },
        retina_detect: true
    });
}

// Only initialize Owl Carousel when jQuery + plugin + target element exist.
if (typeof window.jQuery !== 'undefined' &&
        typeof window.jQuery.fn.owlCarousel === 'function' &&
        window.jQuery('.owl-carousel').length > 0) {
    window.jQuery('.owl-carousel').owlCarousel({
        loop: true,
        margin: 10,
        autoplay: true,
        autoplayTimeout: 1500,
        autoplaySpeed: 800,
        nav: false,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 3
            },
            1000: {
                items: 5
            }
        }
    });
}


