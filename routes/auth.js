const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
//registration..................................................................
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) {
            return res.status(400).json({
                message: "Admin already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const admin = await Admin.create({name,email,password: hashedPassword});
        res.status(201).json({
            message: "Admin registered successfully",adminId: admin._id});
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });


//Login..............................................................................
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }
        const isMatch = await bcrypt.compare(password,admin.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }
        const token = jwt.sign({ id: admin._id },process.env.JWT_SECRET,{ expiresIn: "1d" });
        res.json({
            message: "Login successful",token});
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
module.exports = router;