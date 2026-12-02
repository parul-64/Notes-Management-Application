const mongoose = require("mongoose");
const noteSchema = new mongoose.Schema({
    note_title: {
        type: String,
        required: true
    },
    note_content: {
        type: String,
        required: true
    },
    note_date: {
        type: Date,
        default: Date.now
    }
});
const Note = mongoose.model("Note", noteSchema);
module.exports = Note;


