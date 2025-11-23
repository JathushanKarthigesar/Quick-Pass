const mongoose = require("mongoose");

//should change the reasons for non admission to an enum
const InfractionSchema = new mongoose.Schema({
  name: { type: String, required: true, unqiue: false },
  infraction: { type: String, required: false, unqiue: false },
  entry: { type: Boolean, required: true, unqiue: false },
  timestamp: { type: Date, required: true, default: Date.now },
});

module.exports = mongoose.model("Documentation", InfractionSchema);
