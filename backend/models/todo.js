import mongoose from "mongoose";

const todoSchema = mongoose.Schema(
  {
    title: { type: String },
    desc: { type: String, default: "Hello its description" },
    priority: { type: String },
    dueDate: { type: String, default: new Date() },
    uId: { type: mongoose.Schema.ObjectId,
      ref : "students",
      required: true
     },
  },
  { timestamps: true },
);

const TodoModel = mongoose.model("todos", todoSchema);
export default TodoModel;
