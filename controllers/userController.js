
const User = require('../models/userModel');

// Create User
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get All Users
exports.getUsers = async (req, res) => {
  const users = await User.find().populate('items');
  res.json(users);
};

// Get Single User
exports.getUser = async (req, res) => {
  const user = await User.findById(req.params.id).populate('items');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

// Update User
exports.updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

// Delete User
exports.deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'User deleted' });
};
