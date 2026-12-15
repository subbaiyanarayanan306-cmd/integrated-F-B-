const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// CRUD--> C-->CREATE, R-->READ, U-->UPDATE/PUT, D-->DELETE REST-FULL API

// npm i nodemon index.js,express (routing one page to another eg router,model,controller)

const user = [];

app.post("/register", (req, res) => {
  const { email, password } = req.body;
  console.log("Register Api Calling is", { email, password });
  // res.send({email,password})

  const newUser = {
    email,
    password,
  };

  const userinfo = user.find((user) => user.email == email);

  if (userinfo) {
    res.status(400).json({
      message: "User already Exist",
    });
  }
  user.push(newUser);
  res.status(200).json({
    message: "Register Succesfully",
    totalUser: user.length,
  });
});

app.get("/", (req, res) => {
  console.log("BACKEND LAUNCHED");
  res.send("BACKEND SERVER IS ON");
});

app.listen(PORT, () => {
  console.log(`BACKEND SERVER IS STARTED : ${PORT}`);
});
