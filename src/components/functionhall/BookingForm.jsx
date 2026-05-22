import { useRef, useState } from 'react'
import {
  FaCalendarAlt,
  FaCloudUploadAlt,
  FaWhatsapp,
} from 'react-icons/fa'

function BookingForm({ selectedDate, setSelectedDate }) {
  const fileRef = useRef(null)
  // const [form, setForm] = useState({
  //   eventDate: '',
  //   fullName: '',
  //   phone: '',
  //   event: '',
  //   notes: '',
  // })
  const [form, setForm] = useState({
  fullName: '',
  phone: '',
  event: '',
  notes: '',
})
  const [paymentFile, setPaymentFile] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file && file.size <= 5 * 1024 * 1024) {
      setPaymentFile(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ eventDate: '', fullName: '', phone: '', event: '', notes: '' })
    setPaymentFile(null)
    if (fileRef.current) fileRef.current.value = ''
    setTimeout(() => setSubmitted(false), 5000)
    setSelectedDate('')
  }

  return (
    <div className='bg-[#f8f3ed] border border-border rounded-[32px] p-6 sm:p-8 shadow-sm'>
      {/* Pricing */}
      <div className='flex items-end justify-between gap-4 mb-8 pb-6 border-b border-[#e6dcd0]'>
        <div>
          <p className='text-muted text-sm mb-1'>From</p>
          <p className='font-serif text-4xl sm:text-[42px] text-gold font-medium leading-none'>
            ₹85,000
          </p>
        </div>
        <p className='text-muted text-sm text-right'>+ ₹25,000 advance</p>
      </div>

      {submitted && (
        <div className='mb-5 px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm'>
          Booking confirmed. We will verify payment and contact you shortly.
        </div>
      )}

      <form onSubmit={handleSubmit} className='space-y-4'>
        <div className='relative'>
          <FaCalendarAlt className='absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none z-10' />
          <input
            type='date'
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            // type='date'
            // name='eventDate'
            // value={form.eventDate}
            // onChange={handleChange}
            required
            aria-label='Select a date'
            className={`w-full pl-11 pr-4 py-2 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-gold/40 [color-scheme:light] ${
              selectedDate ? 'text-brown' : 'text-transparent'
            }`}
          />
          {!selectedDate && (
            <span className='absolute left-11 top-1/2 -translate-y-1/2 text-[#9b8b7d] pointer-events-none text-sm'>
              Select a date
            </span>
          )}
        </div>

        <div>
          <label className='block text-sm font-semibold text-brown mb-1.5'>
            Your name
          </label>
          <input
            type='text'
            name='fullName'
            value={form.fullName}
            onChange={handleChange}
            required
            placeholder='Full name'
            className='w-full px-4 py-2.5 rounded-xl bg-card border border-border text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40'
          />
        </div>

        <div>
          <label className='block text-sm font-semibold text-brown mb-1.5'>
            Phone
          </label>
          <input
            type='tel'
            name='phone'
            value={form.phone}
            onChange={handleChange}
            required
            placeholder='+91 9...'
            className='w-full px-4 py-2.5 rounded-xl bg-card border border-border text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40'
          />
        </div>

        <div>
          <label className='block text-sm font-semibold text-brown mb-1.5'>
            Event
          </label>
          <input
            type='text'
            name='event'
            value={form.event}
            onChange={handleChange}
            required
            placeholder='Wedding, engagement...'
            className='w-full px-4 py-2.5 rounded-xl bg-card border border-border text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40'
          />
        </div>

        <div>
          <label className='block text-sm font-semibold text-brown mb-1.5'>
            Notes
          </label>
          <textarea
            name='notes'
            value={form.notes}
            onChange={handleChange}
            rows={4}
            placeholder='Special requests, timing, catering...'
            className='w-full px-4 py-2.5 rounded-xl bg-card border border-border text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none'
          />
        </div>

        <div>
          <p className='text-xs font-bold uppercase tracking-[4px] text-[#b54848] mb-3'>
            QR payment
          </p>
          <input
            ref={fileRef}
            type='file'
            accept='image/png,image/jpeg,image/jpg'
            onChange={handleFileChange}
            className='hidden'
            id='payment-screenshot'
          />
          <label
            htmlFor='payment-screenshot'
            className='flex flex-col items-center justify-center gap-2 w-full py-8 rounded-xl border-2 border-dashed border-[#dcc9b5] bg-card/60 cursor-pointer hover:bg-card hover:border-gold/50 transition'
          >
            <FaCloudUploadAlt className='text-2xl text-muted' />
            <span className='text-sm font-medium text-brown'>
              Upload payment screenshot
            </span>
            <span className='text-xs text-muted'>PNG, JPG up to 5MB</span>
            {paymentFile && (
              <span className='text-xs text-gold font-medium mt-1'>
                {paymentFile.name}
              </span>
            )}
          </label>
        </div>

        <button
          type='submit'
          className='w-full text-[20px] bg-gradient-to-r from-[#cbc212] to-gold text-white font-semibold py-3 rounded-full shadow-lg hover:scale-[1.02] transition duration-300'
        >
          Confirm booking
        </button>
      </form>

      <a
        href='https://wa.me/919876543210'
        target='_blank'
        rel='noopener noreferrer'
        className='mt-6 flex items-center justify-center gap-2 text-sm text-muted hover:text-gold transition'
      >
        <FaWhatsapp className='text-lg text-[#25D366]' />
        Or chat on WhatsApp
      </a>
    </div>
  )
}

export default BookingForm
