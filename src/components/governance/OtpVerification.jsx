import { useState } from 'react'

function OtpVerification() {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState('phone')
  const [message, setMessage] = useState('')

  const handleSendOtp = (e) => {
    e.preventDefault()
    if (phone.trim().length < 10) {
      setMessage('Please enter a valid phone number.')
      return
    }
    setStep('otp')
    setMessage('OTP sent to your phone. Enter the 6-digit code below.')
  }

  const handleVerifyOtp = (e) => {
    e.preventDefault()
    if (otp.trim().length >= 4) {
      setMessage('Phone verified. You can now describe your issue in Step 2.')
    }
  }

  return (
    <div className='bg-[#f8f3ed] border border-border rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-sm'>
      <h2 className='font-serif text-2xl sm:text-3xl text-brown font-medium mb-8'>
        Step 1 · Verify with OTP
      </h2>

      {step === 'phone' ? (
        <form onSubmit={handleSendOtp}>
          <label
            htmlFor='gov-phone'
            className='block font-semibold text-brown text-sm mb-3'
          >
            Phone number
          </label>
          <input
            id='gov-phone'
            type='tel'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder='+91 9...'
            className='w-full max-w-md px-5 py-3.5 rounded-full bg-card border border-border text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40 shadow-sm'
          />
          <button
            type='submit'
            className='mt-6 bg-gradient-to-r from-[#cbc212] to-gold text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition duration-300'
          >
            Send OTP
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <label
            htmlFor='gov-otp'
            className='block font-semibold text-brown text-sm mb-3'
          >
            Enter OTP
          </label>
          <input
            id='gov-otp'
            type='text'
            inputMode='numeric'
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder='6-digit code'
            className='w-full max-w-xs px-5 py-3.5 rounded-full bg-card border border-border text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40 shadow-sm tracking-widest'
          />
          <div className='mt-6 flex flex-wrap gap-3'>
            <button
              type='submit'
              className='bg-gradient-to-r from-[#dca42f] to-goldDark text-brown font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition duration-300'
            >
              Verify OTP
            </button>
            <button
              type='button'
              onClick={() => {
                setStep('phone')
                setOtp('')
                setMessage('')
              }}
              className='text-muted font-medium px-6 py-3 rounded-full border border-border hover:bg-card transition'
            >
              Change number
            </button>
          </div>
        </form>
      )}

      {message && (
        <p className='mt-6 text-sm text-muted bg-card/80 border border-border rounded-2xl px-4 py-3 max-w-lg'>
          {message}
        </p>
      )}
    </div>
  )
}

export default OtpVerification
