import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Tasklist() {
  let [todos, setTodos] = useState([
    { task: "Sample task", id: uuidv4() ,isDone:false }
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    setTodos((prevTodos)=>{
        return [...prevTodos, { task: newTodo, id: uuidv4(),isDone:false }]
    });
    setNewTodo("");
  };

  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };
  let deleteTodo=(id)=>{
   setTodos((prevTodos)=>todos.filter((prevTodos)=>prevTodos.id !=id));
  }
  // updating whole array
  let markAllDone=()=>{
   setTodos((prevTodos)=>
      prevTodos.map((todo)=>{
         return{
           ...todo,
          isDone:true,
        };
     })
    );
  };
  // updating one element of array 
  let markAsDone=(id)=>{
    setTodos((prevTodos)=>
      prevTodos.map((todo)=>{
        if(todo.id===id){
          return{
            ...todo,
            isDone:true,
          };
        }else{
          return todo;
        }
      })
    )
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Task"
        value={newTodo}
        onChange={updateTodoValue}
      />

      <button onClick={addNewTask}>Add</button>

      <br /><br /><br />

      <hr />
      <h4>Task TO DO</h4>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span style={todo.isDone?{textDecorationLine:"line-through"}:{}}>{todo.task}</span> 
            &nbsp;&nbsp;&nbsp;
            <button onClick={()=>deleteTodo(todo.id)}>Delete</button> &nbsp; &nbsp;
            <button onClick={()=>markAsDone(todo.id)}>Mark as Done</button>
        </li>
        ))}
      </ul>
      <br />
      <button onClick={markAllDone}>Mark  ALL as Done</button> 
      
    </div>
  );
}