import {Router } from "express";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";
import { addToCart, applyCoupon, clearUserCart, getLoggedUserCart, removeItemFromCart, updateQuantity } from "./cart.controller.js";



const cartRouter=Router() 

cartRouter
.route('/')
.post(protectedRoutes,allowedTo('user'),addToCart)
 .get(protectedRoutes,allowedTo('user'),getLoggedUserCart)
 .delete(protectedRoutes,allowedTo('user'),clearUserCart)

cartRouter                                                              
.route('/:id')
// .get(getcart)
.delete(protectedRoutes,allowedTo('user'),removeItemFromCart)
.put(protectedRoutes,allowedTo('user'),updateQuantity)                          
cartRouter.post('/applay-copun',protectedRoutes,allowedTo('user'),applyCoupon)
export default cartRouter

