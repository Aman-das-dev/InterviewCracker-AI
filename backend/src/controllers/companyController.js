/**
 * Company Controller
 * Serve company-specific interview prep data
 */

const asyncHandler = require('express-async-handler');
const Company = require('../models/Company');

// @route   GET /api/company/list
// @access  Public
const getCompanies = asyncHandler(async (req, res) => {
  const companies = await Company.find({}).select('name slug logo description category difficulty avgPackage requiredSkills');
  res.json({ success: true, companies });
});

// @route   GET /api/company/:slug
// @access  Public
const getCompanyBySlug = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ slug: req.params.slug });
  if (!company) {
    res.status(404);
    throw new Error('Company not found.');
  }
  res.json({ success: true, company });
});

// @route   POST /api/company  (Admin)
// @access  Private/Admin
const createCompany = asyncHandler(async (req, res) => {
  const company = await Company.create(req.body);
  res.status(201).json({ success: true, company });
});

// @route   PUT /api/company/:id  (Admin)
// @access  Private/Admin
const updateCompany = asyncHandler(async (req, res) => {
  const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, company });
});

module.exports = { getCompanies, getCompanyBySlug, createCompany, updateCompany };
