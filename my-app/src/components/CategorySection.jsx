import React from 'react'
import { useNavigate } from 'react-router-dom'

const categories = [
  { name: 'SUV', emoji: '🚙', desc: 'Spacious & powerful', color: 'from-orange-400 to-amber-500' },
  { name: 'Sedan', emoji: '🚗', desc: 'Smooth & elegant', color: 'from-blue-400 to-blue-600' },
  { name: 'Convertible', emoji: '🏎️', desc: 'Open-top freedom', color: 'from-pink-400 to-rose-500' },
  { name: 'Hatchback', emoji: '🚘', desc: 'City-friendly compact', color: 'from-green-400 to-emerald-500' },
  { name: 'Van', emoji: '🚐', desc: 'Group travel made easy', color: 'from-purple-400 to-violet-600' },
  { name: 'Truck', emoji: '🛻', desc: 'Heavy-duty hauler', color: 'from-gray-500 to-gray-700' },
]

const CategorySection = () => {
  const navigate = useNavigate()

  return (
    <section className='py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-gray-50'>
      <div className='text-center mb-14'>
        <p className='text-primary font-semibold text-sm uppercase tracking-widest mb-2'>Browse by Type</p>
        <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Explore by Category</h2>
        <p className='text-gray-500 mt-3 max-w-lg mx-auto'>From rugged SUVs to sleek sedans, find the perfect type of car for every journey.</p>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4'>
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => { navigate(`/cars`); scrollTo(0, 0) }}
            className='group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer'
          >
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
              {cat.emoji}
            </div>
            <div className='text-center'>
              <p className='font-semibold text-gray-800 text-sm'>{cat.name}</p>
              <p className='text-xs text-gray-400 mt-0.5'>{cat.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

export default CategorySection
