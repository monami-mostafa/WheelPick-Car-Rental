import React, { useEffect, useState } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import CarCard from '../components/CarCard'
import { useSearchParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { toast } from 'react-hot-toast'

const CATEGORIES = ['All', 'SUV', 'Sedan', 'Hatchback', 'Convertible', 'Truck', 'Van']
const FUEL_TYPES = ['All', 'Petrol', 'Diesel', 'Electric', 'Hybrid']
const TRANSMISSIONS = ['All', 'Automatic', 'Manual']

const Cars = () => {
  const [searchParams] = useSearchParams()
  const pickupLocation = searchParams.get('pickupLocation')
  const pickupDate = searchParams.get('pickupDate')
  const returnDate = searchParams.get('returnDate')

  const { cars, axios } = useAppContext()
  const [input, setInput] = useState('')
  const isSearchData = pickupLocation && pickupDate && returnDate
  const [filteredCars, setFilteredCars] = useState([])
  const [showFilters, setShowFilters] = useState(false)

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedFuel, setSelectedFuel] = useState('All')
  const [selectedTransmission, setSelectedTransmission] = useState('All')
  const [maxPrice, setMaxPrice] = useState(10000)

  const applyFilter = (carList) => {
    return carList.filter(car => {
      const matchesSearch = input === '' ||
        car.brand.toLowerCase().includes(input.toLowerCase()) ||
        car.model.toLowerCase().includes(input.toLowerCase()) ||
        car.category.toLowerCase().includes(input.toLowerCase()) ||
        car.transmission.toLowerCase().includes(input.toLowerCase())

      const matchesCategory = selectedCategory === 'All' || car.category === selectedCategory
      const matchesFuel = selectedFuel === 'All' || car.fuel_type === selectedFuel
      const matchesTransmission = selectedTransmission === 'All' || car.transmission === selectedTransmission
      const matchesPrice = car.pricePerDay <= maxPrice

      return matchesSearch && matchesCategory && matchesFuel && matchesTransmission && matchesPrice
    })
  }

  const searchCarAvailability = async () => {
    try {
      const { data } = await axios.post('/api/bookings/check-availability', { location: pickupLocation, pickupDate, returnDate })
      if (data.success) {
        const filtered = applyFilter(data.availableCars)
        setFilteredCars(filtered)
        if (data.availableCars.length === 0) toast('No Cars Available')
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (isSearchData) {
      searchCarAvailability()
    } else if (cars.length > 0) {
      setFilteredCars(applyFilter(cars))
    }
  }, [cars, pickupLocation, pickupDate, returnDate])

  useEffect(() => {
    if (isSearchData) {
      searchCarAvailability()
    } else {
      setFilteredCars(applyFilter(cars))
    }
  }, [input, selectedCategory, selectedFuel, selectedTransmission, maxPrice])

  const resetFilters = () => {
    setSelectedCategory('All')
    setSelectedFuel('All')
    setSelectedTransmission('All')
    setMaxPrice(10000)
    setInput('')
  }

  const activeFilterCount = [
    selectedCategory !== 'All',
    selectedFuel !== 'All',
    selectedTransmission !== 'All',
    maxPrice < 10000,
  ].filter(Boolean).length

  return (
    <div>
      <div className='flex flex-col items-center py-20 bg-light max-md:px-4'>
        <Title title="Available Cars" subTitle="Browse our selection of the best vehicles available for your next adventure" />
        <div className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
          <img src={assets.search_icon} alt='' className='w-4.5 h-4.5 mr-2'/>
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type='text'
            placeholder='Search by make, model, features...'
            className='w-full h-full outline-none text-gray-500'
          />
          <button
            onClick={() => setShowFilters(prev => !prev)}
            className='relative flex items-center gap-1.5 ml-2 text-gray-500 hover:text-primary transition-colors'
          >
            <img src={assets.filter_icon} alt='' className='w-4.5 h-4.5'/>
            {activeFilterCount > 0 && (
              <span className='absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-white text-[9px] font-bold flex items-center justify-center rounded-full'>
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className='mt-4 max-w-140 w-full bg-white rounded-2xl shadow-lg p-5 border border-gray-100'>
            <div className='flex items-center justify-between mb-4'>
              <h3 className='font-semibold text-gray-700'>Filter Options</h3>
              <button onClick={resetFilters} className='text-xs text-primary underline cursor-pointer'>Reset all</button>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              {/* Category */}
              <div>
                <label className='block text-xs font-medium text-gray-500 mb-1.5'>Category</label>
                <div className='flex flex-wrap gap-1.5'>
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1 rounded-full text-xs border transition-all ${selectedCategory === cat ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary'}`}
                    >{cat}</button>
                  ))}
                </div>
              </div>

              {/* Fuel Type */}
              <div>
                <label className='block text-xs font-medium text-gray-500 mb-1.5'>Fuel Type</label>
                <div className='flex flex-wrap gap-1.5'>
                  {FUEL_TYPES.map(f => (
                    <button
                      key={f}
                      onClick={() => setSelectedFuel(f)}
                      className={`px-3 py-1 rounded-full text-xs border transition-all ${selectedFuel === f ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary'}`}
                    >{f}</button>
                  ))}
                </div>
              </div>

              {/* Transmission */}
              <div>
                <label className='block text-xs font-medium text-gray-500 mb-1.5'>Transmission</label>
                <div className='flex flex-wrap gap-1.5'>
                  {TRANSMISSIONS.map(t => (
                    <button
                      key={t}
                      onClick={() => setSelectedTransmission(t)}
                      className={`px-3 py-1 rounded-full text-xs border transition-all ${selectedTransmission === t ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary'}`}
                    >{t}</button>
                  ))}
                </div>
              </div>

              {/* Max Price */}
              <div>
                <label className='block text-xs font-medium text-gray-500 mb-1.5'>
                  Max Price: <span className='text-primary font-semibold'>{import.meta.env.VITE_CURRENCY}{maxPrice}</span>/day
                </label>
                <input
                  type='range'
                  min={100}
                  max={10000}
                  step={100}
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className='w-full accent-primary'
                />
                <div className='flex justify-between text-xs text-gray-400 mt-1'>
                  <span>{import.meta.env.VITE_CURRENCY}100</span>
                  <span>{import.meta.env.VITE_CURRENCY}10,000</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
        <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>Showing {filteredCars.length} Cars</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
          {filteredCars.map((car, index) => (
            <div key={index}>
              <CarCard car={car} />
            </div>
          ))}
        </div>
        {filteredCars.length === 0 && (
          <div className='flex flex-col items-center py-20 text-gray-400'>
            <svg className='w-16 h-16 mb-4 opacity-40' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
            </svg>
            <p className='text-lg font-medium'>No cars found</p>
            <p className='text-sm'>Try adjusting your filters</p>
            <button onClick={resetFilters} className='mt-4 text-primary underline text-sm'>Clear all filters</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cars
