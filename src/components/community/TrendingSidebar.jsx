import { FaPlus } from 'react-icons/fa'

const tags = [
  '#Wedding2024',
  '#GeneralBody',
  '#MusicRecital',
  '#Maintenance',
  '#ShopOwners',
  '#AGM2025',
  '#ParkingUpdate',
  '#CommunityDinner',
]

function TrendingSidebar() {
  return (
    <>
      <div className='bg-card border border-border rounded-[28px] p-6 shadow-sm'>
        <h2 className='font-serif text-2xl text-brown font-medium mb-5'>
          Trending
        </h2>
        <div className='flex flex-wrap gap-2.5'>
          {tags.map((tag) => (
            <button
              key={tag}
              type='button'
              className='text-sm text-muted bg-[#f5efe6] border border-border px-3 py-1.5 rounded-full hover:bg-[#efe4d6] hover:text-brown transition'
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <button
        type='button'
        className='w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#cbc212] to-gold text-white font-semibold py-4 rounded-[20px] shadow-lg hover:scale-[1.02] transition duration-300'
      >
        <FaPlus />
        Create meeting
      </button>
    </>
  )
}

export default TrendingSidebar
