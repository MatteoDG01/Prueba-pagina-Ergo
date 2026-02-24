// piFLOW.js - Scripts específicos para la página piFLOW

// ===== KEYBOARD ACCESSIBILITY FOR INTERACTIVE CONTROLS =====
function makeDotsKeyboardAccessible() {
    const dots = document.querySelectorAll('.dot, .pillar-how-it-works__dot, .pain-points-dot');
    
    dots.forEach(dot => {
        // Agregar manejo de Enter y Space
        dot.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                dot.click();
            }
        });
    });
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', makeDotsKeyboardAccessible);
} else {
    makeDotsKeyboardAccessible();
}

// ===== CAROUSEL FUNCTIONALITY =====
const carouselImages = [
    '../imagenes/piflow/piFLOW-slider-1.avif',
    '../imagenes/piflow/piFLOW-slider-2.avif',
    '../imagenes/piflow/piFLOW-slider-3.avif',
    '../imagenes/piflow/piFLOW-slider-4.avif',
    '../imagenes/piflow/piFLOW-slider-5.avif'
];

let currentSlide = 0;
let carouselReady = false;
const carouselImage = () => document.getElementById('carousel-image');
const dots = () => document.querySelectorAll('.dot');

function updateCarousel() {
    requestAnimationFrame(() => {
        const img = carouselImage();
        if (img) {
            const imgSrc = carouselImages[currentSlide];
            img.src = imgSrc;
            img.srcset = imgSrc + ' 960w';
        }
        const dotsCollection = dots();
        dotsCollection.forEach((dot, index) => {
            if (index === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % carouselImages.length;
    updateCarousel();
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + carouselImages.length) % carouselImages.length;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    clearInterval(carouselInterval);
    carouselInterval = setInterval(nextSlide, 45000);
}

// Cambiar imagen cada 45 segundos - DEFER INIT
let carouselInterval;
function initCarousel() {
    if (!carouselReady) {
        carouselReady = true;
        carouselInterval = setInterval(nextSlide, 45000);
    }
}

// ===== GENERIC SLIDER INITIALIZATION (Optimized) =====
const sliders = {
    howItWorks: { 
        index: 0, 
        cachedElements: null,
        config: { 
            slidesSelector: '.pillar-how-it-works__slide', 
            sliderSelector: '.pillar-how-it-works__slides', 
            dotsSelector: '.pillar-how-it-works__dot', 
            dotsContainer: '.pillar-how-it-works__dots', 
            prevBtn: '.pillar-how-it-works__btn-prev', 
            nextBtn: '.pillar-how-it-works__btn-next' 
        } 
    },
    painPoints: { 
        index: 0, 
        cachedElements: null,
        config: { 
            slidesSelector: '.pain-points-slide', 
            sliderSelector: '.pain-points-slides', 
            dotsSelector: '.pain-points-dot', 
            dotsContainer: '.pain-points-dots', 
            prevBtn: '.pain-points-btn-prev', 
            nextBtn: '.pain-points-btn-next' 
        } 
    }
};

// Cache para evitar múltiples querySelectorAll
let resizeTimeout;
let isMobileView = window.innerWidth <= 768;
let slidersInitialized = false;

function cacheSliderElements(sliderName) {
    const slider = sliders[sliderName];
    if (!slider || slider.cachedElements) return slider.cachedElements;
    
    const config = slider.config;
    slider.cachedElements = {
        slides: document.querySelectorAll(config.slidesSelector),
        sliderElement: document.querySelector(config.sliderSelector),
        dotsContainer: document.querySelector(config.dotsContainer),
        prevBtn: document.querySelector(config.prevBtn),
        nextBtn: document.querySelector(config.nextBtn),
        dots: null
    };
    
    return slider.cachedElements;
}

function initSlider(sliderName) {
    const slider = sliders[sliderName];
    if (!slider) return;
    
    const config = slider.config;
    const elements = cacheSliderElements(sliderName);
    const { slides, dotsContainer, sliderElement, prevBtn, nextBtn } = elements;
    
    if (!sliderElement || slides.length === 0 || !dotsContainer) return;
    
    // Clear existing dots (batch DOM operations)
    dotsContainer.innerHTML = '';
    
    const fragment = document.createDocumentFragment();
    slides.forEach((slide, index) => {
        const dot = document.createElement('div');
        dot.className = `${config.dotsSelector.substring(1)} ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('role', 'button');
        dot.setAttribute('tabindex', '0');
        dot.setAttribute('aria-label', `Slide ${index + 1} de ${slides.length}`);
        dot.onclick = () => goToSlide_generic(sliderName, index);
        // Agregar soporte de teclado
        dot.onkeydown = (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                goToSlide_generic(sliderName, index);
            }
        };
        fragment.appendChild(dot);
    });
    dotsContainer.appendChild(fragment);
    
    // Cache dots after creation
    elements.dots = dotsContainer.querySelectorAll(config.dotsSelector);
    
    // Event listeners for buttons
    if (prevBtn) prevBtn.onclick = () => goToSlide_generic(sliderName, slider.index - 1);
    if (nextBtn) nextBtn.onclick = () => goToSlide_generic(sliderName, slider.index + 1);
    
    // Set initial position
    sliderElement.style.transform = 'translateX(0%)';
}

function goToSlide_generic(sliderName, index) {
    const slider = sliders[sliderName];
    const elements = cacheSliderElements(sliderName);
    const { slides, sliderElement, dots } = elements;
    const totalSlides = slides.length;
    
    if (totalSlides === 0) return;
    
    slider.index = ((index % totalSlides) + totalSlides) % totalSlides;
    
    if (!sliderElement) return;
    
    // Batch all DOM changes in requestAnimationFrame
    requestAnimationFrame(() => {
        const offset = slider.index * (100 / totalSlides);
        sliderElement.style.transform = `translateX(-${offset}%)`;
        
        if (dots) {
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === slider.index);
            });
        }
    });
}

function initializeSliders() {
    const newMobileView = window.innerWidth <= 768;
    
    // Clear cache cuando cambia el estado mobile/desktop
    if (newMobileView !== isMobileView) {
        sliders.howItWorks.cachedElements = null;
        sliders.painPoints.cachedElements = null;
        isMobileView = newMobileView;
    }
    
    // Siempre inicializar en la primera carga
    if (!slidersInitialized) {
        initSlider('howItWorks');
        initSlider('painPoints');
        slidersInitialized = true;
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        requestAnimationFrame(() => {
            initCarousel();
            initializeSliders();
        });
    });
} else {
    requestAnimationFrame(() => {
        initCarousel();
        initializeSliders();
    });
}

// Resize listener optimizado con debounce
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        requestAnimationFrame(() => {
            initializeSliders();
        });
    }, 150);
});
