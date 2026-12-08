
const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 5,
        trim: true
    },
    content: {
        type: String,
        required: true,
        minlength: 20,
        trim: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    category: {
        type: String,
        trim: true
    },
    tags: {
        type: [String],
        default: []
    },
    status: {
        type: String,
        enum: ['draft'],
        default: 'draft'
    }
}, {
    timestamps: true
});

noteSchema.index({
    title: 'text',
    content: 'text',
    category: 'text',
    tags: 'text'
});

module.exports = mongoose.model('Note', noteSchema);
