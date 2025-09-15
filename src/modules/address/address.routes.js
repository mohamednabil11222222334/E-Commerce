import { Router } from "express";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";
import { addAddress, getLoggedUserAddress, removeFromAddress } from "./address.controller.js";


const addressRouter=Router()

addressRouter.patch('/',protectedRoutes,allowedTo('user'),addAddress)
addressRouter.get('/',protectedRoutes,allowedTo('user'),getLoggedUserAddress)
addressRouter.delete('/:id',protectedRoutes,allowedTo('user','admin'),removeFromAddress)

export default addressRouter