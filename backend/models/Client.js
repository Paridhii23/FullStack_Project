const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
  image: String,
  name: String,
  designation: String,
  description: String,
});

module.exports = mongoose.model("Client", clientSchema);

