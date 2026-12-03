<div align="center">
  <h1>LZT Old Style</h1>
  <p>Классическая тёмная тема для Lolz.team и Zelenka.guru</p>
  <p>
    <img src="https://img.shields.io/badge/Manifest-V3-2ea44f?style=flat-square" alt="Manifest V3">
    <img src="https://img.shields.io/badge/Chrome-supported-4285F4?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome supported">
    <img src="https://img.shields.io/badge/Firefox-supported-FF7139?style=flat-square&logo=firefoxbrowser&logoColor=white" alt="Firefox supported">
    <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="MIT License">
  </p>
</div>

<br>

<div align="center">
  <img src="screenshots/profile.png" alt="LZT Old Style profile page" width="820">
</div>

## О проекте

**LZT Old Style** возвращает компактный тёмный интерфейс в стиле старого LZT: спокойные серые панели, минимальные границы, компактные карточки и единое оформление элементов форума.

Расширение работает поверх текущего интерфейса сайта и не изменяет пользовательский контент, ники или аватары.

## Возможности

- классическая тёмная палитра;
- страницы разделов, тем, профилей и создания тем;
- редакторы сообщений и быстрых ответов;
- выпадающие меню, уведомления и переписки;
- общий чат;
- спойлеры и скрытый контент;
- меню профиля и панели аккаунта;
- сохранение индивидуальных цветов ников и аватаров;
- включение и выключение темы через popup.

## Галерея

<table>
  <tr>
    <td width="50%"><img src="screenshots/profile.png" alt="Профиль пользователя"></td>
    <td width="50%"><img src="screenshots/create-thread.png" alt="Создание темы"></td>
  </tr>
  <tr>
    <td align="center">Профиль пользователя</td>
    <td align="center">Создание темы</td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/thread.png" alt="Страница темы"></td>
    <td width="50%"><img src="screenshots/chat.png" alt="Общий чат"></td>
  </tr>
  <tr>
    <td align="center">Страница темы</td>
    <td align="center">Общий чат</td>
  </tr>
</table>

## Установка

### Chrome / Chromium / Edge

1. Скачайте репозиторий через **Code → Download ZIP** и распакуйте архив.
2. Откройте `chrome://extensions/`.
3. Включите **Режим разработчика**.
4. Нажмите **Загрузить распакованное расширение**.
5. Выберите папку, содержащую `manifest.json`.
6. Откройте или обновите вкладку с сайтом.

### Firefox

1. Откройте `about:debugging#/runtime/this-firefox`.
2. Нажмите **Загрузить временное дополнение**.
3. Выберите файл `manifest.json` из папки проекта.

## Настройка

Откройте меню расширений браузера, выберите **LZT Old Style** и переключите параметр **Старый стиль**.

Оформление включено по умолчанию.

## Поддерживаемые сайты

- [Lolz.team](https://lolz.team/)
- [Zelenka.guru](https://zelenka.guru/)

## Структура проекта

```text
lzt-old-style/
├── content.js
├── manifest.json
├── popup.html
├── popup.js
├── style.css
└── screenshots/
    ├── chat.png
    ├── create-thread.png
    ├── hidden-content.png
    ├── profile.png
    └── thread.png
```

## Технологии

- Chrome Extensions Manifest V3;
- Firefox WebExtensions;
- чистые JavaScript, HTML и CSS;
- без сторонних библиотек и сборки.

## Лицензия

Распространяется под лицензией [MIT](LICENSE).
