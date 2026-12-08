const extras = require("../controllers/noteExtrasController");

router.patch("/:id/pin", extras.pinNote);
router.patch("/:id/unpin", extras.unpinNote);
router.patch("/:id/favourite", extras.favouriteNote);
router.patch("/:id/unfavourite", extras.unfavouriteNote);
router.patch("/:id/archive", extras.archiveNote);
router.patch("/:id/unarchive", extras.unarchiveNote);
router.post("/:id/duplicate", extras.duplicateNote);

module.exports = router;