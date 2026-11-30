const { Schema } = require("mongoose");

const OrdersSchema = new Schema(
  {
    name: String,
    qty: Number,
    price: Number, // limit price, or execution price once filled
    mode: { type: String, enum: ["BUY", "SELL"] },
    product: { type: String, enum: ["CNC", "MIS"] },
    type: { type: String, enum: ["MARKET", "LIMIT"] },
    status: { type: String, enum: ["PENDING", "COMPLETE", "REJECTED", "CANCELLED"] },
    reason: String,
  },
  { timestamps: true }
);

module.exports = { OrdersSchema };
