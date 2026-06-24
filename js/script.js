/* ===================== MENÚ MÓVIL ===================== */
var hamburguesa = document.getElementById('hamburguesa');
var menuMovil = document.getElementById('menuMovil');
var enlacesMoviles = document.querySelectorAll('.navbar__movilenlace');
var body = document.body;

hamburguesa.addEventListener('click', function () {
    hamburguesa.classList.toggle('abierto');
    menuMovil.classList.toggle('abierto');
    body.style.overflow = menuMovil.classList.contains('abierto') ? 'hidden' : '';
});

enlacesMoviles.forEach(function (enlace) {
    enlace.addEventListener('click', function () {
        hamburguesa.classList.remove('abierto');
        menuMovil.classList.remove('abierto');
        body.style.overflow = '';
    });
});

/* ===================== NAVBAR SCROLL ===================== */
var navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
        navbar.classList.add('fondo');
    } else {
        navbar.classList.remove('fondo');
    }
});

/* ===================== HERO SLIDER ===================== */
var diapositivas = document.querySelectorAll('.hero__diapositiva');
var puntosHero = document.querySelectorAll('.hero__punto');
var slideActual = 0;
var totalSlides = diapositivas.length;
var intervaloSlider;

function cambiarSlide(indice) {
    diapositivas[slideActual].classList.remove('activo');
    puntosHero[slideActual].classList.remove('activo');
    slideActual = indice;
    diapositivas[slideActual].classList.add('activo');
    puntosHero[slideActual].classList.add('activo');
}

function siguienteSlide() {
    var siguiente = (slideActual + 1) % totalSlides;
    cambiarSlide(siguiente);
}

function iniciarSlider() {
    intervaloSlider = setInterval(siguienteSlide, 5000);
}

puntosHero.forEach(function (punto) {
    punto.addEventListener('click', function () {
        clearInterval(intervaloSlider);
        cambiarSlide(parseInt(punto.dataset.indice));
        iniciarSlider();
    });
});

iniciarSlider();

/* ===================== SCROLL REVEAL ===================== */
var elementosRevelar = document.querySelectorAll('.revelar');

var observador = new IntersectionObserver(function (entryes) {
    entryes.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observador.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
});

elementosRevelar.forEach(function (el) {
    observador.observe(el);
});



// ------------- app invitados --------------------

// Lógica limpia y encapsulada para la microinteracción de entrada
document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('listaContenedor');

    // Usamos IntersectionObserver para rendimiento y evitar cálculos con scroll manual
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Si el contenedor entra en la pantalla, agregamos la clase que dispara las transiciones CSS
            if (entry.isIntersecting) {
                entry.target.classList.add('lista__contenedorVisible');
                // Dejamos de observar una vez que ya se animó para mantenerlo visible
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2, // Se activa cuando el 20% del elemento es visible
        rootMargin: "0px 0px -50px 0px" // Pequeño ajuste para que se active sutilmente más abajo
    });

    if (contenedor) {
        observer.observe(contenedor);
    }
});



// ------------------------ FOTOS VIVO ---------------------------

// Microinteracción: Observer para disparar animación de entrada al hacer scroll
document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById('vivoContenedor');

    // Si el navegador soporta IntersectionObserver
    if ('IntersectionObserver' in window) {
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('vivo__animado');
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.15 }); // Se dispara cuando el 15% de la tarjeta es visible

        observador.observe(contenedor);
    } else {
        // Fallback para navegadores antiguos
        contenedor.classList.add('vivo__animado');
    }
});



/* ===================== TESTIMONIOS SLIDER ===================== */
(function () {
    var track = document.getElementById('testimoniosTrack');
    var prevBtn = document.getElementById('testimonioPrev');
    var nextBtn = document.getElementById('testimonioNext');
    var dotsContainer = document.getElementById('testimoniosPuntos');

    if (!track || !prevBtn || !nextBtn) return;

    var tarjetas = Array.from(track.querySelectorAll('.testimonios__tarjeta'));
    var total = tarjetas.length;
    var currentPage = 0;
    var autoInterval;

    function getPerPage() {
        return window.innerWidth >= 768 ? 3 : 1;
    }

    function getTotalPages() {
        return Math.ceil(total / getPerPage());
    }

    function buildDots() {
        dotsContainer.innerHTML = '';
        var pages = getTotalPages();
        for (var i = 0; i < pages; i++) {
            var btn = document.createElement('button');
            btn.className = 'testimonios__punto' + (i === currentPage ? ' activo' : '');
            btn.dataset.page = i;
            btn.setAttribute('aria-label', 'Página ' + (i + 1));
            btn.addEventListener('click', function () {
                goTo(parseInt(this.dataset.page));
                restartAuto();
            });
            dotsContainer.appendChild(btn);
        }
    }

    function updateDots() {
        var dots = dotsContainer.querySelectorAll('.testimonios__punto');
        dots.forEach(function (d, i) {
            d.classList.toggle('activo', i === currentPage);
        });
    }

    function goTo(page) {
        var perPage = getPerPage();
        var pages = getTotalPages();
        currentPage = (page + pages) % pages;

        // Slide the track
        var cardWidth = tarjetas[0].offsetWidth + 24; // card width + margin-right (1.5rem = ~24px)
        var offset = currentPage * perPage * cardWidth;
        track.style.transform = 'translateX(-' + offset + 'px)';

        updateDots();
    }

    function next() { goTo(currentPage + 1); }
    function prev() { goTo(currentPage - 1); }

    function startAuto() {
        autoInterval = setInterval(next, 5000);
    }

    function restartAuto() {
        clearInterval(autoInterval);
        startAuto();
    }

    prevBtn.addEventListener('click', function () { prev(); restartAuto(); });
    nextBtn.addEventListener('click', function () { next(); restartAuto(); });

    // Rebuild on resize
    window.addEventListener('resize', function () {
        currentPage = 0;
        buildDots();
        goTo(0);
    });

    // Init
    buildDots();
    goTo(0);
    startAuto();
})();

