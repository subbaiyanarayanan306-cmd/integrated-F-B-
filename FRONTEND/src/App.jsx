import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Login from "../Components/Login";
import SignUp from "../Components/SignUp";
import { GlobalContext } from "../context/GlobalContext";

const App = () => {
  return (
    <div>
      <GlobalContext>
        <BrowserRouter>
          <nav style={{ display: "flex", gap: "10px" }}>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </nav>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </BrowserRouter>
      </GlobalContext>
      {/* <Login /> */}
    </div>
  );
};

export default App;
