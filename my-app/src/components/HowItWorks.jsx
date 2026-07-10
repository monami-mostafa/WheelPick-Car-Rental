import React, { useState } from 'react'

const stats = [
  { value: '500+', label: 'Cars Available', icon: '🚗' },
  { value: '12K+', label: 'Happy Customers', icon: '😊' },
  { value: '50+', label: 'Cities Covered', icon: '📍' },
  { value: '4.9★', label: 'Average Rating', icon: '⭐' },
]

const steps = [
  {
    step: '01',
    title: 'Choose Your Car',
    desc: 'Browse our wide selection of vehicles — from economy to luxury — and pick the one that fits your needs.',
    icon: (
      <svg className='w-8 h-8' fill='none' stroke='currentColor' strokeWidth='1.5' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z' />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Pick Dates & Location',
    desc: 'Select your pickup location, date, and return date. We offer flexible scheduling for your convenience.',
    icon: (
      <svg className='w-8 h-8' fill='none' stroke='currentColor' strokeWidth='1.5' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5' />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Secure Payment',
    desc: 'Complete your booking securely with our encrypted payment gateway. Multiple payment methods accepted.',
    icon: (
      <svg className='w-8 h-8' fill='none' stroke='currentColor' strokeWidth='1.5' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z' />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Drive & Enjoy',
    desc: 'Pick up your car and hit the road! Enjoy your journey with full roadside support from our team.',
    icon: (
      <svg className='w-8 h-8' fill='none' stroke='currentColor' strokeWidth='1.5' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12' />
      </svg>
    ),
  },
]

const HowItWorks = () => {
  return (
    <section className='py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-white'>
      {/* Stats Bar */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mb-24'>
        {stats.map((stat, i) => (
          <div key={i} className='flex flex-col items-center text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:shadow-md transition-shadow'>
            <span className='text-3xl mb-2'>{stat.icon}</span>
            <p className='text-3xl font-bold text-primary'>{stat.value}</p>
            <p className='text-sm text-gray-500 mt-1'>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className='text-center mb-14'>
        <p className='text-primary font-semibold text-sm uppercase tracking-widest mb-2'>Simple Process</p>
        <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>How It Works</h2>
        <p className='text-gray-500 mt-3 max-w-xl mx-auto'>Renting a car with WheelPick is quick and effortless. Just four easy steps and you're on the road.</p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative'>
        {/* Connector line (desktop only) */}
        <div className='hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-primary to-blue-200 z-0' />
        
        {steps.map((step, i) => (
          <div key={i} className='relative z-10 flex flex-col items-center text-center group'>
            <div className='w-20 h-20 rounded-2xl bg-white border-2 border-primary/20 flex items-center justify-center text-primary shadow-lg group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 mb-4'>
              {step.icon}
            </div>
            <span className='text-xs font-bold text-primary/40 tracking-widest'>{step.step}</span>
            <h3 className='text-base font-semibold text-gray-800 mt-1 mb-2'>{step.title}</h3>
            <p className='text-sm text-gray-500 leading-relaxed'>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks
