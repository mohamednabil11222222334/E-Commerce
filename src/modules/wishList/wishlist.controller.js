

import { User } from "../../../database/models/user.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"


const addWishList=catchError(async(req,res,next)=>{

let wishList=await User.findByIdAndUpdate(req.user._id,
    {$addToSet:{wishList:req.body.product}},{new:true})

  !wishList || next (new AppError("wishlist not found",404))
  ! wishList || res.json({message:"success..",wishList})

})

const removeFromWishlist=catchError(async(req,res,next)=>{

  let wishList=await User.findByIdAndUpdate(req.user._id,
      {$pull:{wishList:req.params.id}},{new:true})
  
    !wishList || next (new AppError("wishlist not found",404))
    ! wishList || res.json({message:"success..",wishList})
  
  })
  const getLoggedUserWishList=catchError(async(req,res,next)=>{

    let wishList=await User.findById(req.user._id,)
      
    
      !wishList || next (new AppError("wishlist not found",404))
      ! wishList || res.json({message:"success..",wishList})
    
    })
  

export{
    addWishList,
    removeFromWishlist,
    getLoggedUserWishList,
 
}