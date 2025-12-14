const API = '/api/events';

let editingId = null;

function loadEvents() {
    const params = new URLSearchParams();
    const search = document.getElementById('search').value;
    const category = document.getElementById('categoryFilter').value;
    const author = document.getElementById('authorFilter').value;
    const sort = document.getElementById('sort').value;
    
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    if (author) params.append('author', author);
    if (sort) params.append('sort', sort);
    
    const url = params.toString() ? `${API}?${params}` : API;
    
    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                displayEvents(data.events);
            }
        })
        .catch(err => {
            document.getElementById('events').innerHTML = 'Ошибка: ' + err.message;
        });
}

function displayEvents(events) {
    const div = document.getElementById('events');
    if (events.length === 0) {
        div.innerHTML = 'События не найдены';
        return;
    }
    
    div.innerHTML = events.map(event => `
        <div class="event">
            <h3>${event.title}</h3>
            <p>${event.description}</p>
            <p>Дата: ${event.date} | Категория: ${event.category} | Автор: ${event.author}</p>
            <button onclick="editEvent(${event.id})">Редактировать</button>
            <button onclick="deleteEvent(${event.id})">Удалить</button>
        </div>
    `).join('');
}

function showForm() {
    document.getElementById('form').style.display = 'block';
    editingId = null;
    document.getElementById('eventForm').reset();
}

function hideForm() {
    document.getElementById('form').style.display = 'none';
    editingId = null;
}

function createEvent(e) {
    e.preventDefault();
    
    const data = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        date: document.getElementById('date').value,
        category: document.getElementById('category').value,
        author: document.getElementById('author').value
    };
    
    const url = editingId ? `${API}/${editingId}` : API;
    const method = editingId ? 'PUT' : 'POST';
    
    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            hideForm();
            loadEvents();
        }
    })
    .catch(err => alert('Ошибка: ' + err.message));
}

function editEvent(id) {
    fetch(`${API}/${id}`)
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                const event = data.event;
                document.getElementById('title').value = event.title;
                document.getElementById('description').value = event.description;
                document.getElementById('date').value = event.date;
                document.getElementById('category').value = event.category;
                document.getElementById('author').value = event.author;
                editingId = id;
                document.getElementById('form').style.display = 'block';
            }
        })
        .catch(err => alert('Ошибка: ' + err.message));
}

function deleteEvent(id) {
    if (!confirm('Удалить событие?')) return;
    
    fetch(`${API}/${id}`, { method: 'DELETE' })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                loadEvents();
            }
        })
        .catch(err => alert('Ошибка: ' + err.message));
}

function applyFilters() {
    loadEvents();
}

// Загрузка при открытии страницы
loadEvents();

