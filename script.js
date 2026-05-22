const todoInput = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const todoList = document.getElementById('todo-list')
const errorText = document.getElementById('error-text')
const filterBtns = document.querySelectorAll('.filter-btn')

let todos = JSON.parse(localStorage.getItem('todos')) || []

let currentFilter = 'all'

function saveToLocalStorage() {
    localStorage.setItem('todos', JSON.stringify(todos))
}

function renderTodos() {

    todoList.innerHTML = ''

    let filteredTodos = todos

    if (currentFilter === 'active') {
        filteredTodos = todos.filter(todo => !todo.completed)
    }

    else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(todo => todo.completed)
    }

    filteredTodos.forEach((todo) => {

        const originalIndex = todos.indexOf(todo)

        const li = document.createElement('li')

        li.className =
            'flex justify-between items-center p-3 border rounded'

        li.innerHTML = `
            <div class="flex items-center gap-2">

                <input
                    type="checkbox"
                    ${todo.completed ? 'checked' : ''}
                    onchange="toggleTodo(${originalIndex})"
                >

                <span class="
                    ${todo.completed ? 'line-through text-gray-400' : ''}
                ">
                    ${todo.text}
                </span>

            </div>

            <div class="flex gap-2">

                <button
                    onclick="editTodo(${originalIndex})"
                    class="bg-yellow-400 text-white px-2 py-1 rounded"
                >
                    Edit
                </button>

                <button
                    onclick="deleteTodo(${originalIndex})"
                    class="bg-red-500 text-white px-2 py-1 rounded"
                >
                    Delete
                </button>

            </div>
        `

        todoList.appendChild(li)
    })
}

function addTodo() {

    const text = todoInput.value.trim()

    if (text === '') {

        errorText.classList.remove('hidden')

        todoInput.classList.add('border-red-500')

        return
    }

    todos.push({
        text: text,
        completed: false
    })

    todoInput.value = ''

    errorText.classList.add('hidden')

    todoInput.classList.remove('border-red-500')

    renderTodos()
    saveToLocalStorage()
}

todoInput.addEventListener('input', () => {

    errorText.classList.add('hidden')

    todoInput.classList.remove('border-red-500')
})

function toggleTodo(index) {

    todos[index].completed =
        !todos[index].completed

    renderTodos()
    saveToLocalStorage()
}

function deleteTodo(index) {

    if (!todos[index].completed) {

        const confirmDelete = confirm(
            'selesain dulu tugasnya put, main hapus hapus aja😒'
        )

        if (!confirmDelete) {
            return
        }
    }

    todos.splice(index, 1)

    renderTodos()
    saveToLocalStorage()
}

function editTodo(index) {

    const newText = prompt(
        'Edit tugas:',
        todos[index].text
    )

    if (newText !== null && newText.trim() !== '') {

        todos[index].text = newText

        renderTodos()
        saveToLocalStorage()
    }
}

filterBtns.forEach(btn => {

    btn.addEventListener('click', () => {

        currentFilter =
            btn.dataset.filter

        renderTodos()
    })
})

addBtn.addEventListener('click', addTodo)

todoInput.addEventListener('keypress', (e) => {

    if (e.key === 'Enter') {
        addTodo()
    }
})

renderTodos()