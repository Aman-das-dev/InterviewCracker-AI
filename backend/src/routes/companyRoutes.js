const express = require('express');
const router = express.Router();
const { getCompanies, getCompanyBySlug, createCompany, updateCompany } = require('../controllers/companyController');
const { protect, adminOnly } = require('../middleware/auth');

// Public routes
router.get('/list', getCompanies);
router.get('/:slug', getCompanyBySlug);

// Admin routes
router.post('/', protect, adminOnly, createCompany);
router.put('/:id', protect, adminOnly, updateCompany);

module.exports = router;
