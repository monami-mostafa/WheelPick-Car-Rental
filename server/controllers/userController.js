import User from "../models/user.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Car from "../models/Car.js";
import Review from "../models/Review.js";

// generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// register user
export const registerUser = async (req,res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ success:false, message: 'Fill all the fields' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message:'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    const token = generateToken(user._id.toString());

    res.status(201).json({ success:true, token });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success:false, message: error.message });
  }
}

// login user
export const loginUser = async (req,res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success:false, message:"User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success:false, message:'Invalid Credentials' });
    }

    const token = generateToken(user._id.toString());
    res.status(200).json({ success:true, token });
  } catch (error) {
    res.status(500).json({ success:false, message:error.message });
  }
}

// Get User data using Token (JWT)
export const getUserData = async (req, res) => {
    try {
        const { user } = req;
        res.json({ success: true, user })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// get all cars for frontend
export const getCars = async (req, res) => {
    try {
        const cars = await Car.find({isAvailable:true});
        res.json({ success: true, cars })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

export const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id)
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" })
    }
    res.json({ success: true, car })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// Toggle favorite car for a user
export const toggleFavorite = async (req, res) => {
  try {
    const { carId } = req.body;
    const user = await User.findById(req.user._id);
    const isFavorited = user.favorites.some(fav => fav.toString() === carId);
    if (isFavorited) {
      user.favorites = user.favorites.filter(fav => fav.toString() !== carId);
    } else {
      user.favorites.push(carId);
    }
    await user.save();
    res.json({ success: true, favorites: user.favorites, isFavorited: !isFavorited });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// Get all favorited cars for a user
export const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('favorites');
    res.json({ success: true, favorites: user.favorites });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// Add a review for a car
export const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const carId = req.params.id;

    if (!rating || !comment) {
      return res.status(400).json({ success: false, message: 'Rating and comment are required' });
    }

    const existingReview = await Review.findOne({ user: req.user._id, car: carId });
    if (existingReview) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this car' });
    }

    const review = await Review.create({ user: req.user._id, car: carId, rating, comment });
    await review.populate('user', 'name image');
    res.status(201).json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// Get all reviews for a car
export const getReviews = async (req, res) => {
  try {
    const carId = req.params.id;
    const reviews = await Review.find({ car: carId }).populate('user', 'name image').sort({ createdAt: -1 });
    const avgRating = reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;
    res.json({ success: true, reviews, avgRating: Math.round(avgRating * 10) / 10, total: reviews.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
