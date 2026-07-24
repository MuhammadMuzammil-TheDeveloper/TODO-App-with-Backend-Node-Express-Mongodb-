import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import cors from "cors"
import { setServers } from "dns";
import StdModel from "./schema/stdSchema.js";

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
      return res.status(409).send({
        message: "User Already Exist",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await StdModel.create({
      ...req.body,
      password: hashedPassword,
    });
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

    if (!userExisting) {
      return res.status(401).send({
        message: "User doesn't exist",
      });
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      userExisting.password,
    );

    if (!isPasswordMatch) {
      return res.status(401).send({
        message: "Invalid Email or Password",
      });
    }

    return res.status(200).send({
      message: "User Logged In Successfully",
    });
  } catch (err) {
     console.error(err);
    return res.status(500).send({
      message: "Internal Server Error",
    });
  }
});


app.listen(5000, () => {
  console.log("Sever Running successfully ");
});
