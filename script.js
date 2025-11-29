// ===============================
// SCRIPTS PARA STYLO DIFERENTE
// ===============================

document.addEventListener('DOMContentLoaded', function() {
    // ===============================
    // NAVEGACIÓN Y MENÚ MÓVIL
    // ===============================
    
    const menuToggle = document.getElementById('menu');
    const menuLabel = document.querySelector('.menu-label');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuToggle.checked) {
                menuToggle.checked = false;
            }
        });
    });
    
    // ===============================
    // ANIMACIONES AL SCROLL
    // ===============================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    const animatedElements = document.querySelectorAll('.about-card, .gallery-item, .feature-item');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // ===============================
    // HEADER SCROLL EFFECT
    // ===============================
    
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'linear-gradient(135deg, rgba(11, 29, 57, 0.98) 0%, rgba(26, 47, 74, 0.98) 100%)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, var(--primary-dark) 0%, #1a2f4a 100%)';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // ===============================
    // SMOOTH SCROLL PARA ENLACES INTERNOS
    // ===============================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Offset para el header fijo
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===============================
    // GALERÍA LIGHTBOX (OPCIONAL)
    // ===============================
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const modal = createImageModal(img.src, img.alt);
            document.body.appendChild(modal);
            
            // Animación de entrada
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);
        });
    });
    
    function createImageModal(src, alt) {
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <img src="${src}" alt="${alt}" class="modal-image">
            </div>
        `;
        
        // Estilos inline para el modal
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            cursor: pointer;
        `;
        
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            position: relative;
            max-width: 90%;
            max-height: 90%;
            transform: scale(0.8);
            transition: transform 0.3s ease;
        `;
        
        const modalImage = modal.querySelector('.modal-image');
        modalImage.style.cssText = `
            width: 100%;
            height: auto;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        `;
        
        const modalClose = modal.querySelector('.modal-close');
        modalClose.style.cssText = `
            position: absolute;
            top: -40px;
            right: -40px;
            font-size: 40px;
            color: white;
            cursor: pointer;
            background: rgba(0, 0, 0, 0.5);
            border-radius: 50%;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.3s ease;
        `;
        
        modalClose.addEventListener('mouseenter', () => {
            modalClose.style.background = 'rgba(230, 57, 70, 0.8)';
        });
        
        modalClose.addEventListener('mouseleave', () => {
            modalClose.style.background = 'rgba(0, 0, 0, 0.5)';
        });
        
        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target === modalClose) {
                closeModal(modal);
            }
        });
        
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal(modal);
            }
        });
        
        return modal;
    }
    
    function closeModal(modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }
    
    // ===============================
    // COUNTER ANIMATION PARA ESTADÍSTICAS (si se agregan)
    // ===============================
    
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
    
    // ===============================
  
    // ===============================
    
    function validateForm(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                showError(input, 'Este campo es obligatorio');
                isValid = false;
            } else {
                clearError(input);
            }
        });
        
        return isValid;
    }
    
    function showError(input, message) {
        clearError(input);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #e63946;
            font-size: 0.9rem;
            margin-top: 5px;
            display: block;
        `;
        
        input.style.borderColor = '#e63946';
        input.parentNode.appendChild(errorDiv);
    }
    
    function clearError(input) {
        const existingError = input.parentNode.querySelector('.error-message');
        if (existingError) {
            input.parentNode.removeChild(existingError);
        }
        input.style.borderColor = '';
    }
    
    // ===============================
    
    // ===============================
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ===============================
    
    // ===============================
    
    // Monitor de rendimiento básico
    window.addEventListener('load', () => {
        if ('performance' in window) {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Tiempo de carga: ${loadTime}ms`);
        }
    });
    
    // ===============================
    
    // ===============================
    
    // Focus management para mejor accesibilidad
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Añadir estilos para navegación por teclado
    const style = document.createElement('style');
    style.textContent = `
        .keyboard-navigation *:focus {
            outline: 2px solid #e63946 !important;
            outline-offset: 2px !important;
        }
        
        .image-modal.active {
            opacity: 1 !important;
        }
        
        .image-modal.active .modal-content {
            transform: scale(1) !important;
        }
        
        img.loaded {
            animation: fadeIn 0.5s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    console.log('✅ Stylo Diferente - Scripts cargados correctamente');
});