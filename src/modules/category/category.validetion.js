
import joi from "joi"

const addCategoryVal=joi.object({
   name:joi.string().min(2).max(40).required(),
   image:joi.object().required()
})

const ubdateCategoryVal= joi.object({
    name:joi.string().min(2).max(80),
    id:joi.string().hex().length(24).required()
 })
export{

    addCategoryVal,
ubdateCategoryVal,
}