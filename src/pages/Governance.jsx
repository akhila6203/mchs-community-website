import { FaShieldAlt } from 'react-icons/fa'

import OtpVerification from '../components/governance/OtpVerification'
import RecentReports from '../components/governance/RecentReports'

function Governance() {
  return (
    <div className='bg-[#f8f1e8] min-h-screen'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-20'>
        {/* Header */}
        <header className='mb-10 lg:mb-12'>
          <div className='flex items-center gap-2 text-[#b54848] mb-4'>
            <FaShieldAlt className='text-lg' />
            <p className='uppercase tracking-[5px] text-sm font-semibold'>
              Governance
            </p>
          </div>

          <h1 className='font-serif text-4xl sm:text-5xl lg:text-[52px] text-brown font-medium leading-tight'>
            Report an issue
          </h1>
          <p className='mt-5 text-muted text-lg sm:text-xl leading-relaxed max-w-3xl'>
            Verify your phone, attach a photo, describe the issue. We track
            every report.
          </p>
        </header>

        {/* Two-column layout */}
        <div className='grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-8 lg:gap-10 items-start'>
          <OtpVerification />
          <RecentReports />
        </div>
      </div>
    </div>
  )
}

export default Governance
