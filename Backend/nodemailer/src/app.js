let express = require("express");
const sendEmails = require("./config/mail.service");

let app = express();

app.get("/send-mail", async (req, res) => {
  await sendEmails(
    "sqonyx56@gmail.com",
    "Testing Nodemailer",
    "If mail received then nodemailer is working...",
  );
  return res.send("Mail sent");
});

module.exports = app;
