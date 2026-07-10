import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import Loader from '../components/Loader'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

// Star Rating Component
const StarRating = ({ rating, onRate, interactive = false }) => {
  const [hovered, setHovered] = useState(0)
  return (
    <div className='flex gap-0.5'>
      {[1,2,3,4,5].map(star => (
        <button
          key={star}
          type='button'
          onClick={() => interactive && onRate && onRate(star)}
          onMouseEnter={() => interactive && setHovered(star)}
          onMouseLeave={() => interactive && setHovered(0)}
          className={interactive ? 'cursor-pointer' : 'cursor-default'}
        >
          <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' className='w-5 h-5'
            fill={star <= (hovered || rating) ? '#f59e0b' : 'none'}
            stroke={star <= (hovered || rating) ? '#f59e0b' : '#d1d5db'}
            strokeWidth='1.5'
          >
            <path strokeLinecap='round' strokeLinejoin='round' d='M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' />
          </svg>
        </button>
      ))}
    </div>
  )
}

// Payment Modal Component
const PaymentModal = ({ car, pickupDate, returnDate, onClose, onConfirm, currency }) => {
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [loading, setLoading] = useState(false)

  const days = pickupDate && returnDate
    ? Math.max(1, Math.ceil((new Date(returnDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24)))
    : 1
  const total = car.pricePerDay * days

  const formatCard = (val) => val.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
  const formatExpiry = (val) => {
    const v = val.replace(/\D/g,'').slice(0,4)
    return v.length >= 3 ? v.slice(0,2)+'/'+v.slice(2) : v
  }

  const handlePay = async (e) => {
    e.preventDefault()
    if(cardNumber.replace(/\s/g,'').length < 16) return toast.error('Enter a valid 16-digit card number')
    if(expiry.length < 5) return toast.error('Enter a valid expiry date')
    if(cvv.length < 3) return toast.error('Enter a valid CVV')
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500)) // simulate payment delay
    setLoading(false)
    onConfirm()
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4' onClick={onClose}>
      <div className='bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden' onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className='bg-gradient-to-r from-primary to-blue-600 p-5 text-white'>
          <div className='flex items-center justify-between mb-2'>
            <div className='flex items-center gap-2'>
              <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'><path d='M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z'/></svg>
              <span className='font-semibold text-sm'>Secure Payment</span>
            </div>
            <button onClick={onClose} className='text-white/80 hover:text-white'>&times;</button>
          </div>
          <p className='text-xs text-white/70'>🔒 Your payment information is encrypted and secure</p>
        </div>

        {/* Order Summary */}
        <div className='px-5 py-3 bg-gray-50 border-b border-gray-100'>
          <div className='flex justify-between text-sm text-gray-600'>
            <span>{car.brand} {car.model}</span>
            <span>{currency}{car.pricePerDay}/day</span>
          </div>
          <div className='flex justify-between text-sm text-gray-600 mt-1'>
            <span>Duration</span>
            <span>{days} day{days > 1 ? 's' : ''}</span>
          </div>
          <div className='flex justify-between font-bold text-gray-900 mt-2 pt-2 border-t border-gray-200'>
            <span>Total</span>
            <span className='text-primary'>{currency}{total}</span>
          </div>
        </div>

        {/* Card Form */}
        <form onSubmit={handlePay} className='p-5 space-y-4'>
          <div>
            <label className='block text-xs font-medium text-gray-600 mb-1'>Card Number</label>
            <input
              value={cardNumber}
              onChange={e => setCardNumber(formatCard(e.target.value))}
              placeholder='1234 5678 9012 3456'
              className='w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-mono'
              required
            />
          </div>
          <div>
            <label className='block text-xs font-medium text-gray-600 mb-1'>Cardholder Name</label>
            <input
              value={cardName}
              onChange={e => setCardName(e.target.value)}
              placeholder='John Doe'
              className='w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
              required
            />
          </div>
          <div className='flex gap-3'>
            <div className='flex-1'>
              <label className='block text-xs font-medium text-gray-600 mb-1'>Expiry Date</label>
              <input
                value={expiry}
                onChange={e => setExpiry(formatExpiry(e.target.value))}
                placeholder='MM/YY'
                className='w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-mono'
                required
              />
            </div>
            <div className='flex-1'>
              <label className='block text-xs font-medium text-gray-600 mb-1'>CVV</label>
              <input
                value={cvv}
                onChange={e => setCvv(e.target.value.replace(/\D/g,'').slice(0,4))}
                placeholder='•••'
                type='password'
                className='w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-mono'
                required
              />
            </div>
          </div>
          <button
            type='submit'
            disabled={loading}
            className='w-full bg-primary hover:bg-blue-700 disabled:opacity-70 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2'
          >
            {loading ? (
              <>
                <svg className='animate-spin w-4 h-4' fill='none' viewBox='0 0 24 24'>
                  <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'/>
                  <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z'/>
                </svg>
                Processing...
              </>
            ) : `Pay ${currency}${total} & Confirm Booking`}
          </button>
        </form>
      </div>
    </div>
  )
}

