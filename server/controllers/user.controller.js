const User = require('../models/User');

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    skills: user.skills,
  });
};

exports.updateSkills = async (req, res) => {
  const { skills } = req.body;
  if (!Array.isArray(skills)) {
    return res.status(400).json({ message: 'skills must be an array of strings' });
  }
  const cleaned = skills
    .map((s) => (typeof s === 'string' ? s.trim() : ''))
    .filter(Boolean);
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { skills: cleaned },
    { new: true }
  ).select('-password');
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    skills: user.skills,
  });
};
