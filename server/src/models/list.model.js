const mongoose = require("mongoose");

// A list is a named category a task can be filed under.
const listSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
      maxlength: [60, "name must be 60 characters or less"],
    },
  },
  { timestamps: true }
);

listSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    return ret;
  },
});

const List = mongoose.model("List", listSchema);

module.exports = { List };
