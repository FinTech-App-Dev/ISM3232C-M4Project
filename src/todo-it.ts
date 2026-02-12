class TodoItem {
    private readonly _creationTimestamp: number;
    private readonly _identifier: string;

    constructor(private _description: string, identifier?: string) {
        this._creationTimestamp = new Date().getTime();
        if (identifier) {
            this._identifier = identifier;
        } else {
            this._identifier = Math.random().toString(36).substr(2, 9);
        }
    }

    get creationTimestamp(): number { return this._creationTimestamp; }
    get identifier(): string { return this._identifier; }
    get description(): string { return this._description; }
}

class TodoList {
    private _todoList: ReadonlyArray<TodoItem> = [];

    constructor(todoList?: TodoItem[]) {
        if (Array.isArray(todoList) && todoList.length) {
            this._todoList = this._todoList.concat(todoList);
        }
    }

    get todoList(): ReadonlyArray<TodoItem> { return this._todoList; }

    addTodo(todoItem: TodoItem) {
        if (todoItem) {
            this._todoList = this._todoList.concat(todoItem);
        }
    }

    removeTodo(itemId: string) {
        if (itemId) {
            this._todoList = this._todoList.filter(item => item.identifier !== itemId);
        }
    }
}

interface TodoListView {
    render(todoList: ReadonlyArray<TodoItem>): void;
    getInput(): TodoItem;
    getFilter(): string;
    clearInput(): void;
    filter(): void;
}

class HTMLTodoListView implements TodoListView {
    private readonly todoInput: HTMLInputElement;
    private readonly todoListDiv: HTMLDivElement;
    private readonly todoListFilter: HTMLInputElement;

    constructor() {
        // FIXED: IDs now match index.html
        this.todoInput = document.getElementById('todo-input') as HTMLInputElement;
        this.todoListDiv = document.getElementById('todo-items') as HTMLDivElement;
        this.todoListFilter = document.getElementById('filter-todos') as HTMLInputElement;

        if (!this.todoInput) throw new Error("Could not find todo-input");
        if (!this.todoListDiv) throw new Error("Could not find todo-items");
        if (!this.todoListFilter) throw new Error("Could not find filter-todos");
    }

    clearInput(): void { this.todoInput.value = ''; }

    getFilter(): string { return this.todoListFilter.value.toUpperCase(); }

    getInput(): TodoItem {
        const todoInputValue: string = this.todoInput.value.trim();
        return new TodoItem(todoInputValue);
    }

    render(todoList: ReadonlyArray<TodoItem>): void {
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

    filter(): void {
        const todoListHtml = document.getElementById('todoList') as HTMLUListElement;
        if (!todoListHtml) return;

        const todoListFilterText = this.getFilter();
        todoListHtml.childNodes.forEach((item) => {
            let itemText: string | null = item.textContent;
            if (itemText !== null) {
                itemText = itemText.toUpperCase();
                if (itemText.startsWith(todoListFilterText)) {
                    (item as HTMLLIElement).style.display = "list-item";
                } else {
                    (item as HTMLLIElement).style.display = "none";
                }
            }
        });
    }
}

// NEW: The Controller Class to glue it all together
class TodoIt {
    private readonly _todoList: TodoList = new TodoList();
    private readonly _view: TodoListView = new HTMLTodoListView();

    constructor() {
        this.setupEventListeners();
        this._view.render(this._todoList.todoList);
    }

    private setupEventListeners(): void {
        // Handle "Add todo" button click
        const addBtn = document.getElementById('add-todo');
        addBtn?.addEventListener('click', () => {
            const newItem = this._view.getInput();
            if (newItem.description.length > 0) {
                this._todoList.addTodo(newItem);
                this._view.clearInput();
                this._view.render(this._todoList.todoList);
            }
        });

        // Handle Filter typing
        const filterInput = document.getElementById('filter-todos');
        filterInput?.addEventListener('keyup', () => {
            this._view.filter();
        });
    }

    // Public method needed for the HTML onclick event
    removeTodo(identifier: string): void {
        this._todoList.removeTodo(identifier);
        this._view.render(this._todoList.todoList);
    }
}

// Initialize the app
const todoIt = new TodoIt();