# 🚗 WheelPick - Premium Car Rental Platform

WheelPick is a modern, full-stack MERN (MongoDB, Express, React, Node.js) web application that provides a premium car rental experience. It features role-based access, allowing regular users to browse, favorite, and book cars, while providing car owners with a comprehensive dashboard to manage their fleet and track analytics.

---

## ✨ Key Features

### 👤 User Experience
*   **Advanced Search & Filtering**: Browse cars by Location, Dates, Category (SUV, Sedan, etc.), Fuel Type, Transmission, and a Max Price slider.
*   **Wishlist & Favorites**: Save your favorite cars with interactive heart animations. Wishlists are synced to your account in the database.
*   **Ratings & Reviews**: Leave star ratings and written reviews for cars you've rented. View average ratings and read reviews from other users.
*   **Simulated Checkout System**: A sleek, Stripe-style payment modal with auto-formatting for card numbers, order summaries, and an animated processing state.
*   **My Bookings**: Track your past and upcoming rentals.

### 💼 Owner Experience (Dashboard)
*   **Role Management**: Users can effortlessly upgrade their account to an "Owner" role to start listing vehicles.
*   **Visual Analytics Dashboard**: Track total fleet, pending/confirmed bookings, and recent activity. Includes built-in bar charts for 7-day booking trends and revenue tracking.
*   **Fleet Management**: Add new vehicles with image uploads and detailed specifications.
*   **Booking Management**: Accept, pending, or cancel bookings with color-coded status badges.

---

## 🛠️ Technology Stack

*   **Frontend**: React (Vite), Tailwind CSS, React Router, Context API, Axios, React Hot Toast
*   **Backend**: Node.js, Express.js
*   **Database**: MongoDB (Mongoose ORM)
*   **Authentication**: JSON Web Tokens (JWT) & bcrypt for password hashing
*   **Image Storage**: Multer (Local storage)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites
*   Node.js installed on your machine
*   MongoDB installed locally (or a MongoDB Atlas URI)

### 1. Backend Setup (Server)
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory and add the following variables:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/car-rental
   JWT_SECRET=your_super_secret_jwt_key
   ```
4. Start the backend server:
   ```bash
   npm run server
   ```
   *(The server will run on `http://localhost:3000`)*

### 2. Frontend Setup (Client)
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd my-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `my-app` directory (if not exists) and configure your API URL:
   ```env
   VITE_BASE_URL=http://localhost:3000
   VITE_CURRENCY=$
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *(The app will open on `http://localhost:5173`)*

---

## 🌱 Seeding the Database (Optional)

If you want to populate your database with mock cars to test the application, two seed scripts are included:

1. **Seed the 4 Original Mock Cars:**
   ```bash
   cd server
   node seedOriginals.js
   ```
2. **Seed 6 Additional Cars:**
   ```bash
   cd server
   node seedCars.js
   ```

---

## 🔒 API Endpoints Overview

*   **Auth**: `/api/user/register`, `/api/user/login`, `/api/user/data`
*   **User Features**: 
    *   `/api/user/cars` (Get all cars)
    *   `/api/user/favorite` (Toggle favorite)
    *   `/api/user/favorites` (Get user's favorites)
    *   `/api/user/cars/:id/reviews` (Get & Post reviews)
*   **Bookings**: `/api/bookings/check-availability`, `/api/bookings/book-car`, `/api/bookings/user-bookings`
*   **Owner Actions**: `/api/owner/change-role`, `/api/owner/add-car`, `/api/owner/dashboard`, `/api/owner/change-booking-status`
