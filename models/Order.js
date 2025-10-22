import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  customer: {
    name: String,
    email: String,
    address: String
  },
  items: [{
    productId: String,
    title: String,
    price: Number,
    qty: Number,
    image: String
  }],
  total: Number,
}, { timestamps: true });

export default mongoose.model("Order", OrderSchema);