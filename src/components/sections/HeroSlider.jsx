import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { Link } from 'react-router-dom'

import {
  FaArrowLeft,
  FaArrowRight,
  FaRegCalendarCheck,
  FaUsers,
} from 'react-icons/fa'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'


const slides = [

  {
    image:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1974&auto=format&fit=crop',

    badge: 'MCHS LTD · Est. 1986',

    title: 'Where Tradition Meets Grandeur',

    description:
      'Premier function hall for weddings, ceremonies & community gatherings',
  },

  {
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',

    badge: 'MCHS LTD · Est. 1986',

    title: 'Built By The Community',

    description:
      'Run with care for every family, every shop, every voice',
  },

  {
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1974&auto=format&fit=crop',

    badge: 'MCHS LTD · Est. 1986',

    title: 'A Stage For Every Celebration',

    description:
      'Elegant interiors, world-class amenities, unforgettable moments',
  },

]

function HeroSlider() {

  return (

    <section className='w-full relative overflow-hidden'>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={{
          nextEl: '.custom-next',
          prevEl: '.custom-prev',
        }}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        speed={1200}
        loop={true}
        className='heroSwiper'
      >

        {

          slides.map((slide, index) => (

            <SwiperSlide key={index}>

              <div
              className='relative h-[65vh] sm:h-[60vh] lg:h-[78vh] bg-cover bg-center flex items-center'
                
                style={{
                  backgroundImage: `url(${slide.image})`,
                }}
              >

                {/* OVERLAY */}

                <div className='absolute inset-0 bg-black/45'></div>

                {/* CONTENT */}

                <div className='relative z-10 w-full px-5 sm:px-8 lg:px-32'>

                  <div className='max-w-4xl'>
                 

                    {/* BADGE */}

                    <ul className='mb-6'>

                      {/* <li className='inline-flex items-center bg-white/15 backdrop-blur-md border border-red-200 text-red-400 px-3 py-1 rounded-full text-xs sm:text-sm tracking-[3px] uppercase shadow-xl'> */}
                        <li className='inline-flex items-center gap-3 bg-white/15 backdrop-blur-md border border-red-200 text-red-400 px-4 py-2 rounded-full text-xs sm:text-sm tracking-[3px] uppercase shadow-xl'>
                        <span className='w-1.5 h-1.5 rounded-full bg-red-400'></span>
                        {slide.badge}

                      </li>

                    </ul>

                    {/* TITLE */}
                    
                    <h1 className='heroTitle text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-white leading-[1.15] sm:leading-tight max-w-5xl'>

                      {slide.title}

                    </h1>

                    {/* DESCRIPTION */}
                    
                    <p className='heroPara mt-3 sm:mt-5 text-[15px] sm:text-lg lg:text-xl text-white/85 leading-6 sm:leading-8 max-w-2xl'>

                      {slide.description}

                    </p>

                    {/* BUTTONS */}
                    <div className='flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mt-6 sm:mt-10 w-full sm:w-auto'> 
                      <Link to='/functionhall'
                      className='flex items-center gap-3  bg-gradient-to-r from-[#e0ce10] to-gold text-white font-semibold px-5 sm:px-6 py-2.5 text-sm sm:text-base rounded-full shadow-2xl hover:scale-105 transition duration-300'>
                        <FaRegCalendarCheck className='text-base' />Book Function Hall
                      </Link>                     
                      <Link to='/community'
                      className='flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold px-5 sm:px-6 py-2.5 text-sm sm:text-base rounded-full hover:bg-white hover:text-black transition duration-300'>
                        <FaUsers className='text-base' />Community Details

                      </Link>

                    </div>

                  </div>

                </div>

              </div>

            </SwiperSlide>

          ))

        }

      </Swiper>

      {/* CUSTOM ARROWS */}

     {/* LEFT ARROW */}

    <button className='custom-prev absolute left-4 sm:left-6 lg:left-10 top-1/2 -translate-y-1/2 z-20 w-8 h-8  sm:w-12 sm:h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300'>
      {/* <FaArrowLeft /> */}
      <FaArrowLeft className='text-xs sm:text-base' />

    </button>

    {/* RIGHT ARROW */}

    <button className='custom-next absolute right-4 sm:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 w-8 h-8  sm:w-12 sm:h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300'>
      {/* <FaArrowRight /> */}
      <FaArrowRight className='text-xs sm:text-base' />

    </button>

      {/* SWIPER CUSTOM CSS */}

      <style>{`

        .heroSwiper .swiper-pagination {
          bottom: 30px !important;
        }

        .heroSwiper .swiper-pagination-bullet {
          width: 40px;
          height: 4px;
          border-radius: 20px;
          background: rgba(255,255,255,0.4);
          opacity: 1;
        }

        .heroSwiper .swiper-pagination-bullet-active {
          background: #d4a537;
        }

      `}</style>

    </section>

  )
}

export default HeroSlider