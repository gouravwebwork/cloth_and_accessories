const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    required: true
  },  

 items: [
  {
    productId: String,

    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },

    name: String,
    image: String,
    price: Number,
    quantity: Number,
  }
],
  totalPrice: {
    type: Number,
    required: true,
  },

  shippingAddress: {
    type: String,
    required: true,
  },

  paymentMethod: {
    type: String,
    default: "Cash on Delivery",
  },

  orderStatus: {
    type: String,
    default: "Pending",
  },
  
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);