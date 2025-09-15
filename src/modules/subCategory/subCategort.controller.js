import slugify from "slugify"
import { SubCategory } from "../../../database/models/subcategroy.model.js"
import { catchError } from "../../middleware/catchError.js"
import { ApiFeatures } from "../../utils/apiFeatures.js"
import { AppError } from "../../utils/appError.js"
import { deleteOne } from "../handlers/handlers.js"



const addSubCategory=catchError(async(req,res,next)=>{

    console.log(req.params);

    req.body.slug=slugify(req.body.name)
let subcategory=new SubCategory(req.body) 
await subcategory.save()
res.json({message:"success..",subcategory})

})
const allSubCategories=catchError(async(req,res,next)=>{
    let filter={}
if(req.params.category) filter.category =req.params.category

let apiFeatures=new ApiFeatures(SubCategory.find(filter),req.query)
.pagination().fields().sort().search().filter()
let subcategories=await apiFeatures.mongooseQuery
 res.json({message:"success..",page:apiFeatures.pageNumber,subcategories})

    })
const getSubCategory=catchError(async(req,res,next)=>{
    let subcategory=await SubCategory.findById(req.params.id)
    subcategory||next (new AppError('SubCategory not found',404))    
    !subcategory|| res.json({message:"success..",subcategory})
    
    })
    
    const updateSubCategory=catchError(async(req,res,next)=>{
        req.body.slug=slugify(req.body.name)
        let subcategory=await SubCategory.findByIdAndUpdate(req.params.id,req.body,{new:true})
        subcategory|| next (new AppError('SubCategory not found',404))   
        !subcategory|| res.json({message:"success..",subcategory})
        
        })
        const deleteSubCategory=deleteOne(SubCategory)

export{
    addSubCategory,
    allSubCategories,
    getSubCategory,
    updateSubCategory,
    deleteSubCategory,
}