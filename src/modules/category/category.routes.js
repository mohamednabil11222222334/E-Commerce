import { Router } from "express";
import { uploadSingleFile } from "../../fileUploads/fileUpload.js";
import { validate } from "../../middleware/validate.js";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";
import subCategoryRouter from "../subCategory/subCategory.routes.js";

import { addCategory, allCategories, deleteCategory, getCategory, updateCategory } from "./category.controller.js";
import { addCategoryVal } from "./category.validetion.js";


const categoryRouter=Router()

categoryRouter.use("/:category/subcategories",subCategoryRouter)

categoryRouter.route('/')
.post(protectedRoutes,allowedTo('user','admin','mgr'),uploadSingleFile("image","categories"),validate(addCategoryVal),addCategory)
.get(allCategories)
categoryRouter.route('/:id')
.get(getCategory)
categoryRouter.route('/:id')
.delete(protectedRoutes,allowedTo('user','admin'),deleteCategory)
categoryRouter.route('/:id')
.put(protectedRoutes,allowedTo('user'),uploadSingleFile("image","categories"),updateCategory)

export default categoryRouter