/* ===================== CONTACTO WHATSAPP ===================== */
const formulario = document.querySelector('.contacto__formulario');

if (formulario) {
    formulario.addEventListener('submit', function (e) {
        e.preventDefault();

        // Captura de datos
        const nombre = document.getElementById('nombre').value;
        const mensaje = document.getElementById('mensaje').value;

        // Número de WhatsApp (con código de país, sin espacios ni símbolos)
        const numeroWA = "543812167212";

        // Construcción del mensaje
        const texto = `¡Hola! Mi nombre es _*${nombre}*_\n\n` +
            `_*Mi consulta es*_\n\n` +
            `${mensaje}`;

        // Codificar el mensaje para la URL
        const mensajeCodificado = encodeURIComponent(texto);

        // Crear el enlace
        const enlaceWA = `https://wa.me/${numeroWA}?text=${mensajeCodificado}`;

        // Redirigir a WhatsApp
        window.open(enlaceWA, '_blank');

        // Limpiar campos después del envío
        formulario.reset();
    });
}

/* ===================== LIGHTBOX GALERÍA ===================== */
(function () {
    var galleryImages = document.querySelectorAll('.gallery__itemimg');
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImagen');
    var closeBtn = document.getElementById('lightboxCerrar');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');
    var contador = document.getElementById('lightboxContador');
    var body = document.body;

    if (!lightbox || !lightboxImg || galleryImages.length === 0) return;

    var currentIndex = 0;
    var isChanging = false;

    function openLightbox(index) {
        currentIndex = index;
        isChanging = false;
        lightboxImg.classList.remove('desvanecer');
        updateLightboxImage();
        lightbox.classList.add('abierto');
        lightbox.setAttribute('aria-hidden', 'false');
        body.style.overflow = 'hidden'; // Evita scroll de fondo
    }

    function closeLightbox() {
        lightbox.classList.remove('abierto');
        lightbox.setAttribute('aria-hidden', 'true');
        body.style.overflow = ''; // Restaura scroll
        setTimeout(function () {
            lightboxImg.src = '';
            lightboxImg.classList.remove('desvanecer');
            isChanging = false;
        }, 400); // Esperar que cierre la animación del modal
    }

    function updateLightboxImage() {
        var activeImg = galleryImages[currentIndex];

        // Si el lightbox ya está abierto, aplicamos transición
        if (lightbox.classList.contains('abierto')) {
            isChanging = true;
            lightboxImg.classList.add('desvanecer');

            setTimeout(function () {
                lightboxImg.src = activeImg.src;
                lightboxImg.alt = activeImg.alt;
                contador.textContent = (currentIndex + 1) + ' / ' + galleryImages.length;

                lightboxImg.onload = function () {
                    lightboxImg.classList.remove('desvanecer');
                    isChanging = false;
                    lightboxImg.onload = null;
                };

                // Respaldo por si está cacheada
                setTimeout(function () {
                    if (isChanging) {
                        lightboxImg.classList.remove('desvanecer');
                        isChanging = false;
                    }
                }, 100);
            }, 200); // Coincide con la transición CSS de salida
        } else {
            lightboxImg.src = activeImg.src;
            lightboxImg.alt = activeImg.alt;
            contador.textContent = (currentIndex + 1) + ' / ' + galleryImages.length;
        }
    }

    function nextImage() {
        if (isChanging) return;
        currentIndex = (currentIndex + 1) % galleryImages.length;
        updateLightboxImage();
    }

    function prevImage() {
        if (isChanging) return;
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxImage();
    }

    // Configurar clic en los elementos de la galería
    galleryImages.forEach(function (img, index) {
        var parent = img.closest('.gallery__item');
        var clickTarget = parent || img;
        clickTarget.addEventListener('click', function () {
            openLightbox(index);
        });
    });

    // Clics en botones del lightbox
    closeBtn.addEventListener('click', closeLightbox);

    nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        nextImage();
    });

    prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        prevImage();
    });

    // Cerrar al hacer clic en el fondo oscuro
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox || e.target.classList.contains('lightbox__contenido')) {
            closeLightbox();
        }
    });

    // Soporte de teclado (Escape, Flecha Izquierda, Flecha Derecha)
    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('abierto')) return;

        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
        }
    });

    // Soporte táctil (Deslizar / Swipe)
    var touchStartX = 0;
    var touchEndX = 0;
    var minSwipeDistance = 50; // Distancia mínima en píxeles para detectar deslizamiento

    lightbox.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        var distance = touchEndX - touchStartX;

        // Ignorar toques accidentales o muy pequeños
        if (Math.abs(distance) < minSwipeDistance) return;

        if (distance < 0) {
            // Deslizó hacia la izquierda -> Siguiente foto
            nextImage();
        } else {
            // Deslizó hacia la derecha -> Foto anterior
            prevImage();
        }
    }
})();