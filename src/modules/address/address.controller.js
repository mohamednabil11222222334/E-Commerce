

import { User } from "../../../database/models/user.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"


const addAddress=catchError(async(req,res,next)=>{

let address=await User.findByIdAndUpdate(req.user._id,
    {$addToSet:{addresses:req.body}},{new:true})

   address || next (new AppError("address not found",404))
  ! address || res.json({message:"success..",address})

})

const removeFromAddress=catchError(async(req,res,next)=>{

  let address=await User.findByIdAndUpdate(req.user._id,
      {$pull:{addresses:{_id:req.params.id}}},{new:true})
  
    address || next (new AppError("address not found",404))
    ! address || res.json({message:"success..",address})
  
  })
  const getLoggedUserAddress=catchError(async(req,res,next)=>{

    let address=await User.findById(req.user._id,)
      
    
      address || next (new AppError("address not found",404))
      ! address || res.json({message:"success..",address})
    
    })
  

export{
    addAddress,
    removeFromAddress,
    getLoggedUserAddress,
 
}