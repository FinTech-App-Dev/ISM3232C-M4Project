class TodoItem {
    constructor(public task: string, public complete: boolean = false) {}
}

class TodoCollection {
    private nextId: number = 1;
    private itemMap = new Map<number, TodoItem>();

    constructor(public userName: string, todoItems: TodoItem[]) {
        todoItems.forEach(item => this.addTodo(item.task));
    }

    addTodo(task: string): number {
        while (this.itemMap.has(this.nextId)) {
            this.nextId++;
        }
        this.itemMap.set(this.nextId, new TodoItem(task));
        return this.nextId;
    }

    getTodoItems(): [number, TodoItem][] {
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
    let listElem = document.getElementById("todoList") as HTMLUListElement;
    let messageElem = document.getElementById("message") as HTMLElement;

    listElem.innerHTML = "";

    let items = collection.getTodoItems();

    if (items.length === 0) {
        messageElem.textContent = "Nothing to do, hurry!";
    } else {
        messageElem.textContent = "";
        items.forEach(([id, item]) => {
            let li = document.createElement("li");
            li.textContent = item.task;
            listElem.appendChild(li);
        });
    }
}

window.onload = () => {
    let button = document.getElementById("addButton") as HTMLInputElement;
    let input = document.getElementById("todoTask") as HTMLInputElement;

    button.onclick = () => {
        if (input.value !== "") {
            collection.addTodo(input.value);
            renderList();
            input.value = "";
        }
    };

    renderList();
};
