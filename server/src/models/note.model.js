const mongoose = require("mongoose");

// A sticky note on the Sticky Wall: a header, a body and a colour from the
// palette in the app (a hex value without the leading #, e.g. "f44336").
const noteSchema = new mongoose.Schema(
  {
    header: {
      type: String,
      required: [true, "header is required"],
      trim: true,
      maxlength: [200, "header must be 200 characters or less"],
    },
    description: {
      type: String,
      required: [true, "description is required"],
      trim: true,
      maxlength: [2000, "description must be 2000 characters or less"],
    },
    color: {
      type: String,
      default: "f44336",
      match: [/^#?[0-9a-fA-F]{3,8}$/, "color must be a hex value like f44336"],
    },
  },
  { timestamps: true }
);

noteSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    return ret;
  },
});

const Note = mongoose.model("Note", noteSchema);

module.exports = { Note };
