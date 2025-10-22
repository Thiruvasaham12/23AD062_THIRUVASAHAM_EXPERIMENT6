import React, { useState, useEffect } from "react";
import axios from "axios";
import NoteList from "./components/NoteList";
import AddNote from "./components/AddNote";

function App() {
  const [notes, setNotes] = useState([]);
function App() {
  return (
    <div className="container">
      <h1>📝 Notes App</h1>
      <AddNote />
      <NoteList />
    </div>
  );
}
  useEffect(() => {
    const fetchNotes = async () => {
      const res = await axios.get("http://localhost:5000/notes");
      setNotes(res.data);
    };
    fetchNotes();
  }, []);

  const handleAdd = (note) => {
    setNotes([...notes, note]);
  };

  return (
    <div>
      <h1>Notes App</h1>
      <AddNote onAdd={handleAdd} />
      <NoteList notes={notes} />
    </div>
  );
}



export default App;
