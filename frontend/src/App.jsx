import { useState, useEffect } from "react";
import LoginPage from "./loginPage";
import TaskPage from "./taskPage";


function App(){
  const url = "http://localhost:5000/";
  const [currentUser, setCurrentUser]= useState(null);
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState("Login");
  
  const loadTasks = (id) => {
    fetch(url + "tasks?userId=" + id)
    .then(res => res.json())
    .then(data => {
      if(data.tasks){
        setTasks(data.tasks);
      }
      else{
        setTasks([]);
      }
    });
  };

  const handleLogin = (username, password) => {
      fetch(url + "login", {
        method : "POST",
        headers : {
          "Content-Type" : "application/json"
        },
        body : JSON.stringify({username, password})
      })
      .then(res => res.json())
      .then(data => {
        if(data.userId){
          setCurrentUser(data.userId);
          goToTasks();
          loadTasks(data.userId);
          localStorage.setItem("userId", data.userId);
        }
        else{
          alert(data.message);
        }
      });
  };

  const handleSignup = (username, password) => {
    fetch(url + "signup", {
      method : "POST",
      headers : {
        "Content-Type" : "application/json"
      },
      body : JSON.stringify({username, password})
    })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
    });
  };

  const addTask = (title, dueDate) => {
    fetch(url + "tasks", {
      method : "POST",
      headers : {
        "Content-Type" : "application/json"
      },
      body : JSON.stringify({title : title, userId : currentUser, dueDate: dueDate})
    })
    .then(()=> loadTasks(currentUser)); 
  };

  const deleteTask = (id) => {
    fetch(url + "tasks/" + id, {
      method : "DELETE",
    })
    .then(() => loadTasks(currentUser));
  };

  const toggleTask = (id) => {
    fetch(url + "tasks/" + id, {
      method : "PUT"
    })
    .then(() => loadTasks(currentUser));
  };

  const editTask = (id, title, dueDate) => {
    fetch(url + "tasks/" + id + "/edit", {
      method : "PUT",
      headers : {
        "Content-Type" : "application/json"
      },
      body : JSON.stringify({title, dueDate})
    })
    .then(() => loadTasks(currentUser));
  };

  const goToLogin = () => {
    setPage("Login");
    setCurrentUser(null);
    setTasks([]);
    localStorage.removeItem("userId");
  };

  const goToTasks = () => {
    setPage("Tasks");
  };

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if(userId && !currentUser){
      setCurrentUser(userId);
      loadTasks(userId);
      goToTasks();
    }
  }, [])

  if(page === "Login"){
    return <LoginPage handleLogin = {handleLogin} handleSignup = {handleSignup} />;
  }
  else if(page === "Tasks"){
    return <TaskPage currentUser = {currentUser} tasks = {tasks} addTask = {addTask} deleteTask = {deleteTask} toggleTask = {toggleTask} editTask = {editTask} goToLogin = {goToLogin}/>;
  }
  else{
    return <div>
      <h1>Page not found</h1>
    </div>;
  }
}

export default App;

