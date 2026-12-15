import { createContext, useState } from "react";

const userContext = createContext(null);

const GlobalContext = ({ children }) => {
  const [data, setData] = useState([]);
  const [loggedIn, setLoggedIn] = useState({});
  return (
    <div>
      <userContext.Provider value={{ data, setData }}>
        {children}
      </userContext.Provider>
    </div>
  );
};

export { GlobalContext, userContext };
