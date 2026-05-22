import { useEffect, useState } from 'react'
import { FaTimes } from 'react-icons/fa'

function RequestShopModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    businessType: '',
  })

  useEffect(() => {
    if (!isOpen) return undefined

    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setForm({ fullName: '', phone: '', businessType: '' })
    onClose()
  }

  return (
    <div
      className='fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6'
      role='dialog'
      aria-modal='true'
      aria-labelledby='request-shop-title'
    >
      <button
        type='button'
        aria-label='Close modal'
        className='absolute inset-0 bg-black/50 backdrop-blur-[2px]'
        onClick={onClose}
      />

      <div className='relative w-full max-w-md bg-[#f5ebe0] border border-border rounded-[28px] shadow-2xl p-7 sm:p-8'>
        <button
          type='button'
          onClick={onClose}
          aria-label='Close'
          className='absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-muted hover:bg-[#efe4d6] hover:text-brown transition'
        >
          <FaTimes />
        </button>

        <h2
          id='request-shop-title'
          className='font-serif text-2xl sm:text-3xl text-brown font-medium pr-8'
        >
          Request a shop
        </h2>
        <p className='mt-2 text-muted text-sm sm:text-base'>
          We&apos;ll get back within 48 hours.
        </p>

        <form onSubmit={handleSubmit} className='mt-7 space-y-4'>
          <input
            type='text'
            name='fullName'
            value={form.fullName}
            onChange={handleChange}
            required
            placeholder='Full name'
            className='w-full px-4 py-3.5 rounded-xl bg-[#faf3eb]/80 border border-[#dcc9b5] text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-[#b54848]/50 focus:border-[#b54848]'
          />
          <input
            type='tel'
            name='phone'
            value={form.phone}
            onChange={handleChange}
            required
            placeholder='Phone'
            className='w-full px-4 py-3.5 rounded-xl bg-[#faf3eb]/80 border border-[#dcc9b5] text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold'
          />
          <input
            type='text'
            name='businessType'
            value={form.businessType}
            onChange={handleChange}
            required
            placeholder='Business type'
            className='w-full px-4 py-3.5 rounded-xl bg-[#faf3eb]/80 border border-[#dcc9b5] text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold'
          />

          <button
            type='submit'
            className='w-full mt-2 py-3.5 rounded-full font-semibold text-brown bg-gradient-to-r from-[#c07800] via-[#dca42f] to-[#e9c47a] shadow-lg hover:scale-[1.02] transition duration-300'
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default RequestShopModal
