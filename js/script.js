const btn = document.querySelector('.money__btn');
const btnGrid = document.querySelector('.money__btn-grid');
const accordion = document.querySelector('.accordion');
const title = document.querySelector('.money__title');
const section = document.querySelector('.money');

// Работа аккордеона по кнопке «Меню»
btn.addEventListener('click', () => {
    accordion.classList.toggle('active');
});

// Переключение вида и скрытие заголовка по кнопке «Вид»
btnGrid.addEventListener('click', () => {
    section.classList.toggle('activ');
    title.style.display = section.classList.contains('activ') ? 'none' : '';
});
