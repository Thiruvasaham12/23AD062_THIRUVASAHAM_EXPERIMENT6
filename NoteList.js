// src/components/NoteList.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function NoteList() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // Fetch all notes
  useEffect(() => {
    axios.get("http://localhost:5000/notes").then((res) => setNotes(res.data));
  }, []);

  // Delete a note
  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/notes/${id}`);
    setNotes(notes.filter((note) => note._id !== id));
  };

  // Start editing
  const startEditing = (note) => {
    setEditingNote(note._id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  // Save the updated note
  const saveEdit = async (id) => {
    const res = await axios.put(`http://localhost:5000/notes/${id}`, {
      title: editTitle,
      content: editContent,
    });
    setNotes(notes.map((note) => (note._id === id ? res.data : note)));
    setEditingNote(null);
  };

  return (
    <div className="note-list">
      {notes.map((note) => (
        <div key={note._id} className="note-card">
          {editingNote === note._id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Edit title"
              />
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                placeholder="Edit content"
              />
              <div className="note-actions">
                <button className="edit-btn" onClick={() => saveEdit(note._id)}>
                  💾 Save
                </button>
                <button
                  className="delete-btn"
                  onClick={() => setEditingNote(null)}
                >
                  ❌ Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <p className="timestamp">
                🕒 {new Date(note.createdAt).toLocaleString()}
              </p>
              <div className="note-actions">
                <button className="edit-btn" onClick={() => startEditing(note)}>
                  ✏️ Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteNote(note._id)}
                >
                  🗑 Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default NoteList;
