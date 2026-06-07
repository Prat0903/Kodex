import React from "react";
import List from "./components/List";
import ListForm from "./components/ListForm";
import { useRef } from "react";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

const App = () => {
  let listRef = useRef({});
  let [list, setList] = useState([]);
  // let [updateId, setUpdateId] = useState(null);
  let [editingTask, setEditingTask] = useState(null);

  let handleSubmit = async (e) => {
    e.preventDefault();

    let obj = {
      name: listRef.current.name.value,
      description: listRef.current.description.value,
    };

    try {
      if (editingTask) {
        await axios.put(
          `http://localhost:3000/api/list/update/${editingTask._id}`,
          obj,
        );
        alert("Task updated successfully!");
        // setUpdateId(null);
        setEditingTask(null);
      } else {
        await axios.post("http://localhost:3000/api/list/create", obj);
        alert("Task created successfully!");
      }
      e.target.reset();
      getAllList();
    } catch (error) {
      console.log("Error in submit:", error);
      alert("Error: " + error.message);
    }
  };

  let getAllList = async () => {
    try {
      let res = await axios.get("http://localhost:3000/api/list");
      setList(res.data.lists);
    } catch (error) {
      console.log("error in get API", error);
    }
  };

  let deleteList = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/list/delete/${id}`);
      alert("Task deleted successfully!");
      getAllList();
    } catch (error) {
      console.log("Error in delete:", error);
      alert("Error deleting task: " + error.message);
    }
  };

  let updateList = (task) => {

    // Set form values to current task data
    listRef.current.name.value = task.taskName;
    listRef.current.description.value = task.description;

    // Set update mode
    // setUpdateId(id);
    setEditingTask(task);
  };

  let cancelUpdate = () => {
    // setUpdateId(null);
    setEditingTask(null);
    listRef.current.name.value = "";
    listRef.current.description.value = "";
  };

  useEffect(() => {
    getAllList();
  }, []);

  return (
    <div className="bg-[#333] text-white h-screen overflow-auto">
      <div className="w-[65%] m-auto px-10 py-5">
        <ListForm
          listRef={listRef}
          handleSubmit={handleSubmit}
          // updateId={updateId}
          editingTask={editingTask}
          cancelUpdate={cancelUpdate}
        />
        {list?.map((elem) => (
          <List
            key={elem._id}
            list={elem}
            handleDelete={deleteList}
            handleUpdate={updateList}
            // updateId={updateId}
            editingTask={editingTask}

            // isEditing={updateId === elem._id}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
