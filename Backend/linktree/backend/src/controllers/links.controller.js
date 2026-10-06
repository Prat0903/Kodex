import linkModel from "../models/link.model.js";

export let createLink = async (req, res) => {
  let user = req.user;
  console.log("user -->", user);
  let { title, url } = req.body;

  if (!title || !url) {
    return res.status(400).json({
      message: "Title and URL are required",
    });
  }

  try {
    let newLink = await linkModel.create({
      user: user.id,
      title,
      url,
    });
    return res.status(201).json({
      message: "Link created successfully",
      link: newLink,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Failed to create Link",
    });
  }
};
