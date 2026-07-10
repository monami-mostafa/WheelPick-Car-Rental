import React from 'react'

const perks = [
  {
    icon: (
      <svg className='w-7 h-7' fill='none' stroke='currentColor' strokeWidth='1.8' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z' />
      </svg>
    ),
    title: 'Fully Insured',
    desc: 'All our vehicles come with comprehensive insurance coverage so you drive with complete peace of mind.',
    color: 'bg-blue-50 text-blue-600 border-blue-100',
  },
  {
    icon: (
      <svg className='w-7 h-7' fill='none' stroke='currentColor' strokeWidth='1.8' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z' />
      </svg>
    ),
    title: 'Flexible Hours',
    desc: 'Pick up and drop off at times that suit you. We offer 24/7 availability at select locations.',
    color: 'bg-green-50 text-green-600 border-green-100',
  },
  {
    icon: (
      <svg className='w-7 h-7' fill='none' stroke='currentColor' strokeWidth='1.8' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z' />
      </svg>
    ),
    title: 'Verified Drivers',
    desc: 'Our driver verification process ensures only trusted individuals get behind the wheel of our vehicles.',
    color: 'bg-violet-50 text-violet-600 border-violet-100',
  },
  {
    icon: (
      <svg className='w-7 h-7' fill='none' stroke='currentColor' strokeWidth='1.8' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155' />
      </svg>
    ),
    title: '24/7 Support',
    desc: 'Our dedicated customer support team is available around the clock to assist you with anything you need.',
    color: 'bg-amber-50 text-amber-600 border-amber-100',
  },
  {
    icon: (
      <svg className='w-7 h-7' fill='none' stroke='currentColor' strokeWidth='1.8' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z' />
      </svg>
    ),
    title: 'Best Price Guarantee',
    desc: "Find a lower price elsewhere? We'll match it. We guarantee you'll always get the best deal with WheelPick.",
    color: 'bg-rose-50 text-rose-600 border-rose-100',
  },
  {
    icon: (
      <svg className='w-7 h-7' fill='none' stroke='currentColor' strokeWidth='1.8' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z' />
      </svg>
    ),
    title: 'Well-Maintained Fleet',
    desc: 'Every vehicle is regularly serviced, inspected, and sanitized before each rental to guarantee your safety.',
    color: 'bg-teal-50 text-teal-600 border-teal-100',
  },
]

const WhyChooseUs = () => {
  return (
    <section className='py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-white'>
      <div className='text-center mb-14'>
        <p className='text-primary font-semibold text-sm uppercase tracking-widest mb-2'>Our Advantages</p>
        <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Why Choose WheelPick?</h2>
        <p className='text-gray-500 mt-3 max-w-xl mx-auto'>We go beyond just renting cars — we deliver a premium, worry-free experience from booking to drop-off.</p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        {perks.map((perk, i) => (
          <div key={i} className='group p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300'>
            <div className={`w-14 h-14 rounded-xl border ${perk.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
              {perk.icon}
            </div>
            <h3 className='text-base font-semibold text-gray-900 mb-2'>{perk.title}</h3>
            <p className='text-sm text-gray-500 leading-relaxed'>{perk.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUs
