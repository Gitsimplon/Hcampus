// carousel.js
class HeroCarousel {
    constructor() {
        this.slides = document.querySelectorAll('.carousel-slide');
        this.dots = document.querySelectorAll('.carousel-dot');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.currentIndex = 0;
        this.interval = null;
        this.autoPlayDelay = 5000; // 5 secondes

        this.init();
    }

    init() {
        // Initialiser le premier slide
        this.showSlide(this.currentIndex);

        // Événements pour les boutons
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // Événements pour les dots
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // Démarrer l'auto-play
        this.startAutoPlay();

        // Pause au survol
        const carousel = document.getElementById('hero-carousel');
        carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        carousel.addEventListener('mouseleave', () => this.startAutoPlay());

        // Touches du clavier
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
    }

    showSlide(index) {
        // Masquer tous les slides
        this.slides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.opacity = '0';
        });

        // Désactiver tous les dots
        this.dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Afficher le slide courant
        this.slides[index].classList.add('active');
        this.slides[index].style.opacity = '1';
        
        // Activer le dot courant
        this.dots[index].classList.add('active');
        
        this.currentIndex = index;
    }

    nextSlide() {
        let nextIndex = (this.currentIndex + 1) % this.slides.length;
        this.showSlide(nextIndex);
    }

    prevSlide() {
        let prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.showSlide(prevIndex);
    }

    goToSlide(index) {
        this.showSlide(index);
        this.resetAutoPlay();
    }

    startAutoPlay() {
        this.interval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

// Initialiser le carousel quand la page est chargée
document.addEventListener('DOMContentLoaded', () => {
    new HeroCarousel();
});