import React from "react";

const List = ({ list, handleDelete, handleUpdate, editingTask }) => {
  return (
    <div className="max-w-2xl mx-auto p-6 font-sans text-black h-full">
      <div className="flex flex-col ">
        <div
          className={`bg-white border rounded-xl px-5 py-4 flex justify-between items-start gap-3 ${editingTask?._id === list._id ? "border-blue-500 bg-blue-200" : "border-gray-200"}`}
        >
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 mb-1">{list.taskName}</p>
            <p className="text-sm text-gray-500 leading-relaxed">
              {list.description}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => handleUpdate(list)}
              className="flex items-center gap-1.5 text-sm text-black border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => handleDelete(list._id)}
              className="flex items-center gap-1.5 text-sm text-red-500 border border-red-300 rounded-lg px-3 py-1.5 hover:bg-red-50 transition-colors cursor-pointer"
            >
              🗑 Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;
