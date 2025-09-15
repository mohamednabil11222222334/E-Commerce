import { Router } from "express";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";
import { addWishList, getLoggedUserWishList, removeFromWishlist } from "./wishlist.controller.js";

const wishListRouter=Router()

wishListRouter.patch('/',protectedRoutes,allowedTo('user'),addWishList)
wishListRouter.get('/',protectedRoutes,allowedTo('user'),getLoggedUserWishList)
wishListRouter.delete('/:id',protectedRoutes,allowedTo('user','admin'),removeFromWishlist)

export default wishListRouter