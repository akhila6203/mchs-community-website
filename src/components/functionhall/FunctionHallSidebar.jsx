import { FaCheck, FaCalendarAlt } from 'react-icons/fa'

const quickFacts = [
  '8,500 sq.ft hall',
  '750 guest capacity',
  '120 car parking',
  'In-house catering kitchen',
]

const highlights = [
  'Central A/C & LED stage',
  '6 dressing rooms',
  'Pro audio & backup power',
  'Decoration team on request',
]

function FunctionHallSidebar() {
  return (
    <>
      <div className='bg-card border border-border rounded-[28px] p-6 shadow-sm'>
        <h2 className='font-serif text-2xl text-brown font-medium mb-4'>
          Quick facts
        </h2>
        <ul className='space-y-3'>
          {quickFacts.map((item) => (
            <li
              key={item}
              className='flex items-center gap-2.5 text-muted text-sm sm:text-base'
            >
              <span className='w-5 h-5 rounded-full bg-[#f3d4d6] flex items-center justify-center text-[#b54848] text-[10px] shrink-0'>
                <FaCheck />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className='bg-[#f5ebe0] border border-border rounded-[28px] p-6 shadow-sm'>
        <h2 className='font-serif text-2xl text-brown font-medium mb-4'>
          Highlights
        </h2>
        <ul className='space-y-3'>
          {highlights.map((item) => (
            <li
              key={item}
              className='flex items-center gap-2.5 text-muted text-sm sm:text-base'
            >
              <span className='w-5 h-5 rounded-full bg-[#f3d4d6] flex items-center justify-center text-[#b54848] text-[10px] shrink-0'>
                <FaCheck />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className='bg-card border border-border rounded-[28px] p-6 shadow-sm'>
        <div className='flex items-center gap-3 text-[#b54848] mb-3'>
          <FaCalendarAlt />
          <p className='text-sm font-semibold uppercase tracking-wider'>
            Booking
          </p>
        </div>
        <p className='text-muted text-sm leading-relaxed mb-5'>
          Check availability on the left, then send a request. Our committee
          responds within 2–3 working days.
        </p>
        <a
          href='mailto:events@mchsltd.org'
          className='block w-full text-center bg-gradient-to-r from-[#dca42f] to-goldDark text-brown font-semibold py-3.5 rounded-full shadow-lg hover:scale-[1.02] transition duration-300'
        >
          Request Booking
        </a>
      </div>
    </>
  )
}

export default FunctionHallSidebar
