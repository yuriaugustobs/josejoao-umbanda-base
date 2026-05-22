/**
 * Landing Page - Curso de Umbanda (Terreiro José João)
 * Interações e Efeitos Visuais
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimation();
    initSmoothScroll();
});

/**
 * Animação de entrada dos elementos conforme rolagem (Scroll reveal)
 */
function initScrollAnimation() {
    const fadeElements = document.querySelectorAll('.reveal-on-scroll');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Executa apenas uma vez
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        fadeElements.forEach(el => observer.observe(el));
    } else {
        // Fallback simples caso navegador não suporte IntersectionObserver
        fadeElements.forEach(el => el.classList.add('active'));
    }
}

/**
 * Rolagem suave ao clicar nos links internos
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
