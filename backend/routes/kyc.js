const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

// Submit KYC documents
router.post('/submit', auth, async (req, res) => {
  try {
    const { documents, personalInfo } = req.body;

    // In a real application, you would:
    // 1. Validate the documents
    // 2. Store them securely (e.g., cloud storage)
    // 3. Update user KYC status
    // 4. Possibly trigger manual review

    const User = require('../models/User');
    await User.findByIdAndUpdate(req.user.userId, {
      kycStatus: 'pending_review',
      kycDocuments: documents,
      kycPersonalInfo: personalInfo,
      kycSubmittedAt: new Date(),
    });

    res.json({
      message: 'KYC documents submitted successfully',
      status: 'pending_review'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get KYC status
router.get('/status', auth, async (req, res) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.user.userId).select('kycStatus kycSubmittedAt kycApprovedAt');

    res.json({
      status: user.kycStatus || 'not_submitted',
      submittedAt: user.kycSubmittedAt,
      approvedAt: user.kycApprovedAt,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin endpoint to approve/reject KYC (would require admin middleware in production)
router.post('/review/:userId', auth, async (req, res) => {
  try {
    const { userId } = req.params;
    const { action, notes } = req.body; // action: 'approve' or 'reject'

    if (!['approve', 'reject'].includes(action)) {
      return res.status(400).json({ message: 'Invalid action' });
    }

    const User = require('../models/User');
    const updateData = {
      kycStatus: action === 'approve' ? 'approved' : 'rejected',
      kycReviewedAt: new Date(),
      kycReviewNotes: notes,
    };

    if (action === 'approve') {
      updateData.kycApprovedAt = new Date();
    }

    await User.findByIdAndUpdate(userId, updateData);

    res.json({
      message: `KYC ${action}d successfully`,
      status: updateData.kycStatus
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
