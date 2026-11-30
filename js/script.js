const btn = document.querySelector('.money__btn');
const accordion = document.querySelector('.accordion');

    btn.addEventListener('click', () => {
        accordion.classList.toggle('active');
});
