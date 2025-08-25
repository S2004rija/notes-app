// src/components/NotesApp.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";

function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState("");
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("created_at");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await axios.get("http://localhost:5000/notes");
      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  const addOrUpdateNote = async () => {
    if (noteText.trim() === "") return;

    if (editId) {
      try {
        const response = await axios.put(`http://localhost:5000/notes/${editId}`, {
          text: noteText,
        });
        setNotes(notes.map(note => (note.id === editId ? response.data : note)));
        setEditId(null);
        setNoteText("");
      } catch (error) {
        console.error("Error updating note:", error);
      }
    } else {
      try {
        const response = await axios.post("http://localhost:5000/notes", {
          text: noteText,
        });
        setNotes([...notes, response.data]);
        setNoteText("");
      } catch (error) {
        console.error("Error adding note:", error);
      }
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/notes/${id}`);
      setNotes(notes.filter(note => note.id !== id));
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const startEdit = (note) => {
    setEditId(note.id);
    setNoteText(note.text);
  };

  const clearAllNotes = async () => {
    try {
      await axios.delete("http://localhost:5000/notes");
      setNotes([]);
    } catch (error) {
      console.error("Error clearing all notes:", error);
    }
  };

  const filteredNotes = notes
    .filter(note =>
      note.text.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aTime = a[sortBy] ? new Date(a[sortBy]) : new Date(0);
      const bTime = b[sortBy] ? new Date(b[sortBy]) : new Date(0);
      return sortOrder === "asc" ? aTime - bTime : bTime - aTime;
    });

  return (
    <div className="container">
      <h2 className="text-center mb-4">📝 Secret Diary</h2>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="🔍 Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <div>
          <label className="me-2 fw-bold">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="form-select d-inline-block w-auto me-2"
          >
            <option value="created_at">Created Time</option>
            <option value="updated_at">Updated Time</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="form-select d-inline-block w-auto"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      <div className="input-group mb-4">
        <textarea
          className="form-control"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="✍️ Write your note..."
        />
        <button
          onClick={addOrUpdateNote}
          className={`btn btn-${editId ? "warning" : "primary"}`}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <div className="mb-4">
        {filteredNotes.map(note => (
          <div key={note.id} className="card mb-3 shadow-sm">
            <div className="card-body">
              <p className="card-text fs-5 mb-2">{note.text}</p>
              <small className="text-muted">🕒 {note.created_at}</small>
              {note.updated_at && (
                <small className="text-muted ms-3">✏️ {note.updated_at}</small>
              )}
              <div className="d-flex mt-2">
                <button
                  className="btn btn-sm btn-outline-secondary me-3"
                  onClick={() => startEdit(note)}
                >
                  ✎ Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => deleteNote(note.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {filteredNotes.length === 0 && (
          <p className="text-center text-muted">No notes found.</p>
        )}
      </div>

      {notes.length > 0 && (
        <div className="text-center">
          <button className="btn btn-danger px-4 py-2" onClick={clearAllNotes}>
            🚫 Clear All Notes
          </button>
        </div>
      )}
    </div>
  );
}

export default NotesApp;
