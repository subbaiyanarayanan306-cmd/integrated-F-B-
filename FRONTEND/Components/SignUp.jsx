import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userContext } from "../context/GlobalContext";
import axios from "axios";

const SignUp = () => {
  const { data, setData } = useContext(userContext);
  const [success, setSuccess] = useState();
  const [err, setErr] = useState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleRegister(e) {
    e.preventDefault();
    console.log("Register button Clicked");
    console.log(email, password);

    const newUser = {
      email,
      password,
    };

    try {
      const res = await axios.post(
        "https://integrated-f-b.vercel.app/register",
        newUser
      );
      console.log("responce serve", res);
      if (res.status == 200) {
        setSuccess(res.data.message);
        setErr("");
        alert("User registerd successfully");
      }
    } catch (err) {
      console.log("ERROR OCCURS", err);
      setErr(err.message);
    }
    setData((pre) => [...pre, newUser]);
    navigate("/login");
  }
  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <div>
      <h1>REGISTER COMPONENTS</h1>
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
        {err && <p style={{ color: "red" }}>{err}</p>}

        {success && <p style={{ color: "green" }}>{success}</p>}

        <button style={{ backgroundColor: "green", color: "white", border: "none", padding: "10px", borderRadius: "10px" }} onClick={handleRegister}>
          Register
        </button>
        <Link
          to="/login"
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
          Login
        </Link>
      </form>
    </div>
  );
};

export default SignUp;
