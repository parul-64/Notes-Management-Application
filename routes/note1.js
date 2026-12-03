const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const authMiddleware = require("../middleware/authMiddleware");
//note api update..............
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const { note_title, note_content } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            {note_title, note_content},
            {new: true, runValidators: true}
        );
        if (!updatedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }
        res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// note api delete 
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const deletedNote = await Note.findByIdAndDelete(
            req.params.id
        );
        if (!deletedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }
        res.status(200).json({
            message: "Note deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
module.exports = router;