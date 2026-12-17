// 1. Получаем элементы страницы
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Элементы фильтров
const filterAll = document.getElementById('filterAll');
const filterCompleted = document.getElementById('filterCompleted');
const filterUncompleted = document.getElementById('filterUncompleted');

let currentFilter = 'all';

// 2. Функция для добавления новой задачи
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Пожалуйста, введите задачу!');
        return;
    }

    const li = document.createElement('li');

    const textNode = document.createElement('span');
    textNode.textContent = taskText;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';

    // Удаление задачи
    deleteBtn.addEventListener('click', function(event) {
        // Останавливаем всплытие события, чтобы клик по кнопке не зачеркивал задачу
        event.stopPropagation(); 
        taskList.removeChild(li);
        applyFilter(); 
    });

    // КЛИК ПО ЗАДАЧЕ (навешиваем на весь блок li)
    li.addEventListener('click', function(event) {
        // Если кликнули именно по кнопке удаления, то игнорируем
        if (event.target === deleteBtn) return;
        
        li.classList.toggle('completed');
        applyFilter(); 
    });

    li.appendChild(textNode);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = '';
    taskInput.focus();
    applyFilter();
}

addTaskBtn.addEventListener('click', addTask);

// ==========================================
// ЛОГИКА ФИЛЬТРАЦИИ
// ==========================================
function setActiveFilter(activeBtn) {
    [filterAll, filterCompleted, filterUncompleted].forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
}

function applyFilter() {
    const tasks = taskList.querySelectorAll('li');
    
    tasks.forEach(task => {
        const isCompleted = task.classList.contains('completed');
        
        if (currentFilter === 'all') {
            task.style.display = 'flex'; 
        } else if (currentFilter === 'completed' && isCompleted) {
            task.style.display = 'flex'; 
        } else if (currentFilter === 'uncompleted' && !isCompleted) {
            task.style.display = 'flex'; 
        } else {
            task.style.display = 'none'; 
        }
    });
}

filterAll.addEventListener('click', () => {
    currentFilter = 'all';
    setActiveFilter(filterAll);
    applyFilter();
});

filterCompleted.addEventListener('click', () => {
    currentFilter = 'completed';
    setActiveFilter(filterCompleted);
    applyFilter();
});

filterUncompleted.addEventListener('click', () => {
    currentFilter = 'uncompleted';
    setActiveFilter(filterUncompleted);
    applyFilter();
});