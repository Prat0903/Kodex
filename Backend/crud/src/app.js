let express = require("express");

let app = express();

app.use(express.json());

let users = [];

app.post("/getUser", (req, res) => {
  users.push(req.body);

  return res.status(201).json({
    message: "User created successfully",
  });
});

app.get("/users", (req, res) => {
  return res.status(200).json({
    message: "Users fetched successfully!!",
    users,
  });
});

app.patch("/update/user/:index", (req, res) => {
  let { index } = req.params;
  let { age } = req.body;

  users[index].age = age;

  return res.status(200).json({
    message: "User age updated successfully!!",
  });
});

app.delete("/delete/user/:index", (req, res) => {
  let { index } = req.params;

  //   delete users[index];

  users.splice(index, 1);

  return res.status(200).json({
    message: "User deleted successfully",
  });
});

module.exports = app;
