import {
  FaRulerCombined,
  FaUsers,
  FaParking,
  FaUtensils,
  FaDoorOpen,
  FaPaintBrush,
  FaCheck,
} from 'react-icons/fa'

import AvailabilityCalendar from './AvailabilityCalendar'

const features = [
  {
    icon: FaRulerCombined,
    label: 'Area',
    value: '8,500 sq.ft',
  },
  {
    icon: FaUsers,
    label: 'Capacity',
    value: '750 guests',
  },
  {
    icon: FaParking,
    label: 'Parking',
    value: '120 cars + 200 bikes',
  },
  {
    icon: FaUtensils,
    label: 'Dining',
    value: 'Air-conditioned, seats 350 at a time',
  },
  {
    icon: FaDoorOpen,
    label: 'Rooms',
    value: '6 dressing rooms, 2 VIP suites',
  },
  {
    icon: FaPaintBrush,
    label: 'Decoration',
    value: 'In-house decoration team available',
  },
]

const amenities = [
  'Central A/C',
  'Pro Audio',
  'Wi-Fi',
  'Lift Access',
  'LED Stage',
  'Backup Power',
  'CCTV',
  'Catering Kitchen',
]

function FunctionHallDetails({
  selectedDate,
  setSelectedDate,
}) {
  return (
    <div className='space-y-7 pb-2'>
      <div className='grid sm:grid-cols-2 gap-4'>
        {features.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={index}
              className='flex items-start gap-3 bg-card border border-border rounded-[20px] p-5'
            >
              <div className='min-w-[48px] h-[48px] rounded-full bg-[#f3d4d6]/60 flex items-center justify-center text-[#b54848] text-lg shrink-0'>
                {Icon ? <Icon aria-hidden /> : null}
              </div>
              <div>
                <p className='uppercase tracking-[3px] text-[#b54848] text-xs font-semibold'>
                  {item.label}
                </p>
                <p className='mt-2 text-brown font-semibold text-base sm:text-lg leading-snug'>
                  {item.value}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      <div className='bg-card border border-border rounded-[32px] p-8 sm:p-10 shadow-sm'>
        <h2 className='font-serif text-3xl sm:text-4xl text-brown font-medium mb-8'>
          Amenities
        </h2>
        <ul className='grid sm:grid-cols-2 gap-x-8 gap-y-4'>
          {amenities.map((name, index) => (
            <li
              key={index}
              className='flex items-center gap-3 text-muted text-base sm:text-lg'
            >
              <span className='w-6 h-6 rounded-full bg-[#f3d4d6] flex items-center justify-center text-[#b54848] text-xs shrink-0'>
                <FaCheck />
              </span>
              {name}
            </li>
          ))}
        </ul>
      </div>

      {/* <AvailabilityCalendar /> */}
      <AvailabilityCalendar
  selectedDate={selectedDate}
  setSelectedDate={setSelectedDate}
/>
    </div>
  )
}

export default FunctionHallDetails
