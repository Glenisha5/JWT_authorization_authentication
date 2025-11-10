const express=require('express');
const jwt=require('jsonwebtoken');
const User=require('../models/User');


const router=express.Router();

router.post('/register',async(req,res)=>{
    try{
        const{
            username,email,password,role}=req.body;
            const user=new User({username,email,password,role});
            await user.save();
            res.status(201).json({message:'user registered successfully'});

        }catch(error){
            res.status(400).json({error:error.message});
        }
});

router.post('/login',async(req,res)=>{
    try{
        const{email,password}=req.body;
const user=await User.findOne({email});
if(!user||!(await user.comparePassword(password))){
    return res.status(401).json({error:'Invalid email or password'});
}   
const payload={id:user._id,role:user.role};
const token=jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:'1h'});
res.json({token}); 
}catch(error){
    res.status(500).json({error:'Login failed'});
}
});

module.exports=router;