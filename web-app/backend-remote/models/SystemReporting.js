const mongoose = require("mongoose");

//should change the reasons for non admission to an enum
const SystemReportingSchema = new mongoose.Schema({
  type: { type: String, required: true, unqiue: false },
  message: { type: String, required: true, unqiue: false },
  severity: { type: String, required: true, unqiue: false },
  timestamp: { type: Date, required: true, default: Date.now },
});

module.exports = mongoose.model("Reporting", SystemReportingSchema);
