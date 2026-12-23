# Слайдер на JavaScript

Слайдер трёх проектов ремонта по [макету Figma](https://www.figma.com/design/D4rkmpfIjEC3GwYBPgE1vd/Slider?node-id=0-1). HTML, CSS и чистый JavaScript, без библиотек и сборки.

## Запуск

Откройте `index.html` в браузере. Фото и шрифты находятся в `assets`, подключение к интернету не требуется.

Стрелки переключают проекты по кругу. Названия и точки открывают выбранный проект. Для навигации с клавиатуры используйте Tab и Enter.

Данные находятся в массиве `slides` в `slider.js`. Функция `showSlide` вычисляет индекс, обновляет фотографию, характеристики и активное состояние обеих групп навигации.

## Проверка

Для автоматической проверки откройте `tests.html` через локальный HTTP-сервер (например, Live Server). Тест проверяет переходы в обе стороны через границы, выбор всех точек и ссылок, загрузку фото, площадь, активные состояния и отсутствие горизонтальной прокрутки на пяти ширинах. При успехе над слайдером появится PASS.

## Материалы

- [Фотографии интерьеров из учебного макета](https://github.com/Katrin-kudryash/slider_repair-design/tree/main/image) — img_slider1.jpg, img_slider2.jpg, img_slider3.jpg.
- [Yeseva One](https://fonts.google.com/specimen/Yeseva+One) и [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) — Google Fonts. Лицензии OFL включены в `assets`.
