class TodoItem {
    constructor(task, complete = false) {
        this.task = task;
        this.complete = complete;
    }
}
class TodoCollection {
    constructor(userName, todoItems) {
        this.userName = userName;
        this.nextId = 1;
        this.itemMap = new Map();
        todoItems.forEach(item => this.addTodo(item.task));
    }
    addTodo(task) {
        while (this.itemMap.has(this.nextId)) {
            this.nextId++;
        }
        this.itemMap.set(this.nextId, new TodoItem(task));
        return this.nextId;
    }
    getTodoItems() {
        return [...this.itemMap.entries()];
    }
}
let todos = [
    new TodoItem("Buy Flowers"),
    new TodoItem("Get Shoes"),
    new TodoItem("Collect Tickets"),
    new TodoItem("Call Joe")
];
let collection = new TodoCollection("Adam", todos);
function renderList() {
    let listElem = document.getElementById("todoList");
    let messageElem = document.getElementById("message");
    listElem.innerHTML = "";
    let items = collection.getTodoItems();
    if (items.length === 0) {
        messageElem.textContent = "Nothing to do, hurry!";
    }
    else {
        messageElem.textContent = "";
        items.forEach(([id, item]) => {
            let li = document.createElement("li");
            li.textContent = item.task;
            listElem.appendChild(li);
        });
    }
}
window.onload = () => {
    let button = document.getElementById("addButton");
    let input = document.getElementById("todoTask");
    button.onclick = () => {
        if (input.value !== "") {
            collection.addTodo(input.value);
            renderList();
            input.value = "";
        }
    };
    renderList();
};
