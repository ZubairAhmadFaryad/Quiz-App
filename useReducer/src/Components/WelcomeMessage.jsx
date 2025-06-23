import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store";
import Styles from "./WelcomeMessage.module.css";

const WelcomeMessage = () => {
  const { todoItems } = useContext(TodoItemsContext);
  return (
    todoItems.length === 0 && <p className={Styles.welcome}>Enjoy Your Day</p>
  );
};

export default WelcomeMessage;
