const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction'); // Import the Model

// 1. GET: Fetch all transactions
router.get('/', async (req, res) => {
  try {
    // .find() is a Mongoose command to get everything from DB
    const transactions = await Transaction.find();
    
    res.status(200).json({
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// 2. POST: Add a new transaction
router.post('/', async (req, res) => {
  try {
    // We take the data sent by the user
    const { description, amount, category, type } = req.body;

    // We create a new entry in the Database
    const transaction = await Transaction.create({
      description,
      amount,
      category,
      type
    });

    // If successful, send back the created object
    res.status(201).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    // If validation fails (e.g. missing amount), Mongoose throws an error
    if(error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Server Error' });
  }
});

// 3. GET: Summary (Total Balance)
router.get('/summary', async (req, res) => {
  try {
    const stats = await Transaction.aggregate([
      {
        // $group is like "bucket". We put all incomes in one bucket, expenses in another.
        $group: {
          _id: '$type',           // Group by "income" or "expense"
          totalAmount: { $sum: '$amount' } // Add up the 'amount' field
        }
      }
    ]);

    // The 'stats' result looks like: 
    // [ { _id: 'income', totalAmount: 5000 }, { _id: 'expense', totalAmount: 200 } ]
    
    // Let's format it into clean JSON
    let totalIncome = 0;
    let totalExpense = 0;

    stats.forEach(stat => {
      if (stat._id === 'income') totalIncome = stat.totalAmount;
      if (stat._id === 'expense') totalExpense = stat.totalAmount;
    });

    res.status(200).json({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    });

  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// 4. GET SINGLE: Get details of one transaction
// URL: GET /transactions/6578a...
router.get('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: 'No transaction found'
      });
    }

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// 5. DELETE: Remove a transaction by ID
// (I suspect this block was missing!)
router.delete('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) return res.status(404).json({ error: 'No transaction found' });
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;