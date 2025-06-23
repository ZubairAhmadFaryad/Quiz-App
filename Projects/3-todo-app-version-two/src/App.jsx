import AppName from "./Components/AppName";
import AddTodo from "./Components/AddTodo";

import "./App.css";
import TodoItems from "./Components/TodoItems";

function App() {
  const todoItems = [
    {
      name: "Buy Milk",
      dueDate: "04/03/2025",
    },

    {
      name: "Go to College",
      dueDate: "04/03/2025",
    },
    {
      name: "Market",
      dueDate: "04/03/2025",
    },
  ];

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo />
      <TodoItems todoItems={todoItems} />
    </center>
  );
}

export default App;
