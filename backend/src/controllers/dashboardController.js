/**
 * Dashboard Controller
 * Aggregated statistics for the user's dashboard
 */

const asyncHandler = require('express-async-handler');
const Interview = require('../models/Interview');
const Resume = require('../models/Resume');
const User = require('../models/User');

// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  // Run all queries in parallel
  const [
    interviews,
    recentInterviews,
    resumeCount,
    user,
  ] = await Promise.all([
    Interview.find({ userId, status: 'completed' }).select('overallScore jobRole createdAt technicalScore communicationScore'),
    Interview.find({ userId }).sort({ createdAt: -1 }).limit(5).select('jobRole overallScore status createdAt experienceLevel'),
    Resume.countDocuments({ userId }),
    User.findById(userId),
  ]);

  // Calculate scores by skill/role
  const roleScores = {};
  interviews.forEach(interview => {
    const role = interview.jobRole;
    if (!roleScores[role]) roleScores[role] = { total: 0, count: 0 };
    roleScores[role].total += interview.overallScore;
    roleScores[role].count += 1;
  });
  const skillPerformance = Object.entries(roleScores).map(([role, data]) => ({
    role,
    averageScore: parseFloat((data.total / data.count).toFixed(1)),
    count: data.count,
  }));

  // Weekly progress (last 7 days)
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const weeklyInterviews = interviews.filter(i => new Date(i.createdAt) >= sevenDaysAgo);

  // Score distribution
  const scoreDistribution = [0, 0, 0, 0, 0]; // 0-2, 2-4, 4-6, 6-8, 8-10
  interviews.forEach(i => {
    const idx = Math.min(Math.floor(i.overallScore / 2), 4);
    scoreDistribution[idx]++;
  });

  res.json({
    success: true,
    stats: {
      totalInterviews: interviews.length,
      averageScore: user.averageScore || 0,
      resumesAnalyzed: resumeCount,
      weeklyInterviews: weeklyInterviews.length,
      recentInterviews,
      skillPerformance,
      scoreDistribution,
      // Chart data: last 10 interview scores
      scoreHistory: interviews.slice(-10).map(i => ({
        date: i.createdAt,
        score: i.overallScore,
        role: i.jobRole,
      })),
    },
  });
});

module.exports = { getDashboardStats };
