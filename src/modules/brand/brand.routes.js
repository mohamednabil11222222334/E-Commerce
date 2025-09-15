import { Router } from "express";
import { uploadSingleFile } from "../../fileUploads/fileUpload.js";
import { addBrand, allBrands, deleteBrand, getBrand, updateBrand } from "./brand.controller.js";


const brandRouter=Router() 

brandRouter
.route('/')
.post(uploadSingleFile("logo","brands"),addBrand)
.get(allBrands)

brandRouter                                                              
.route('/:id')
.get(getBrand)
.delete(uploadSingleFile("logo","brands"),updateBrand)
.put(deleteBrand)                          

export default brandRouter

