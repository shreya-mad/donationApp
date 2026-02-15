const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  orderId: String,
  paymentId: String,

  name: String,
  email: String,
  phone: String,

  donationType: {
    type: String,
    enum: ["orphan", "stray_dog"]
  },

  amount: Number,
  status: {
    type: String,
    default: "SUCCESS"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Donation", donationSchema);
