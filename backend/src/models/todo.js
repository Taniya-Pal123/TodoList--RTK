const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
  {
    todo: {
      type: String,
      required: [true, "Todo text is required"],
      trim:true,
      minlength: [3,"Todo must be atleast 3 characters"],
      maxlength: [100, "Todo cannot exceed 100 characters"]
    },
    isCompleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Todo", todoSchema);
