let lastScrollTop = 0;
const header = document.getElementById('header');
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const modal = document.getElementById('modal');
const openModalBtns = document.querySelectorAll('.open-modal');
const closeModalBtn = document.getElementById('close-modal');
const closeModalBtnAlt = document.querySelector('.close-modal-btn');
const anchorLinks = document.querySelectorAll('a[href^="#"]');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        header.classList.add('header-hidden');
        header.classList.remove('header-visible');
    } else {
        header.classList.remove('header-hidden');
        header.classList.add('header-visible');
    }
    lastScrollTop = scrollTop;
});

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    });
});

const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
};

closeModalBtn.addEventListener('click', closeModal);
closeModalBtnAlt.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

anchorLinks.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        mobileMenu.classList.add('hidden');
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});