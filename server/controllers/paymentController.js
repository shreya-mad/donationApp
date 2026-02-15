const {instance}= require('../utils/razorpay');
require('dotenv').config();
const  crypto =require('crypto');
const Donation = require("../models/DonerSchema");


const paymentController = async (req, res) => {
const options = {
    amount: req.body.amount * 100, 
    currency: 'INR',
};

const order = await instance.orders.create(options);
res.status(200).json({
    success: true,    
    order
});
}

const getKey=async(req,res)=>{
   res.status(200).json({
    key: process.env.RAZORPAY_API_KEY
   });
}

const paymentVerificationController=async(req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    donor
  } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_API_SECRET)
    .update(body.toString())
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    // ✅ Payment is genuine
    const donation = await Donation.create({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,

      name: donor.name,
      email: donor.email,
      phone: donor.phone,
      donationType: donor.donationType,

      amount: amount / 100 // store in rupees
    });

    res.status(200).json({
      success: true,
      message: "Donation saved successfully",
      donation
    });
  } else {
    // ❌ Payment is fake or tampered
    res.json({ success: false });
  }
};

module.exports = {paymentController,getKey,paymentVerificationController};