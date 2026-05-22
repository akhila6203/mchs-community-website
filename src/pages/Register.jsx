// import { Link } from 'react-router-dom'
// import { useState } from 'react'

// import {
//   MdPerson,
//   MdEmail,
//   MdPhone,
//   MdLock,
//   MdLocationOn,
// } from 'react-icons/md'

// import {
//   FaEye,
//   FaEyeSlash,
// } from 'react-icons/fa'

// function Register() {

//   const [showPassword, setShowPassword] = useState(false)
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false)

//   return (

//     <section
//       className='min-h-screen flex items-center justify-center px-4 sm:px-6 py-10 bg-[#f6efe7]'
//       style={{
//         backgroundImage:
//           "url('https://images.unsplash.com/photo-1768508948508-507b3ff10cd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y29tbXVuaXR5JTIwZnVuY3Rpb24lMjBoYWxsc3xlbnwwfHwwfHx8MA%3D%3D')",
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//       }}
//     >

//       {/* OVERLAY */}

//       <div className='absolute inset-0 bg-black/40 backdrop-blur-[2px]' />

//       {/* MAIN CONTAINER */}

//       <div className='relative z-10 w-full max-w-6xl grid lg:grid-cols-2 overflow-hidden rounded-[35px] shadow-2xl'>

//         {/* LEFT SIDE */}

//         <div className='hidden lg:flex flex-col justify-center px-14 py-16 bg-gradient-to-br from-[#2f241c]/90 to-[#3d2f25]/80 text-white'>

//           <p className='uppercase tracking-[5px] text-[#d18d20] text-sm mb-5'>
//             Community Portal
//           </p>

//           <h1 className='text-5xl font-bold leading-tight'>
//             Join
//             <br />
//             MCHS LTD
//           </h1>

//           <p className='mt-8 text-white/80 text-lg leading-8 max-w-[480px]'>
//             Register to access function hall bookings,
//             community updates, governance notices and
//             exclusive member services.
//           </p>

//           <div className='mt-10 space-y-5'>

//             <div className='flex items-center gap-4'>
//               <div className='w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-[#f3c57a]'>
//                 ✓
//               </div>
//               <p className='text-white/90 text-lg'>
//                 Hall Booking Access
//               </p>
//             </div>

//             <div className='flex items-center gap-4'>
//               <div className='w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-[#f3c57a]'>
//                 ✓
//               </div>
//               <p className='text-white/90 text-lg'>
//                 Community Updates
//               </p>
//             </div>

//             <div className='flex items-center gap-4'>
//               <div className='w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-[#f3c57a]'>
//                 ✓
//               </div>
//               <p className='text-white/90 text-lg'>
//                 Secure Member Dashboard
//               </p>
//             </div>

//           </div>

//         </div>

//         {/* RIGHT SIDE FORM */}

//         <div className='bg-white px-6 sm:px-10 lg:px-12 py-10 sm:py-12'>

//           {/* MOBILE TITLE */}

//           <div className='lg:hidden text-center mb-8'>

//             <h2 className='text-3xl font-bold text-[#2f241c]'>
//               MCHS LTD
//             </h2>

//             <p className='text-[#8a7a6d] mt-2'>
//               Community Registration
//             </p>

//           </div>

//           {/* TITLE */}

//           <div className='mb-6'>

//             <h2 className='text-4xl font-bold text-[#2f241c]'>
//               Create Account
//             </h2>
//             <p className='mt-2 text-[#a96f42]'>
//               Register your account to continue
//             </p>
//           </div>

//           {/* FORM */}

//           <form className='space-y-5'>
//             {/* NAME */}
//             <div>
//               <label className='block text-sm font-semibold text-[#191919] mb-2'>
//                 Full Name
//               </label>
//               <div className='relative'>
//                 <MdPerson className='absolute left-4 top-1/2 -translate-y-1/2 text-[#a76c39] text-xl' />
//                 <input
//                   type='text'
//                   required
//                   placeholder='Enter your full name'
//                   className='w-full h-[40px] rounded-2xl border border-[#e4d8ca] bg-white pl-12 pr-4 outline-none focus:border-[#c68a2f] focus:ring-4 focus:ring-[#c68a2f]/10 transition'
//                 />
//               </div>
//             </div>

//             {/* EMAIL */}
//             <div>
//               <label className='block text-sm font-semibold text-[#1c1b1b] mb-2'>
//                 Email Address
//               </label>
//               <div className='relative'>
//                 <MdEmail className='absolute left-4 top-1/2 -translate-y-1/2 text-[#98683d] text-xl' />
//                 <input
//                   type='email'
//                   required
//                   placeholder='example@gmail.com'
//                   className='w-full h-[40px] rounded-2xl border border-[#e4d8ca] bg-white pl-12 pr-4 outline-none focus:border-[#c68a2f] focus:ring-4 focus:ring-[#c68a2f]/10 transition'
//                 />
//               </div>
//             </div>

