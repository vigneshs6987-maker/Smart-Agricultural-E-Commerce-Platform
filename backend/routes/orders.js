const express = require('express');
const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user's orders
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [
        { customer: req.user.userId },
        { deliveryPartner: req.user.userId },
      ],
    })
      .populate('customer', 'name email')
      .populate('deliveryPartner', 'name email')
      .populate('items.product', 'name price farmer')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create order
router.post('/', auth, async (req, res) => {
  try {
    const { items, deliveryAddress, paymentMethod } = req.body;

    // Validate items
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Items are required' });
    }

    // Calculate total and set prices
    let totalAmount = 0;
    const orderItems = [];
    for (const item of items) {
      if (!item.product || !item.quantity || item.quantity <= 0) {
        return res.status(400).json({ message: 'Invalid item data' });
      }
      if (!mongoose.Types.ObjectId.isValid(item.product)) {
        return res.status(400).json({ message: 'Invalid product ID' });
      }
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      const price = product.price;
      totalAmount += price * item.quantity;
      orderItems.push({
        product: item.product,
        quantity: item.quantity,
        price,
      });
    }

    // Map delivery address
    const mappedDeliveryAddress = {
      street: deliveryAddress.address,
      city: deliveryAddress.city,
      zipCode: deliveryAddress.pincode,
    };

    // Create order
    const order = new Order({
      customer: req.user.userId,
      items: orderItems,
      totalAmount,
      deliveryAddress: mappedDeliveryAddress,
      paymentMethod: paymentMethod || 'cod',
    });

    await order.save();

    // Populate order details
    await order.populate('customer', 'name email');
    await order.populate('items.product', 'name price');

    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update order status
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check permissions
    if (
      order.customer.toString() !== req.user.userId &&
      order.farmer.toString() !== req.user.userId &&
      order.deliveryPartner.toString() !== req.user.userId
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    order.status = status;
    await order.save();

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Assign delivery partner
router.put('/:id/assign-delivery', auth, async (req, res) => {
  try {
    const { deliveryPartnerId } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.deliveryPartner = deliveryPartnerId;
    await order.save();

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
