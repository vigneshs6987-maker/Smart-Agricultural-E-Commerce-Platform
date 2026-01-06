const express = require('express');
const auth = require('../middleware/auth');
const Subscription = require('../models/Subscription');
const SubscriptionPlan = require('../models/SubscriptionPlan');
const User = require('../models/User');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy');

const router = express.Router();

// GET /api/subscriptions - Get all subscriptions for the authenticated user
router.get('/', auth, async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user.id });
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/subscriptions - Create a new subscription
router.post('/', auth, async (req, res) => {
  try {
    const { planId, quantity } = req.body;

    const subscriptionPlan = await SubscriptionPlan.findById(planId);
    if (!subscriptionPlan) {
      return res.status(404).json({ message: 'Subscription plan not found' });
    }

    const subscription = new Subscription({
      user: req.user.userId,
      plan: planId,
      quantity,
      totalAmount: subscriptionPlan.price * quantity,
      status: 'active'
    });

    await subscription.save();
    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/subscriptions/:id/status - Update subscription status
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    if (subscription.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    subscription.status = status;
    await subscription.save();

    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
