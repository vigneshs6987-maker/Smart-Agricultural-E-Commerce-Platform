const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

// Send OTP to phone number
router.post('/send', auth, async (req, res) => {
  try {
    const { phone } = req.body;

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // In a real application, you would integrate with an SMS service like Twilio
    // For now, we'll just log the OTP and return success
    console.log(`OTP for ${phone}: ${otp}`);

    // Store OTP in database or cache with expiration (not implemented in this demo)

    res.json({
      message: 'OTP sent successfully',
      // In production, don't return the OTP in response
      otp: process.env.NODE_ENV === 'development' ? otp : undefined
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify OTP
router.post('/verify', auth, async (req, res) => {
  try {
    const { phone, otp } = req.body;

    // In a real application, you would check the OTP against stored value
    // For demo purposes, accept any 6-digit OTP
    if (!otp || otp.length !== 6 || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    // Update user's phone verification status
    const User = require('../models/User');
    await User.findByIdAndUpdate(req.user.userId, {
      phoneVerified: true,
      phone
    });

    res.json({ message: 'OTP verified successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
