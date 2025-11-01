// ============================================
// MANEJO DEL FORMULARIO DE CONTACTO
// ============================================

// Esperamos a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtenemos el formulario por su ID
    const contactoForm = document.getElementById('contactoForm');
    
    // Agregamos un event listener para cuando se envíe el formulario
    contactoForm.addEventListener('submit', function(event) {
        // Prevenimos el comportamiento por defecto (evita recargar la página)
        event.preventDefault();
        
        // Obtenemos los valores de los campos del formulario
        const nombre = document.getElementById('nombre').value;
        const correo = document.getElementById('correo').value;
        const mensaje = document.getElementById('mensaje').value;
        
        // Validación simple: verificamos que todos los campos estén completos
        if (nombre && correo && mensaje) {
            // Mostramos el mensaje en la consola del navegador
            console.log('Formulario enviado correctamente');
            
            // Opcional: Mostramos un mensaje visual al usuario
            alert('¡Gracias por tu mensaje! El formulario se ha enviado correctamente.');
            
            // Limpiamos el formulario después de enviarlo
            contactoForm.reset();
        } else {
            // Si faltan campos, mostramos un mensaje de error
            alert('Por favor, completa todos los campos del formulario.');
        }
    });
});

// ============================================
// MENÚ MÓVIL (NAVEGACIÓN RESPONSIVE)
// ============================================

// Esperamos a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtenemos el botón del menú móvil y el menú de navegación
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // Agregamos un event listener al botón del menú
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            // Alternamos la clase 'active' en el menú para mostrarlo/ocultarlo
            navMenu.classList.toggle('active');
            
            // Opcional: Animación del botón hamburguesa
            menuToggle.classList.toggle('active');
        });
    }
    
    // Cerramos el menú cuando se hace clic en un enlace (útil en móvil)
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
});

// ============================================
// SCROLL SUAVE AL HACER CLIC EN ENLACES
// ============================================

// Esperamos a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtenemos todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    // Agregamos un event listener a cada enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Prevenimos el comportamiento por defecto
            event.preventDefault();
            
            // Obtenemos el ID de la sección a la que queremos ir
            const targetId = this.getAttribute('href');
            
            // Buscamos el elemento de destino
            const targetSection = document.querySelector(targetId);
            
            // Si existe el elemento, hacemos scroll suave hasta él
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth', // Scroll suave
                    block: 'start' // Alinea el elemento al inicio de la ventana
                });
            }
        });
    });
});

// ============================================
// EFECTO DE APARICIÓN AL HACER SCROLL
// (OPCIONAL: animación cuando los elementos entran en vista)
// ============================================

// Función para observar elementos y agregar animación cuando son visibles
const observerOptions = {
    threshold: 0.1, // Se activa cuando el 10% del elemento es visible
    rootMargin: '0px 0px -50px 0px' // Margen adicional
};

// Creamos el observador
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        // Si el elemento es visible, agregamos la clase 'visible'
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Esperamos a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Seleccionamos todos los elementos que queremos animar
    const elementosAnimados = document.querySelectorAll('.experiencia-card, .habilidad-card, .proyecto-card');
    
    // Configuramos cada elemento para la animación
    elementosAnimados.forEach(elemento => {
        // Establecemos el estado inicial (invisible y desplazado hacia abajo)
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(30px)';
        elemento.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Observamos el elemento
        observer.observe(elemento);
    });
});

// ============================================
// MANEJO DE BOTONES "VER MÁS" EN PROYECTOS
// ============================================

// Esperamos a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtenemos todos los botones "Ver más" de los proyectos
    const botonesProyecto = document.querySelectorAll('.btn-proyecto');
    
    // Agregamos un event listener a cada botón
    botonesProyecto.forEach(boton => {
        boton.addEventListener('click', function() {
            // Obtenemos el título del proyecto (que está en el mismo contenedor)
            const tituloProyecto = this.closest('.proyecto-card').querySelector('h3').textContent;
            
            // Mostramos un mensaje en la consola
            console.log(`Ver más información sobre: ${tituloProyecto}`);
            
            // Opcional: Mostrar una alerta (en un sitio real, esto abriría un modal o página de detalle)
            alert(`Aquí verías más detalles sobre: ${tituloProyecto}\n\nEn un sitio web real, esto abriría una página o modal con información detallada del proyecto.`);
        });
    });
});

