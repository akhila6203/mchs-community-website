import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

function Header() {

  const [menuOpen, setMenuOpen] = useState(false)

  const navClass = ({ isActive }) =>
    isActive
      ? 'text-white bg-gradient-to-r from-[#b8860b] to-[#d4a017] px-5 py-2 rounded-full shadow-md'
      : 'text-[#4b2e1e] hover:text-[#b8860b] transition duration-300'

  return (

    <header className='fixed top-0 left-0 w-full z-50 bg-[#fffaf5]/95 backdrop-blur-xl border-b border-[#eadbc8] shadow-sm'>

      <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>

        {/* LOGO */}

        <div>

          <h1 className='text-2xl font-bold text-[#e97509]'>
            MCHS LTD
          </h1>

          <p className='text-xs text-[#ef5b0b] tracking-[3px] uppercase'>
            Community
          </p>

        </div>

        {/* DESKTOP MENU */}

        <nav className='hidden lg:flex items-center gap-8 font-medium'>

          <NavLink to='/' className={navClass}>
            Home
          </NavLink>

          <NavLink to='/functionhall' className={navClass}>
            Function Hall
          </NavLink>

          <NavLink to='/community' className={navClass}>
            Community
          </NavLink>

          <NavLink to='/shops' className={navClass}>
            Shops
          </NavLink>

          <NavLink to='/governance' className={navClass}>
            Governance
          </NavLink>

        </nav>

        {/* LOGIN & REGISTER */}

        <div className='hidden lg:flex items-center gap-3'>

          <NavLink
            to='/login'
            className='px-5 py-2 rounded-full border border-[#d4b896] bg-gradient-to-r from-[#b8860b] to-[#d4a017] text-white hover:bg-[#f6ede3] transition'
          >
            Login
          </NavLink>

          {/* <NavLink
            to='/register'
            className='bg-gradient-to-r from-[#b8860b] to-[#d4a017] text-white px-6 py-2 rounded-full shadow-md hover:scale-105 transition'
          >
            Register
          </NavLink> */}

        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          className='lg:hidden text-3xl text-[#8b5e34]'
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {/* {menuOpen ? <HiX /> : <HiMenuAlt3 />} */}
          <HiMenuAlt3 />

        </button>

      </div>

      {/* MOBILE MENU */}

      {menuOpen && (

        <div className='lg:hidden fixed top-0 left-0 min-h-auto w-[75%] sm:w-[55%] bg-[#fffaf5] px-6 py-8 shadow-2xl border-r border-[#eadbc8] z-50 transition-all duration-300'>

          <div className='flex flex-col gap-5 font-medium pt-5'>
            <div className='flex items-center justify-between mb-8'>

              <h2 className='text-xl font-bold text-[#b8860b]'>
                Menu
              </h2>

              <button
                onClick={() => setMenuOpen(false)}
                className='text-3xl text-[#8b5e34]'
              >
                <HiX />
              </button>

            </div>
            <NavLink to='/' className={navClass}>
              Home
            </NavLink>

            <NavLink to='/functionhall' className={navClass}>
              Function Hall
            </NavLink>

            <NavLink to='/community' className={navClass}>
              Community
            </NavLink>

            <NavLink to='/shops' className={navClass}>
              Shops
            </NavLink>

            <NavLink to='/governance' className={navClass}>
              Governance
            </NavLink>

            <NavLink
              to='/login'
              className='text-center py-3 rounded-full border border-[#d4b896] bg-gradient-to-r from-[#b8860b] to-[#d4a017] text-white'
            >
              Login
            </NavLink>

            {/* <NavLink
              to='/register'
              className='text-center bg-gradient-to-r from-[#b8860b] to-[#d4a017] text-white py-3 rounded-full'
            >
              Register
            </NavLink> */}

          </div>

        </div>

      )}

    </header>
  )
}

export default Header


// import { NavLink } from 'react-router-dom'
// import { useState } from 'react'
// import { HiMenuAlt3, HiX } from 'react-icons/hi'

// function Header() {

//   const [menuOpen, setMenuOpen] = useState(false)
//   const [isSignedIn, setIsSignedIn] = useState(false)

//   const handleSignin = () => {
//     setIsSignedIn(!isSignedIn)
//   }

//   const navClass = ({ isActive }) =>
//     isActive
//       ? 'text-[#7b4f2f] bg-[#f6e7db] px-5 py-2 rounded-full transition duration-300 shadow-md'
//       : 'text-[#6b4b35] hover:text-[#b97a56] transition duration-300'

//   return (

//     <header className='fixed top-0 left-0 w-full z-50 bg-[#fff8f3]/80 backdrop-blur-xl shadow-md border-b border-[#f1dfd2]'>

//       <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>

//         {/* LOGO */}

//         <div>
//           <h1 className='text-2xl font-bold text-[#ef5a04]'>
//             MCHS LTD
//           </h1>

//           <p className='text-xs text-[#f55212] tracking-[3px] uppercase'>
//             Community
//           </p>
//         </div>

//         {/* DESKTOP MENU */}

//         <nav className='hidden lg:flex items-center gap-8 font-medium'>

//           <NavLink to='/' className={navClass}>
//             Home
//           </NavLink>

//           <NavLink to='/functionhall' className={navClass}>
//             Function Hall
//           </NavLink>

//           <NavLink to='/community' className={navClass}>
//             Community
//           </NavLink>

//           <NavLink to='/shops' className={navClass}>
//             Shops
//           </NavLink>

//           <NavLink to='/governance' className={navClass}>
//             Governance
//           </NavLink>

//         </nav>

//         {/* SIGNIN BUTTON */}

//         <div className='hidden lg:block'>

//           <button
//             onClick={handleSignin}
//             className='bg-gradient-to-r from-[#c68a63] to-[#e1b291] text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition duration-300'
//           >

//             {isSignedIn ? 'Signed In' : 'Sign In'}

//           </button>

//         </div>

//         {/* MOBILE MENU BUTTON */}

//         <button
//           className='lg:hidden text-3xl text-[#b97a56]'
//           onClick={() => setMenuOpen(!menuOpen)}
//         >

//           {menuOpen ? <HiX /> : <HiMenuAlt3 />}

//         </button>

//       </div>

//       {/* MOBILE MENU */}

//       {
//         menuOpen && (

//           <div className='lg:hidden bg-[#fffaf7] px-6 pb-6 shadow-xl border-t border-[#f1dfd2]'>

//             <div className='flex flex-col gap-5 font-medium pt-5'>

//               <NavLink to='/' className={navClass}>
//                 Home
//               </NavLink>

//               <NavLink to='/functionhall' className={navClass}>
//                 Function Hall
//               </NavLink>

//               <NavLink to='/community' className={navClass}>
//                 Community
//               </NavLink>

//               <NavLink to='/shops' className={navClass}>
//                 Shops
//               </NavLink>

//               <NavLink to='/governance' className={navClass}>
//                 Governance
//               </NavLink>

//               <button
//                 onClick={handleSignin}
//                 className='bg-gradient-to-r from-[#c68a63] to-[#e1b291] text-white py-3 rounded-full shadow-lg'
//               >

//                 {isSignedIn ? 'Signed In' : 'Sign In'}

//               </button>

//             </div>

//           </div>

//         )
//       }

//     </header>
//   )
// }

// export default Header
