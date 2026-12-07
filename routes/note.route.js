const express=require('express');
const router=express.Router();

const {
    createNote,
    updateNote,
    deleteNote,
    getNoteById
}=require('../controllers/note.controller');

router.post('/',createNote);
router.get('/:id', getNoteById);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

module.exports=router;
