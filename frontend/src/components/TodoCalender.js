// src/components/TodoCalender.js 
import React, { useState } from "react";
import RichTextarea from "./RichTextarea";
import FormattingToolbar from "./FormattingToolbar";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

function TodoCalender({ tasks, setTasks }) {
  const [taskText, setTaskText] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [sortOrder, setSortOrder] = useState("newest");

  const handleAddTask = () => {
    if (!taskText.trim() || !taskDate) return;

    const newTask = {
      text: taskText,
      date: taskDate,
      timestamp: new Date().toISOString(),
    };

    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex] = newTask;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([newTask, ...tasks]);
    }

    setTaskText("");
    setTaskDate("");
  };

  const handleEditClick = (index) => {
    setTaskText(tasks[index].text);
    setTaskDate(tasks[index].date);
    setEditIndex(index);
  };

 // const handleEditText = (index, value) => {
   // const updated = [...tasks];
    //updated[index].text = value;
    //setTasks(updated);
  //};

  const handleDelete = (index) => {
    const updated = [...tasks];
    updated.splice(index, 1);
    setTasks(updated);
    setEditIndex(null);
    setTaskText("");
    setTaskDate("");
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    const dateA = new Date(a.timestamp);
    const dateB = new Date(b.timestamp);
    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  return (
    <div className="container">
      <h2 className="text-center mb-4">✅ To-Do & Calendar</h2>

      {/* 🎨 Formatting Toolbar */}
      <FormattingToolbar targetId="todo-input" />

      <div className="input-group mb-4">
        <RichTextarea
          id="todo-input"
          value={taskText}
          onChange={setTaskText}
        />
        <input
          type="date"
          className="form-control me-2"
          value={taskDate}
          onChange={(e) => setTaskDate(e.target.value)}
        />
        <button
          className={`btn ${editIndex !== null ? "btn-update" : "btn-add"}`}
          onClick={handleAddTask}
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* 🔽 Sorting Dropdown */}
      <div className="d-flex justify-content-end mb-3">
        <label className="me-2">Sort: </label>
        <select
          className="theme-selector"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* 📝 Task Cards */}
      {sortedTasks.map((task, index) => (
        <div className="card mb-3" key={index}>
          <div className="card-body">
            <div
              className="card-text mb-3"
              dangerouslySetInnerHTML={{ __html: task.text }}
            />
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
              <button
                className="btn btn-sm btn-edit"
                onClick={() => handleEditClick(index)}
              >
                ✏️ Edit
              </button>
              <small className="text-muted flex-grow-1 text-center">
                {task.date} • {dayjs(task.timestamp).fromNow()}
              </small>
              <button
                className="btn btn-sm btn-delete"
                onClick={() => handleDelete(index)}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodoCalender;
