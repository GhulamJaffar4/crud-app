
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  items: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Item' }], // Array field
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
