let registerController = (req, res) => {
  return res.status(201).json({ message: "User registered successfully" });
};

export default registerController;
