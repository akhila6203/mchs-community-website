import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaSearch } from 'react-icons/fa'

import { shops } from '../data/shopsData'
import ShopCard from '../components/shops/ShopCard'
import RequestShopModal from '../components/shops/RequestShopModal'

const filters = [
  { key: 'all', label: 'All' },
  { key: 'available', label: 'Available' },
  { key: 'filled', label: 'Filled' },
]

function Shops() {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)

  const filteredShops = useMemo(() => {
    const query = search.trim().toLowerCase()

    return shops.filter((shop) => {
      const matchesFilter =
        activeFilter === 'all' || shop.status === activeFilter

      const matchesSearch =
        !query ||
        shop.name.toLowerCase().includes(query) ||
        shop.category.toLowerCase().includes(query) ||
        shop.id.toLowerCase().includes(query) ||
        shop.location.toLowerCase().includes(query) ||
        shop.phone.includes(query)

      return matchesFilter && matchesSearch
    })
  }, [search, activeFilter])

  return (
    <div className='bg-cream min-h-screen'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-20'>
        {/* Breadcrumb */}
        <p className='text-sm text-red-500 mb-6 uppercase'>
          {/* <Link to='/' className='hover:text-gold transition'>
            Home
          </Link>
          <span className='mx-2'>/</span> */}
          <span className=' text-red-600/50 '>Shops</span>
        </p>

        {/* Title row */}
        <div className='flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8'>
          <div>
            <h1 className='font-serif text-3xl sm:text-4xl lg:text-[42px] text-brown font-medium leading-tight'>
              All 40 community shops
            </h1>
            <p className='mt-3 text-gray-500 text-[16px] max-w-2xl'>
              Filter, browse, request a space.
            </p>
          </div>

          <button
            type='button'
            onClick={() => setModalOpen(true)}
            className='shrink-0 self-start bg-gradient-to-r from-[#cbc212] to-gold text-white font-semibold px-6 py-2 rounded-full shadow-lg hover:scale-105 transition duration-300'
          >
            Request a shop
          </button>
        </div>

        {/* Search + filters */}
        <div className='flex flex-col lg:flex-row lg:items-center gap-4 mb-10'>
          <div className='relative flex-1 max-w-xl'>
            <FaSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-muted' />
            <input
              type='search'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search a shop...'
              className='w-full pl-11 pr-4 py-2 rounded-full bg-card border border-border text-brown placeholder:text-[#9b8b7d] focus:outline-none focus:ring-2 focus:ring-gold/40 shadow-sm'
            />
          </div>

          <div className='flex flex-wrap gap-2'>
            {filters.map((f) => (
              <button
                key={f.key}
                type='button'
                onClick={() => setActiveFilter(f.key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition duration-300 ${
                  activeFilter === f.key
                    ? 'bg-gradient-to-r from-[#cbc212] to-gold text-white shadow-md'
                    : 'bg-card border border-border text-muted hover:text-brown hover:border-[#dcc9b5]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        {/* <p className='text-muted text-sm mb-6'>
          Showing {filteredShops.length} of {shops.length} shops
          {search.trim() ? ` for "${search.trim()}"` : ''}
        </p> */}

        {/* Shop grid */}
        {filteredShops.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {filteredShops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </div>
        ) : (
          <div className='bg-card border border-border rounded-[28px] p-12 text-center'>
            <p className='font-serif text-2xl text-brown'>No shops found</p>
            <p className='mt-2 text-muted'>
              Try a different search or filter.
            </p>
          </div>
        )}
      </div>

      <RequestShopModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  )
}

export default Shops
