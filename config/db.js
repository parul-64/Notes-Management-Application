const mongoose = require("mongoose");
async function connectDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    }catch (err) {
        console.log("Error in connecting:", err.message);
        throw err;
    }
}
module.exports = connectDatabase;