import React from 'react'
import react, {useState} from 'react';

const TodoList = () => {

const [tasks, setTask] = useState([]);
const [newTask, setNewTask] = useState("");


const inputItem = (event) => {
  setNewTask(event.target.value);
}

const addItem = () => {
  if(newTask.trim() !== ""){
    setTask(t => [...t, newTask ]);
   setNewTask("");
  }
  
}

const deleteItem = (index) => {
 const updateTask = tasks.filter((_, i) => i !== index);
  setTask(updateTask);
}


  return (
    <>
      <div className = "todo-list">
        <h1>Todo List</h1>

        <div>
          <input 
            type="text"
            placeholder="Enter a todo..."
            value={newTask}
            onChange={inputItem}
          />

          <button 
         className ="add-btn"
         onClick={addItem}>
          Add
         </button>
        </div>
        
        <ol>
          {tasks.map((task, index) => {
          return( <li key={index}>
                <span className="text">{task}</span>
                <button
                  className="delete-btn"
                  onClick={() => deleteItem(index)}>
                  Delete
                </button>    
            </li>
          );
          })}
        </ol>
        
      </div>
    </>
    
  );
}

export default TodoList