//             {/* PHONE */}
//             <div>
//               <label className='block text-sm font-semibold text-[#121212] mb-2'>
//                 Phone Number
//               </label>
//               <div className='relative'>
//                 <MdPhone className='absolute left-4 top-1/2 -translate-y-1/2 text-[#a87243] text-xl' />
//                 <input
//                   type='tel'
//                   required
//                   maxLength={10}
//                   placeholder='+91 9876543210'
//                   className='w-full h-[40px] rounded-2xl border border-[#e4d8ca] bg-white pl-12 pr-4 outline-none focus:border-[#c68a2f] focus:ring-4 focus:ring-[#c68a2f]/10 transition'
//                 />
//               </div>
//             </div>

//             {/* ADDRESS */}
//             <div>
//               <label className='block text-sm font-semibold text-[#111111] mb-2'>
//                 Address
//               </label>
//               <div className='relative'>
//                 <MdLocationOn className='absolute left-4 top-3 text-[#9a693d] text-xl' />
//                 <textarea
//                   rows={3}
//                   required
//                   placeholder='Enter your address'
//                   className='w-full rounded-2xl border border-[#e4d8ca] bg-white pl-10 pr-4 py-2 outline-none resize-none focus:border-[#c68a2f] focus:ring-4 focus:ring-[#c68a2f]/10 transition'
//                 />
//               </div>
//             </div>

//             {/* PASSWORD */}
//             <div>
//               <label className='block text-sm font-semibold text-[#141413] mb-2'>
//                 Password
//               </label>
//               <div className='relative'>
//                 <MdLock className='absolute left-4 top-1/2 -translate-y-1/2 text-[#946842] text-xl' />
//                 <input
//                   type={showPassword ? 'text' : 'password'}
//                   required
//                   placeholder='Create password'
//                   className='w-full h-[40px] rounded-2xl border border-[#e4d8ca] bg-white pl-12 pr-14 outline-none focus:border-[#c68a2f] focus:ring-4 focus:ring-[#c68a2f]/10 transition'
//                 />
//                 <button
//                   type='button'
//                   onClick={() => setShowPassword(!showPassword)}
//                   className='absolute right-4 top-1/2 -translate-y-1/2 text-[#8a7a6d] text-lg'
//                 >
//                   {showPassword ? <FaEyeSlash /> : <FaEye />}
//                 </button>
//               </div>
//             </div>

//             {/* CONFIRM PASSWORD */}
//             <div>
//               <label className='block text-sm font-semibold text-[#141414] mb-2'>
//                 Confirm Password
//               </label>
//               <div className='relative'>
//                 <MdLock className='absolute left-4 top-1/2 -translate-y-1/2 text-[#af7745] text-xl' />
//                 <input
//                   type={showConfirmPassword ? 'text' : 'password'}
//                   required
//                   placeholder='Confirm password'
//                   className='w-full h-[40px] rounded-2xl border border-[#e4d8ca] bg-white pl-12 pr-14 outline-none focus:border-[#c68a2f] focus:ring-4 focus:ring-[#c68a2f]/10 transition'
//                 />
//                 <button
//                   type='button'
//                   onClick={() =>
//                     setShowConfirmPassword(!showConfirmPassword)
//                   }
//                   className='absolute right-4 top-1/2 -translate-y-1/2 text-[#8a7a6d] text-lg'
//                 >
//                   {showConfirmPassword ? (
//                     <FaEyeSlash />
//                   ) : (
//                     <FaEye />
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* TERMS */}
//             <label className='flex items-start gap-3 text-sm text-[#424241] leading-6'>
//               <input
//                 type='checkbox'
//                 required
//                 className='mt-1'
//               />
//               I agree to the Terms & Conditions and Community
//               Policies.
//             </label>

//             {/* BUTTON */}
//             <button
//               type='submit'
//               className='w-full h-[44px] rounded-2xl bg-gradient-to-r from-[#b97826] via-[#d59b37] to-[#c78625] text-white font-semibold text-lg shadow-xl hover:scale-[1.01] transition duration-300'
//             >
//               Register Now
//             </button>

//           </form>

//           {/* LOGIN LINK */}

//           <p className='text-center text-[#7a6c61] mt-8'>

//             Already have an account?

//             <Link
//               to='/login'
//               className='ml-2 text-[#b46d1f] font-semibold hover:underline'
//             >
//               Login
//             </Link>

//           </p>

//         </div>

//       </div>

//     </section>
//   )
// }

// export default Register