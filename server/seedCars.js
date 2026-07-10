import mongoose from "mongoose";
import Car from "./models/Car.js";

const seedCars = [
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "Audi",
        model: "Q7",
        image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=2948&auto=format&fit=crop",
        year: 2023,
        category: "SUV",
        seating_capacity: 7,
        fuel_type: "Petrol",
        transmission: "Automatic",
        pricePerDay: 1800,
        location: "Gulshan",
        description: "The Audi Q7 is a luxurious, spacious SUV perfect for family trips or executive travel.",
        isAvailable: true
    },
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "Mercedes-Benz",
        model: "C-Class",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=3015&auto=format&fit=crop",
        year: 2022,
        category: "Sedan",
        seating_capacity: 5,
        fuel_type: "Hybrid",
        transmission: "Automatic",
        pricePerDay: 1600,
        location: "Banani",
        description: "Experience premium comfort and advanced technology with the Mercedes C-Class sedan.",
        isAvailable: true
    },
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "Porsche",
        model: "911",
        image: "https://images.unsplash.com/photo-1503376712351-1e967a544c9b?q=80&w=2940&auto=format&fit=crop",
        year: 2021,
        category: "Convertible",
        seating_capacity: 2,
        fuel_type: "Petrol",
        transmission: "Manual",
        pricePerDay: 3500,
        location: "Dhanmondi",
        description: "Iconic sports car delivering thrilling performance and timeless design.",
        isAvailable: true
    },
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "Volkswagen",
        model: "Golf",
        image: "https://images.unsplash.com/photo-1616781498115-ff99c43831b7?q=80&w=2951&auto=format&fit=crop",
        year: 2020,
        category: "Hatchback",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        pricePerDay: 900,
        location: "Niketon",
        description: "Reliable, fuel-efficient, and easy to park. The perfect city car.",
        isAvailable: true
    },
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "Toyota",
        model: "Hiace",
        image: "https://images.unsplash.com/photo-1559404286-9a2c1f964344?q=80&w=2940&auto=format&fit=crop",
        year: 2019,
        category: "Van",
        seating_capacity: 12,
        fuel_type: "Diesel",
        transmission: "Manual",
        pricePerDay: 2000,
        location: "Savar",
        description: "Spacious van ideal for group travel, tours, or large family outings.",
        isAvailable: true
    },
    {
        owner: new mongoose.Types.ObjectId("67fe3467ed8a8fe17d0ba6e2"),
        brand: "Ford",
        model: "F-150",
        image: "https://images.unsplash.com/photo-1559606822-d7b1aeb0c2a8?q=80&w=2940&auto=format&fit=crop",
        year: 2022,
        category: "Truck",
        seating_capacity: 5,
        fuel_type: "Diesel",
        transmission: "Automatic",
        pricePerDay: 2500,
        location: "Gulshan",
        description: "Tough, rugged, and ready for any job or off-road adventure.",
        isAvailable: true
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/car-rental");
        console.log("Connected to database.");
        
        // Ensure dummy owner exists (or use a real one if needed, but we'll just insert cars)
        // Note: The owner ObjectId matches the dummyData, it might not exist in the new local DB, 
        // but it doesn't strictly matter for just displaying cars on the frontend if we don't populate owner.
        
        await Car.insertMany(seedCars);
        console.log(`Successfully added ${seedCars.length} cars!`);
        
        mongoose.connection.close();
    } catch (error) {
        console.error("Error seeding cars:", error);
        mongoose.connection.close();
    }
};

seedDatabase();
