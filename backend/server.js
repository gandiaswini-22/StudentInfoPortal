const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/studentportal")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Student Schema
const Student = mongoose.model(
  "Student",
  new mongoose.Schema({
    name: String,
    rollNo: String,
    email: String,
    department: String,
    year: Number,
  })
);

// Home Route
app.get("/", (req, res) => {
  res.send("Student Information Portal Backend Running");
});

// Add Student
app.post("/students", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json(student);
});

// View All Students
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});