const CarDetails = () => {
  const { id } = useParams()
  const { cars, axios, pickupDate, setPickupDate, returnDate, setReturnDate, token, setShowLogin } = useAppContext()
  const navigate = useNavigate()
  const [car, setCar] = useState(null)
  const currency = import.meta.env.VITE_CURRENCY

  // Reviews state
  const [reviews, setReviews] = useState([])
  const [avgRating, setAvgRating] = useState(0)
  const [totalReviews, setTotalReviews] = useState(0)
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewComment, setReviewComment] = useState('')
  const [submittingReview, setSubmittingReview] = useState(false)

  // Payment modal state
  const [showPayment, setShowPayment] = useState(false)

  // Fetch car from context or backend
  useEffect(() => {
    const existingCar = cars.find(car => car._id === id)
    if (existingCar) {
      setCar(existingCar)
    } else {
      axios.get(`/api/cars/${id}`)
        .then(({ data }) => setCar(data.car))
        .catch(err => toast.error('Failed to load car'))
    }
  }, [cars, id])

  // Fetch reviews
  const fetchReviews = async () => {
    try {
      const { data } = await axios.get(`/api/user/cars/${id}/reviews`)
      if(data.success) {
        setReviews(data.reviews)
        setAvgRating(data.avgRating)
        setTotalReviews(data.total)
      }
    } catch(err) {}
  }

  useEffect(() => {
    if(id) fetchReviews()
  }, [id])

  const handleBookNow = (e) => {
    e.preventDefault()
    if(!token) { setShowLogin(true); return }
    if(!pickupDate || !returnDate) { toast.error('Please select pickup and return dates'); return }
    if(new Date(returnDate) <= new Date(pickupDate)) { toast.error('Return date must be after pickup date'); return }
    setShowPayment(true)
  }

  const handleConfirmBooking = async () => {
    setShowPayment(false)
    try {
      const { data } = await axios.post('/api/bookings/create', { car: id, pickupDate, returnDate })
      if (data.success) {
        toast.success('Booking confirmed! 🎉')
        navigate('/')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    if(!token) { setShowLogin(true); return }
    if(reviewRating === 0) { toast.error('Please select a star rating'); return }
    setSubmittingReview(true)
    try {
      const { data } = await axios.post(`/api/user/cars/${id}/reviews`, { rating: reviewRating, comment: reviewComment })
      if(data.success) {
        toast.success('Review submitted!')
        setReviewRating(0)
        setReviewComment('')
        fetchReviews()
      } else {
        toast.error(data.message)
      }
    } catch(error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setSubmittingReview(false)
    }
  }

  if (!car) return <Loader />

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16 pb-20'>
      {showPayment && (
        <PaymentModal
          car={car}
          pickupDate={pickupDate}
          returnDate={returnDate}
          currency={currency}
          onClose={() => setShowPayment(false)}
          onConfirm={handleConfirmBooking}
        />
      )}

      <button onClick={()=>navigate(-1)} className='flex items-center gap-2 mb-6 text-gray-500 cursor-pointer'>
        <img src={assets.arrow_icon} alt="" className='rotate-180 opacity-65'/>
        Back to all cars
      </button>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12'>
        {/* Left: car image & details */}
        <div className='lg:col-span-2'>
          <img src={car.image} alt='' className='w-full h-auto md:max-h-100 object-cover rounded-xl md-6 shadow-md'/>
          <div className='space-y-6 mt-6'>
            <div>
              <h1 className='text-3xl font-bold'>{car.brand} {car.model}</h1>
              <div className='flex items-center gap-3 mt-1'>
                <p className='text-gray-500'>{car.category} · {car.year}</p>
                {totalReviews > 0 && (
                  <div className='flex items-center gap-1.5'>
                    <StarRating rating={Math.round(avgRating)} />
                    <span className='text-sm text-gray-500'>{avgRating} ({totalReviews} review{totalReviews !== 1 ? 's' : ''})</span>
                  </div>
                )}
              </div>
            </div>
            <hr className='border-borderColor'/>

            {/* Features grid */}
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
              {[
                {icon: assets.users_icon, text: `${car.seating_capacity} Seats`},
                {icon: assets.fuel_icon, text: car.fuel_type},
                {icon: assets.car_icon, text: car.transmission},
                {icon: assets.location_icon, text: car.location},
              ].map(({icon, text}) => (
                <div key={text} className='flex flex-col items-center bg-light p-4 rounded-lg'>
                  <img src={icon} alt='' className='h-5 mb-2' />
                  {text}
                </div>
              ))}
            </div>

            {/* Description & Features */}
            <div>
              <h2 className='text-xl font-medium mb-3'>Features</h2>
              <ul className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                {['360 Camera', 'Bluetooth', 'GPS', 'Heated Seats', 'Rear View Mirror'].map(item => (
                  <li key={item} className='flex items-center text-gray-500'>
                    <img src={assets.check_icon} className='h-4 mr-2' alt="" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className='text-xl font-medium mb-3'>Description</h2>
              <p className='text-gray-500'>{car.description}</p>
            </div>

            {/* ---- Reviews Section ---- */}
            <hr className='border-borderColor'/>
            <div>
              <h2 className='text-xl font-medium mb-4'>
                Customer Reviews
                {totalReviews > 0 && <span className='ml-2 text-sm font-normal text-gray-400'>({totalReviews})</span>}
              </h2>

              {/* Average Rating Banner */}
              {totalReviews > 0 && (
                <div className='flex items-center gap-4 p-4 bg-amber-50 rounded-xl mb-6 border border-amber-100'>
                  <div className='text-center'>
                    <p className='text-4xl font-bold text-amber-500'>{avgRating}</p>
                    <StarRating rating={Math.round(avgRating)} />
                    <p className='text-xs text-gray-500 mt-1'>{totalReviews} reviews</p>
                  </div>
                </div>
              )}

              {/* Existing Reviews */}
              {reviews.length > 0 ? (
                <div className='space-y-4 mb-6'>
                  {reviews.map((review) => (
                    <div key={review._id} className='border border-gray-100 rounded-xl p-4 shadow-sm'>
                      <div className='flex items-center gap-3 mb-2'>
                        <div className='w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm'>
                          {review.user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className='font-medium text-sm'>{review.user?.name}</p>
                          <p className='text-xs text-gray-400'>{new Date(review.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className='ml-auto'>
                          <StarRating rating={review.rating} />
                        </div>
                      </div>
                      <p className='text-gray-600 text-sm'>{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className='text-gray-400 text-sm mb-6'>No reviews yet. Be the first to review this car!</p>
              )}

              {/* Submit Review Form */}
              <div className='bg-gray-50 rounded-xl p-5 border border-gray-100'>
                <h3 className='font-medium mb-3'>Leave a Review</h3>
                <form onSubmit={handleSubmitReview} className='space-y-3'>
                  <div>
                    <label className='text-xs text-gray-500 mb-1 block'>Your Rating</label>
                    <StarRating rating={reviewRating} onRate={setReviewRating} interactive={true} />
                  </div>
                  <textarea
                    value={reviewComment}
                    onChange={e => setReviewComment(e.target.value)}
                    placeholder='Share your experience with this car...'
                    rows={3}
                    className='w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none transition-all'
                    required
                  />
                  <button
                    type='submit'
                    disabled={submittingReview}
                    className='bg-primary hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-medium transition-all'
                  >
                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Right: booking */}
        <form onSubmit={handleBookNow} className='shadow-lg h-max sticky top-18 rounded-xl p-6 space-y-6 text-gray-500'>
          <p className='flex items-center justify-between text-2xl text-gray-800 font-semibold'>
            {currency}{car.pricePerDay}<span className='text-base text-gray-400 font-normal'>/day</span>
          </p>
          {totalReviews > 0 && (
            <div className='flex items-center gap-1.5 -mt-4'>
              <StarRating rating={Math.round(avgRating)} />
              <span className='text-xs text-gray-500'>{avgRating} · {totalReviews} reviews</span>
            </div>
          )}
          <hr className='border-borderColor' />
          <div className='flex flex-col gap-2'>
            <label htmlFor='pickup-date'>Pickup Date</label>
            <input
              id='pickup-date'
              type='date'
              className='border border-borderColor px-3 py-2 rounded-lg'
              required
              min={new Date().toISOString().split('T')[0]}
              value={pickupDate}
              onChange={e => setPickupDate(e.target.value)}
            />
          </div>
          <div className='flex flex-col gap-2'>
            <label htmlFor='return-date'>Return Date</label>
            <input
              id='return-date'
              type='date'
              className='border border-borderColor px-3 py-2 rounded-lg'
              required
              value={returnDate}
              onChange={e => setReturnDate(e.target.value)}
            />
          </div>
          {pickupDate && returnDate && new Date(returnDate) > new Date(pickupDate) && (
            <div className='bg-primary/5 rounded-lg p-3 text-sm'>
              <div className='flex justify-between text-gray-600'>
                <span>Duration</span>
                <span>{Math.ceil((new Date(returnDate) - new Date(pickupDate)) / (1000*60*60*24))} days</span>
              </div>
              <div className='flex justify-between font-semibold text-gray-800 mt-1'>
                <span>Total</span>
                <span className='text-primary'>{currency}{car.pricePerDay * Math.ceil((new Date(returnDate) - new Date(pickupDate)) / (1000*60*60*24))}</span>
              </div>
            </div>
          )}
          <button className='w-full bg-primary hover:bg-primary-dull transition-all py-3 font-medium text-white rounded-xl cursor-pointer'>
            Book Now
          </button>
          <p className='text-center text-sm'>🔒 Secure & encrypted payment</p>
        </form>
      </div>
    </div>
  )
}

export default CarDetails
