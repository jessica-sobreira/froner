document.addEventListener("DOMContentLoaded", () => {
 
    const elementosParaAnimar = document.querySelectorAll('.animar-scroll');

    const configuracoes = {
        threshold: 0.1,                 
        rootMargin: "0px 0px -80px 0px" 
    };

    const observador = new IntersectionObserver((entradas, observador) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target); 
            }
        });
    }, configuracoes);

    elementosParaAnimar.forEach(elemento => {
        observador.observe(elemento);
    });

    const hamburger = document.querySelector(".menu-hamburger");
    const navMenu = document.querySelector(".nav-menu");


    if (hamburger && navMenu) {

        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });


        document.querySelectorAll(".nav-menu a").forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }
});