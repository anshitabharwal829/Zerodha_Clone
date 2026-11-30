const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({
  name: { type: String, required: true, unique: true },
  qty: Number,
  avg: Number,
});

module.exports = { HoldingsSchema };
