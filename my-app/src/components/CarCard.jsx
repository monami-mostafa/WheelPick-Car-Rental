import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const CarCard = ({car}) => {
    const currency = import.meta.env.VITE_CURRENCY
    const navigate = useNavigate()
    const { toggleFavorite, isFavorite } = useAppContext()
    const favorited = isFavorite(car._id)

  return (
    <div className='group rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-500 cursor-pointer relative'>
      {/* Car Image */}
      <div onClick={()=>{ navigate(`/car-details/${car._id}`); scrollTo(0,0)}} className='relative h-48 overflow-hidden'>
        <img src={car.image} alt="Car Image" className='w-full h-full object-cover transition-all duration-500 group-hover:scale-105' />
        {car.isAvailable && <p className='absolute top-4 left-4 bg-primary/90 text-white text-xs px-2.5 py-1 rounded-full'>Available Now</p> }

        <div className='absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg'>
            <span className='font-semibold'>{currency}{car.pricePerDay}</span>
            <span className='text-sm text-white/80'> / day</span>
        </div>
      </div>

      {/* Favorite Heart Button */}
      <button
        onClick={(e) => { e.stopPropagation(); toggleFavorite(car._id); }}
        className='absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 shadow-md hover:scale-110 transition-transform duration-200'
        title={favorited ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill={favorited ? '#ef4444' : 'none'}
          stroke={favorited ? '#ef4444' : '#9ca3af'}
          strokeWidth="2"
          className='w-4 h-4'
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      {/* Car Info */}
      <div onClick={()=>{ navigate(`/car-details/${car._id}`); scrollTo(0,0)}} className='p-4 sm:p-5'>
        <div className='flex justify-between items-start mb-2'>
            <div>
                <h3 className='text-lg font-medium'>{car.brand} {car.model}</h3>
                <p className='text-muted-foreground text-sm'>{car.category} · {car.year}</p>
            </div>
        </div>
        <div className='mt-4 grid grid-cols-2 gap-y-2 text-gray-600'>
            <div className='flex items-center text-sm text-muted-foreground'>
                <img src={assets.users_icon} alt="" className='h-4 mr-2'/>
                <span>{car.seating_capacity} Seats</span>
            </div>
            <div className='flex items-center text-sm text-muted-foreground'>
                <img src={assets.fuel_icon} alt="" className='h-4 mr-2'/>
                <span>{car.fuel_type}</span>
            </div>
            <div className='flex items-center text-sm text-muted-foreground'>
                <img src={assets.car_icon} alt="" className='h-4 mr-2'/>
                <span>{car.transmission}</span>
            </div>
            <div className='flex items-center text-sm text-muted-foreground'>
                <img src={assets.location_icon} alt="" className='h-4 mr-2'/>
                <span>{car.location}</span>
            </div>
        </div>
      </div>
    </div>
  )
}

export default CarCard
