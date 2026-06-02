let input = document.getElementById("todoInput");
let todoList = document.getElementById("todoList");

function addTodo(){

  let task = input.value;

  if(task === ""){
    alert("Enter task");
    return;
  }

  let li = document.createElement("li");

  li.innerHTML = `
    ${task}
    <button class="deleteBtn" onclick="deleteTodo(this)">
      Delete
    </button>
  `;

  todoList.appendChild(li);

  input.value = "";
}

function deleteTodo(button){
  button.parentElement.remove();
}