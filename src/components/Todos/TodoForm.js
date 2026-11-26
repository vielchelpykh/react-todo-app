import { useState } from "react";
import styles from "./TodoForm.module.css";
import Button from "../UI/Button";

function TodoForm({ addTodo }) {
  const [text, setText] = useState("");

  const onSubmitHandler = (event) => {
    event.preventDefault();
    addTodo(text);
    setText("");
  };

  return (
    <div className={styles.todoFormContainer}>
      <form onSubmit={onSubmitHandler}>
        <input
          placeholder="Enter new todo"
          onChange={(event) => setText(event.target.value)}
          value={text}
        />
        <Button title="Submit" type="submit">
          Submit
        </Button>
      </form>
    </div>
  );
}

export default TodoForm;
