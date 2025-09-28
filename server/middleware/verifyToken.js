import jwt from 'jsonwebtoken'
import User from '../models/userModel.js'

export const protect = async (req,res,next) => {
    try{
         const authHeader = req.headers['authorization']
         if(!authHeader || !authHeader.startsWith('Bearer ')){ 
          return res.status(401).json({ success: false, message: "No token provided" });
         }
         const token = authHeader.split(' ')[1]
         const decoded = jwt.sign(token,process.env.JSON_SECRET)
         const user = await User.findById(decoded.id).select('-password');
         if(!user){
            return res.status(401).json({ success: false, message:"User not found"})
         }
         req.user = user;
         next()
    }catch(error){
     res.status(500).json({success:false,message:error.message})
        
    }
}