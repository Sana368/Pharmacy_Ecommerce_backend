const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


 exports.register=async(req,res)=>{
    try{
        const{username,email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"user already exists"});

        }
        const hashedPassword = await bcrypt.hash(password,10);
        const newUser=new User({username,email,password:hashedPassword});
        await newUser.save();
        res.status(201).json({message:"user created successfully"});
    } catch(error){
        console.error("Register Error:", error);
        res.status(500).json({message:"internal server error"});
    }
}

exports.login=async(req,res)=>{
    try{
        const{email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(!existingUser){
            return res.status(404).json({message:"user not found"});


        }
        const isMatch=await bcrypt.compare(password,existingUser.password);
        if(!isMatch){
            return res.status(400).json({message:"invalid password"});
        }
        const token=jwt.sign({userId:existingUser._id},process.env.jwt_secret,{expiresIn:"1d"});
        res.status(200).json({message:"login successful",token,user:{id:existingUser._id,username:existingUser.username,email:existingUser.email}});

    }
    catch(error){
        console.error("Login Error:", error);
        res.status(500).json({message:"internal server error"});
    }
}


exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, { password: 0 }); // exclude passwords
        res.status(200).json({ message: "Users fetched successfully", users });
    } catch (error) {
        console.error("Get All Users Error:", error);
        res.status(500).json({ message: "internal server error" });
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await User.findByIdAndDelete(id);
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Delete User Error:", error);
        res.status(500).json({ message: "internal server error" });
    }
}
