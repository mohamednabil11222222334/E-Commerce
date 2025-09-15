import { Router } from "express";
import { addSubCategory, allSubCategories, deleteSubCategory, getSubCategory, updateSubCategory } from "./subCategort.controller.js";

const subCategoryRouter=Router({mergeParams:true})



    subCategoryRouter
    .route('/')
    .post(addSubCategory)
    .get(allSubCategories)
    
    subCategoryRouter
    .route('/:id')
    .get(getSubCategory)
    .delete(deleteSubCategory)
    .put(updateSubCategory)                          



export default subCategoryRouter