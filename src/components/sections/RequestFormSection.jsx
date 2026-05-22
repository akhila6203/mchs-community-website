import { Link } from 'react-router-dom'

import { useState } from 'react'

import {
  FiUpload,
  FiMapPin,
  FiPhone,
  FiShield,
  FiArrowRight,
} from 'react-icons/fi'

function RequestFormSection() {

  const [form, setForm] = useState({

    location: '',
    phone: '',

  })

  const handleChange = (e) => {

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))

  }

  return (

    <section className='bg-[#f8f1e8] py-16 sm:py-20 lg:py-24 overflow-hidden'>

      <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10'>

        {/* MAIN BOX */}

        <div className='relative rounded-[34px] lg:rounded-[42px] overflow-hidden border border-[#eadbc8] bg-gradient-to-br from-[#f6f1e8] via-[#f4efe7] to-[#f1dfdb] shadow-[0_20px_80px_rgba(0,0,0,0.05)]'>

          {/* SOFT GLOW */}

          <div className='absolute -bottom-20 left-0 w-[320px] h-[320px] bg-[#e5c48b]/20 blur-3xl rounded-full' />

          {/* <div className='grid lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10'> */}
          <div className='grid lg:grid-cols-[1.2fr_0.8fr] gap-4 lg:gap-2 items-center'>

            {/* LEFT CONTENT */}

            <div className='p-7 sm:p-10 lg:p-16'>

              {/* TOP TAG */}

              <div className='inline-flex items-center gap-2 bg-white/70 border border-[#eadbc8] rounded-full px-4 py-2 mb-7'>

                <FiShield className='text-[#b54848] text-sm' />

                <span className='uppercase tracking-[4px] text-[#b54848] text-[11px] sm:text-xs font-medium'>

                  Governance

                </span>

              </div>

              {/* HEADING */}

              <h2 className='font-serif text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.05] text-[#1d1713] max-w-2xl'>

                Raise an issue.

                <span className='italic text-[#d49a1f] font-normal'>

                  {' '}Watch it move.

                </span>

              </h2>

              {/* TEXT */}

              <p className='mt-6 text-[#6f6257] text-[16px] sm:text-[18px] lg:text-[18px] leading-6 max-w-xl'>

                From potholes to street lights, every complaint is tracked,
                triaged and resolved with full transparency.

              </p>

              {/* STATS */}

              <div className='mt-10 flex flex-wrap gap-4 sm:gap-5'>

                {/* CARD */}

                <div className='min-w-[100px] sm:min-w-[160px] bg-white/70 border border-[#eadbc8] rounded-[28px] px-6 py-6 text-center backdrop-blur-sm'>

                  <h3 className='text-[#d49a1f] text-4xl font-serif'>
                    14
                  </h3>
                  <p className='mt-2 text-[#6f6257] text-sm'>
                    Pending
                  </p>

                </div>

                <div className='min-w-[120px] sm:min-w-[160px] bg-white/70 border border-[#eadbc8] rounded-[28px] px-6 py-6 text-center backdrop-blur-sm'>

                  <h3 className='text-[#d49a1f] text-4xl font-serif'>

                    8

                  </h3>

                  <p className='mt-2 text-[#6f6257] text-sm'>

                    Processing

                  </p>

                </div>

                <div className='min-w-[120px] sm:min-w-[160px] bg-white/70 border border-[#eadbc8] rounded-[28px] px-6 py-6 text-center backdrop-blur-sm'>

                  <h3 className='text-[#d49a1f] text-4xl font-serif'>

                    132

                  </h3>

                  <p className='mt-2 text-[#6f6257] text-sm'>

                    Resolved

                  </p>

                </div>

              </div>

              {/* BUTTON */}

              <Link
                to='/governance'
                className='inline-flex items-center gap-3 mt-10 bg-gradient-to-r from-[#dab607] to-gold text-white font-semibold px-5 py-3 rounded-full shadow-xl hover:scale-105 transition duration-300'
              >

                Report an issue

                <FiArrowRight className='text-lg' />

              </Link>

            </div>

            {/* RIGHT FORM */}

            <div className='p-7 sm:p-10 lg:p-16'>

              <div className='bg-white/65 backdrop-blur-md border border-[#eadbc8] rounded-[34px] p-6 sm:p-8 shadow-xl'>

                {/* FORM TITLE */}

                <p className='uppercase tracking-[4px] text-[#b54848] text-[11px] sm:text-xs mb-6'>

                  Quick Report

                </p>

                {/* FORM */}

                <form className='space-y-4'>

                  {/* INPUT */}

                  <div className='relative'>

                    <FiUpload className='absolute left-5 top-1/2 -translate-y-1/2 text-[#b54848]' />

                    <input
                      type='text'
                      placeholder='Upload issue photo'
                      className='w-full h-[44px] rounded-full border border-[#eadbc8] bg-transparent pl-14 pr-5 text-[#3f332c] placeholder:text-[#8c7b6b] focus:outline-none'
                    />

                  </div>

                  {/* LOCATION */}

                  <div className='relative'>

                    <FiMapPin className='absolute left-5 top-1/2 -translate-y-1/2 text-[#b54848]' />

                    <input
                      type='text'
                      name='location'
                      value={form.location}
                      onChange={handleChange}
                      placeholder='Street name'
                      className='w-full h-[44px] rounded-full border border-[#eadbc8] bg-transparent pl-14 pr-5 text-[#3f332c] placeholder:text-[#8c7b6b] focus:outline-none'
                    />

                  </div>

                  {/* PHONE */}

                  <div className='relative'>

                    <FiPhone className='absolute left-5 top-1/2 -translate-y-1/2 text-[#b54848]' />

                    <input
                      type='text'
                      name='phone'
                      value={form.phone}
                      onChange={handleChange}
                      placeholder='Phone number'
                      className='w-full h-[44px] rounded-full border border-[#eadbc8] bg-transparent pl-14 pr-5 text-[#3f332c] placeholder:text-[#8c7b6b] focus:outline-none'
                    />

                  </div>

                  {/* BUTTON */}

                  <Link
                    to='/governance'
                    className='w-full h-[40px] rounded-full border border-[#eadbc8] bg-white flex items-center justify-center text-[#2b211b] font-semibold hover:bg-[#f9f4ec] transition duration-300'
                  >

                    Open full form

                  </Link>

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  )

}

