const btn = document.querySelector('.money__btn');
const accordion = document.querySelector('.accordion');
let timer; // <-- этой строчки не хватало

btn.addEventListener('click', () => {
    accordion.classList.toggle('active');

    clearTimeout(timer);

    if (accordion.classList.contains('active')) {
        timer = setTimeout(() => {
            accordion.classList.remove('active');
        }, 10000);
    }
});