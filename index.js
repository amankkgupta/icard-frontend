import express from "express";

const app = express();

console.log("express is working");

app.get("/", (req, res) => {
  res.send("hello world");
});

app.post("/", (req, res) => {
  const {name, email,profile,gender} = req.body;
  
  
});

app.listen(3000, () => {
  console.log("server is running on port 3000");
});