import { Link } from 'react-router-dom'

import {
  MdStorefront,
} from 'react-icons/md'
import {
  FiArrowRight,
} from 'react-icons/fi'

const stores = [
  {
    id: 'S-001',
    available: true,
    name: 'Sri Lakshmi Mart',
    tag: 'Grocery',
    image:
      'https://images.unsplash.com/photo-1644501810962-3a7428e1df93?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TWFydHxlbnwwfHwwfHx8MA%3D%3D',
    tagColor: 'bg-teal-100 text-teal-800',
  },
  {
    id: 'S-002',
    available: false,
    name: 'Annapurna Foods',
    tag: 'Restaurant',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=280&fit=crop',
    tagColor: 'bg-rose-100 text-rose-800',
  },
  {
    id: 'S-003',
      available: true,
    name: 'City Pharmacy',
    tag: 'Health',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=280&fit=crop',
    tagColor: 'bg-sky-100 text-sky-800',
  },
  {
    id: 'S-004',
      available: true,
    name: 'Style Studio',
    tag: 'Fashion',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=280&fit=crop',
    tagColor: 'bg-violet-100 text-violet-800',
  },
  {
    id: 'S-005',
      available: true,
    name: 'Tech Hub',
    tag: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=280&fit=crop',
    tagColor: 'bg-amber-100 text-amber-900',
  },
  {
    id: 'S-006',
      available: false,
    name: 'Green Leaf',
    tag: 'Organic',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=280&fit=crop',
    tagColor: 'bg-emerald-100 text-emerald-800',
  },
  {
    id: 'S-007',
      available: true,
    name: 'Book Nook',
    tag: 'Books',
    image:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=280&fit=crop',
    tagColor: 'bg-indigo-100 text-indigo-800',
  },
  {
    id: 'S-008',
    available: false,
    name: 'Fresh Bloom',
    tag: 'Florist',
    image:
      'https://plus.unsplash.com/premium_photo-1676475964992-6404b8db0b53?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zmxvd2Vyc3xlbnwwfHwwfHx8MA%3D%3D',
    tagColor: 'bg-pink-100 text-pink-800',
  },
]

function StoresGridSection() {
  return (
    <section className='bg-cream py-16 lg:py-24'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10'>
        <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12'>
          <div>
            <p className='uppercase tracking-[5px] text-[#b54848] text-sm mb-3'>
              Community Shops
            </p>
            <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl text-brown font-medium'>
              <span className='italic text-gold font-normal'>24</span> of 40
              thriving
            </h2>
            <p className='mt-4 text-[#5f5348] text-base sm:text-lg leading-7 max-w-2xl'>
              Forty community-owned shops support the local economy. Browse what's available — request your space.</p>
          </div>
          <Link
            to='/shops'
            className='inline-flex w-fit items-center gap-2 bg-gradient-to-r from-[#e0ce10] to-gold text-white font-semibold px-4 sm:px-5 py-2.5 rounded-full shadow-lg hover:scale-105 transition duration-300 shrink-0'
          >
            View All
            <FiArrowRight className='text-lg' />
           
          </Link>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-4 gap-5 lg:gap-6'>
          {stores.map((store, index) => (
            <article
              key={index}
              className='group bg-card border border-border rounded-[20px] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300'
            >
              {/* <div className='aspect-[4/3] overflow-hidden'> */}
              <div className='relative aspect-[4/3] overflow-hidden'>
                <img
                  src={store.image}
                  alt={store.name}
                  className='w-full h-full object-cover group-hover:scale-105 transition duration-500'
                />
                <div
                  className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-semibold shadow-md backdrop-blur-sm border
                  ${
                    store.available
                      ? 'bg-green-100/90 text-green-700 border-green-200'
                      : 'bg-red-100/90 text-red-700 border-red-200'
                  }`}
                >

                  {store.available ? 'Available' : 'Filled'}

                </div>
              </div>
             <div className='p-4 sm:p-5'>
                {/* SHOP ID + CATEGORY */}
                <p className='text-[11px] sm:text-xs  tracking-[1px] text-[#8c7b6b] font-medium'>
                  {store.id} · {store.tag}
                </p>
                {/* NAME */}
                <div className='mt-2 flex items-center gap-2'>
                  <div className='w-8 h-8 rounded-full bg-[#f5efe6] border border-[#eadbc8] flex items-center justify-center shrink-0'>
                    <MdStorefront className='text-[#f23805] text-[18px]' />

                  </div>

                  <h3 className='font-semibold text-[#1d1713] text-sm sm:text-base line-clamp-1'>

                    {store.name}

                  </h3>

                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StoresGridSection
