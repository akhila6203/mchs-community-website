import BookingForm from '../components/functionhall/BookingForm'
import FunctionHallDetails from '../components/functionhall/FunctionHallDetails'
import { useState } from 'react'

function FunctionHall() {

  const [selectedDate, setSelectedDate] = useState('')

  return (
    <div className='bg-cream min-h-screen pt-24 pb-20'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10'>
        {/* SECTION 1 — Heading + description */}
        <section className='pb-8 lg:pb-10'>
          <p className='uppercase tracking-[4px] text-[#b54848] text-sm mb-4'>
            Function Hall
          </p>
          <h1 className='font-serif text-3xl sm:text-4xl lg:text-[44px] text-brown font-medium leading-tight'>
            MCHS LTD Function Hall
          </h1>
          <p className='mt-5 text-muted text-[16px] sm:text-[16px] lg:text-[18px] leading-relaxed max-w-3xl'>
            A premier venue for weddings, ceremonies and community events. Built
            for grandeur, run with care.
          </p>
        </section>

        {/* SECTION 2 — Image gallery only */}
        <section className='pb-8 lg:pb-10'>
          <div className='grid grid-cols-[1.7fr_1fr] gap-3 sm:gap-4 items-stretch'>

            {/* LEFT BIG IMAGE */}
            <div className='h-[180px] sm:h-[260px] md:h-[320px] lg:h-[420px] xl:h-[460px]'>
              <img
                src='https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=900&fit=crop'
                alt='Grand ballroom interior'
                className='w-full h-full object-cover rounded-[18px] sm:rounded-[24px] shadow-md'
              />
            </div>

            {/* RIGHT SIDE SMALL IMAGES */}
            <div className='grid grid-rows-2 gap-3 sm:gap-4 h-[180px] sm:h-[260px] md:h-[320px] lg:h-[420px] xl:h-[460px]'>

              <img
                src='https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=500&h=400&fit=crop'
                alt='Table decoration'
                className='w-full h-full object-cover rounded-[18px] sm:rounded-[24px] shadow-md'
              />

              <img
                src='https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=400&fit=crop'
                alt='Wedding celebration'
                className='w-full h-full object-cover rounded-[18px] sm:rounded-[24px] shadow-md'
              />
            </div>
          </div>
        </section>
        {/* SECTION 3 — Left: boxes + amenities + calendar · Right: form */}
        <section className='pt-10 lg:pt-14'>
          <div className='grid lg:grid-cols-[0.95fr_0.75fr] gap-5 lg:gap-7 xl:gap-8 items-start'>
            <div className='min-w-0'>
              {/* <FunctionHallDetails /> */}
              <FunctionHallDetails
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
              />
            </div>

            <aside className='w-full max-w-[420px] lg:max-w-none ml-auto lg:sticky lg:top-24 lg:self-start'>
              {/* <BookingForm /> */}
              <BookingForm
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
              />
            </aside>
          </div>
        </section>
      </div>
    </div>
  )
}

export default FunctionHall
