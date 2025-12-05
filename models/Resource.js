const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    category: { type: String }, // e.g., Work, Personal
    status: { type: String, default: 'pending' }, // pending, completed
    amount: { type: Number }, // Amount field bhi manga tha
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', // Ye user se jodega
        required: true 
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resource', ResourceSchema);
