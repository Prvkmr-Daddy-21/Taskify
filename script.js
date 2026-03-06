
/* THEME */

const lightBtn = document.getElementById("lightBtn")
const darkBtn = document.getElementById("darkBtn")

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark")
    darkBtn.classList.add("active-mode")
    lightBtn.classList.remove("active-mode")
}

lightBtn.onclick = () => {
    document.body.classList.remove("dark")
    lightBtn.classList.add("active-mode")
    darkBtn.classList.remove("active-mode")
    localStorage.setItem("theme", "light")
}

darkBtn.onclick = () => {
    document.body.classList.add("dark")
    darkBtn.classList.add("active-mode")
    lightBtn.classList.remove("active-mode")
    localStorage.setItem("theme", "dark")
}



/* TASK STATE */

let tasks = JSON.parse(localStorage.getItem("tasks")) || []
let filter = "all"
let editing = null


const list = document.querySelector(".task-list")
const input = document.getElementById("task")
const addBtn = document.getElementById("addBtn")

const itemsLeft = document.getElementById("itemsLeft")
const total = document.getElementById("total")

const filters = document.querySelectorAll(".filter-btn")
const clearBtn = document.querySelector(".clear-btn")


/* SAVE */

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}


/* ADD TASK */

function addTask() {

    let text = input.value.trim()

    if (!text) return

    tasks.push({
        id: Date.now(),
        text,
        completed: false
    })

    input.value = ""
    save()
    render()
}


/* DELETE */

function del(id) {
    tasks = tasks.filter(t => t.id !== id)
    save()
    render()
}


/* TOGGLE */

function toggle(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    save()
    render()
}


/* EDIT */

function startEdit(id) {
    editing = id
    render()
}

function saveEdit(id) {
    let val = document.getElementById("edit" + id).value.trim()
    if (!val) return
    tasks = tasks.map(t => t.id === id ? { ...t, text: val } : t)
    editing = null
    save()
    render()
}

function cancelEdit() {
    editing = null
    render()
}


/* FILTER */

filters.forEach(btn => {
    btn.onclick = () => {
        filter = btn.dataset.filter
        render()
    }
})


/* CLEAR */

clearBtn.onclick = () => {
    if (confirm("Delete all tasks?")) {
        tasks = []
        save()
        render()
    }
}


/* RENDER */

function render() {

    let data = tasks

    if (filter === "pending") data = tasks.filter(t => !t.completed)
    if (filter === "completed") data = tasks.filter(t => t.completed)

    list.innerHTML = data.length ? data.map(t => `

<li class="${t.completed ? 'completed' : ''}">

<input type="checkbox"
${t.completed ? 'checked' : ''}
onclick="toggle(${t.id})">

${editing === t.id
            ?
            `<input id="edit${t.id}" class="edit-input" value="${t.text}">
<div class="task-actions">
<button onclick="saveEdit(${t.id})">💾</button>
<button onclick="cancelEdit()">✖</button>
</div>`
            :
            `<span class="task-text">${t.text}</span>
<div class="task-actions">
<button onclick="startEdit(${t.id})">✎</button>
<button onclick="del(${t.id})">🗑</button>
</div>`
        }

</li>

`).join("") : `<li style="justify-content:center;">✨ No tasks</li>`


    filters.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === filter)
    })


    itemsLeft.innerText = tasks.filter(t => !t.completed).length + " pending"
    total.innerText = tasks.length + " total"

}


/* EVENTS */

addBtn.onclick = addTask

input.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask()
})


render()
