// Drill model for MongoDB
const mongoose = require("mongoose");

const DrillSchema = new mongoose.Schema({
  title: { type: String, required: true },
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    required: true,
  },
  tags: [String],
});

module.exports = mongoose.model("Drill", DrillSchema);
