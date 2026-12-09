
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
    },

    isPinned: {
  type: Boolean,
  default: false
},

isFavourite: {
  type: Boolean,
  default: false
},

isArchived: {
  type: Boolean,
  default: false
},

archivedAt: {
  type: Date,
  default: null
},

wordCount: {
  type: Number,
  default: 0
},

readingTime: {
  type: Number,
  default: 0
},
}, {
    timestamps: true
});

noteSchema.index({
    title: 'text',
    content: 'text',
    category: 'text',
    tags: 'text', 
    wordCount: 1,
    readingTime: 1

});

noteSchema.pre("save", function () {
  const text = `${this.title || ""} ${this.content || ""}`.trim();
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  this.wordCount = words;
  this.readingTime = Math.max(1, Math.ceil(words / 200));
});

module.exports = mongoose.model('Note', noteSchema);
