const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Transaction = require('./models/Transaction');

dotenv.config();

const users = [
    {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
    },
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        // Clear existing data
        await User.deleteMany();
        await Transaction.deleteMany();

        // Create user
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(users[0].password, salt);

        const user = await User.create({
            ...users[0],
            password: hashedPassword
        });

        console.log('User created:', user.email);

        // Sample Transactions
        const transactions = [
            {
                userId: user._id,
                type: 'income',
                category: 'Salary',
                amount: 5000,
                description: 'Monthly salary',
                date: new Date(new Date().setDate(new Date().getDate() - 10)),
            },
            {
                userId: user._id,
                type: 'expense',
                category: 'Rent',
                amount: 1500,
                description: 'Apartment rent',
                date: new Date(new Date().setDate(new Date().getDate() - 5)),
            },
            {
                userId: user._id,
                type: 'expense',
                category: 'Groceries',
                amount: 200,
                description: 'Weekly groceries',
                date: new Date(new Date().setDate(new Date().getDate() - 2)),
            },
            {
                userId: user._id,
                type: 'income',
                category: 'Freelance',
                amount: 800,
                description: 'Web development project',
                date: new Date(new Date().setDate(new Date().getDate() - 1)),
            },
            {
                userId: user._id,
                type: 'expense',
                category: 'Dining',
                amount: 50,
                description: 'Dinner with friends',
                date: new Date(),
            },
        ];

        await Transaction.insertMany(transactions);
        console.log('Sample transactions added');

        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
