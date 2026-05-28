let app = require("./src/app");

let connectDb = require("./src/config/db");
connectDb();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
