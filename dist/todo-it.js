class TodoItem {
    constructor(_description, identifier) {
        this._description = _description;
        this._creationTimestamp = new Date().getTime();
        if (identifier) {
            this._identifier = identifier;
        }
        else {
            this._identifier = Math.random().toString(36).substr(2, 9);
        }
    }
    get creationTimestamp() { return this._creationTimestamp; }
    get identifier() { return this._identifier; }
    get description() { return this._description; }
}
class TodoList {
    constructor(todoList) {
        this._todoList = [];
        if (Array.isArray(todoList) && todoList.length) {
            this._todoList = this._todoList.concat(todoList);
        }
    }
    get todoList() { return this._todoList; }
    addTodo(todoItem) {
        if (todoItem) {
            this._todoList = this._todoList.concat(todoItem);
        }
    }
    removeTodo(itemId) {
        if (itemId) {
            this._todoList = this._todoList.filter(item => item.identifier !== itemId);
        }
    }
}
class HTMLTodoListView {
    constructor() {
        // FIXED: IDs now match index.html
        this.todoInput = document.getElementById('todo-input');
        this.todoListDiv = document.getElementById('todo-items');
        this.todoListFilter = document.getElementById('filter-todos');
        if (!this.todoInput)
            throw new Error("Could not find todo-input");
        if (!this.todoListDiv)
            throw new Error("Could not find todo-items");
        if (!this.todoListFilter)
            throw new Error("Could not find filter-todos");
    }
    clearInput() { this.todoInput.value = ''; }
    getFilter() { return this.todoListFilter.value.toUpperCase(); }
    getInput() {
        const todoInputValue = this.todoInput.value.trim();
        return new TodoItem(todoInputValue);
    }
    render(todoList) {
        this.todoListDiv.innerHTML = '';
        const ul = document.createElement('ul');
        ul.setAttribute('id', 'todoList');
        this.todoListDiv.appendChild(ul);
        todoList.forEach(item => {
            const li = document.createElement('li');
            li.setAttribute('class', 'todo-list-item');
            // Relying on the global 'todoIt' instance defined below
            li.innerHTML = `<a href='#' onclick='todoIt.removeTodo("${item.identifier}")'>${item.description}</a>`;
            ul.appendChild(li);
        });
    }
    filter() {
        const todoListHtml = document.getElementById('todoList');
        if (!todoListHtml)
            return;
        const todoListFilterText = this.getFilter();
        todoListHtml.childNodes.forEach((item) => {
            let itemText = item.textContent;
            if (itemText !== null) {
                itemText = itemText.toUpperCase();
                if (itemText.startsWith(todoListFilterText)) {
                    item.style.display = "list-item";
                }
                else {
                    item.style.display = "none";
                }
            }
        });
    }
}
// NEW: The Controller Class to glue it all together
class TodoIt {
    constructor() {
        this._todoList = new TodoList();
        this._view = new HTMLTodoListView();
        this.setupEventListeners();
        this._view.render(this._todoList.todoList);
    }
    setupEventListeners() {
        // Handle "Add todo" button click
        const addBtn = document.getElementById('add-todo');
        addBtn === null || addBtn === void 0 ? void 0 : addBtn.addEventListener('click', () => {
            const newItem = this._view.getInput();
            if (newItem.description.length > 0) {
                this._todoList.addTodo(newItem);
                this._view.clearInput();
                this._view.render(this._todoList.todoList);
            }
        });
        // Handle Filter typing
        const filterInput = document.getElementById('filter-todos');
        filterInput === null || filterInput === void 0 ? void 0 : filterInput.addEventListener('keyup', () => {
            this._view.filter();
        });
    }
    // Public method needed for the HTML onclick event
    removeTodo(identifier) {
        this._todoList.removeTodo(identifier);
        this._view.render(this._todoList.todoList);
    }
}
// Initialize the app
const todoIt = new TodoIt();
