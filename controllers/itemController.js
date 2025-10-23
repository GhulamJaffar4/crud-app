const Item = require('../models/itemModel');
const User = require('../models/userModel');

// Create Item and assign to user
exports.createItem = async (req, res) => {
  try {
    const { name, description, userId } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const item = await Item.create({ name, description, user: userId });
    user.items.push(item._id);
    await user.save();

    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get All Items
exports.getItems = async (req, res) => {
  const items = await Item.find().populate('user');
  res.json(items);
};

// Get Single Item
exports.getItem = async (req, res) => {
  const item = await Item.findById(req.params.id).populate('user');
  if (!item) return res.status(404).json({ message: 'Item not found' });
  res.json(item);
};

// Update Item
exports.updateItem = async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Item not found' });
  res.json(item);
};

// Delete Item
exports.deleteItem = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Item not found' });

  await User.findByIdAndUpdate(item.user, { $pull: { items: item._id } });
  await item.deleteOne();

  res.json({ message: 'Item deleted' });
};

