import User from "../models/userModel.js";
import jwt from 'jsonwebtoken'

function generateToken(user){
 return jwt.sign({id:user._id},process.env.JSON_SECRET, {expiresIn:'1d'})
}
export const register =  async (req,res) => {
    try{
        const {name,email,password} = req.body;
        if(!name || !email || !password) {
            return res.status(400).json({status:false,message:'Please fill all fields'})
        }
        if(req.file && !req.file.filename){
          return res.status(400).json({ success: false, message: "Image upload failed" });
        }
        const user = await User.findOne({email})
        if(user){
        return res.status(400).json({ success: false, message: "User already exists" });
        }

        const newUser = new User ({
            name,
            email,
            password,
            image:req.file?.filename || null
        })
        await newUser.save()
        const token = generateToken(newUser)
        res.status(200).json({
            success:true,
            message:'Register SuccessFully',
            newData:newUser,token
        })
    }catch(error){
      res.status(500).json({success:false,message:error.message})   
    }
}
export const login = async (req,res) => {
  try{
     const {email,password} = req.body;
     if(!email || !password){
       return res.status(400).json({status:false,message:'Please fill all fields'})
     }
     const user = await User.findOne({email})
     if(!user || (!await user.comparePassword(password))){ 
        return res.status(401).json('invliad creaditails')
     }
     const token = generateToken(user)
     res.status(200).json({success:true,message:'Login SuccessFully',token,newData:user})
  }catch(error){
     res.status(500).json({success:false,message:error.message})
  }
}