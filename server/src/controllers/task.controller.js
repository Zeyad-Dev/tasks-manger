const { Task } = require("../models/task.model");
const { validateTask } = require("../utils/validators");

// GET /api/tasks?category=work&completed=true
async function getTasks(req, res) {
  const filter = {};

  if (req.query.category) filter.category = req.query.category;
  if (req.query.completed) filter.completed = req.query.completed === "true";

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.status(200).json(tasks);
}

// GET /api/tasks/:id
async function getTask(req, res) {
  const task = await Task.findById(req.params.id);

  if (!task) return res.status(404).json({ error: "Task not found" });

  res.status(200).json(task);
}

// POST /api/tasks
async function createTask(req, res) {
  const body = req.body || {};
  const errors = validateTask(body);

  if (errors.length) return res.status(400).json({ errors });

  const task = await Task.create({
    title: body.title.trim(),
    category: body.category ? body.category.trim() : "unset",
    priority: body.priority || "medium",
    dueDate: body.dueDate || null,
    completed: body.completed || false,
  });

  res.status(201).json(task);
}

// PATCH /api/tasks/:id  (any subset of title, category, priority, dueDate, completed)
async function updateTask(req, res) {
  const body = req.body || {};
  const errors = validateTask(body, { partial: true });

  if (errors.length) return res.status(400).json({ errors });

  const task = await Task.findByIdAndUpdate(req.params.id, body, {
    new: true,
    runValidators: true,
  });

  if (!task) return res.status(404).json({ error: "Task not found" });

  res.status(200).json(task);
}

// PATCH /api/tasks/:id/toggle
async function toggleTask(req, res) {
  const task = await Task.findById(req.params.id);

  if (!task) return res.status(404).json({ error: "Task not found" });

  task.completed = !task.completed;
  await task.save();

  res.status(200).json(task);
}

// DELETE /api/tasks/:id
async function deleteTask(req, res) {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) return res.status(404).json({ error: "Task not found" });

  res.status(204).send();
}

// DELETE /api/tasks            -> clears every task
// DELETE /api/tasks?category=x -> clears the tasks in one list
async function deleteTasks(req, res) {
  const filter = req.query.category ? { category: req.query.category } : {};
  const result = await Task.deleteMany(filter);

  res.status(200).json({ deleted: result.deletedCount });
}

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
  deleteTasks,
};
