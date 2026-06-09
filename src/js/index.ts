import "../css/index.css";
import { appendTodoList, getNewTodo, Todo, removeTodoElement } from "./todo";
import { getElementById, getInputElementById } from "./utils/dom";

let todoList: Todo[] = [];
let filterWord: string = "";

document.addEventListener("DOMContentLoaded", () => {
  //登録ボタンの処理
  const registerButton = getElementById("register");
  registerButton.addEventListener("click", () => {
    //新しいtodoをDOMから取得する
    todoList.push(getNewTodo());

    //todo一覧を表示する
    appendTodoList(todoList, filterWord, deleteTodo);
  });

  //絞り込む入力時の処理
  const filterInput = getInputElementById("filter");
  filterInput.addEventListener("input", () => {
    filterWord = filterInput.value;

    //todo一覧を表示する
    appendTodoList(todoList, filterWord, deleteTodo);
  });
});

const deleteTodo = (id: number) => {
  todoList = todoList.filter((todo) => todo.id !== id);
  removeTodoElement();
  appendTodoList(todoList, filterWord, deleteTodo);
};
