import { useState } from "react";

function LoginPage(props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const styles = {
    containerO: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      backgroundColor: "#FFB35C",
      width: "100vw",
      minHeight: "100vh",
      margin: "0px",
      padding: "20px",
      boxSizing: "border-box"
    },
    h1: {
      color: "black",
      fontWeight: "bold",
      fontFamily: "'Press Start 2P', cursive",
    },
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      width: "500px",
      maxWidth: "90%",
      height: "300px",
      border: "2px solid black",
      padding: "20px",
      borderRadius: "10px",
      backgroundColor: "white",
      fontFamily: "'Press Start 2P', cursive"
    },
    h2: {
      color: "black",
      fontWeight: "bold",
      fontFamily: "'Press Start 2P', cursive",
    },
    input: {
      width: "80%",
      padding: "10px",
      margin: "10px",
      borderRadius: "5px",
      border: "1px solid black",
      fontFamily: "'elms sans', cursive",
      fontSize: "15px",
      backgroundColor: "#7475786d",
      color: "white"
    },
    button: {
      width: "50%",
      padding: "10px",
      margin: "5px",
      borderRadius: "5px",
      border: "1px solid black",
      fontFamily: "'Press Start 2P', cursive",
      fontSize: "10px",
      backgroundColor: "black",
      color: "white"
    }
  };

  return (
    <div style={styles.containerO}>
      <h1 style={styles.h1}>TO-DO APP</h1>

      <div style={styles.container}>
        <h2 style={styles.h2}>Login</h2>

        <input
          style={styles.input}
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          style={styles.button}
          onClick={() => props.handleLogin(username, password)}
        >
          Login
        </button>

        <p>OR</p>

        <button
          style={styles.button}
          onClick={() => {
            props.handleSignup(username, password);
            setUsername("");
            setPassword("");
          }}
        >
          Signup
        </button>
      </div>
    </div>
  );
}

export default LoginPage;