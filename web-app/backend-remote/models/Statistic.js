const mongoose = require("mongoose");

//should change the reasons for non admission to an enum
const StatisitcSchema = new mongoose.Schema({
  statisticType: { type: String, required: true, unqiue: false },
  value: { type: String, required: false, unqiue: false },
  timestamp: { type: Date, required: true, default: Date.now },
});

module.exports = mongoose.model("Statistics", StatisitcSchema);
