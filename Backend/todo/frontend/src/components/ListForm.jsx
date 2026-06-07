import React from "react";

const ListForm = ({ listRef, handleSubmit, editingTask, cancelUpdate }) => {
  return (
    <div className="mb-8">
      <p className="text-xs font-medium uppercase tracking-widest mb-3">
        {editingTask ? "Edit task" : "New task"}
      </p>
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-3 text-black"
      >
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-gray-500">Task name</label>
          <input
            ref={(e) => (listRef.current.name = e)}
            type="text"
            placeholder="e.g. Design homepage mockup"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-300"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-gray-500">Description</label>
          <textarea
            ref={(e) => (listRef.current.description = e)}
            placeholder="Add details about this task..."
            rows={3}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-y outline-none focus:ring-2 focus:ring-gray-300"
          />
        </div>
        <div className="flex justify-end gap-2">
          {editingTask && (
            <button
              onClick={cancelUpdate}
              className="flex items-center gap-1.5 bg-gray-400 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-gray-500 transition-colors"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="flex items-center gap-1.5 bg-gray-900 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            {editingTask ? "✓ Update task" : "+ Add task"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ListForm;
