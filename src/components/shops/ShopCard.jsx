import { FaStore, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'

function ShopCard({ shop }) {
  const isAvailable = shop.status === 'available'

  return (
    <article className='bg-card border border-border rounded-[24px] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300'>
      <div className='relative'>
        <img
          src={shop.image}
          alt={shop.name}
          className='w-full aspect-[5/3] object-cover'
        />
        <span
          className={`absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm ${
            isAvailable
              ? 'bg-emerald-600/90 text-white'
              : 'bg-[#8b3a42]/90 text-white'
          }`}
        >
          {isAvailable ? 'Available' : 'Filled'}
        </span>
      </div>

      <div className='p-5'>
        <div className='flex items-center justify-between text-sm mb-3'>
          <span className='text-muted font-medium'>{shop.id}</span>
          <span className='text-brown font-bold'>{shop.price}</span>
        </div>

        <div className='flex items-center gap-2 mb-1'>
          <FaStore className='text-[#b54848] text-sm shrink-0' />
          <h3 className='font-serif text-xl text-brown font-medium leading-tight'>
            {shop.name}
          </h3>
        </div>

        <p className='text-muted text-sm mb-4 pl-6'>{shop.category}</p>

        <div className='space-y-2 text-sm text-muted border-t border-border pt-4'>
          <p className='flex items-center gap-2'>
            <FaMapMarkerAlt className='text-[#b54848] shrink-0' />
            {shop.location}
          </p>
          <p className='flex items-center gap-2'>
            <FaPhone className='text-[#b54848] shrink-0' />
            {shop.phone}
          </p>
        </div>
      </div>
    </article>
  )
}

export default ShopCard
