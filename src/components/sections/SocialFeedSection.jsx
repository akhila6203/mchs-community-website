import { Link } from 'react-router-dom'

// import {
//   FaHeart,
//   FaComment,
//   FaShare,
//   FaArrowRight,
//   FaFire,
// } from 'react-icons/fa'
import {
  FaArrowRight,
  FaFire,
} from 'react-icons/fa'

import {
  FiHeart,
  FiMessageCircle,
  FiSend,
  FiDownload,
} from 'react-icons/fi'

import { HiOutlineHashtag } from 'react-icons/hi'

/* POSTS */

const posts = [

  {
    author: 'Ramesh Kumar',
    role: 'President',
    time: '2h ago',
    badge: 'ANNOUNCEMENT',

    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop',

    content:
      'General Body Meeting on Sunday, 26 May at 10:00 AM in the Function Hall. All members and shop representatives are requested to attend.',

    image:
      'https://media.istockphoto.com/id/1145049436/photo/group-attending-neighborhood-meeting-listening-to-speaker-in-community-center.webp?a=1&b=1&s=612x612&w=0&k=20&c=rl6QDbW3WP1FQldjS3_0NJRaa-fN4fO0v7cO3xmSgas=',

    likes: 48,
    comments: 12,
  },

  {
    author: 'Priya Sharma',
    role: 'Treasurer',
    time: '5h ago',
    badge: 'MEETING',
    attachment: {
      name: 'AGM-Preparation-Notes.pdf',
      size: '2.4 MB',
    },
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop',

    content:
      'AGM preparation notes are ready for committee review. Please share feedback before Friday evening.',

    likes: 31,
    comments: 8,
  },
  {
    author: 'Ananya Sharma',
    role: 'Community Coordinator',
    time: '3 days ago',
    badge: 'EVENT',

    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',

    content:
      'Music recital this Saturday at 6 PM. Free entry for all members and families.',

    image:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200',

    likes: 89,
    comments: 15,
  },

]

/* CATEGORIES */

const categories = [

  {
    name: 'Announcements',
    count: 23,
  },

  {
    name: 'Meetings',
    count: 8,
  },

  {
    name: 'Events',
    count: 14,
  },

  {
    name: 'Updates',
    count: 9,
  },

  {
    name: 'Photos',
    count: 16,
  },

]

/* TRENDING TAGS */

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

/* BADGES */

const badgeStyles = {

  ANNOUNCEMENT: 'bg-[#f3d4d6] text-[#8b3a42]',

  MEETING: 'bg-[#fce8d4] text-[#9a5b20]',

  EVENT: 'bg-[#f8e0ec] text-[#8b3a5c]',

  UPDATE: 'bg-[#e8f0f3] text-[#3a5c6b]',

}

