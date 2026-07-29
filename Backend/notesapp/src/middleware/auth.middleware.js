import jwt from "jsonwebtoken";

export let authMiddleware = (req, res, next) => {
  let token = req.cookies.token;
  let user = jwt.verify(token, process.env.JWT_SECRET);
  req.user = user;

  next();
};
