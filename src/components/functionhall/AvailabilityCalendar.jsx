import { useMemo, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function AvailabilityCalendar({
  selectedDate,
  setSelectedDate,
}) {
  const [viewDate, setViewDate] = useState(new Date(2026, 4, 1))
  // const [selectedDate, setSelectedDate] = useState(null)

  const handleDateClick = (day) => {
  if (!day) return

  // booked dates click avvakudadhu
  if (bookedDays.includes(day)) return

  const clickedDate =
  `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

setSelectedDate(clickedDate)
}

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()

  const bookedDays = useMemo(() => {
    if (year === 2026 && month === 4) return [18, 19, 29, 30]
    return []
  }, [year, month])

  // const selectedDays = useMemo(() => {
  //   if (year === 2026 && month === 4) return [20, 21, 22, 23]
  //   return []
  // }, [year, month])

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayOfWeek = new Date(year, month, 1).getDay()

  const calendarCells = useMemo(() => {
    const cells = []
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null)
    for (let day = 1; day <= daysInMonth; day++) cells.push(day)
    return cells
  }, [firstDayOfWeek, daysInMonth])

  const goPrev = () => setViewDate(new Date(year, month - 1, 1))
  const goNext = () => setViewDate(new Date(year, month + 1, 1))

  // const getDayClass = (day) => {
  //   if (!day) return ''
  //   if (bookedDays.includes(day))
  //     return 'bg-[#f3d4d6] text-[#8b3a42] font-medium'
  //   if (selectedDays.includes(day))
  //     return 'bg-[#faf3e8] text-brown font-semibold ring-2 ring-[#e6cda8] shadow-sm'
  //   return 'text-muted hover:bg-[#faf6f0]'
  // }
    const getDayClass = (day) => {
  if (!day) return ''

  // BOOKED DAYS
  if (bookedDays.includes(day)) {
    return 'bg-[#f3d4d6] text-[#8b3a42] font-medium cursor-not-allowed'
  }

  // FORMAT CURRENT CELL DATE
  const formattedDay =
    `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

  // SELECTED DATE
  if (selectedDate === formattedDay) {
    return 'bg-gradient-to-b from-[#dca42f] to-[#c98b00] text-white font-semibold shadow-md scale-105'
  }

  // NORMAL AVAILABLE DAYS
  return 'text-muted hover:bg-[#faf6f0] cursor-pointer'
}

  return (
    <section className='bg-card rounded-[32px] border border-border p-8 sm:p-10 shadow-sm'>
      <h2 className='font-serif text-3xl sm:text-4xl text-brown font-medium mb-8'>
        Availability
      </h2>

      <div className='flex items-center justify-between mb-6'>
        <button
          type='button'
          onClick={goPrev}
          aria-label='Previous month'
          className='w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted hover:bg-card transition'
        >
          <FaChevronLeft className='text-sm' />
        </button>

        <p className='font-serif text-xl sm:text-2xl text-brown'>
          {MONTH_NAMES[month]} {year}
        </p>

        <button
          type='button'
          onClick={goNext}
          aria-label='Next month'
          className='w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted hover:bg-card transition'
        >
          <FaChevronRight className='text-sm' />
        </button>
      </div>

      <div className='grid grid-cols-7 gap-1 sm:gap-2 mb-2'>
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className='text-center text-xs sm:text-sm text-[#9b8b7d] font-medium py-2'
          >
            {d}
          </div>
        ))}
      </div>

      <div className='grid grid-cols-7 gap-1 sm:gap-2'>
        {calendarCells.map((day, index) => (
          <div
            key={index}
            onClick={() => handleDateClick(day)}
            className={`aspect-square flex items-center justify-center text-sm sm:text-base rounded-xl transition duration-200 ${
              day ? getDayClass(day) : ''
            }`}
          >
             {day ?? ''}
           </div>
          // <div
          //   key={index}
          //   className={`aspect-square flex items-center justify-center text-sm sm:text-base rounded-xl transition ${
          //     day ? getDayClass(day) : ''
          //   }`}
          // >
          //   {day ?? ''}
          // </div>
        ))}
      </div>
        {selectedDate && (
  <div className='mt-6 mb-2 text-sm sm:text-base text-brown font-medium'>
    Selected Date:
    <span className='ml-2 text-[#b54848] font-semibold'>
      {selectedDate} {MONTH_NAMES[month]} {year}
    </span>
  </div>
)}
      <div className='mt-8 flex flex-wrap gap-6 justify-center sm:justify-start text-sm text-muted'>
        <span className='flex items-center gap-2'>
          <span className='w-3 h-3 rounded-full bg-gradient-to-b from-[#dca42f] to-goldDark' />
          Selected
        </span>
        <span className='flex items-center gap-2'>
          <span className='w-3 h-3 rounded-full bg-[#f3d4d6]' />
          Booked
        </span>
        <span className='flex items-center gap-2'>
          <span className='w-3 h-3 rounded-full bg-white border border-border' />
          Available
        </span>
      </div>
    </section>
  )
}

export default AvailabilityCalendar
