const mongoose = require('mongoose');
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required:true,
        trim:true
    },
    content:{
        type:String,
        required:true,
        trim:true
    },
    category:{
        type:String,
        requied:true,
        trim:true
    },
    tags:{
        type:[String],
        default:[]
    }
    }, {
        timestamps:true
    
});
noteSchema.index({title:'text'});
 
module.exports = mongoose.model('Note', noteSchema);