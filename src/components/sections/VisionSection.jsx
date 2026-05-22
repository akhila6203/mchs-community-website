import ReactCountUp from 'react-countup'
import {
  FaUsers,
  FaLandmark,
  FaHeart,
  FaChartLine,
} from 'react-icons/fa'

const CountUp = ReactCountUp.default ?? ReactCountUp

function VisionSection() {

  const visionCards = [

  {
    icon: FaUsers,
    title: 'Unity',
    desc: 'One community, every voice heard.',
  },
  {
    icon: FaLandmark,
    title: 'Heritage',
    desc: 'Preserving tradition for generations.',
  },
  {
    icon: FaChartLine,
    title: 'Progress',
    desc: 'Modern facilities, transparent governance.',
  },

  {
    icon: FaHeart,
    title: 'Care',
    desc: 'Every member, every shop, every issue matters.',
  },

]

  return (

    <section className='bg-[#f8f1e8] py-16 lg:py-20 overflow-hidden'>

      <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10'>

        <div className='grid lg:grid-cols-2 gap-16 items-start'>

          {/* LEFT CONTENT */}

          <div>

            {/* SMALL TITLE */}

            <p className='uppercase tracking-[3px] text-[#b54848] text-[12px] mb-8'>
              Our Vision
            </p>

            {/* MAIN HEADING */}
            <h2 className='text-[30px] sm:text-[40px] lg:text-[52px] leading-[1.15] font-medium text-[#1f1712] max-w-[700px]'>
              A community that{' '}
              <span className='italic text-[#d18b00] font-normal'>
                remembers
              </span>
              , while it{' '}
              <span className='italic text-[#d18b00] font-normal'>
                moves forward.
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p className='mt-6 text-[#5e5145] text-lg sm:text-[18px] leading-8 max-w-2xl'>
              We honour our heritage with modern infrastructure,
              transparent governance, and a digital home for every
              member, shop and event.
            </p>

            {/* STATS */}

            <div className='grid grid-cols-2 gap-6 mt-8'>
              {/* CARD 1 */}
              <div className='bg-[#fcf8f3] rounded-[20px] border border-[#eadcc9] p-6 shadow-sm hover:-translate-y-1 transition duration-300'>
                <h3 className='text-[#cc8500] text-4xl font-light'>
                  <CountUp
                    end={1240}
                    duration={4}
                    separator=','
                  />
                  +
                </h3>
                <p className='mt-3 text-[#5e5145] text-base'>
                  Community Members
                </p>
              </div>

              {/* CARD 2 */}
              <div className='bg-[#fcf8f3] rounded-[20px] border border-[#eadcc9] p-6 shadow-sm hover:-translate-y-1 transition duration-300'>
                <h3 className='text-[#cc8500] text-4xl font-light'>
                  <CountUp
                    end={380}
                    duration={4}
                  />
                  +
                </h3>
                <p className='mt-3 text-[#5e5145] text-base'>
                  Functions Hosted
                </p>
              </div>

              {/* CARD 3 */}
              <div className='bg-[#fcf8f3] rounded-[20px] border border-[#eadcc9] p-6 shadow-sm hover:-translate-y-1 transition duration-300'>
                <h3 className='text-[#cc8500] text-4xl font-light'>
                  <CountUp
                    end={38}
                    duration={4}
                  />
                  /40
                </h3>
                <p className='mt-3 text-[#5e5145] text-base'>
                  Active Shops
                </p>
              </div>

              {/* CARD 4 */}
              <div className='bg-[#fcf8f3] rounded-[20px] border border-[#eadcc9] p-6 shadow-sm hover:-translate-y-1 transition duration-300'>
                <h3 className='text-[#cc8500] text-4xl font-light'>
                  <CountUp
                    end={96}
                    duration={4}
                  />
                  %
                </h3>
                <p className='mt-3 text-[#5e5145] text-base'>
                  Issues Resolved
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT TIMELINE */}
          <div className='relative'>
            {/* LINE */}
            <div className='absolute left-[28px] sm:left-[32px] top-10 bottom-10 w-[1px] bg-[#e6cda8]'></div>
            <div className='space-y-8'>
              {
                visionCards.map((item, index) => {
                  const Icon = item.icon
                  return (
                  <div
                    key={index}
                    className='flex items-start gap-6'
                  >
                    {/* ICON */}
                    <div className='relative z-10 min-w-[56px] h-[56px] sm:min-w-[65px] sm:h-[65px] rounded-full 
                       bg-gradient-to-r from-[#e0ce10] to-gold text-white
                      text-lg sm:text-2xl flex items-center justify-center shadow-lg'>
                      {Icon ? <Icon aria-hidden /> : null}
                    </div>

                    {/* CARD */}
                    <div className='bg-[#fcf8f3] border border-[#eadcc9] rounded-[24px] sm:rounded-[30px] p-5 sm:p-7 w-full hover:shadow-lg transition duration-300'>
                      <h3 className='text-2xl sm:text-2xl font-medium text-[#1f1712]'>
                        {item.title}
                      </h3>
                      <p className='mt-4 text-[#5e5145] text-base sm:text-lg leading-7'>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  )
                })

              }

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default VisionSection