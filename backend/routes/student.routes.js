import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const formatMongooseError = (error, res) => {
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern || {})[0] || "field";
    return res.status(409).json({
      success: false,
      message: `A student with this ${field} already exists`,
    });
  }

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({
      success: false,
      message: messages.join(", "),
    });
  }

  return res.status(500).json({
    success: false,
    message: error.message || "Internal server error",
  });
};

// GET /api/students/stats - Dashboard metrics
router.get("/stats", async (req, res) => {
  try {
    const [totalStudents, branchAgg, semesterAgg, recentStudents] =
      await Promise.all([
        Student.countDocuments(),
        Student.aggregate([
          { $group: { _id: "$branch", count: { $sum: 1 } } },
          { $sort: { count: -1, _id: 1 } },
        ]),
        Student.aggregate([
          { $group: { _id: "$semester", count: { $sum: 1 } } },
          { $sort: { _id: 1 } },
        ]),
        Student.find().sort({ createdAt: -1, rollNo: -1 }).limit(5),
      ]);

    const avgAgg = await Student.aggregate([
      { $group: { _id: null, averageSemester: { $avg: "$semester" } } },
    ]);

    const averageSemester =
      avgAgg.length > 0 ? Number(avgAgg[0].averageSemester.toFixed(1)) : 0;

    res.json({
      success: true,
      data: {
        totalStudents,
        totalBranches: branchAgg.length,
        averageSemester,
        branchDistribution: branchAgg.map((b) => ({
          branch: b._id,
          count: b.count,
        })),
        semesterDistribution: semesterAgg.map((s) => ({
          semester: s._id,
          count: s.count,
        })),
        recentStudents,
      },
    });
  } catch (error) {
    formatMongooseError(error, res);
  }
});

// GET /api/students - List students with optional search & filters
router.get("/", async (req, res) => {
  try {
    const { search, branch, semester } = req.query;
    const filter = {};

    if (branch && branch.trim() !== "") {
      filter.branch = branch.trim().toUpperCase();
    }

    if (semester && semester.trim() !== "") {
      const parsedSemester = Number(semester);
      if (!Number.isNaN(parsedSemester)) {
        filter.semester = parsedSemester;
      }
    }

    if (search && search.trim() !== "") {
      const term = search.trim();
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      const orConditions = [
        { name: regex },
        { branch: regex },
        { email: regex },
      ];

      const numeric = Number(term);
      if (!Number.isNaN(numeric) && Number.isInteger(numeric)) {
        orConditions.push({ rollNo: numeric });
      }

      filter.$or = orConditions;
    }

    const students = await Student.find(filter).sort({ rollNo: 1 });

    res.json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    formatMongooseError(error, res);
  }
});

// GET /api/students/:id - Fetch single student
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.json({
      success: true,
      data: student,
    });
  } catch (error) {
    formatMongooseError(error, res);
  }
});

// POST /api/students - Create a student
router.post("/", async (req, res) => {
  try {
    const { rollNo, name, branch, semester, email } = req.body;

    const student = await Student.create({
      rollNo: Number(rollNo),
      name,
      branch,
      semester: Number(semester),
      email: email || "",
    });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    formatMongooseError(error, res);
  }
});

// PUT /api/students/:id - Update a student
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const { rollNo, name, branch, semester, email } = req.body;
    const updates = {};

    if (rollNo !== undefined) updates.rollNo = Number(rollNo);
    if (name !== undefined) updates.name = name;
    if (branch !== undefined) updates.branch = branch;
    if (semester !== undefined) updates.semester = Number(semester);
    if (email !== undefined) updates.email = email;

    const student = await Student.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  } catch (error) {
    formatMongooseError(error, res);
  }
});

// DELETE /api/students/:id - Delete a student
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.json({
      success: true,
      message: "Student deleted successfully",
      data: student,
    });
  } catch (error) {
    formatMongooseError(error, res);
  }
});

export default router;
