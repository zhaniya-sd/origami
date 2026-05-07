$(document).ready(function () {
    // Включаем слайдер
    $('.bxslider').bxSlider({
        captions: true,
        adaptiveHeight: true,
        nextText: '→',
        prevText: '←'
    });
});

let links = document.querySelectorAll('a[href^="#"]');

links.forEach(function (element) {
    element.addEventListener('click', function (event) {
        event.preventDefault();

        let targetID = element.getAttribute('href');
        let targetElement = document.querySelector(targetID);

        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        document.getElementById('menu-check').checked = false;
    });
});