function SocialFeedSection() {

  const handleShare = async (post) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.author,
          text: post.content,
          url: window.location.href,
        })
      } catch (error) {
        console.log(error)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied!')
    }
  }

  return (
    <section className='bg-[#f8f1e8]  py-16 sm:py-20 lg:py-24'>
     {/* <section className='bg-[#fdf8f3] py-16 sm:py-20 lg:py-24 overflow-hidden'> */}

      <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10'>

        {/* TOP HEADER */}

        <div className='flex items-start sm:items-center justify-between gap-5 flex-wrap mb-12'>

          {/* LEFT */}

          <div>

            <p className='uppercase tracking-[4px] text-[#b54848] text-[12px] sm:text-sm mb-4'>

              Community Feed

            </p>

            <h2 className='font-serif text-[34px] sm:text-[42px] lg:text-[56px] leading-[1.1] text-[#1d1713]'>

              What&apos;s happening,

              <span className='italic text-[#d4a038] font-normal'>
                {' '}today
              </span>

            </h2>

          </div>

          {/* RIGHT BUTTON */}

          <Link
            to='/community'
            className='inline-flex items-center gap-3 bg-gradient-to-r from-[#dbb418] to-gold text-white font-semibold px-4 sm:px-5 py-2.5 rounded-full shadow-lg hover:scale-105 transition duration-300'
          >
            Open Feed
            <FaArrowRight />
          </Link>

        </div>

        {/* MAIN GRID */}
        <div className='grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-8 lg:gap-10 items-start'>
        {/* <div className='grid lg:grid-cols-[1fr_340px] gap-8 lg:gap-10 items-start'> */}

          {/* LEFT FEED */}
          <div className='space-y-6 min-w-0'>
          {/* <div className='space-y-6'> */}

            {

              posts.map((post, index) => {

                const badgeClass =
                  badgeStyles[post.badge] ?? badgeStyles.UPDATE

                return (

                  <article
                    key={index}
                    className='bg-white border border-[#eadbc8] rounded-[28px] overflow-hidden shadow-sm hover:shadow-md transition duration-300'
                  >

                    {/* TOP */}

                    <div className='p-5 sm:p-6'>

                      <div className='flex items-start justify-between gap-4'>

                        {/* USER */}

                        <div className='flex items-center gap-3 min-w-0'>

                          <img
                            src={post.avatar}
                            alt=''
                            className='w-11 h-11 rounded-full object-cover ring-2 ring-[#e6cda8] shrink-0'
                          />

                          <div className='min-w-0'>

                            <h3 className='font-semibold text-[#1d1713] text-sm sm:text-base truncate'>

                              {post.author}

                            </h3>

                            <p className='text-[#6f6257] text-xs sm:text-sm'>

                              {post.role} · {post.time}

                            </p>

                          </div>

                        </div>

                        {/* BADGE */}

                        <span
                          className={`shrink-0 text-[10px] sm:text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full ${badgeClass}`}
                        >

                          {post.badge}

                        </span>

                      </div>

                      {/* CONTENT */}

                      <p className='mt-5 text-[#5f5348] leading-8 text-sm sm:text-base'>

                        {post.content}

                      </p>
                      {
                        post.attachment && (

                          <div className='mt-5 flex items-center gap-4 bg-[#f8f1e8] border border-[#eadbc8] rounded-2xl p-4'>

                            <div className='w-12 h-12 rounded-xl bg-[#fff] border border-[#eadbc8] flex items-center justify-center text-[#c55b5b] text-xl shrink-0'>

                              📄

                            </div>

                            <div className='min-w-0 flex-1'>

                              <p className='font-medium text-[#1d1713] text-sm truncate'>

                                {post.attachment.name}

                              </p>

                              <p className='text-xs text-[#7a6c60]'>

                                {post.attachment.size}

                              </p>

                            </div>

                            <button
                              type='button'
                              className='flex items-center gap-2 text-sm font-semibold text-[#b87b00] hover:underline shrink-0'
                            >

                              <FiDownload />

                              Download

                            </button>

                          </div>

                        )

                      }

                    </div>

                    {/* IMAGE */}

                    {

                      post.image && (

                        <img
                          src={post.image}
                          alt=''
                          className='w-full aspect-[16/9] object-cover'
                        />

                      )

                    }

                    {/* BOTTOM */}
                    <div className='px-5 sm:px-6 py-4 border-t border-[#eadbc8] flex items-center justify-between text-sm text-[#6f6257]'>
                      <div className='flex items-center gap-6'>

                        {/* LIKE */}
                        <button
                          type='button'
                          className='flex items-center gap-2 hover:text-[#d4a038] transition'
                        >

                          <FiHeart className='text-[19px]' />

                          {post.likes}

                        </button>

                        {/* COMMENTS */}

                        <button
                          type='button'
                          className='flex items-center gap-2 hover:text-[#d4a038] transition'
                        >

                          <FiMessageCircle className='text-[19px]' />

                          {post.comments}

                        </button>

                      </div>

                      {/* SHARE */}

                      <button
                        type='button'
                        onClick={() => handleShare(post)}
                        className='flex items-center gap-2 hover:text-[#d4a038] transition'
                      >

                        <FiSend className='text-[18px]' />

                        Share

                      </button>

                    </div>
                   

                  </article>

                )

              })

            }

          </div>

          {/* RIGHT SIDEBAR */}
          <div className='relative lg:sticky lg:top-24 self-start space-y-6'>
          {/* <div className='lg:sticky lg:top-24 space-y-6'> */}

            {/* TRENDING */}

            <div className='bg-white border border-[#eadbc8] rounded-[28px] p-6 shadow-sm'>

              <div className='flex items-center gap-3 mb-5'>

                <div className='w-11 h-11 rounded-full bg-gradient-to-r from-[#e0ce10] to-gold text-white flex items-center justify-center'>

                  <FaFire />

                </div>

                <h3 className='font-serif text-2xl text-[#1d1713]'>

                  Trending

                </h3>

              </div>

              <div className='flex flex-wrap gap-2.5'>

                {

                  tags.map((tag) => (

                    <button
                      key={tag}
                      type='button'
                      className='text-sm text-[#5f5348] bg-[#f5efe6] border border-[#eadbc8] px-3 py-2 rounded-full hover:bg-[#efe4d6] hover:text-[#1d1713] transition'
                    >

                      {tag}

                    </button>

                  ))

                }

              </div>

            </div>

            {/* CATEGORIES */}

            <div className='bg-white border border-[#eadbc8] rounded-[28px] p-6 shadow-sm'>

              <div className='flex items-center gap-3 mb-6'>

                <div className='w-11 h-11 rounded-full bg-gradient-to-r from-[#e0ce10] to-gold text-white flex items-center justify-center'>

                  <HiOutlineHashtag />

                </div>

                <h3 className='font-serif text-2xl text-[#1d1713]'>

                  Categories

                </h3>

              </div>

              <div className='space-y-4'>

                {

                  categories.map((item, index) => (

                    <div
                      key={index}
                      className='flex items-center justify-between border-b border-[#efe4d6] pb-4 last:border-b-0 last:pb-0'
                    >

                      <p className='text-[#3a2d25] font-medium'>

                        {item.name}

                      </p>

                      <span className='min-w-[36px] h-[36px] rounded-full bg-[#f5efe6] flex items-center justify-center text-sm font-semibold text-[#8b5a1e]'>

                        {item.count}

                      </span>

                    </div>

                  ))

                }

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  )

}
export default SocialFeedSection
