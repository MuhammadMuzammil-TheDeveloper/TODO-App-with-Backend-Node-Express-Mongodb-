import mongoose from "mongoose";

const todoSchema = mongoose.Schema(
  {
    title: { type: String },
    desc: { type: String, default: "Hello its description" },
    priority: { type: String },
    dueData: { type: String, default: new Date() },
  },
  { timestamps: true },
);

const TodoModel = mongoose.model("todos", todoSchema);
export default TodoModel;
