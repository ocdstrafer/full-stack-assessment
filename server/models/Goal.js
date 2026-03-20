const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
    number: {
        type: Number,
        required: true,
        unique: true,
        min: 1,
        max: 17
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    color: {
        type: String,
        required: true
    },
    icon: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Goal', goalSchema);
