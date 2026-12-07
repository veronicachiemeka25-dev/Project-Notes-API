const Joi = require('joi');
const Note =require('../models/note.model');
const createNote =async (req,res,next)=>{
try{
const {title,content,category,tags}=req.body;
const newNote= new Note({
    title,
    content,
    category, 
    tags
});
const savedNote=await newNote.save();

res.status(201).json({
    success:true,
    message:'Note created successfully',
    data: savedNote
});

}catch(error){
    nesxt(error);
}

};

const updateNote = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, content, category, tags } = req.body;

        const updatedNote = await Note.findByIdAndUpdate(
            id,
            { title, content, category, tags },
            { new: true, runValidators: true }
        );

        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Note updated successfully',
            data: updatedNote
        });

    } catch (error) {
        next(error);
    }
};

const getNoteById=async(req,res,next)=>{
    try{
        const{id}=req.params;
        const note=await Note.findById(id);

        if(!note){
            return res.status(404).json({
                success:false,
                message:'Note not found '
            });
        }

      res.status(200).json({
        success:true,
        message:'note retrieved successfuly',
        data:note
    });
}catch (error){
    next(error);
}
};

const deleteNote = async (req, res, next) => {
    try {
        const { id } = req.params;

        const deletedNote = await Note.findByIdAndDelete(id);

        if (!deletedNote) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Note deleted successfully',
            data: deletedNote
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createNote,
    getNoteById,
    updateNote,
    deleteNote
};

module.export={
    createNote,
    getNoteById
};