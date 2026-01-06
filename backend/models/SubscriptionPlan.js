const mongoose = require('mongoose');

const subscriptionPlanSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['basic', 'premium', 'enterprise'],
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
  },
  features: [{
    type: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('SubscriptionPlan', subscriptionPlanSchema);
