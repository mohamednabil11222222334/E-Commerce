import {Router } from "express";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";
import { creatCachOrder, createCheckoutSession, getAllOrder, getUserOrders } from "./order.controller.js";



const orderRouter=Router() 

orderRouter
.route('/')

 .get(protectedRoutes,allowedTo('admin'),getAllOrder)

orderRouter
.get('/user',protectedRoutes,allowedTo('admin'),getUserOrders)
orderRouter                                                              
.route('/:id')
// // .get(getorder)
// .delete(protectedRoutes,allowedTo('user'),removeItemFromorder)
// .put(protectedRoutes,allowedTo('user'),updateQuantity)                          
 orderRouter.post(protectedRoutes,allowedTo('user'),creatCachOrder)
 orderRouter.post('/checkout:id',protectedRoutes,allowedTo('user'),createCheckoutSession)
export default orderRouter
