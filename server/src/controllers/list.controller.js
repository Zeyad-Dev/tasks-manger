const { List } = require("../models/list.model");
const { validateList } = require("../utils/validators");

// GET /api/lists
async function getLists(req, res) {
  const lists = await List.find().sort({ createdAt: 1 });
  res.status(200).json(lists);
}

// POST /api/lists
async function createList(req, res) {
  const body = req.body || {};
  const errors = validateList(body);

  if (errors.length) return res.status(400).json({ errors });

  const list = await List.create({ name: body.name.trim() });

  res.status(201).json(list);
}

// DELETE /api/lists/:id
async function deleteList(req, res) {
  const list = await List.findByIdAndDelete(req.params.id);

  if (!list) return res.status(404).json({ error: "List not found" });

  res.status(204).send();
}

// DELETE /api/lists -> clears every list
async function deleteLists(req, res) {
  const result = await List.deleteMany({});

  res.status(200).json({ deleted: result.deletedCount });
}

module.exports = { getLists, createList, deleteList, deleteLists };