export default RequestFormSection


// import { useState } from 'react'
// import { FaHeadset, FaTools, FaClipboardList } from 'react-icons/fa'

// const channels = [
//   { icon: FaHeadset, label: 'General Help' },
//   { icon: FaTools, label: 'Maintenance' },
//   { icon: FaClipboardList, label: 'Governance' },
// ]

// function RequestFormSection() {
//   const [form, setForm] = useState({ name: '', email: '', message: '' })

//   const handleChange = (e) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     setForm({ name: '', email: '', message: '' })
//   }

//   return (
//     <section className='bg-cream py-16 lg:py-24 pb-24'>
//       <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10'>
//         <div className='rounded-[32px] lg:rounded-[40px] overflow-hidden bg-gradient-to-br from-[#faf3e8] via-[#f6ebe0] to-[#f3e4dc] border border-border shadow-lg'>
//           <div className='grid lg:grid-cols-2 gap-10 lg:gap-0'>
//             <div className='p-8 sm:p-12 lg:p-14 flex flex-col justify-center'>
//               <p className='uppercase tracking-[5px] text-[#b54848] text-sm mb-4'>
//                 Get in touch
//               </p>
//               <h2 className='font-serif text-3xl sm:text-4xl lg:text-[48px] text-brown font-medium leading-tight'>
//                 Raise an issue or{' '}
//                 <span className='italic text-gold font-normal'>Request</span>
//               </h2>
//               <p className='mt-5 text-muted text-lg leading-relaxed max-w-md'>
//                 Report maintenance needs, share feedback, or request support
//                 from the MCHS committee.
//               </p>

//               <div className='mt-10 flex flex-wrap gap-8'>
//                 {channels.map((ch, index) => {
//                   const Icon = ch.icon
//                   return (
//                   <div key={index} className='text-center'>
//                     <div className='w-14 h-14 mx-auto rounded-full bg-gradient-to-b from-[#dca42f] to-goldDark flex items-center justify-center text-brown text-xl shadow-md'>
//                       {Icon ? <Icon aria-hidden /> : null}
//                     </div>
//                     <p className='mt-2 text-sm text-muted font-medium'>
//                       {ch.label}
//                     </p>
//                   </div>
//                   )
//                 })}
//               </div>
//             </div>

//             <div className='p-8 sm:p-12 lg:p-14 bg-white/60 lg:bg-transparent'>
//               <form
//                 onSubmit={handleSubmit}
//                 className='bg-card border border-border rounded-[28px] p-6 sm:p-8 shadow-sm'
//               >
//                 <label className='block text-sm font-medium text-brown mb-1.5'>
//                   Name
//                 </label>
//                 <input
//                   type='text'
//                   name='name'
//                   value={form.name}
//                   onChange={handleChange}
//                   required
//                   placeholder='Your full name'
//                   className='w-full mb-4 px-4 py-3 rounded-xl border border-border bg-white text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40'
//                 />

//                 <label className='block text-sm font-medium text-brown mb-1.5'>
//                   Email
//                 </label>
//                 <input
//                   type='email'
//                   name='email'
//                   value={form.email}
//                   onChange={handleChange}
//                   required
//                   placeholder='you@example.com'
//                   className='w-full mb-4 px-4 py-3 rounded-xl border border-border bg-white text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40'
//                 />

//                 <label className='block text-sm font-medium text-brown mb-1.5'>
//                   Message
//                 </label>
//                 <textarea
//                   name='message'
//                   value={form.message}
//                   onChange={handleChange}
//                   required
//                   rows={4}
//                   placeholder='Describe your issue or request...'
//                   className='w-full mb-6 px-4 py-3 rounded-xl border border-border bg-white text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none'
//                 />

//                 <button
//                   type='submit'
//                   className='w-full sm:w-auto bg-gradient-to-r from-[#dca42f] to-goldDark text-brown font-semibold px-10 py-3.5 rounded-full shadow-lg hover:scale-[1.02] transition duration-300'
//                 >
//                   Send
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default RequestFormSection
