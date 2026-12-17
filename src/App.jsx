import {useState, useRef} from "react"
import "./App.css"

function App(){
     const [inputValue, setInputValue] = useState("")
     const [editIndex, setEditIndex] = useState(null)
     const [tasks, setTasks] = useState([])
     const [error, setError] = useState(false)
     const [editValue, setEditValue] = useState("")
     const editInputRef = useRef(null);

     const handleClick = (e) =>{
         if(inputValue.trim() === ""){
          setError(true)

          setTimeout(()=>{
               setError(false)
          },1000);
          return
         } 
         setError(false)
         setInputValue("")   
         setTasks([inputValue, ...tasks])
     }
     
     const edit = (position)=>{
          setEditValue(tasks[position])
          setEditIndex(position)

          setTimeout (()=>{
               editInputRef.current?.focus();
          },0);
     }
     const deleteBtn = (position)=>{
     const updated = tasks.filter((task, i)=> i !== position)
     setTasks(updated)
     }
     const saveEdit = (position)=>{
            if(editValue.trim() === ""){
          return
            }
          else {
          const updatedTask = [...tasks];
          updatedTask[editIndex] = editValue
          setTasks(updatedTask)
          setEditIndex(null)
          setEditValue("")
          }
     }
                                                                                                                          
    return(
        <div className="container">
            <h1 id="head">Make a plan ahead</h1>
           <div className="input-container">
               
                <input type="text" id="input" value={inputValue} onChange={(e) =>
                     setInputValue(e.target.value)} className={error ? "error" : "" } placeholder="Enter your task" />
                <button id="AddButton" onClick={handleClick}>Add</button>
           </div>
           <div className="tasked-container">
               <h1 id="tag">List of tasks</h1> 
               {tasks.map((task, index) =>(
                    <div className="tasked-list" key={index}>
                         {editIndex === index ? (
                              <input
                                   type="text"
                                   value={editValue}
                                   onChange={(e) => setEditValue(e.target.value)}
                              />
                         ) : (
                         <p>{task}</p>

                         )}
                        <div className="buttonGrounp">
                              <button id="editButton" onClick={ ()=> editIndex === index ? saveEdit(index) : edit(index)}>{editIndex === index ? "SAVE" : "EDIT"}</button>
                              <button id="deleteButton" onClick={ ()=> deleteBtn(index)}>DELETE</button>
                        </div>
                     </div>
                ))}
           </div>
        </div>
    )
}
export default App