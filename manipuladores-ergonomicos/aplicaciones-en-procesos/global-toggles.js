/**
 * Funciones globales de toggle para todos los clusters
 * Disponibles en todos los archivos de aplicaciones
 */

// Toggle para preguntas frecuentes (acordeón)
function toggleQA(button) {
    const qaItem = button.parentElement;
    const answer = qaItem.querySelector('.qa-item__answer');
    const isOpen = button.classList.contains('open');
    
    if (isOpen) {
        button.classList.remove('open');
        answer.style.display = 'none';
    } else {
        button.classList.add('open');
        answer.style.display = 'block';
    }
}

// Toggle para cards de industrias (acordeón)
function toggleIndustria(button) {
    const card = button.closest('.industria-card');
    if (!card) return;
    const content = card.querySelector('.industria-card__content');
    const link = card.querySelector('.industria-card__link');
    const isOpen = button.classList.contains('open');

    if (isOpen) {
        button.classList.remove('open');
        if (content) content.style.display = 'none';
        if (link) link.style.display = 'none';
    } else {
        button.classList.add('open');
        if (content) content.style.display = 'block';
        if (link) link.style.display = 'inline-block';
    }
}
