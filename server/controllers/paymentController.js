const crypto = require('crypto');
const razorpay = require('../config/razorpay');

exports.createOrder = async (req, res, next) => {
  try {
    const { amount } = req.body;
    if (!razorpay) {
      return res.json({
        success: true,
        mockMode: true,
        order: { id: `order_mock_${Date.now()}`, amount: amount * 100, currency: 'INR' },
      });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`,
    });

    res.json({ success: true, order, keyId: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    next(err);
  }
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, mockMode } = req.body;
  if (mockMode || !process.env.RAZORPAY_KEY_SECRET) {
    return res.json({ success: true, verified: true });
  }

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (expectedSignature === razorpay_signature) {
    return res.json({ success: true, verified: true });
  }
  return res.status(400).json({ success: false, message: 'Payment signature verification failed' });
};