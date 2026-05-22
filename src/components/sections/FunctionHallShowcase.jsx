import { Link } from 'react-router-dom'

import {
  FaSnowflake,
  FaWifi,
  FaVolumeUp,
  FaCheck,
  FaArrowRight,
} from 'react-icons/fa'

import {
  MdOutlineMeetingRoom,
  MdPower,
  MdSecurity,
  MdElevator,
} from 'react-icons/md'

import { GiKnifeFork } from 'react-icons/gi'

const amenities = [

  {
    icon: FaSnowflake,
    label: 'Central A/C',
  },

  {
    icon: MdOutlineMeetingRoom,
    label: 'LED Stage',
  },

  {
    icon: FaVolumeUp,
    label: 'Pro Audio',
  },

  {
    icon: MdPower,
    label: 'Backup Power',
  },

  {
    icon: FaWifi,
    label: 'Wi-Fi',
  },

  {
    icon: MdSecurity,
    label: 'CCTV',
  },

  {
    icon: MdElevator,
    label: 'Lift Access',
  },

  {
    icon: GiKnifeFork,
    label: 'Catering Kitchen',
  },

]

function FunctionHallShowcase() {
  return (
    <section className=' bg-[#f8f1e8] py-16 sm:py-20 lg:py-28 overflow-hidden'>

  <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10'>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center'>
      {/* LEFT IMAGES */}

      
        <div className='grid grid-cols-2 gap-3 sm:gap-4 h-[300px] sm:h-[450px] md:h-[500px] lg:h-[600px]'>
        {/* BIG IMAGE */}

        <img
          src='https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900'
          alt='Function hall'
          className='col-span-1 row-span-2 w-full h-full object-cover rounded-[22px] sm:rounded-[30px] shadow-xl'
        />

        {/* TOP SMALL */}

        <img
          src='https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600'
          alt='Wedding'
          className='w-full h-full object-cover rounded-[22px] sm:rounded-[30px] shadow-lg'
        />

        {/* BOTTOM SMALL */}

        <img
          src='https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600'
          alt='Celebration'
          className='w-full h-full object-cover rounded-[22px] sm:rounded-[30px] shadow-lg'
        />

      </div>

      {/* RIGHT CONTENT */}

      <div>

        {/* SMALL TAG */}

        <p className='uppercase tracking-[4px] text-[#9c540c] text-[12px] sm:text-sm mb-4'>
          Function Hall
        </p>

        {/* HEADING */}

        <h2 className='font-serif text-[32px] sm:text-[40px] lg:text-[50px] leading-[1.1] text-[#1d1713]'>
          MCHS LTD Function Hall
        </h2>

        {/* SUB TEXT */}

        <p className='mt-5 text-[#5f5348] text-base sm:text-lg leading-8 max-w-2xl'>

          8,500 sq.ft · capacity 750 · in-house catering &
          decoration.

        </p>

        {/* AMENITIES */}

        <div className='mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4'>

          {

            amenities.map((item, index) => {

              const Icon = item.icon

              return (

                <div
                  key={index}
                  className='flex items-center gap-3'
                >

                  {/* ROUND ICON */}

                  {/* <div className='w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-b from-[#dca42f] to-[#b87b00] flex items-center justify-center shadow-md shrink-0 relative'>

                    <FaCheck className='text-black text-[11px] absolute top-[6px] right-[6px]' />

                    <span className='text-black text-sm sm:text-base'>
                      {Icon ? <Icon /> : null}
                    </span>

                  </div> */}
                  <div className='w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#eebf02] to-gold flex items-center justify-center shadow-md shrink-0'>
                    <FaCheck className='text-black text-[13px]' />
                  </div>

                  {/* LABEL */}

                  <p className='text-[#2f241d] text-sm sm:text-base font-medium'>

                    {item.label}

                  </p>

                </div>

              )

            })

          }

        </div>

        {/* PRICE + BUTTON BOX */}

        <div className='mt-10 bg-[#fffaf5] border border-[#eadbc8] rounded-[26px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 shadow-md'>

          {/* LEFT */}

          <div>

            <p className='text-[#7b6b5c] text-sm'>
              Starting at
            </p>

            <h3 className='text-[#1d1713] text-3xl sm:text-4xl font-semibold mt-1'>
              ₹85,000
            </h3>

            <p className='text-[#9b7b54] text-sm mt-1'>
              Advance ₹25,000
            </p>

          </div>

          {/* BUTTON */}

          <Link
            to='/functionhall'
            className='inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#f0cf15] to-gold text-white font-semibold px-3 py-2 rounded-full hover:scale-105 transition duration-300 shadow-lg'
          >

            Explore & Book

            <FaArrowRight />

          </Link>

        </div>

      </div>

    </div>

  </div>

</section>
  )
}

export default FunctionHallShowcase


