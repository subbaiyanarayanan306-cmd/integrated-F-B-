import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { userContext } from "../context/GlobalContext";

const Login = () => {
  const [error, setError] = useState("");
  const { data } = useContext(userContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handlelogin(e) {
    e.preventDefault();
    console.log(e, { email, password });

    const userInfo = data.find((data) => data.email === email);
    // EMAIL IS NOT CORRECT OR NOT GIVEN IN IT
    if (!userInfo) {
      setError("User not found");
      return;
    }
    //  REGISTER PASSWORD  AND GIVEN PASSWORD IS NOT CORRECT
    if (userInfo.password !== password) {
      setError("Password is incorrect");
      return;
    }
    // ONCE BOTH ARE CORRECT MEAN SLOGED IN :
    setError("");
    alert("Login successfull");
  }
  return (
    <div>
      <h1>LOGIN COMPONENTS</h1>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Enter UserName"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></input>
        <input
          type="password"
          placeholder="Enter Passowrd"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        ></input>
        {error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : (
          <p style={{ color: "red" }}>{error}</p>
        )}
        <button
          style={{
            backgroundColor: "red",
            color: "white",
            border: "none",
            padding: "10px",
            borderRadius: "10px",
          }}
          onClick={handlelogin}
        >
          Login
        </button>
        <Link
          to="/signup"
          type="button"
          style={{
            backgroundColor: "blue",
            color: "white",
            outline: "none",
            border: "none",
            borderRadius: "10px",
            padding: "10px",
          }}
        >
          Register
        </Link>
      </form>
    </div>
  );
};

export default Login;
