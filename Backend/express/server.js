let express = require("express");

let app = express();

let users = [
  {
    name: "John",
    age: "25",
  },
  {
    name: "Emily",
    age: "23",
  },
  {
    name: "Jannet",
    age: "24",
  },
  {
    name: "Paul",
    age: "26",
  },
];

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Connected to server!!");
});

app.get("/users", (req, res) => {
  return res.status(200).json({
    message: "users fetched successfully!!",
    users,
  });
});

app.post("/getUser", (req, res) => {
  console.log(req.body);

  return res.status(200).json({
    message: "ok",
  });
});

let port = 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
