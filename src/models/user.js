const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  nombre: String,
  ci: String
});

module.exports = mongoose.model("User", UserSchema);
