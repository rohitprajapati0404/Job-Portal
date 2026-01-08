const express = require("express");
const multer = require("multer");
const db = require("../config/db");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) =>
    cb(null, Date.now() + "_" + file.originalname)
});

// Get all applications
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await db.query("SELECT * FROM applications");
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    file.mimetype === "application/pdf"
      ? cb(null, true)
      : cb(new Error("Only PDF allowed"));
  }
});

// Apply for job
router.post("/", upload.single("resume"), async (req, res, next) => {
  const { name, email, skills, jobId } = req.body;

  if (!req.file) {
    return next({ status: 400, message: "Resume required" });
  }

  await db.query(
    `INSERT INTO applications (name, email, skills, job_id, resume)
     VALUES (?, ?, ?, ?, ?)`,
    [name, email, skills, jobId, req.file.filename]
  );

  res.status(201).json({ message: "Application submitted" });
});

// Search by skill
router.get("/search", async (req, res) => {
  const skill = `%${req.query.skill}%`;

  const [rows] = await db.query(
    "SELECT * FROM applications WHERE skills LIKE ?",
    [skill]
  );

  res.json(rows);
});

module.exports = router;
