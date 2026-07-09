const { text } = require("express");
let nodemailer = require("nodemailer");

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "wckprateek61@gmail.com",
    pass: "wvmylmwwnpsnyxij",
  },
});

let sendEmails = async (to, subject, text) => {
  let option = {
    from: "wckprateek61@gmail.com",
    to,
    subject,
    text,
  };

  await transporter.sendMail(option);
};

module.exports = sendEmails;
