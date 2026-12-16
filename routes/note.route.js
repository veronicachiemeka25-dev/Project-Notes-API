const express = require('express');
const router = express.Router();

const {
    createNote,
    getAllNote,
    getNoteById,
    getAllCategories,
    getAllTags,
    getRecentNote,
    updateNote,
    deleteNote,
    getArchivedNotes
} = require('../controllers/note.controller');

console.log({ createNote, getAllNote, getNoteById, getAllCategories, getAllTags, getRecentNote, updateNote, deleteNote, getArchivedNotes });

const extras = require("../controllers/noteExtrasController");

const validateNote = require('../middlewares/validator');
const requireAuth = require('../middlewares/auth.middleware');

router.post('/', requireAuth, validateNote, createNote);
router.get('/', requireAuth, getAllNote);
router.get('/recent', requireAuth, getRecentNote);
router.get('/archived', requireAuth, getArchivedNotes);
router.get('/categories', requireAuth, getAllCategories);
router.get('/tags', requireAuth, getAllTags);
router.patch("/:id/pin", requireAuth, extras.pinNote);
router.patch("/:id/unpin", requireAuth, extras.unpinNote);
router.patch("/:id/favourite", requireAuth, extras.favouriteNote);
router.patch("/:id/unfavourite", requireAuth, extras.unfavouriteNote);
router.patch("/:id/archive", requireAuth, extras.archiveNote);
router.patch("/:id/unarchive", requireAuth, extras.unarchiveNote);
router.post("/:id/duplicate", requireAuth, extras.duplicateNote);
router.get('/:id', requireAuth, getNoteById);
router.put('/:id', requireAuth, validateNote, updateNote);
router.delete('/:id', requireAuth, deleteNote);


module.exports = router;
