const express = require('express');
const router = express.Router();


const {
    createNote,
    getAllNote,
    getNoteById,
    updateNote,
    deleteNote,
    getRecentNote
} = require('../controllers/note.controller');

const validateNote = require('../middlewares/validator');
const requireAuth = require('../middlewares/auth.middleware');

router.post('/', requireAuth, validateNote, createNote);
router.get('/', requireAuth, getAllNote);
router.get('/recent', requireAuth, getRecentNote);
router.get('/:id', requireAuth, getNoteById);
router.put('/:id', requireAuth, validateNote, updateNote);
router.delete('/:id', requireAuth, deleteNote);

module.exports = router;
