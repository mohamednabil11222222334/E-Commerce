import { Router } from "express";
import { allowedTo, protectedRoutes } from "../auth/auth.controller.js";
import { addReview, allReviews, deleteReview, getReview, updateReview } from "./review.controller.js";

const reviewRouter=Router()


reviewRouter
.route('/')
.post(protectedRoutes,allowedTo('user'),addReview)
.get(allReviews)

reviewRouter                                                              
.route('/:id')
.get(getReview)
.delete(protectedRoutes,allowedTo('user','admin'),deleteReview)
.put(protectedRoutes,allowedTo('user'),updateReview)                          


export default reviewRouter