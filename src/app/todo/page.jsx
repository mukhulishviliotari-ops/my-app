"use client";

import { useState } from "react";
import styles from "./page.module.css";

const Todo = () => {
  const [task, setTask] = useState("");
  const [taskArray, setTaskArray] = useState([]);

  const addTask = () => {
    const trimmedTask = task.trim();

    if (!trimmedTask) return;

    setTaskArray((prev) => [...prev, trimmedTask]);
    setTask("");
  };

  return (
    <div className={styles.todoCont}>
      <input
        type="text"
        id="taskInput"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add a task"
      />

      <button onClick={addTask}>Add Task</button>

      <ol>
        {taskArray.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ol>
    </div>
  );
};

export default Todo;