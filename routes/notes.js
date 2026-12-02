const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const authMiddleware = require("../middleware/authMiddleware");
// Create Note
router.post("/create", authMiddleware, async (req, res) => {
    try {
        const { note_title, note_content } = req.body;
        const newNote = await Note.create({
            note_title,
            note_content
        });
        res.status(201).json({
            message: "Note created successfully",
            note: newNote
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// Get All Notes
router.get("/all", authMiddleware, async (req, res) => {
    try {
        const notes = await Note.find();
        res.status(200).json({
            message: "Notes fetched successfully",
            notes
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
module.exports = router;