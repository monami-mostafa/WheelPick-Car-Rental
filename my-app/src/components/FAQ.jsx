import React, { useState } from 'react'

const faqs = [
  {
    q: 'What documents do I need to rent a car?',
    a: 'You will need a valid driving license, a government-issued ID (NID or Passport), and a credit or debit card for the security deposit.'
  },
  {
    q: 'Can I cancel or modify my booking?',
    a: 'Yes! You can cancel or modify your booking up to 24 hours before your scheduled pickup at no charge. Late cancellations may incur a small fee.'
  },
  {
    q: 'Is fuel included in the rental price?',
    a: 'No, fuel is not included. Cars are provided with a full tank and must be returned with a full tank, otherwise a refueling fee will apply.'
  },
  {
    q: 'What happens if I return the car late?',
    a: 'A late fee equivalent to the daily rate divided by 24 (hourly rate) will be charged for each additional hour beyond the agreed return time.'
  },
  {
    q: 'Is there a minimum rental age?',
    a: 'Yes, the minimum age to rent a car is 21 years old. Drivers under 25 may be subject to a young driver surcharge.'
  },
  {
    q: 'Can I add additional drivers?',
    a: 'Absolutely! Additional drivers can be added at the time of booking or pickup. Each additional driver must present a valid driving license.'
  },
]

const FAQ = () => {
  const [open, setOpen] = useState(null)

  return (
    <section className='py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-gray-50'>
      <div className='text-center mb-14'>
        <p className='text-primary font-semibold text-sm uppercase tracking-widest mb-2'>Got Questions?</p>
        <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Frequently Asked Questions</h2>
        <p className='text-gray-500 mt-3 max-w-xl mx-auto'>Everything you need to know about renting with WheelPick. Can't find the answer? Contact our support team.</p>
      </div>

      <div className='max-w-3xl mx-auto space-y-3'>
        {faqs.map((faq, i) => (
          <div
            key={i}
            className={`rounded-xl border transition-all duration-300 overflow-hidden ${open === i ? 'border-primary shadow-sm' : 'border-gray-200 bg-white'}`}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className='w-full flex items-center justify-between px-6 py-4 text-left'
            >
              <span className='font-medium text-gray-800 text-sm md:text-base'>{faq.q}</span>
              <span className={`ml-4 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${open === i ? 'bg-primary border-primary text-white rotate-45' : 'border-gray-300 text-gray-400'}`}>
                <svg className='w-3 h-3' fill='none' stroke='currentColor' strokeWidth='3' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' d='M12 4.5v15m7.5-7.5h-15' />
                </svg>
              </span>
            </button>
            {open === i && (
              <div className='px-6 pb-4'>
                <p className='text-sm text-gray-500 leading-relaxed'>{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default FAQ
