import { func } from "prop-types";
import { useState } from "react";

function ToDoList() {

  const [tasks, setTasks] = useState(["Create a Project", "Read a book", "Go to gym"])
  const [newTask, setNewTask] = useState("")

  function handleInputChange(event) {
    setNewTask(event.target.value)
  }

  function addTask() {
    if(newTask.trim() !== "") {
      setTasks(t => [...tasks, newTask]);
      setNewTask('')
    }
  }

  function deleteTask(index) {
    setTasks(t => t.filter((_, i) => i !== index))
  }

  function moveTaskDown(index) {
    if(index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index+1]] = 
      [updatedTasks[index + 1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }

  function moveTaskUp(index) {
    if(index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index-1]] = 
      [updatedTasks[index - 1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }

  return (
    <div className="to-do-list">
      <h1>To-Do-List</h1>
      <div>
        <input type="text" id="taskInput" value={newTask} onChange={handleInputChange} placeholder="Enter new task..."/>
        <button className="add-button" onClick={addTask}>Add</button>
      </div>
      <ol>
        {tasks.map((task, index) => 
          <li key={index}>
            <span className="text">{task}</span>
            <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
            <button className="move-button" onClick={() => moveTaskUp(index)}>UP</button>
            <button className="move-button" onClick={() => moveTaskDown(index)}>DOWN</button>
          </li>)}
      </ol>
    </div>
  )
}

export default ToDoList;