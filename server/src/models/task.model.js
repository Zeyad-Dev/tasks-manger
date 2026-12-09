const mongoose = require("mongoose");

const PRIORITIES = ["low", "medium", "high"];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "title is required"],
      trim: true,
      maxlength: [200, "title must be 200 characters or less"],
    },
    // The app calls these "lists"; every task belongs to one, "unset" by default.
    category: { type: String, default: "unset", trim: true },
    priority: { type: String, enum: PRIORITIES, default: "medium" },
    dueDate: { type: Date, default: null },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// The front end (and the API docs) use `id`; Mongo stores `_id`.
taskSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    return ret;
  },
});

const Task = mongoose.model("Task", taskSchema);

module.exports = { Task, PRIORITIES };
