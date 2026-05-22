import { useState } from 'react'
import ReactCountUp from 'react-countup'

import {
  FaGraduationCap,
  FaBriefcase,
  FaAward,
  FaTimes,
} from 'react-icons/fa'

const team = [
  {
    name: 'Ramesh Iyer',
    role: 'President',
    qualification: 'M.A Public Admin',
    experience: '22 years',
    status: 'Active council member',
    about:
      'Visionary leader steering community welfare since 2002.',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800',
  },

  {
    name: 'Lakshmi Devi',
    role: 'Vice President',
    qualification: 'B.Com, LLB',
    experience: '18 years',
    status: 'Active council member',
    about:
      'Champion of governance reform and dispute resolution.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
  },

  {
    name: 'Suresh Kumar',
    role: 'Treasurer',
    qualification: 'MBA Finance',
    experience: '16 years',
    status: 'Active council member',
    about:
      'Keeps community finances transparent and audit-ready.',
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
  },

  {
    name: 'Priya Sharma',
    role: 'Secretary',
    qualification: 'M.A. English',
    experience: '12 years',
    status: 'Active council member',
    about:
      'Coordinates meetings, posts and member communication.',

    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800',
  },
  {
    name: 'Arjun Reddy',
    role: 'Hall Coordinator',
    qualification: 'Hotel Mgmt',
    experience: '10 years ',
    status: 'Active council member',
    about:
      'Runs every booking like a five-star event.',

    image:
      'https://media.istockphoto.com/id/1455305323/photo/close-up-portrait-of-handsome-smiling-young-man-looking-at-camera.jpg?s=612x612&w=0&k=20&c=ghCfxIk5WkJ8IQB2leAkvxu9YrieP7ItCwDV1FV0hys=',
  },
  {
    name: 'Devika Rao',
    role: 'Shops Liaison',
    qualification: 'MBA',
    experience: '9 years ',
    status: 'Active council member',
    about:
      'Bridges tenants and the community board.',

    image:
      'https://plus.unsplash.com/premium_photo-1682089849389-5edb734abd48?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGV2aWthJTIwUmFvfGVufDB8fDB8fHww',
  },
  {
    name: 'Karthik Subramaniam',
    role: 'Governance Officer',
    qualification: 'B.Tech, MPA',
    experience: '11 years ',
    status: 'Active council member',
    about:
      'Reviews every issue raised by residents.',

    image:
      'https://images.unsplash.com/photo-1754286240072-12126dc45325?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8J0thcnRoaWslMjBTdWJyYW1hbmlhbSd8ZW58MHx8MHx8fDA%3D',
  },
  {
    name: 'Ananya Sharma',
    role: 'Cultural Lead',
    qualification: 'M.A. Music',
    experience: '8 years ',
    status: 'Active council member',
    about:
      'Curates festivals, recitals and youth programs.',

    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800',
  },
  {
    name: 'Vikram Joshi',
    role: 'Tech Advisor',
    qualification: 'M.S. Computer Sci',
    experience: '14 years ',
    status: 'Active council member',
    about:
      'Modernised the entire community digital platform.',
    image:
      'https://images.unsplash.com/photo-1774377767308-1ff57c8cf5f8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8VmlrcmFtJTIwSm9zaGl8ZW58MHx8MHx8fDA%3D',
  },
  
]

