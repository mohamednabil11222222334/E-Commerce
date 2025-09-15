import slugify from "slugify"
import { Brand } from "../../../database/models/brand.model.js"
import { catchError } from "../../middleware/catchError.js"
import { AppError } from "../../utils/appError.js"
import { deleteOne } from "../handlers/handlers.js"

const addBrand=catchError(async(req,res,next)=>{
    if(req.body.slug) req.body.slug=slugify(req.body.name)
 req.body.logo=req.file.filename
let brand=new Brand(req.body) 
await brand.save()
res.json({message:"success..",brand})

})
const allBrands=catchError(async(req,res,next)=>{

    let brands=await Brand.find()
    res.json({message:"success..",brands})
    
    })
const getBrand=catchError(async(req,res,next)=>{
    let brand=await Brand.findById(req.params.id)
    brand||next (new AppError('Brand not found',404))    
    !brand|| res.json({message:"success..",brand})
    
    })
    
    const updateBrand=catchError(async(req,res,next)=>{
       if(req.body.slug) req.body.slug=slugify(req.body.name)
       if(req.file) req.body.logo=req.file.filename
        let brand=await Brand.findByIdAndUpdate(req.params.id,req.body,{new:true})
        brand|| next (new AppError('Brand not found',404))   
        !brand|| res.json({message:"success..",brand})
        
        })
        const deleteBrand=deleteOne(Brand)

export{
    addBrand,
    allBrands,
    getBrand,
    updateBrand,
    deleteBrand,
    
}