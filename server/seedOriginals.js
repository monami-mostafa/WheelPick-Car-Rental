import mongoose from "mongoose";
import Car from "./models/Car.js";

const dummyCarData = [
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "BMW",
        model: "X5",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=2940&auto=format&fit=crop",
        year: 2006,
        category: "SUV",
        seating_capacity: 4,
        fuel_type: "Hybrid",
        transmission: "Semi-Automatic",
        pricePerDay: 800,
        location: "Dhanmondi",
        description: "The BMW X5 is a mid-size luxury SUV produced by BMW. The X5 made its debut in 1999 as the first SUV ever produced by BMW.",
        isAvailable: true,
    },
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "BMW",
        model: "M4",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=3015&auto=format&fit=crop",
        year: 2021,
        category: "Sedan",
        seating_capacity: 4,
        fuel_type: "Diesel",
        transmission: "Manual",
        pricePerDay: 1300,
        location: "Niketon",
        description: "The BMW M4 is a high-performance version of the BMW 4 Series.",
        isAvailable: true,
    },
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "Tesla",
        model: "Model-3",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=2941&auto=format&fit=crop",
        year: 2023,
        category: "SUV",
        seating_capacity: 4,
        fuel_type: "Hybrid",
        transmission: "Automatic",
        pricePerDay: 1200,
        location: "Banani",
        description: "The Tesla Model 3 is an electric four-door fastback mid-size sedan.",
        isAvailable: true,
    },
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "Ford",
        model: "Neo 6",
        image: "https://images.unsplash.com/photo-1559606822-d7b1aeb0c2a8?q=80&w=2940&auto=format&fit=crop",
        year: 2022,
        category: "Sedan",
        seating_capacity: 2,
        fuel_type: "Diesel",
        transmission: "Semi-Automatic",
        pricePerDay: 1500,
        location: "Gulshan",
        description: "A mid-size luxury sedan with top of the line performance.",
        isAvailable: true,
    }
];

const seedOriginals = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/car-rental");
        
        // We'll insert the original 4 cars so they show up too
        await Car.insertMany(dummyCarData);
        console.log(`Successfully added ${dummyCarData.length} original dummy cars!`);
        
        mongoose.connection.close();
    } catch (error) {
        console.error("Error seeding original cars:", error);
        mongoose.connection.close();
    }
};

seedOriginals();
