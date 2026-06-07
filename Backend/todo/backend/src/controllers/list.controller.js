const ListModel = require("../models/list.model");

let createListController = async (req, res) => {
  try {
    let { name, description } = req.body;

    if (!name || !description)
      return res.status(400).json({
        message: "All fields are required",
      });

    let newList = await ListModel.create({
      taskName: name,
      description,
    });

    return res.status(201).json({
      message: "List created successfully!!",
      list: newList,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

let getAllListsController = async (req, res) => {
  try {
    let allLists = await ListModel.find();

    if (!allLists.length)
      return res.status(204).json({
        message: "List fetched successfully!!",
        lists: allLists,
      });

    return res.status(200).json({
      message: "Lists fetched successfully!!",
      lists: allLists,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

let updateListController = async (req, res) => {
  try {
    let { name, description } = req.body;

    let listId = req.params.id;

    if (!name || !description)
      return res.status(400).json({
        message: "All fields are required",
      });

    let updatedList = await ListModel.findByIdAndUpdate(
      listId,
      {
        taskName: name,
        description,
      },
      {
        new: true,
      },
    );

    return res.status(200).json({
      message: "List updated successfully!!",
      list: updatedList,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

let deleteListController = async (req, res) => {
  try {
    let listId = req.params.id;

    let deletedList = await ListModel.findByIdAndDelete(listId);

    return res.status(200).json({
      message: "List deleted successfully!!",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  createListController,
  getAllListsController,
  updateListController,
  deleteListController,
};
