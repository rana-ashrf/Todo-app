import React, { useState } from 'react'

function Todo() {
    const [input, setInput]= useState("");
    const [task , setTasks] = useState([])

    const  addTask = ()=>{
        if(input.trim() === "")return;
        setTasks([...task, input]);
        setInput("");
    }

    const deleteTask = (index) =>{
        const newTasks = task.filter((_,i) => i !== index)
        setTasks(newTasks);
    }

    return (
    <div>
      <nav className='navbar navbar-dark bg-dark'>
        <div className='container'>
            <a className='navbar-brand' href='#'>
                TodoList App
            </a>
        </div>
      </nav>

     <div className='container mt-4' style={{maxWidth:"600px"}}>
        <h2 className='mb-3'>ToDo List</h2>

        <div className='input-group mb-3'>
            <input type='text' className='form-control' value={input} onChange={(e)=>setInput(e.target.value)} placeholder='Enter Task' onKeyDown={(e)=>e.key === "Enter" && addTask()}/>
            <button className='btn btn-primary' onClick={addTask}>Add Task</button>
        </div>

        <ul className='list-group'>
            {task.length ===0 && (
                <li className='list-group-item text-center'>No tasks</li>
            )}
            
            {task.map((tasks,index)=>(
                <li key={index} className='list-group-item d-flex justify-content-between align-items-center'>
                    {tasks}
                    <button className='btn btn-danger btn-sm' onClick={()=>deleteTask(index)}>Delete</button>
                </li>
            ))}
        </ul>
     </div>
    </div>

    
    )
}

export default Todo