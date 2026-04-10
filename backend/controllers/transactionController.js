const Transaction = require('../models/Transaction');

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Private
exports.getTransactions = async (req, res) => {
    try {
        const { type, category, startDate, endDate, search, sort } = req.query;

        let query = { userId: req.user._id };

        if (type) query.type = type;
        if (category) query.category = category;

        if (startDate || endDate) {
            query.date = {};
            if (startDate) query.date.$gte = new Date(startDate);
            if (endDate) query.date.$lte = new Date(endDate);
        }

        if (search) {
            query.description = { $regex: search, $options: 'i' };
        }

        let sortQuery = { date: -1 };
        if (sort === 'amount_asc') sortQuery = { amount: 1 };
        if (sort === 'amount_desc') sortQuery = { amount: -1 };
        if (sort === 'date_asc') sortQuery = { date: 1 };

        const transactions = await Transaction.find(query).sort(sortQuery);

        res.json({ success: true, count: transactions.length, data: transactions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Add transaction
// @route   POST /api/transactions
// @access  Private
exports.addTransaction = async (req, res) => {
    try {
        const { type, category, amount, description, date } = req.body;

        const transaction = await Transaction.create({
            userId: req.user._id,
            type,
            category,
            amount,
            description,
            date,
        });

        res.status(201).json({ success: true, data: transaction });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Update transaction
// @route   PUT /api/transactions/:id
// @access  Private
exports.updateTransaction = async (req, res) => {
    try {
        let transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ success: false, message: 'Transaction not found' });
        }

        // Check user ownership
        if (transaction.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.json({ success: true, data: transaction });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Private
exports.deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ success: false, message: 'Transaction not found' });
        }

        // Check user ownership
        if (transaction.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        await transaction.deleteOne();

        res.json({ success: true, message: 'Transaction removed' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get stats for dashboard
// @route   GET /api/transactions/stats
// @access  Private
exports.getStats = async (req, res) => {
    try {
        const stats = await Transaction.aggregate([
            { $match: { userId: req.user._id } },
            {
                $group: {
                    _id: '$type',
                    total: { $sum: '$amount' },
                },
            },
        ]);

        const categoryStats = await Transaction.aggregate([
            { $match: { userId: req.user._id, type: 'expense' } },
            {
                $group: {
                    _id: '$category',
                    total: { $sum: '$amount' },
                },
            },
        ]);

        const monthlyStats = await Transaction.aggregate([
            { $match: { userId: req.user._id } },
            {
                $group: {
                    _id: {
                        month: { $month: '$date' },
                        year: { $year: '$date' },
                        type: '$type',
                    },
                    total: { $sum: '$amount' },
                },
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
        ]);

        res.json({
            success: true,
            summary: stats,
            categories: categoryStats,
            monthly: monthlyStats,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
