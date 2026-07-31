import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import cors from "cors";
import { setServers } from "dns";
import StdModel from "./models/stdSchema.js";
import TodoModel from "./models/todo.js";
import { json } from "stream/consumers";

const app = express();

setServers(["8.8.8.8", "1.1.1.1"]);

app.use(express.json());
app.use(cors());
const URI =
  "mongodb+srv://admin:admin@cluster0.fvidglr.mongodb.net/NotesDB?retryWrites=true&w=majority";
mongoose
  .connect(URI)
  .then(() => console.log("Mongoo DB Connected"))
  .catch((err) => console.log("Err", err));

app.post("/singUp", async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExisting = await StdModel.findOne({ email });

    if (userExisting) {
      return res.status(409).json({
        message: "User Already Exist",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await StdModel.create({
      ...req.body,
      password: hashedPassword,
    });
    res.status(201).json({
      message: "USER CREATED ",
    });
  } catch (err) {
    res.status(500).json({
      message: "Internel Server Error",
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExisting = await StdModel.findOne({ email });
    // const userDetails = await StdModel.findOne({email})

    if (!userExisting) {
      return res.status(404).json({
        message: "User doesn't exist",
        success: false,
      });
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      userExisting.password,
    );

    if (!isPasswordMatch) {
      return res.status(401).json({
        message: "Invalid Email or Password",
        success: false,
      });
    }

    return res.status(200).json({
      message: "User Logged In Successfully",
      userDetails: userExisting,
      success: true,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
});

app.get("/single-user/:id", async (req, res) => {
  try {
    const Id = req.params.id;
    console.log(Id);
    const userData = await StdModel.findById(Id);
    if (userData) {
      res.json({
        message: "Ftech Single User",
        data: userData,
        success: true,
      });
    }
  } catch (error) {
    res.json({
      message: error || "Something went wrong",
      data: null,
      success: false,
    });
  }
});

// CRUD

app.post("/todo", async (req, res) => {
  try {
    const body = req.body;
    console.log(body);
    await TodoModel.create(body);
    res.json({
      message: "todo created!",
      success: true,
    });
  } catch (error) {
    res.json({
      message: error.message,
      success: false,
    });
  }
});
app.get("/todo/:uId", async (req, res) => {
  try {
    console.log(req.params.uId);
    const uId = req.params.uId;
    const allTodo = await TodoModel.find({ uId });
    console.log(allTodo);
    res.json({
      message: "Fetch all todos",
      success: true,
      data: allTodo,
    });
  } catch (error) {
    res.json({
      message: "Something went wrong",
      success: false,
      data: null,
    });
  }
});
app.put("/todo/:uId", async (req, res) => {
  try {
    const uId = req.params.uId;
    const updateTodo = await TodoModel.findByIdAndUpdate(uId, req.body, {
      new: true,
    });
    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.json({
      success: true,
      message: "Todo updated successfully",
      data: updatedTodo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.delete("/todo/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await TodoModel.findByIdAndDelete(id);
    res.json({
      message: "todo deleted!",
      success: true,
    });
  } catch (error) {
    res.json({
      message: "Somethid went wrong",
      success: false,
    });
  }
});

app.listen(5000, () => {
  console.log("Sever Running successfully ");
});
