function renderMenu() {
    const menuHTML = `
        <button onclick="window.location.href='index.html'">Главная страница</button>
        <button onclick="window.location.href='Page_2.html'">Таблицы</button>
        <button onclick="window.location.href='Forms.html'">Формы</button>
        <button onclick="window.location.href='practice5.html'">Задание №5</button>
        <button onclick="window.location.href='Ex4.html'">ПР №9 Задание 1</button>
        <button onclick="window.location.href='Ex5.html'">ПР №9 Задание 2</button>
        <button onclick="window.location.href='Ex6.html'">ПР №9 Задание 3</button>
        <button onclick="window.location.href='Ex7.html'">ПР №9 Задание 4</button>
        <button onclick="window.location.href='Ex8.html'">ПР №9 Задание 5</button>
        <button onclick="window.location.href='song.html'">Музыка и видео</button>
        <button onclick="window.location.href='Pr10.html'">ПР №10</button>
        <button onclick="window.location.href='rect.html'">Прямоугольник с кнопочками</button>
        <button onclick="window.location.href='map.html'">Карта</button>
		<button onclick="window.location.href='image.html'">Карточки</button>
		<button onclick="window.location.href='Cube.html'">Задание 09.11</button>
		<button onclick="window.location.href='Page3.html'">Задание 16.11</button>
		<button onclick="window.location.href='traffic_light.html'">Светофор</button>
		<button onclick="window.location.href='Zakaz.html'">Форма "Заказ"</button>
		<button onclick="window.location.href='Test_25.html'">Билет №25 Тест</button>
		<button onclick="window.location.href='Slideshow_26.html'">Билет №26 Слайд-шоу</button>
    `;

    const menuContainer = document.getElementById('main-menu');

    if (menuContainer) {
        menuContainer.innerHTML = menuHTML;
    } else {
        console.log('Контейнер для меню не найден!');
    }
}

document.addEventListener('DOMContentLoaded', renderMenu);