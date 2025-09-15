import { Router } from "express";
import { uploadMixFile } from "../../fileUploads/fileUpload.js";
import { addProduct, allProducts, deleteProduct, getProduct, updateProduct } from "./product.controller.js";



const productRouter=Router()



productRouter
.route('/')
.post(uploadMixFile([{ name: 'imageCover', maxCount: 1 }, { name: 'images', maxCount: 10}],'products'),addProduct)
.get(allProducts)

productRouter                                                              
.route('/:id')
.get(getProduct)
.put(uploadMixFile([{ name: 'imageCover', maxCount: 1 }, { name: 'images', maxCount: 10}],'products'),updateProduct)
.delete(deleteProduct)                          




export default productRouter