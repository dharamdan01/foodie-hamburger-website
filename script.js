const hamburgerIcon = document.querySelector('.hamburger-menu-container');
const headerContent = document.querySelector('.header-container');
const closeIcon = document.querySelector('.close-icon');
const topValue = document.querySelector('.go-to-top');
const mainContent = document.querySelector('.main-content');
const nav = document.querySelector('nav');


// headerContent.addEventListener('click', (e) => {
//     e.stopPropagation();
// })

hamburgerIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    headerContent.classList.add('menu-open');
});

closeIcon.addEventListener('click', () => {
    headerContent.classList.remove('menu-open');
});

topValue.addEventListener("click", () => {
    mainContent.scrollTo(0,0);
});

nav.addEventListener("click", (e) => {
    e.stopPropagation();
});

window.addEventListener("click", () => {
    headerContent.classList.remove('menu-open');
});

