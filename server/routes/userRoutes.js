import express from "express";
import {
  getCars, getCarById, getUserData, loginUser, registerUser,
  toggleFavorite, getFavorites, addReview, getReviews
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get('/data', protect, getUserData)
userRouter.get('/cars', getCars)
userRouter.get('/cars/:id', getCarById)

// Favorites
userRouter.post('/favorite', protect, toggleFavorite)
userRouter.get('/favorites', protect, getFavorites)

// Reviews
userRouter.post('/cars/:id/reviews', protect, addReview)
userRouter.get('/cars/:id/reviews', getReviews)

export default userRouter;