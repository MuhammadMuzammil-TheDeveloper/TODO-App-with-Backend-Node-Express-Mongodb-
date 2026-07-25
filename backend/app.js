import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import cors from "cors"
import { setServers } from "dns";
import StdModel from "./schema/stdSchema.js";
import { json } from "stream/consumers";

const app = express();

setServers(["8.8.8.8", "1.1.1.1"]);

app.use(express.json());
app.use(cors())
const URI =
  "mongodb+srv://admin:admin@cluster0.fvidglr.mongodb.net/NotesDB?retryWrites=true&w=majority";
mongoose
  .connect(URI)
  .then(() => console.log("Mongoo DB Connected"))
  .catch((err) => console.log("Err", err));

app.post("/singUp", async (req, res) => {
  try {
    const { email , password} = req.body;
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

    if (!userExisting) {
      return res.status(404).json({
        message: "User doesn't exist",
        success : false
      });
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      userExisting.password,
    );

    if (!isPasswordMatch) {
      return res.status(401).json({
        message: "Invalid Email or Password",
        success : false
      });
    }

    return res.status(200).json({
      message: "User Logged In Successfully",
        success : true
    });
  } catch (err) {
     console.error(err);
    return res.status(500).json({
      message: "Internal Server Error",
        success : false
    });
  }
});


app.listen(5000, () => {
  console.log("Sever Running successfully ");
});
