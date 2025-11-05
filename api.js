// Подключаем библиотеку Express для создания HTTP-сервера
const express = require('express');
// Модуль path помогает работать с файловыми путями
const path = require('path');
// Создаём экземпляр приложения Express
const app = express();
// Порт, на котором будет слушать сервер (берётся из переменных окружения или 3000 по умолчанию)
const port = process.env.PORT || 3000;

// Включаем middleware для парсинга JSON тела запросов
app.use(express.json());

// Раздаём статические файлы (index.html, main.js и т.д.) из корня проекта
app.use(express.static(path.join(__dirname, '/')));

// Массив с демонстрационными данными книг
const books = [
	{ id: 1, title: 'Html' }, // первая книга с id=1
	{ id: 2, title: 'Css' },  // вторая книга с id=2
	{ id: 3, title: 'Scss' }, // и т.д.
	{ id: 4, title: 'Js' },
	{ id: 5, title: 'Node' }
];

// Роут для получения списка всех книг
app.get('/api/books', (req, res) => {
	// Отправляем массив books клиенту в формате JSON
	res.json(books);
});

// Роут для получения конкретной книги по id
app.get('/api/books/:id', (req, res) => {
	// req.params.id — параметр маршрута из URL, приводим его к числу
	const book = books.find((b) => b.id === parseInt(req.params.id, 10));
	// Если книга не найдена, возвращаем 404 с сообщением
	if (!book) return res.status(404).json({ message: 'Книга не найдена' });
	// Иначе возвращаем объект книги в JSON
	res.json(book);
});

// Запускаем сервер и логируем сообщение о запуске
app.listen(port, () => {
	console.log(`Сервер запущен на порту ${port}`);
});

