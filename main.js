// Ждём, пока DOM полностью загрузится
document.addEventListener('DOMContentLoaded', () => {
	// Находим элемент с классом "books", куда будем вставлять список
	const booksEl = document.querySelector('.books');
	// Если элемент не найден, выходим (ничего не делаем)
	if (!booksEl) return;

	// Показываем состояние загрузки пользователю
	booksEl.textContent = 'Загрузка...';

	// Делаем HTTP GET запрос к нашему API /api/books
	fetch('/api/books')
		// Первый then получает объект ответа (Response)
		.then((res) => {
			// Если статус не ок (например 404/500), бросаем ошибку
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			// Парсим тело ответа как JSON и возвращаем дальше
			return res.json();
		})
		// Второй then получает уже распарсенные данные (массив книг)
		.then((data) => {
			// Очищаем контейнер перед рендером
			booksEl.innerHTML = '';
			// Если данных нет или это не массив — показываем сообщение
			if (!Array.isArray(data) || data.length === 0) {
				booksEl.textContent = 'Книг нет.';
				return; // выходим из then
			}

			// Создаём список <ul> для отображения книг
			const ul = document.createElement('ul');
			// Проходим по массиву книг и создаём <li> для каждой
			data.forEach((book) => {
				// Создаём элемент списка
				const li = document.createElement('li');
				// Заполняем текстовым содержимым: "id. title"
				li.textContent = `${book.id}. ${book.title}`;
				// Добавляем <li> в <ul>
				ul.appendChild(li);
			});

			// Вставляем готовый список в контейнер .books
			booksEl.appendChild(ul);
		})
		// Обработка ошибок: сетевых проблем или брошенных исключений
		.catch((err) => {
			// Логируем ошибку в консоль разработчика
			console.error(err);
			// Показываем пользователю сообщение об ошибке
			booksEl.textContent = 'Ошибка при загрузке: ' + err.message;
		});
});
