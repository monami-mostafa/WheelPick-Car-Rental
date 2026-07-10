import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../components/owner/Title'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

// Simple inline bar chart component (no external deps)
const BarChart = ({ data, color = '#3b82f6' }) => {
  const max = Math.max(...data.map(d => d.value), 1)
  return (
    <div className='flex items-end gap-2 h-28 w-full mt-4'>
      {data.map((item, i) => (
        <div key={i} className='flex flex-col items-center flex-1 gap-1'>
          <span className='text-[9px] text-gray-400 font-medium'>{item.value > 0 ? item.value : ''}</span>
          <div
            className='w-full rounded-t-md transition-all duration-700'
            style={{
              height: `${Math.max((item.value / max) * 100, item.value > 0 ? 10 : 2)}%`,
              backgroundColor: color,
              opacity: 0.8
            }}
          />
          <span className='text-[9px] text-gray-400 truncate w-full text-center'>{item.label}</span>
        </div>
      ))}
    </div>
  )
}

const StatusBadge = ({ status }) => {
  const colors = {
    confirmed: 'bg-green-100 text-green-700',
    pending: 'bg-amber-100 text-amber-700',
    cancelled: 'bg-red-100 text-red-700',
    completed: 'bg-blue-100 text-blue-700',
  }
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[status?.toLowerCase()] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  )
}

const Dashboard = () => {
  const { axios, isOwner, currency } = useAppContext()

  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  })

  const fetchDashboardData = async () => {
    try {
      const { data } = await axios.get('/api/owner/dashboard')
      if (data.success) {
        setData(data.dashboardData)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (isOwner) {
      fetchDashboardData()
    }
  }, [isOwner])

  // Analytics cards
  const dashboardCards = [
    {
      title: 'Total Fleet',
      value: data.totalCars,
      icon: assets.carIconColored,
      color: 'from-blue-500 to-blue-600',
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
    },
    {
      title: 'Total Bookings',
      value: data.totalBookings,
      icon: assets.listIconColored,
      color: 'from-violet-500 to-violet-600',
      bg: 'bg-violet-50',
      iconBg: 'bg-violet-100',
    },
    {
      title: 'Pending',
      value: data.pendingBookings,
      icon: assets.cautionIconColored,
      color: 'from-amber-400 to-amber-500',
      bg: 'bg-amber-50',
      iconBg: 'bg-amber-100',
    },
    {
      title: 'Confirmed',
      value: data.completedBookings,
      icon: assets.listIconColored,
      color: 'from-emerald-500 to-emerald-600',
      bg: 'bg-emerald-50',
      iconBg: 'bg-emerald-100',
    },
  ]

  // Build last-7-day booking trend from recentBookings
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const label = d.toLocaleDateString('en', { weekday: 'short' })
    const dateStr = d.toISOString().split('T')[0]
    const value = data.recentBookings.filter(b => b.createdAt?.startsWith(dateStr)).length
    return { label, value }
  })

  // Revenue chart — distribute monthly revenue across days of week proportionally
  const revenueChart = last7Days.map(d => ({
    label: d.label,
    value: d.value * (data.monthlyRevenue / Math.max(data.totalBookings, 1)) || 0
  }))

  return (
    <div className='px-4 pt-10 md:px-10 flex-1 pb-10'>
      <Title title="Owner Dashboard" subTitle="Monitor your fleet performance, bookings, and revenue at a glance" />

      {/* Stats Cards */}
      <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8'>
        {dashboardCards.map((card, index) => (
          <div key={index} className={`${card.bg} rounded-xl p-5 border border-white shadow-sm hover:shadow-md transition-shadow`}>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-xs font-medium text-gray-500 uppercase tracking-wide'>{card.title}</p>
                <p className='text-3xl font-bold text-gray-800 mt-1'>{card.value}</p>
              </div>
              <div className={`${card.iconBg} w-12 h-12 rounded-xl flex items-center justify-center`}>
                <img src={card.icon} alt='' className='h-5 w-5' />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='flex flex-wrap items-start gap-6 w-full'>
        {/* Recent Bookings */}
        <div className='flex-1 min-w-[300px] p-5 border border-borderColor rounded-xl bg-white shadow-sm'>
          <div className='flex items-center justify-between mb-4'>
            <div>
              <h2 className='text-base font-semibold'>Recent Bookings</h2>
              <p className='text-xs text-gray-400'>Latest customer activity</p>
            </div>
          </div>
          {data.recentBookings.length === 0 ? (
            <p className='text-sm text-gray-400 text-center py-6'>No bookings yet</p>
          ) : (
            <div className='space-y-3'>
              {data.recentBookings.map((booking, index) => (
                <div key={index} className='flex items-center justify-between py-2 border-b border-gray-50 last:border-0'>
                  <div className='flex items-center gap-3'>
                    <div className='hidden sm:flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 flex-shrink-0'>
                      <img src={assets.listIconColored} alt='' className='h-4 w-4' />
                    </div>
                    <div>
                      <p className='text-sm font-medium'>{booking.car.brand} {booking.car.model}</p>
                      <p className='text-xs text-gray-400'>{booking.createdAt?.split('T')[0]}</p>
                    </div>
                  </div>
                  <div className='flex items-center gap-2 text-right'>
                    <div>
                      <p className='text-sm font-semibold text-gray-800'>{currency}{booking.price}</p>
                      <StatusBadge status={booking.status} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Analytics Panel */}
        <div className='flex flex-col gap-4 min-w-[260px]'>
          {/* Monthly Revenue Card */}
          <div className='p-5 border border-borderColor rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-sm'>
            <p className='text-xs font-medium text-white/70 uppercase tracking-wide'>Monthly Revenue</p>
            <p className='text-4xl font-bold mt-1'>{currency}{data.monthlyRevenue.toLocaleString()}</p>
            <p className='text-xs text-white/60 mt-1'>Current month earnings</p>
          </div>

          {/* Booking Trend Chart */}
          <div className='p-5 border border-borderColor rounded-xl bg-white shadow-sm'>
            <h2 className='text-sm font-semibold text-gray-700'>Bookings (Last 7 Days)</h2>
            <BarChart data={last7Days} color='#3b82f6' />
          </div>

          {/* Revenue Trend Chart */}
          <div className='p-5 border border-borderColor rounded-xl bg-white shadow-sm'>
            <h2 className='text-sm font-semibold text-gray-700'>Revenue Trend (7 Days)</h2>
            <BarChart data={revenueChart.map(d => ({ ...d, value: Math.round(d.value) }))} color='#10b981' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
