const Transaction = require("../models/Transaction");

// GET all transactions
exports.getTransactions = async (req, res) => {
  const transactions = await Transaction.find().sort({ date: -1 });
  res.json(transactions);
};

// ADD transaction
exports.addTransaction = async (req, res) => {
  const { type, category, amount, note } = req.body;

  const transaction = await Transaction.create({
    type,
    category,
    amount,
    note,
  });

  res.status(201).json(transaction);
};

// DELETE transaction
exports.deleteTransaction = async (req, res) => {
  await Transaction.findByIdAndDelete(req.params.id);
  res.json({ message: "Transaction removed" });
};
