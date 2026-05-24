let http = require("http");

let server = http.createServer((req, res) => {
  console.log("connecting to server...");
  res.end("connected!!");
});

server.listen(3000, () => {
  console.log("server started");
});
