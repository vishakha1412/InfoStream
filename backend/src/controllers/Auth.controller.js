import { User } from "../models/User.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export const register=async(req,res) =>{
    try{
        const{username,email,password}= req.body;
        if(!username || !email || !password){
            return res.status(400).json({message:"All fields are required"});
        }
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }  
        const hashedPassword=await bcrypt.hash(password,20);
        const newUser=await User.create({
            username,
            email,
            password:hashedPassword
        });
        //const token=jwt.sign({id:newUser._id},process.env.JWT_SECRET,{expiresIn:"1h"});
        res.status(200).json({message:"User registered successfully"});
    } catch (error) {
        res.status(500).json({message:"Internal server error"});    
    }
}


export const login=async(req,res) =>{
    try{
        const{email,password}= req.body;
        if(!email || !password){
            return res.status(400).json({message:"All fields are required"});
        }
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Invalid credentials"});
        }
        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid credentials"});
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1h"});
        Cookie.set("token",token,{expires:1});
        res.status(200).json({message:"Login successful",token});
    }
    catch (error) {
        res.status(500).json({message:"Internal server error"});    
    }
}
