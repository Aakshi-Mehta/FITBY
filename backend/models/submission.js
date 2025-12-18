const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  input: { type: Object, required: true },
  result: { type: Object },
  status: { type: String, default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

const Submission = mongoose.model("Submission", submissionSchema);

module.exports = Submission;


