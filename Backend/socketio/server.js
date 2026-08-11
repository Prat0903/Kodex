import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import { Socket } from "dgram";
import { timeStamp } from "console";

let app = express();
let httpServer = createServer(app);

let io = new Server(httpServer);

io.on("connection", (socket) => {
  console.log("a user connected");
  //   console.log("socket id -->", socket.id);

  socket.on("daemon", (msg) => {
    console.log("daemon event received");
    console.log(msg);

    io.emit("caraxes", {
      ...msg,
      timeStamp: new Date(),
    });
  });

  socket.on("disconnect", () => {
    console.log("a user disconnected");
  });
});

httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
});
