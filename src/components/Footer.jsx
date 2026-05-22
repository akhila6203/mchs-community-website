import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from 'react-icons/fa'
import img1 from "../assets/images/img1.png"

function Footer() {

  return (

    <footer className='bg-[#f3ede3] border-t border-[#d8c9b8]  overflow-hidden'>

      {/* MAIN FOOTER */}
      <div className='max-w-7xl mx-auto px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.3fr_.6fr_1fr_1.1fr] gap-10'>
        {/* COLUMN 1 */}

        <div>

          {/* LOGO */}

          <div className='flex items-center gap-4'>

            <div className='w-12 h-12 rounded-full bg-gradient-to-r from-[#e8cb0f] to-gold text-white flex items-center justify-center shadow-lg'>

              {/* <span className='text-black text-2xl font-bold'>
                ✣
              </span> */}
              <img
                src={img1}
                alt='logo'
                className='w-6 h-6 object-contain brightness-0 invert'
              />

            </div>

            <h2 className='text-2xl font-semibold text-[#2f241c] tracking-wide'>
              MCHS LTD
            </h2>

          </div>

          {/* CONTENT */}

          <p className='mt-7 text-[#6e6258] leading-8 text-[16px] max-w-[420px]'>

            A modern home for tradition, governance and celebration.
            Built by the community, for the community.
          </p>

          {/* SOCIAL ICONS */}

          <div className='flex items-center gap-4 mt-5'>

            <a
              href='#'
              className='w-12 h-12 rounded-full border border-[#dcc9b1] flex items-center justify-center text-[#2f241c] text-xl hover:bg-[#c68a2f] hover:text-white transition duration-300'
            >
              <FaFacebookF />
            </a>

            <a
              href='#'
              className='w-12 h-12 rounded-full border border-[#dcc9b1] flex items-center justify-center text-[#2f241c] text-xl hover:bg-[#c68a2f] hover:text-white transition duration-300'
            >
              <FaInstagram />
            </a>

            <a
              href='#'
              className='w-12 h-12 rounded-full border border-[#dcc9b1] flex items-center justify-center text-[#2f241c] text-xl hover:bg-[#c68a2f] hover:text-white transition duration-300'
            >
              <FaTwitter />
            </a>

            <a
              href='#'
              className='w-12 h-12 rounded-full border border-[#dcc9b1] flex items-center justify-center text-[#2f241c] text-xl hover:bg-[#c68a2f] hover:text-white transition duration-300'
            >
              <FaYoutube />
            </a>

          </div>

        </div>

        {/* COLUMN 2 */}

        <div>

          <h3 className='text-[#b44a4a] uppercase tracking-[4px] text-[16px] font-semibold mb-8'>
            Explore
          </h3>

          <ul className='space-y-3 text-[#2f241c] text-[17px] font-medium'>

            <li className='hover:text-[#c68a2f] cursor-pointer transition'>
              Home
            </li>

            <li className='hover:text-[#c68a2f] cursor-pointer transition'>
              Function Hall
            </li>

            <li className='hover:text-[#c68a2f] cursor-pointer transition'>
              Community
            </li>

            <li className='hover:text-[#c68a2f] cursor-pointer transition'>
              Shops
            </li>

            <li className='hover:text-[#c68a2f] cursor-pointer transition'>
              Governance
            </li>

          </ul>

        </div>

        {/* COLUMN 3 */}

        <div>

          <h3 className='text-[#b44a4a] uppercase tracking-[4px] text-[16px] font-semibold mb-8'>
            Contact
          </h3>

          <div className='space-y-3'>

            {/* LOCATION */}

            <div className='flex items-start gap-4'>

              <FaMapMarkerAlt className='text-[#c94b4b] text-xl mt-1' />

              <p className='text-[#6e6258] text-[16px] leading-8'>
                Plot 14, Temple Road, Community Layout,
                Bengaluru — 560001
              </p>

            </div>

            {/* PHONE */}

            <div className='flex items-center gap-4'>

              <FaPhoneAlt className='text-[#c94b4b] text-lg' />

              <p className='text-[#6e6258] text-[16px]'>
                +91 98765 43210
              </p>

            </div>

            {/* EMAIL */}

            <div className='flex items-center gap-4'>

              <FaEnvelope className='text-[#c94b4b] text-lg' />

              <p className='text-[#6e6258] text-[16px]'>
                hello@vaibhav.community
              </p>

            </div>

          </div>

          {/* MAP */}
          {/* <div className='mt-8 rounded-[25px] overflow-hidden shadow-xl border border-[#d8c9b8]'>
            <iframe
              title='map'
              src='https://www.google.com/maps?q=Bengaluru&output=embed'
              className='w-full h-[220px]'
              loading='lazy'
            ></iframe>
          </div> */}

        </div>

       {/* COLUMN 4 — LOCATION MAP */}

<div>

  <h3 className='text-[#b44a4a] uppercase tracking-[4px] text-[16px] font-semibold mb-8'>
    Location
  </h3>

  <div className='rounded-[28px] overflow-hidden shadow-xl border border-[#d8c9b8] h-[200px] sm:h-[220px] lg:h-[240px]'>

    <iframe
      title='map'
      src='https://www.google.com/maps?q=Bengaluru&output=embed'
      className='w-full h-full border-0'
      loading='lazy'
    ></iframe>

  </div>

</div>
        {/* <div>
          <h3 className='text-[#b44a4a] uppercase tracking-[4px] text-[16px] font-semibold mb-8'>
            Newsletter
          </h3>
          <p className='text-[#6e6258] text-[16px] leading-8 mb-10'>
            Get monthly community updates and event invites.
          </p>
          <div className='flex items-center bg-[#f7f3ee] border border-[#ddd1c4] rounded-full shadow-md p-1'>
            <input
              type='email'
              placeholder='you@email.com'
              className='flex-1 bg-transparent px-4 py-1 outline-none text-[#5b5148] text-lg'
            />
            <button className='bg-gradient-to-r from-[#c68a2f] to-[#d6a53d] text-black font-semibold px-4 py-1 rounded-full whitespace-nowrap min-w-[40px]'>
              Join
            </button>
          </div>
        </div> */}

      </div>

      {/* BOTTOM FOOTER */}

      <div className='border-t border-[#d8c9b8]'>

        <div className='max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4'>

          <p className='text-[#6e6258] text-[17px] text-center md:text-left'>
            © 2026 MCHS LTD. All rights reserved.
          </p>

          <p className='text-[#6e6258] text-[17px] text-center md:text-right'>
            Crafted with care · Demo UI
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer

