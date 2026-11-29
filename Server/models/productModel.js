const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true
    },
    productName: String,
    productPrice: Number,
    productCategory: String,
    productDescription: String,
    productStock: Number,
    productImage: String
});

module.exports = mongoose.model("product", productSchema);