import { config } from "dotenv";

config();

let configObj = {
  PORT: process.env.PORT || 8000,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
};

export default Object.freeze(configObj);
