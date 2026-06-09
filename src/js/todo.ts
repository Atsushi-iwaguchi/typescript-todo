import {
  createElement,
  getElementById,
  getInputElementById,
} from "./utils/dom";

/**
 * todoの型定義
 */
export type Todo = {
  id: number;
  name: string;
  person: string;
  deadline: string;
};

/**
 * DOMのinput要素から新しいtodoの値を取得する
 * @returns Todo
 */

export const getNewTodo = (): Todo => ({
  id: Date.now(),
  name: getInputElementById("new-todo-name").value,
  person: getInputElementById("new-person").value,
  deadline: getInputElementById("new-deadline").value,
});

/**
 * DOMにTodo一覧を表示する
 */
export const appendTodoList = (
  todoList: Todo[],
  _filterWord: string,
  deleteTodo: (id: number) => void,
) => {
  removeTodoElement();
  todoList
    .filter(
      (todo) =>
        todo.name.includes(_filterWord) || todo.person.includes(_filterWord),
    )
    .forEach((todo) => {
      const nameTd = createElement("td", todo.name);
      const personTd = createElement("td", todo.person);
      const deadline = createElement("td", todo.deadline);

      // 削除ボタン
      const deleteButton = createElement("button", "削除");
      deleteButton.addEventListener("click", () => deleteTodo(todo.id));
      const deleteButtonTd = createElement("td");
      deleteButtonTd.appendChild(deleteButton);

      const tr = createElement("tr");
      tr.appendChild(nameTd);
      tr.appendChild(personTd);
      tr.appendChild(deadline);
      tr.appendChild(deleteButtonTd);
      const tBody = getElementById("todo-list");
      tBody.appendChild(tr);
    });
};

/**
 * DOMのTodo一覧全てを削除する
 */
export const removeTodoElement = () => {
  const tBody = getElementById("todo-list");
  while (tBody.firstChild) {
    tBody.firstChild.remove();
  }
};
