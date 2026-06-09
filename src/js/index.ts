import "../css/index.css";
import { appendTodoList, getNewTodo, Todo, removeTodoElement } from "./todo";
import { getElementById } from "./utils/dom";

let todoList: Todo[] = [];

document.addEventListener("DOMContentLoaded", () => {
  const registerButton = getElementById("register");
  registerButton.addEventListener("click", () => {
    //新しいtodoをDOMから取得する
    todoList.push(getNewTodo());

    //todo一覧を表示する
    appendTodoList(todoList, deleteTodo);
  });
});

const deleteTodo = (id: number) => {
  todoList = todoList.filter((todo) => todo.id !== id);
  removeTodoElement();
  appendTodoList(todoList, deleteTodo);
};
