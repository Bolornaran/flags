"use client";
import { useState } from "react";

const Page = () => {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodo] = useState([]);

  const handleInputValue = (event) => {
    setInputValue(event);
  };
  const addTodo = () => {
    setTodo([...todos, { task: inputValue, id: Date.now() }]);
  };
  console.log(todos);
  return (
    <div>
      <input
        placeholder="write something..."
        value={inputValue}
        type="text"
        onChange={(e) => handleInputValue(e.target.value)}
      />
      <button onClick={addTodo}>add</button>
      {todos.map((todo, index) => {
        return <div key={index}>{todo.task}</div>;
      })}
    </div>
  );
};
export default Page;
