
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/AppError.js"
import { User } from "../../../database/models/user.model.js"

const signup=catchError(async(req,res)=>{
    let user=new User(req.body)
      await user.save()
   let token=jwt.sign({userId:user._id,name:user.name,role:user.role},process.env.JWT_KEY)
       res.status(201).json({message:"success",token})
      
        })



const signin=catchError(async(req,res,next)=>{
    let user=await User.findOne({email:req.body.email})
    if(!user || bcrypt.compare(req.body.password,user.password)) {   
      let token=jwt.sign({userId:user._id,name:user.name,role:user.role},process.env.JWT_KEY)
          return res.json({message:"success",token})
    } 
     next (new AppError('incorreclt password or email',401))  
    })
    
const changeUserPassword=catchError(async(req,res,next)=>{
    let user=await User.findOne({email:req.body.email})
    console.log("entered password:", req.body.newPassword)
    console.log("hashed password in db:", user.password)
    if(user && bcrypt.compareSync(req.body.oldPassword,user.password)){
        User.findOneAndUpdate({email:req.body.email},{password:req.body.newPassword,passwordChangedAt:Date.now()})
         let token=jwt.sign({userId:user._id,role:user.role},process.env.JWT_KEY)
        return res.json({message:"success",token})   
    } 
    next (new AppError('incorreclt password or email',401))  
        
    })

    const protectedRoutes= catchError(async(req,res,next)=>{

let {token}=req.headers
if(!token) return next(new AppError("token not provided",401))

let userPayload=null;
jwt.verify(token,'mohamed',(err,payload)=>{
if(err)return next(new AppError(err,401))
    userPayload=payload

})
let user = await User.findById(userPayload.userId) 
if(!user)return next(new AppError('user not found',401))
console.log('token createdAt',userPayload.iat)
console.log('password changedAt',user?.passwordChangedAt)

if(user.passwordChangedAt){
    let time=parseInt(user.passwordChangedAt.getTime()/1000)
if(time> userPayload.iat)return next (new AppError('invalid token....login again',401))

}

req.user=user

next()

    })

    const allowedTo=(...roles)=>{
    return catchError(async(req,res,next)=>{
        if(roles.includes(req.user.role)) return next()
        return next(new AppError('you not authrized to access this endpoint',401))    
})

 }

export{
signup,
signin,
changeUserPassword,
protectedRoutes,
allowedTo,
}