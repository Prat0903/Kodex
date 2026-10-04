import { connect } from "mongoose";
import app from "./src/app.js";
import config from "./src/config/config.js";
import connectDb from "./src/db/mongoose.js";

let PORT = config.PORT;

connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on PORT ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("Error connecting to mongodb", error);
  });
