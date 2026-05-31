require("dotenv").config();

let app = require("./src/app");

let connectDB = require("./src/config/database");

connectDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
