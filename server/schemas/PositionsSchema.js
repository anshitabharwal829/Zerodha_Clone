const { Schema } = require("mongoose");

const PositionsSchema = new Schema({
  product: { type: String, default: "MIS" },
  name: { type: String, required: true, unique: true },
  qty: Number,
  avg: Number,
});

module.exports = { PositionsSchema };
