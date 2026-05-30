let app = require("./src/app");
let connectDB = require("./src/config/db");

connectDB()

app.listen(3000, (req, res) => {
  console.log("Server is running on port 3000");
});
