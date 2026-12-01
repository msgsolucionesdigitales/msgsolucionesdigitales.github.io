// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar compacto: agrega "is-scrolled" al bajar, así el logo achica de 80px a 50px
// con una transición suave (ver .brand-logo / .navbar-msg.is-scrolled en css/styles.css)
(function () {
    var nav = document.getElementById('navMain');
    if (!nav) return;
    var SCROLL_THRESHOLD = 40;
    function onScroll() {
        nav.classList.toggle('is-scrolled', window.scrollY > SCROLL_THRESHOLD);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
})();

// Preselecciona "Diagnóstico inicial gratuito" al llegar desde los CTAs
document.querySelectorAll('[data-service]').forEach(function (el) {
    el.addEventListener('click', function () {
        var sel = document.getElementById('servicio');
        if (sel) sel.value = el.dataset.service;
    });
});

// Validación de Bootstrap + envío simulado del formulario de contacto
(function () {
    var form = document.getElementById('contactForm');
    var ok = document.getElementById('formOk');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
        }
        // Envío simulado: conectá acá tu backend o servicio de formularios.
        ok.classList.remove('d-none');
        form.classList.remove('was-validated');
        form.reset();
        setTimeout(function () { ok.classList.add('d-none'); }, 8000);
    });
})();