function TeamSection() {

  const [selectedMember, setSelectedMember] = useState(null)

  return (
    <section className=' bg-[#f8f1e8] py-16 lg:py-24'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10'>
        <div className='text-center max-w-2xl mx-auto'>
          <p className='uppercase tracking-[5px] text-[#b54848] text-sm mb-2'>
            The Council
          </p>
          <h2 className='font-serif text-3xl sm:text-3xl lg:text-[46px] text-brown font-medium leading-tight'>
            Meet the people who{' '}
            <span className='italic text-gold font-normal'>serve</span>
          </h2>
          <p className='mt-5 text-muted text-[16px] leading-relaxed'>
            Nine elected members lead the community with experience, qualifications and care.
          </p>
        </div>

        <div className='mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'>
          {team.map((member, index) => (
            <article
              key={index}
              onClick={() => setSelectedMember(member)}
              className='group relative h-[400px] sm:h-[440px] lg:h-[480px] rounded-[26px] overflow-hidden shadow-md hover:shadow-2xl transition duration-500 cursor-pointer'
            >

              <img
                src={member.image}
                alt={member.name}
                className='w-full h-full object-cover group-hover:scale-105 transition duration-700'
              />

              <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent' />

              <div className='absolute bottom-0 left-0 right-0 p-6 text-white'>

                <p className='uppercase tracking-[4px] text-[#ea7a0a] text-xs mb-2'>
                  {member.role}
                </p>

                <h3 className='font-serif text-2xl sm:text-3xl font-medium'>
                  {member.name}
                </h3>

                <p className='text-red-500/50 text-sm mt-2'>
                  {member.qualification}, {member.experience}
                </p>

              </div>

            </article>
            
          ))}
        </div>
      </div>

      {
  selectedMember && (

    <div className='fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto'>
       
        <div className='relative bg-[#f8f3ed] rounded-[24px] sm:rounded-[30px] overflow-hidden w-full max-w-[95%] sm:max-w-[720px] lg:max-w-[900px] grid grid-cols-[40%_60%] shadow-2xl animate-fadeIn'>
      
        {/* CLOSE BUTTON */}

        <button
          onClick={() => setSelectedMember(null)}
          className='absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-black text-xl shadow-lg'
        >
          <FaTimes />
        </button>

        {/* LEFT IMAGE */}
          <div className='h-full min-h-[260px] sm:min-h-[320px]'>

          <img
            src={selectedMember.image}
            alt={selectedMember.name}
            className='w-full h-full object-cover'
          />

        </div>

        {/* RIGHT CONTENT */}
         
          <div className='p-4 sm:p-6 lg:p-10 flex flex-col justify-center'>
          <p className='uppercase tracking-[5px] text-[#c14d4d] text-xs sm:text-sm mb-5'>
            {selectedMember.role}
          </p>
            <h2 className='font-serif text-[22px] sm:text-[32px] lg:text-[48px] text-[#1d1713] leading-tight'>
            {selectedMember.name}

          </h2>
          <p className='mt-5 text-[#6d5d50] text-base sm:text-lg leading-7 sm:leading-8'>
            {selectedMember.about}
          </p>

          {/* DETAILS */}
            <div className='mt-6 space-y-3'>

            {/* QUALIFICATION */}

            <div className='flex items-center gap-4'>

              <div className='w-11 h-11 rounded-full bg-[#ecd8bf] flex items-center justify-center text-[#b54848] text-lg'>
                <FaGraduationCap />
              </div>

              <p className='text-[#2b211b] text-base sm:text-lg'>
                {selectedMember.qualification}
              </p>

            </div>

            {/* EXPERIENCE */}

            <div className='flex items-center gap-4'>

              <div className='w-11 h-11 rounded-full bg-[#ecd8bf] flex items-center justify-center text-[#b54848] text-lg'>
                <FaBriefcase />
              </div>

              <p className='text-[#2b211b] text-base sm:text-lg'>
                {selectedMember.experience} of service
              </p>

            </div>

            {/* STATUS */}

            <div className='flex items-center gap-4'>

              <div className='w-11 h-11 rounded-full bg-[#ecd8bf] flex items-center justify-center text-[#b54848] text-lg'>
                <FaAward />
              </div>

              <p className='text-[#2b211b] text-base sm:text-lg'>
                {selectedMember.status}
              </p>

            </div>

          </div>
        
        </div>

      </div>

    </div>

  )
}
    </section>
  )
}

export default TeamSection
