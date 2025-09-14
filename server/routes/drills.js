// Drill routes for CRUD operations
const express = require("express");
const Drill = require("../models/Drill");
const router = express.Router();

// Get all drills
router.get("/", async (req, res) => {
  const drills = await Drill.find();
  res.json(drills);
});

// Create a drill
router.post("/", async (req, res) => {
  const drill = new Drill(req.body);
  await drill.save();
  res.status(201).json(drill);
});

// Get a single drill
router.get("/:id", async (req, res) => {
  const drill = await Drill.findById(req.params.id);
  if (!drill) return res.status(404).json({ error: "Drill not found" });
  res.json(drill);
});

// Update a drill
router.put("/:id", async (req, res) => {
  const drill = await Drill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!drill) return res.status(404).json({ error: "Drill not found" });
  res.json(drill);
});

// Delete a drill
router.delete("/:id", async (req, res) => {
  const drill = await Drill.findByIdAndDelete(req.params.id);
  if (!drill) return res.status(404).json({ error: "Drill not found" });
  res.json({ message: "Drill deleted" });
});

module.exports = router;
