const mongoose = require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/todolist")

const todoSchema = new mongoose.Schema(
  {
    todo: {
      type: String,
      required: true
    },
    isCompleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Todo", todoSchema);
