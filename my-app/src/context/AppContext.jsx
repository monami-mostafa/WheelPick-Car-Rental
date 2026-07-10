import { createContext, useContext, useEffect, useState } from "react";
import axios from 'axios'
import {toast} from 'react-hot-toast'
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

export const AppContext = createContext();

export const AppProvider = ({children})=>{
    const navigate = useNavigate()
    const currency = import.meta.env.VITE_CURRENCY
    const [token,setToken] = useState(null)
    const [user,setUser] = useState(null)
    const [isOwner,setIsOwner] = useState(false)
    const [showLogin,setShowLogin] = useState(false)
    const [pickupDate,setPickupDate] = useState('')
    const [returnDate,setReturnDate] = useState('')
    const [cars,setCars] = useState([])
    const [favorites, setFavorites] = useState([]) // Set of car IDs

    // Function to check if user is logged in
    const fetchUser = async ()=>{
        try{
            const {data} = await axios.get('/api/user/data')
            if (data.success) {
                setUser(data.user)
                setIsOwner(data.user.role ==='owner')
            }
            else{navigate('/')}
        }
        catch(error){toast.error(error.message)}
    }

    // Fetch all favorited car IDs for the current user
    const fetchFavorites = async ()=>{
        try{
            const {data} = await axios.get('/api/user/favorites')
            if(data.success){
                setFavorites(data.favorites.map(car => car._id || car))
            }
        } catch(error){
            // silently fail — user may not be logged in
        }
    }

    // Toggle a car as favorite/unfavorite
    const toggleFavorite = async (carId)=>{
        if(!token){
            setShowLogin(true)
            return
        }
        try{
            const {data} = await axios.post('/api/user/favorite', { carId })
            if(data.success){
                setFavorites(data.favorites.map(id => id.toString()))
                toast.success(data.isFavorited ? 'Added to wishlist!' : 'Removed from wishlist')
            }
        } catch(error){
            toast.error(error.response?.data?.message || error.message)
        }
    }

    const isFavorite = (carId) => favorites.includes(carId)

    // function to fetch all cars from the server
    const fetchCars = async ()=>{
        try{
            const {data} = await axios.get('/api/user/cars')
            data.success ? setCars(data.cars) : toast.error(data.message)
        }
        catch(error){
            toast.error(error.message)
        }
    }

    // function to logout
    const logout= ()=>{
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
        setIsOwner(false)
        setFavorites([])
       axios.defaults.headers.common['Authorization']= ''
       toast.success('You have been logged out!') 
    }

    // useEffect to retrieve the token from localStorage
    useEffect(()=>{
        const token = localStorage.getItem('token')
        setToken(token)
        fetchCars()
    },[])

    useEffect(()=>{
        if(token){
            axios.defaults.headers.common['Authorization']= `Bearer ${token}`
            fetchUser()
            fetchFavorites()
        }
    },[token])

    const value = {
        navigate, currency, axios, user, setUser, token,
        setToken, isOwner, setIsOwner, fetchUser, showLogin,
        setShowLogin, logout, fetchCars, cars, setCars,
        pickupDate, setPickupDate, returnDate, setReturnDate,
        favorites, toggleFavorite, isFavorite
    }

    return (<AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>)
}

export const useAppContext = ()=>{
    return useContext(AppContext)
}