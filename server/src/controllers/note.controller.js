const { Note } = require("../models/note.model");
const { validateNote } = require("../utils/validators");

// GET /api/notes
async function getNotes(req, res) {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.status(200).json(notes);
}

// GET /api/notes/:id
async function getNote(req, res) {
  const note = await Note.findById(req.params.id);

  if (!note) return res.status(404).json({ error: "Note not found" });

  res.status(200).json(note);
}

// POST /api/notes
async function createNote(req, res) {
  const body = req.body || {};
  const errors = validateNote(body);

  if (errors.length) return res.status(400).json({ errors });

  const note = await Note.create({
    header: body.header.trim(),
    description: body.description.trim(),
    color: body.color || "f44336",
  });

  res.status(201).json(note);
}

// PATCH /api/notes/:id
async function updateNote(req, res) {
  const body = req.body || {};
  const errors = validateNote(body, { partial: true });

  if (errors.length) return res.status(400).json({ errors });

  const note = await Note.findByIdAndUpdate(req.params.id, body, {
    new: true,
    runValidators: true,
  });

  if (!note) return res.status(404).json({ error: "Note not found" });

  res.status(200).json(note);
}

// DELETE /api/notes/:id
async function deleteNote(req, res) {
  const note = await Note.findByIdAndDelete(req.params.id);

  if (!note) return res.status(404).json({ error: "Note not found" });

  res.status(204).send();
}

// DELETE /api/notes -> clears the whole sticky wall
async function deleteNotes(req, res) {
  const result = await Note.deleteMany({});

  res.status(200).json({ deleted: result.deletedCount });
}

module.exports = { getNotes, getNote, createNote, updateNote, deleteNote, deleteNotes };
