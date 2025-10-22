// server.js
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const Note = require("./models/Note");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Replace <password> with your real MongoDB Atlas password
mongoose.connect(
  "mongodb+srv://archana_rm:archana02@cluster0.ejtml7w.mongodb.net/notesApp"
)


.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ Connection Error:", err));


// Routes
app.get("/notes", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

app.post("/notes", async (req, res) => {
  const note = new Note({
    title: req.body.title,
    content: req.body.content
  });
  await note.save();
  res.json(note);
});

app.put("/notes/:id", async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(note);
});

app.delete("/notes/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Note deleted" });
});

// Start server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
