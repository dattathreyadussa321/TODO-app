import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import { useTodo } from "./todoProvider";

function Home() {
  const [text, setText] = useState("");
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodo();

  const submitHandler = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>TODO App</h2>

      <form onSubmit={submitHandler}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add todo"
        />
        <button>Add</button>
      </form>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none"
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function About() {
  return <h3 style={{ padding: "20px" }}>Simple React TODO App</h3>;
}

export default function App() {
  return (
    <>
      <nav style={{ padding: "10px", background: "#222" }}>
        <Link to="/" style={{ color: "white", marginRight: "10px" }}>Home</Link>
        <Link to="/about" style={{ color: "white" }}>About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}
