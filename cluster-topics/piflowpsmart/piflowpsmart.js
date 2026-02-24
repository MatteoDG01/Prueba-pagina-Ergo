// ============================================
// piFLOW P Smart - CAROUSEL FUNCTIONALITY
// ============================================

let currentSlide = 0;

function moveCarousel(direction) {
    const track = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    
    if (!slides.length) return;
    
    currentSlide += direction;
    
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    
    const offset = -currentSlide * 100;
    track.style.transform = `translateX(${offset}%)`;
    
    updateDots();
}

function goToSlide(index) {
    const track = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    
    if (!slides.length) return;
    
    currentSlide = index;
    
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    
    const offset = -currentSlide * 100;
    track.style.transform = `translateX(${offset}%)`;
    
    updateDots();
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// ============================================
// EXPANDABLE MENU FUNCTIONALITY
// ============================================

function toggleMenu(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('.menu-icon');
    
    // Toggle the active class
    content.classList.toggle('active');
    
    // Rotate icon
    if (content.classList.contains('active')) {
        icon.style.transform = 'rotate(180deg)';
    } else {
        icon.style.transform = 'rotate(0deg)';
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateDots();
    
    // Setup email share link with current page URL
    const shareEmailLink = document.querySelector('.share-email');
    if (shareEmailLink) {
        const pageUrl = window.location.href;
        shareEmailLink.href = `mailto:?body=${encodeURIComponent(pageUrl)}`;
        shareEmailLink.addEventListener('click', function(e) {
            // Allow default mailto behavior
        });
    }
});

