import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt"
import { setServers } from "dns";
import StdModel from "./schema/stdSchema.js";

const app = express();

setServers(["8.8.8.8", "1.1.1.1"]);

app.use(express.json());

const URI =
  "mongodb+srv://admin:admin@cluster0.fvidglr.mongodb.net/NotesDB?retryWrites=true&w=majority";
mongoose
  .connect(URI)
  .then(() => console.log("Mongoo DB Connected"))
  .catch((err) => console.log("Err", err));

app.post("/singUp", async (req, res) => {
  try {
    const { email } = req.body;
    const userExisting = await StdModel.findOne({ email });
    if (userExisting) {
      return res.status(409).send({
        message: "User Already Exist",
      });
    }
    await StdModel.create(req.body);
    res.status(201).send({
      message: "USER CREATED ",
    });
  } catch (err) {
    res.status(500).send({
      message: "Internel Server Error",
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExisting = await StdModel.findOne({ email });
    const isPasswordMatch = await bcrypt.compare(password,userExisting.password)

    if (userExisting) {
      if (isPasswordMatch) {
        return res.status(200).send({
          message: "User Logged In Successfully",
        });
      } else {
        return res.status(401).send({
          message: "Invalid Email or Password",
        });
      }
    } else {
      return res.status(404).send({
        message: "User doesn't exist",
      });
    }
  } catch (err) {
    return res.status(500).send({
      message: "Internal Server Error",
    });
  }
});

app.listen(5000, () => {
  console.log("Sever Running successfully ");
});
