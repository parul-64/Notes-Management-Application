require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDatabase = require("./config/db");
const authRoutes = require("./routes/auth");
const noteRoutes = require("./routes/notes");
const note1Routes = require("./routes/note1");
const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Notes Management Application is running successfully!");
});
app.use("/auth", authRoutes);
app.use("/notes", noteRoutes);
app.use("/notes",note1Routes);

const PORT = process.env.PORT || 5000;

connectDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("Server error:", err.message);
    });