import React from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Banner = () => {
  const { user, isOwner, setShowLogin, axios, setIsOwner, navigate } = useAppContext()

  const handleListCar = async () => {
    if (!user) {
      setShowLogin(true)
      return
    }
    if (isOwner) {
      navigate('/owner')
      return
    }
    try {
      const { data } = await axios.post('/api/owner/change-role')
      if (data.success) {
        setIsOwner(true)
        toast.success(data.message)
        navigate('/owner')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  return (
    <div className='flex flex-col md:flex-row md:items-start items-center justify-between px-8 min-md:pl-14 pt-10 bg-gradient-to-r from-[#0558FE] to- [#A9CFFF] max-w-6xl mx-3 md:mx-auto rounded-2xl overflow-hidden'>
      <div className='text-white'>
        <h2 className='text-3xl font-medium'>Do You Own a Car?</h2>
        <p className='mt-2'>Earn Some Cash effortlessly by listing it on WheelPick.</p>
        <p className='max-w-130 mt-2'>We take care of insurance, driver verification and secure payments so you can earn passive income, stress-free.</p>
        <button onClick={handleListCar} className='px-6 py-2 bg-white hover:bg-slate-100 transition-all text-primary font-medium rounded-lg text-sm mt-6 cursor-pointer'>
          {isOwner ? 'Go to Dashboard' : 'List Your Car'}
        </button>
      </div>

      <img src={assets.banner_car_image} alt="car" className='max-h-45 mt-10'/>
    </div>
  )
}

export default Banner
