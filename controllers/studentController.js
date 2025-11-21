const { ObjectId } = require("mongodb");
const { connectDB } = require("../config/db");

// Get all students
async function getAllStudents(req, res) {
  try {
    const db = await connectDB();

    const students = await db.collection("student_details")
      .find({}).toArray();

    res.json({
      total : students.length,
      students,
    });
  } catch (err) {
    console.error("Error fetching students:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports = {
  getAllStudents,
};


