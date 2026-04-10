const Student = require("../models/Student");

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch students" });
  }
};

const addStudent = async (req, res) => {
  const { name, grade, section, age, rollNumber } = req.body;

  if (!name || !grade) {
    return res.status(400).json({ message: "Name and grade are required" });
  }

  try {
    const student = await Student.create({ name, grade, section, age, rollNumber });
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: "Failed to add student" });
  }
};

const updateStudent = async (req, res) => {
  const { name, grade, section, age, rollNumber } = req.body;

  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, grade, section, age, rollNumber },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Failed to update student" });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student removed" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete student" });
  }
};

module.exports = { getAllStudents, addStudent, updateStudent, deleteStudent };
