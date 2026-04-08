import React, { useState } from "react";
import './todo.css'
const Todo = () => {
    const [input, setInput] = useState("")
    const [todos, setTodos] = useState([])
    const [edit, setEdit] = useState(false)
    const [editIndex, setEditIndex] = useState()
    const addTodo = () => {
        if (input == "") {
            alert("please type something!")
        } else {
            setTodos([...todos, input])
            console.log(todos)
            setInput("")
        }

    }
    const editTodo = (i) => {
        setInput(todos[i])
        setEdit(true);
        setEditIndex(i)
    }
    let DeleteTodo = (i) => {
        const updated = todos.filter((_, index) => index !== i);
        setTodos(updated);
    };
    let UpdateTodo = () => {
        todos[editIndex] = input;
        setEdit(false);
        setInput("")
    }
    return (
        <div className="container">
            <div className="todo-box">
                <h1>Todo App</h1>

                <div className="input-section">
                    <input
                        type="text"
                        value={input}
                        placeholder="Type something..."
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button onClick={edit ? UpdateTodo : addTodo}>
                        {edit ? "Update" : "Add"}
                    </button>
                </div>

                <div className="list">
                    {todos.map((v, i) => (
                        <div className="todo-item" key={i}>
                            <span>{v}</span>
                            <div className="actions">
                                <button className="edit" onClick={() => editTodo(i)}>
                                    Edit
                                </button>
                                <button className="delete" onClick={() => DeleteTodo(i)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
export default Todo