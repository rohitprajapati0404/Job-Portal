const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all jobs
router.get("/", async (req, res, next) => {
  const [jobs] = await db.query("SELECT * FROM jobs");
  res.json(jobs);
});

// Create job
router.post("/", async (req, res, next) => {
  const { title, company, location, description } = req.body;

  if (!title || !company) {
    return next({ status: 400, message: "Title & company required" });
  }

  const [result] = await db.query(
    "INSERT INTO jobs (title, company, location, description) VALUES (?, ?, ?, ?)",
    [title, company, location, description]
  );

  res.status(201).json({ id: result.insertId });
});

// Get job by ID
router.get("/:id", async (req, res, next) => {
  const [rows] = await db.query("SELECT * FROM jobs WHERE id = ?", [req.params.id]);

  if (!rows.length) {
    return next({ status: 404, message: "Job not found" });
  }

  res.json(rows[0]);
});

// Delete job
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM jobs WHERE id = ?", [req.params.id]);
  res.json({ message: "Job deleted" });
});

module.exports = router;
