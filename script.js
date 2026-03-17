// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal elements on scroll using Intersection Observer
const revealElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
};

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Form submission (Using Formspree as an example endpoint)
// Form submission handler
const form = document.getElementById('mural-form');
if (form) {
    form.addEventListener('submit', function(e) {
        const btn = form.querySelector('button');
        
        // Actualizar el asunto basado en el nombre antes de enviar
        const nameInput = form.querySelector('#nombre');
        const subjectInput = form.querySelector('#email-subject');
        if (nameInput && subjectInput) {
            subjectInput.value = `Mensaje de: ${nameInput.value}`;
        }

        // Cambiar estado del botón para dar feedback
        btn.innerText = 'Enviando...';
        btn.style.opacity = '0.7';
        
        // Dejamos que el navegador haga el envío POST estándar 
        // hacia la URL de Formspree definida en el HTML action.
    });
}

// Initial call
document.addEventListener('DOMContentLoaded', () => {
    revealElements();
});
