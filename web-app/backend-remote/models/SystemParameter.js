const mongoose = require("mongoose");

const SystemParameterSchema = new mongoose.Schema({
  parameterName: { type: String, required: true, unique: true },
  parameterValue: { type: String, required: true, unique: false },
  lastEdited: { type: Date, required: false, default: Date.now },
});

module.exports = mongoose.model("SystemParameter", SystemParameterSchema);
