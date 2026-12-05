/**
 * Admin Controller
 * Platform management and analytics
 */

const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Interview = require('../models/Interview');
const Resume = require('../models/Resume');
const Company = require('../models/Company');
const CodingQuestion = require('../models/CodingQuestion');

// @route   GET /api/admin/stats
// @access  Private/Admin
const getPlatformStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalInterviews, totalResumes, totalCompanies, totalCodingQuestions] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    Interview.countDocuments({}),
    Resume.countDocuments({}),
    Company.countDocuments({}),
    CodingQuestion.countDocuments({}),
  ]);

  // New users this month
  const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const newUsersThisMonth = await User.countDocuments({ createdAt: { $gte: startOfMonth } });

  res.json({
    success: true,
    stats: { totalUsers, totalInterviews, totalResumes, totalCompanies, totalCodingQuestions, newUsersThisMonth },
  });
});

// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const search = req.query.search || '';

  const filter = search ? { $or: [{ name: /search/i }, { email: /search/i }] } : {};
  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    User.countDocuments(filter),
  ]);

  res.json({ success: true, users, total });
});

// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'User deleted successfully.' });
});

module.exports = { getPlatformStats, getUsers, deleteUser };
