import { useState, useEffect } from "react";

function TaskPage(props) {
  const [task, setTask] = useState("");
  const [temptitle, setTemptitle] = useState("");
  const [editid, setEditid] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const today = new Date().toISOString().split("T")[0];
  const [dueDate, setDueDate] = useState(today);
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;
  let visibletasks;
  if (filter == "Completed") {
    visibletasks = props.tasks.filter(t => t.completed);
  }
  else if (filter == "Pending") {
    visibletasks = props.tasks.filter(t => t.completed == false);
  }
  else if (filter == "Today") {
    visibletasks = props.tasks.filter(t => new Date(t.dueDate).toDateString() == new Date().toDateString());
  }
  else if (filter == "Overdue") {
    const todaydate = new Date();
    todaydate.setHours(0, 0, 0, 0);
    visibletasks = props.tasks.filter(t => new Date(t.dueDate) < todaydate && !t.completed);
  }
  else if(filter == "Upcoming"){
    const todaydate = new Date();
    todaydate.setHours(0, 0, 0, 0);
    visibletasks = props.tasks.filter(t => new Date(t.dueDate) > todaydate && !t.completed);
  }
  else{
    visibletasks = props.tasks;
  }
  if (search) {
    visibletasks = visibletasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
  }
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const paginatedTasks = visibletasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.max(1, Math.ceil(visibletasks.length / tasksPerPage));
  useEffect(() => {
    setCurrentPage(1);
  },
    [filter, search, props.tasks]
  );


  const styles = {
    containerO: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      backgroundColor: "#FFB35C",
      width: "100vw",
      minHeight: "100vh",
      padding: "30px",
      margin: "0px"
    },
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      width: "500px",
      maxWidth: "90%",
      height: "auto",
      backgroundColor: "white",
      border: "2px solid black",
      borderRadius: "10px",
      padding: "30px",
      marginBottom: "50px"
    },
    h1: {
      color: "black",
      fontWeight: "bold",
      fontFamily: "'Press Start 2P', cursive",
    },
    dashboard: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      justifyContent: "center",
      marginBottom: "20px"
    },
    stats: {
      color: "black",
      fontSize: "15px",
      fontFamily: "'elms sans', cursive",
      border: "2px solid black",
      padding: "8px",
      backgroundColor: "#7475786d"
    },
    add: {
      backgroundColor: "white",
      color: "black",
      fontFamily: "'elms sans', cursive",
      cursor: "pointer",
      fontSize: "15px",
      fontWeight: "bold"
    },
    btn: {
      backgroundColor: "black",
      color: "white",
      fontFamily: "'elms sans', cursive",
      padding: "5px",
      border: "1px solid black",
      borderRadius: "5px",
      fontSize: "15px",
      margin: "5px",
      cursor: "pointer"
    },
    input: {
      width: "80%",
      padding: "10px",
      margin: "5px",
      borderRadius: "5px",
      border: "1px solid black",
      fontFamily: "'elms sans', cursive",
      fontSize: "15px",
      backgroundColor: "#7475786d",
      color: "black",
      cursor: "pointer"
    },
    task: {
      display: "flex",
      justifyContent: "flex-start",
      alignItems: "center",
      fontFamily: "'elms sans', cursive",
      color: "black",
      fontSize: "17px",
      padding: "10px",
      marginBottom: "5px",
      width: "100%",
      boxSizing: "border-box"
    },
    selectStyle: {
      padding: "5px",
      margin: "10px",
      fontFamily: "'elms sans', cursive",
      fontSize: "15px",
      border: "1px solid black",
      borderRadius: "5px",
      backgroundColor: "black",
      color: "white",
      cursor: "pointer"
    }
  };
  return (
    <div style={styles.containerO}>
      <h1 style={styles.h1}>TO-DO APP</h1>
      <div style={styles.container}>
        {isAdding ? (
          <div>
            <div>
              <input
                style={styles.input}
                type="text"
                placeholder="Enter Task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
            </div>
            <div>
              <input
                style={styles.input}
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div>
              <button
                style={styles.btn}
                onClick={() => {
                  props.addTask(task, dueDate);
                  setTask("");
                  setDueDate(today);
                  setIsAdding(!isAdding);
                }}
              >
                Add
              </button>
              <button
                style={styles.btn}
                onClick={() => {
                  setTask("");
                  setDueDate(today);
                  setIsAdding(!isAdding);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div >
            <div style={styles.dashboard}>
              <div style={styles.stats}>Total Tasks : {props.tasks.length}</div>
              <div style={styles.stats}>Completed Tasks : {props.tasks.filter(t => t.completed).length}</div>
              <div style={styles.stats}>Today's Tasks : {props.tasks.filter(t => new Date(t.dueDate).toDateString() == new Date().toDateString()).length}</div>
            </div>

            <button
              style={styles.add}
              onClick={() => { setIsAdding(!isAdding) }}
            >
              + Add
            </button>
            <div>
              <select
                style={styles.selectStyle}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Today">Today</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Overdue">Overdue</option>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
              </select>
            </div>

            <div>
              <input
                style={styles.input}
                placeholder="Search Tasks"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button
                style={styles.btn}
                onClick={() => setSearch("")}>
                Clear
              </button>
            </div>

            <ul style={{ paddingLeft: "0px", marginTop: "10px", width: "100%" }}>
              {paginatedTasks.length === 0 && (
                <div style={{ marginTop: "10px", fontFamily: "'elms sans', cursive" }}>
                  No tasks found
                </div>
              )}
              {paginatedTasks.map((t) => (
                <li key={t._id} style={styles.task}>
                  {editid == t._id ? (
                    <div>
                      <input
                        style={styles.input}
                        type="text"
                        placeholder="Edit Task"
                        value={temptitle}
                        onChange={(e) => setTemptitle(e.target.value)}
                      />
                      <input
                        style={styles.input}
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                      />
                      <div>
                        <button
                          style={styles.btn}
                          onClick={() => {
                            props.editTask(t._id, temptitle, dueDate);
                            setEditid("");
                            setTemptitle("");
                            setDueDate(today);
                          }}
                        >
                          Save
                        </button>

                        <button
                          style={styles.btn}
                          onClick={() => {
                            setEditid("");
                            setTemptitle("");
                            setDueDate(today);
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", width: "100%", alignItems: "flex-start", justifyContent: "space-between" }}>
                      <span
                        style={{
                          textDecoration: t.completed ? "line-through" : "none",
                          color: t.completed ? "grey" : "black"
                        }}
                      >
                        {t.title}
                      </span>
                      <div>

                        Due:{" "}
                        {new Date(t.dueDate)
                          .toLocaleDateString("en-GB")
                          .replaceAll("/", "-")}

                      </div>
                      <div>
                        <button
                          style={styles.btn}
                          onClick={() => props.toggleTask(t._id)}
                        >
                          {t.completed ? "Undone" : "Done"}
                        </button>

                        <button
                          style={styles.btn}
                          onClick={() => {
                            setEditid(t._id);
                            setTemptitle(t.title);
                            setDueDate(new Date(t.dueDate).toISOString().split("T")[0]);
                          }}>
                          Edit
                        </button>
                        <button
                          style={styles.btn}
                          onClick={() => props.deleteTask(t._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <div>
              <button
                style={styles.btn}
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Prev
              </button>

              <span style={{ margin: "0 10px" }}>
                Page {currentPage} / {totalPages}
              </span>

              <button
                style={styles.btn}
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>

            <button
              style={styles.btn}
              onClick={() => props.goToLogin()}
            >
              Logout
            </button>

          </div>)
        }
      </div>
    </div>
  );
}

export default TaskPage;