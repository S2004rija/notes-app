// src/components/SecretDiary.js
import React, { useState, useEffect } from "react";
import RichTextarea from "./RichTextarea";
import FormattingToolbar from "./FormattingToolbar";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

function SecretDiary() {
  const [notes, setNotes] = useState(() => {
    // ✅ Load from localStorage
    const saved = localStorage.getItem("secretNotes");
    return saved ? JSON.parse(saved) : [];
  });

  const [noteText, setNoteText] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [sortOrder, setSortOrder] = useState("newest");

  // ✅ Save to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem("secretNotes", JSON.stringify(notes));
  }, [notes]);

  const handleAdd = () => {
    if (!noteText.trim()) return;
    const newNote = {
      text: noteText,
      timestamp: new Date().toISOString(),
    };

    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = newNote;
      setNotes(updated);
      setEditIndex(null);
    } else {
      setNotes([newNote, ...notes]);
    }
    setNoteText("");
  };

  const handleEditClick = (index) => {
    setNoteText(notes[index].text);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = [...notes];
    updated.splice(index, 1);
    setNotes(updated);
    setEditIndex(null);
    setNoteText("");
  };

  const sortedNotes = [...notes].sort((a, b) => {
    const dateA = new Date(a.timestamp);
    const dateB = new Date(b.timestamp);
    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  return (
    <div className="container">
      <h2 className="text-center mb-4">📔 Secret Diary</h2>
      <FormattingToolbar targetId="diary-input" />

      <div className="input-group mb-4">
        <RichTextarea
          id="diary-input"
          value={noteText}
          onChange={setNoteText}
        />
        <button
          className={`btn ${editIndex !== null ? "btn-update" : "btn-add"}`}
          onClick={handleAdd}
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

      {/* 📝 Notes List */}
      {sortedNotes.map((note, index) => (
        <div className="card mb-3" key={index}>
          <div className="card-body">
            <div
              className="card-text mb-3"
              dangerouslySetInnerHTML={{ __html: note.text }}
            />
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
              <button
                className="btn btn-sm btn-edit"
                onClick={() => handleEditClick(index)}
              >
                ✏️ Edit
              </button>
              <small className="text-muted flex-grow-1 text-center">
                {dayjs(note.timestamp).format("YYYY-MM-DD")} •{" "}
                {dayjs(note.timestamp).fromNow()}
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

export default SecretDiary;
