const User = require('../models/Users');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

//Generate JWT token
const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "1h"});
};

// Register User
exports.registerUser = async (req, res) => {
    const { fullName, email, password, profileImageUrl } = req.body;

    if (!fullName || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const existingUser = await User.findOne({ email });

        if(existingUser) {
            return res.status(400).json({ message: "Email already in use"});
        }

        // Don't hash manually — just save directly
        const user = await User.create({
            fullName,
            email,
            password, // let the schema handle hashing
            profileImageUrl,
        });

        res.status(201).json({
            id: user._id,
            user,
            token: generateToken(user._id),
        });
    } catch (err) {
        res.status(500).json({
            message: "Error registering user",
            error: err.message,
        });
    }
};


// Login User
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

    // validation: check for missing fields
    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    } 
    try{
        const user = await User.findOne({ email });
      if (!user || !(await user.comparePassword(password))) {
    return res.status(400).json({ message: "Invalid credentials" });
}
        res.status(200).json({
        id: user._id,
        user,
        token: generateToken(user._id),
    });
    } catch (err) {
    res.status(500).json({
      message: "Error logging in user",
      error: err.message,
    });
  }
};

// Get user info
exports.getUserInfo = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
         
        if(!user){
            return res.status(404).json({ message: "User not found "});
        }

        res.status(200).json(user);
    } catch (err) {
        res.status(500)
        .json({message: "Error registering user", error: err.message});
    }
};

