// Menú móvil compartido: abre/cierra la navegación y actualiza accesibilidad
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuBtn && navMenu) {
    const setMenuState = (abierto) => {
        navMenu.classList.toggle('active', abierto);
        mobileMenuBtn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
        mobileMenuBtn.innerHTML = abierto ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    };

    mobileMenuBtn.addEventListener('click', () => {
        setMenuState(!navMenu.classList.contains('active'));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            setMenuState(false);
            mobileMenuBtn.focus();
        }
    });
}
