const Note = require("../models/Note");
const { calculateStats } = require("../utils/noteStats");

// PATCH /api/notes/:id/pin
const pinNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, { isPinned: true }, { new: true });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Note pinned", note });
};

// PATCH /api/notes/:id/unpin
const unpinNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, { isPinned: false }, { new: true });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Note unpinned", note });
};

// PATCH /api/notes/:id/favourite
const favouriteNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, { isFavourite: true }, { new: true });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Note added to favourites", note });
};

// PATCH /api/notes/:id/unfavourite
const unfavouriteNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, { isFavourite: false }, { new: true });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Note removed from favourites", note });
};

// PATCH /api/notes/:id/archive
const archiveNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, { isArchived: true, archivedAt: new Date(), isPinned: false }, { new: true });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Note archived", note });
};

// PATCH /api/notes/:id/unarchive
const unarchiveNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, { isArchived: false, archivedAt: null }, { new: true });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Note unarchived", note });
};

// POST /api/notes/:id/duplicate
const duplicateNote = async (req, res) => {
  const original = await Note.findById(req.params.id);
  if (!original) return res.status(404).json({ message: "Note not found" });

  const { wordCount, readingTime } = calculateStats(original.title, original.content);

  const copy = await Note.create({
    title: `${original.title} (Copy)`,
    content: original.content,
    tags: original.tags,
    isPinned: false,
    isFavourite: false,
    isArchived: false,
    wordCount,
    readingTime,
    user: original.user, // remove this line if your Note has no user field
  });
  res.status(201).json({ message: "Note duplicated", note: copy });
};

module.exports = {
  pinNote,
  unpinNote,
  favouriteNote,
  unfavouriteNote,
  archiveNote,
  unarchiveNote,
  duplicateNote
};