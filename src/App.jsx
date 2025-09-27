import React, { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [oldTodos, setOldTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [globalId, setGlobalId] = useState(1);

  // Extra states for editing
  const [isEditing, setIsEditing] = useState(false); // whether in edit mode
  const [editId, setEditId] = useState(null); // which todo is being edited

  // ------------------------------
  // Explicit diffing logic (added, deleted, updated)
  // ------------------------------
  function updateState(newTodos) {
    const added = newTodos.filter(
      (n) => !oldTodos.some((o) => o.id === n.id)
    );

    const deleted = oldTodos.filter(
      (o) => !newTodos.some((n) => n.id === o.id)
    );

    const updated = newTodos.filter((n) =>
      oldTodos.some(
        (o) =>
          o.id === n.id &&
          (o.title !== n.title ||
            o.description !== n.description ||
            o.completed !== n.completed)
      )
    );

    console.log("Added:", added);
    console.log("Deleted:", deleted);
    console.log("Updated:", updated);

    setOldTodos(newTodos);
  }

  // ------------------------------
  // Add a new todo
  // ------------------------------
  function addTodo() {
    if (!title.trim()) return;

    const newTodo = {
      id: globalId,
      title,
      description,
      completed: false,
    };

    const newTodos = [...todos, newTodo];
    setTodos(newTodos);
    setGlobalId((id) => id + 1);

    // reset form
    setTitle("");
    setDescription("");

    updateState(newTodos);
  }

  // ------------------------------
  // Remove a todo
  // ------------------------------
  function removeTodo(id) {
    const newTodos = todos.filter((t) => t.id !== id);
    setTodos(newTodos);
    updateState(newTodos);
  }

  // ------------------------------
  // Toggle completion
  // ------------------------------
  function toggleTodo(id) {
    const newTodos = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTodos(newTodos);
    updateState(newTodos);
  }

  // ------------------------------
  // Start editing a todo
  // ------------------------------
  function startEdit(todo) {
    setIsEditing(true);
    setEditId(todo.id);
    setTitle(todo.title);
    setDescription(todo.description);
  }

  // ------------------------------
  // Save edited todo
  // ------------------------------
  function saveEdit() {
    const newTodos = todos.map((t) =>
      t.id === editId ? { ...t, title, description } : t
    );
    setTodos(newTodos);

    // reset edit mode + inputs
    setIsEditing(false);
    setEditId(null);
    setTitle("");
    setDescription("");

    updateState(newTodos);
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>TODO TRACKER --- Track Down Your Tasks</h2>

      {/* Controlled input for title */}
      <input
        type="text"
        placeholder="Todo title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <br />

      {/* Controlled input for description */}
      <input
        type="text"
        placeholder="Todo description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />
      <br />

      {/* Show Add or Save button based on edit mode */}
      {isEditing ? (
        <button onClick={saveEdit}>Save changes</button>
      ) : (
        <button onClick={addTodo}>Add todo</button>
      )}

      {/* Render todos */}
      <div style={{ marginTop: "20px" }}>
        {todos.map((todo) => (
          <div
            key={todo.id}
            style={{
              border: "1px solid #000000ff",
              borderRadius: "8px",
              padding: "10px",
              marginBottom: "10px",
              background: todo.completed ? "#000000ff" : "#b95900ff" ,
            }}
          >
            {/* Todo title + description */}
            <h3>{todo.title}</h3>
            <p>{todo.description}</p>

            {/* Toggle completion */}
            <button onClick={() => toggleTodo(todo.id)}>
              {todo.completed ? "Undo" : "Mark as done"}
            </button>

            {/* Edit button */}
            <button
              onClick={() => startEdit(todo)}
              style={{ marginLeft: "10px", color: "blue" }}
            >
              Edit
            </button>

            {/* Delete button */}
            <button
              onClick={() => removeTodo(todo.id)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
