const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth');
const {
  submitEnquiry,
  getUnclaimed,
  getClaimedByEmployee,
  claimEnquiry
} = require('../controllers/enquiryController');

// Public routes
router.post('/public', submitEnquiry);

// Protected routes
router.get('/public', protect, getUnclaimed);
router.get('/private', protect, getClaimedByEmployee);
router.patch('/:id/claim', protect, claimEnquiry);

module.exports = router;