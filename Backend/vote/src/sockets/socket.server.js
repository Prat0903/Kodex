import { Server } from "socket.io";

let voteCounts = {
  yes: 0,
  no: 0,
};

let sockets = [];

export default function initSocket(httpServer) {
  let io = new Server(httpServer);

  io.on("connection", (socket) => {
    console.log("a user connected");

    socket.on("vote_yes", () => {
      if (sockets.includes(socket.id)) {
        return;
      }

      voteCounts.yes += 1;
      io.emit("vote_update", voteCounts);

      sockets.push(socket.id);
    });

    socket.on("vote_no", () => {
      if (sockets.includes(socket.id)) {
        return;
      }

      voteCounts.no += 1;
      io.emit("vote_update", voteCounts);

      sockets.push(socket.id);
    });

    socket.on("disconnect", () => {
      console.log("a user disconnected");
    });
  });
}
