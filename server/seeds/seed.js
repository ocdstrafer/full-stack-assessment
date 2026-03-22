const mongoose = require('mongoose');
require('dotenv').config();
const Goal = require('../models/Goal');
const goals = require('./goalSeeds');

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sdgevents');
        console.log('Connected to MongoDB');

        // Clear existing goals
        await Goal.deleteMany({});
        console.log('Cleared existing goals');

        // Insert all 17 SDGs
        await Goal.insertMany(goals);
        console.log('✅ Database seeded with 17 UN Sustainable Development Goals');

        // Verify
        const count = await Goal.countDocuments();
        console.log(`Total goals in database: ${count}`);

        mongoose.connection.close();
        console.log('Database connection closed');
    } catch (err) {
        console.error('❌ Seeding error:', err);
        process.exit(1);
    }
};

seedDatabase();
