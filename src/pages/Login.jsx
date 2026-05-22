import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  MdEmail,
  MdLock,
} from 'react-icons/md'

import {
  FaEye,
  FaEyeSlash,
  FaGoogle,
} from 'react-icons/fa'

function Login({ setIsLoggedIn }) {

  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleLogin = (e) => {
  e.preventDefault()

  setIsLoggedIn(true)

  navigate('/community')
}

  return (

    <section
      className='min-h-screen w-full relative overflow-hidden flex items-center justify-center px-4 sm:px-6 py-10'
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >

      {/* DARK OVERLAY */}

      <div className='absolute inset-0 bg-black/55 backdrop-blur-[2px]' />

      {/* MAIN CONTAINER */}

      <div className='relative z-10 w-full max-w-6xl grid lg:grid-cols-2 rounded-[35px] overflow-hidden shadow-2xl border border-white/20 bg-white/10 backdrop-blur-xl'>

        {/* LEFT SIDE CONTENT */}

        <div className='hidden lg:flex flex-col justify-center px-14 py-16 text-white bg-gradient-to-br from-black/40 to-black/10'>

          <p className='uppercase tracking-[5px] text-sm text-[#f7d29b] mb-5'>
            Welcome Back
          </p>

          <h1 className='text-5xl leading-tight font-bold'>
            MCHS LTD
            <br />
            Community Portal
          </h1>

          <p className='mt-8 text-white/80 leading-8 text-lg max-w-[480px]'>
            Access bookings, governance updates, events,
            announcements and community services through one
            elegant digital platform.
          </p>

          <div className='mt-10 flex flex-col gap-5'>

            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-white/15 flex items-center justify-center text-[#f7d29b]'>
                ✓
              </div>
              <p className='text-white/85 text-lg'>
                Premium Function Hall Bookings
              </p>
            </div>

            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-white/15 flex items-center justify-center text-[#f7d29b]'>
                ✓
              </div>
              <p className='text-white/85 text-lg'>
                Community News & Updates
              </p>
            </div>

            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-white/15 flex items-center justify-center text-[#f7d29b]'>
                ✓
              </div>
              <p className='text-white/85 text-lg'>
                Secure Digital Access
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE FORM */}

        <div className='bg-white backdrop-blur-xl px-6 sm:px-10 lg:px-12 py-10 sm:py-12 flex flex-col justify-center'>

          {/* MOBILE TITLE */}
          <div className='lg:hidden text-center mb-8'>
            <h2 className='text-3xl font-bold text-[#2f241c]'>
              MCHS LTD
            </h2>
            <p className='text-[#8a7a6d] mt-2'>
              Community Portal Login
            </p>
          </div>

          <div className='mb-6'>
            <h2 className='text-4xl font-bold text-[#d66717]'>
              Sign In
            </h2>
            <p className='mt-2 text-[#cf8146]'>
              Login to continue to your account
            </p>
          </div>

          {/* FORM */}
          {/* <form className='space-y-5'> */}
          <form onSubmit={handleLogin} className='space-y-5'>
            {/* EMAIL */}
            <div>
              <label className='text-sm font-semibold text-[#191918] block mb-2'>
                Email Address*
              </label>
              <div className='relative'>
                <MdEmail className='absolute left-4 top-1/2 -translate-y-1/2 text-[#bc8860] text-xl' />
                <input
                  type='email'
                  required
                  pattern='[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'
                  placeholder='example@gmail.com'
                  className='w-full h-[40px] rounded-2xl border border-[#e5d8ca] bg-[#fffdfb] pl-12 pr-4 outline-none focus:border-[#c68a2f] focus:ring-4 focus:ring-[#c68a2f]/10 transition'
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className='text-sm font-semibold text-[#151515] block mb-2'>
                Password*
              </label>
              <div className='relative'>
                <MdLock className='absolute left-4 top-1/2 -translate-y-1/2 text-[#9d6336] text-xl' />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder='Enter your password'
                  className='w-full h-[40px] rounded-2xl border border-[#e5d8ca] bg-[#fffdfb] pl-12 pr-14 outline-none focus:border-[#c68a2f] focus:ring-4 focus:ring-[#c68a2f]/10 transition'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-4 top-1/2 -translate-y-1/2 text-[#ad5711] text-lg'
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* OPTIONS */}
            <div className='flex items-center justify-between text-sm'>
              <label className='flex items-center gap-2 text-[#7b3d0b]'>
                <input type='checkbox' />
                Remember me
              </label>
              <button
                type='button'
                className='text-[#b46d1f] hover:underline font-medium'
              >
                Forgot Password?
              </button>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type='submit'
              className='w-full bg-gradient-to-r from-[#d0660a] via-[#c9650e] to-[#b67c17] text-white h-[46px] rounded-2xl font-semibold text-lg shadow-xl hover:scale-[1.01] transition duration-300'
            >Login
            </button>
          </form>

          {/* REGISTER */}
          {/* <p className='text-center text-[#64615e] mt-6'>
            Don&apos;t have an account?
            <Link
              to='/register'
              className='ml-2 text-[#b46d1f] font-semibold hover:underline'
            >
              Register
            </Link>
          </p> */}

      
          {/* DIVIDER */}
          <div className='flex items-center gap-4 my-8'>
            <div className='flex-1 h-[1px] bg-[#e6ddd3]' />
            <p className='text-sm text-[#615f5d]'>
              OR
            </p>
            <div className='flex-1 h-[1px] bg-[#e6ddd3]' />

          </div>
            {/* GOOGLE BUTTON */}

          <button
            className='w-full flex items-center justify-center gap-3 border border-[#e2d7cb] bg-white hover:bg-[#faf6f1] py-3 rounded-2xl text-[#2f241c] font-semibold transition duration-300 shadow-sm'
          >
            <FaGoogle className='text-[#ea4335] text-lg' />
            Continue with Google
          </button>
        </div>
      </div>
    </section>
  )
}

export default Login