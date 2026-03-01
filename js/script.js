// Funcionalidad del menú móvil
const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-links-active');

        // Animar enlaces
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Animación del botón burger
        burger.classList.toggle('toggle');
    });
}

navSlide();

// Smooth scrolling para los enlaces de anclaje
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
        
        // Cerrar menú móvil al hacer click en un enlace
        const nav = document.querySelector('.nav-links');
        if (nav.classList.contains('nav-links-active')) {
            nav.classList.remove('nav-links-active');
        }
    });
});
