const { model, Schema } = require("mongoose");
const { HoldingsModel } = require("./HoldingsModel");
const { OrdersModel } = require("./OrdersModel");
const { PositionsModel } = require("./PositionsModel");

const AccountModel = model("account", new Schema({ cash: Number, watchlist: [String] }));
const LedgerModel = model(
  "ledger",
  new Schema({ type: String, amount: Number }, { timestamps: true })
);
const AlertModel = model(
  "alert",
  new Schema(
    { name: String, target: Number, direction: String, triggeredAt: Date },
    { timestamps: true }
  )
);
const TicketModel = model(
  "ticket",
  new Schema(
    { topic: String, subject: String, description: String, status: String },
    { timestamps: true }
  )
);
const SignupModel = model(
  "signup",
  new Schema({ name: String, email: { type: String, unique: true } }, { timestamps: true })
);

module.exports = {
  HoldingsModel,
  OrdersModel,
  PositionsModel,
  AccountModel,
  LedgerModel,
  AlertModel,
  TicketModel,
  SignupModel,
};
