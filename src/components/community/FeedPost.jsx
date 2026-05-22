// import { FaHeart, FaComment, FaShare, FaFilePdf, FaDownload } from 'react-icons/fa'
import {
  MdFavoriteBorder,
  MdOutlineChatBubbleOutline,
  MdOutlineShare,
  MdPictureAsPdf,
  MdOutlineFileDownload,
} from 'react-icons/md'

const badgeStyles = {
  ANNOUNCEMENT: 'bg-[#f3d4d6] text-[#8b3a42]',
  MEETING: 'bg-[#fce8d4] text-[#9a5b20]',
  EVENT: 'bg-[#f8e0ec] text-[#8b3a5c]',
  UPDATE: 'bg-[#e8f0f3] text-[#3a5c6b]',
}

function FeedPost({ post }) {
  const badgeClass = badgeStyles[post.badge] ?? badgeStyles.UPDATE

  return (
    <article className='bg-card border border-border rounded-[28px] overflow-hidden shadow-sm hover:shadow-md transition duration-300 mb-6'>
      <div className='p-5 sm:p-6'>
        <div className='flex items-start justify-between gap-4'>
          <div className='flex gap-3 min-w-0'>
            <img
              src={post.avatar}
              alt=''
              className='w-11 h-11 rounded-full object-cover ring-2 ring-[#e6cda8] shrink-0'
            />
            <div className='min-w-0'>
              <p className='font-semibold text-brown truncate'>{post.author}</p>
              <p className='text-sm text-muted'>
                {post.role} · {post.time}
              </p>
            </div>
          </div>
          <span
            className={`shrink-0 text-[10px] sm:text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full ${badgeClass}`}
          >
            {post.badge}
          </span>
        </div>

        <p className='mt-5 text-muted leading-relaxed'>{post.content}</p>

        {post.attachment && (
          <div className='mt-5 flex items-center gap-4 bg-[#f5efe6] border border-border rounded-2xl p-4'>
            <div className='w-12 h-12 rounded-xl bg-[#f3d4d6] flex items-center justify-center text-[#b54848] text-xl shrink-0'>
              {/* <FaFilePdf /> */}
              <MdPictureAsPdf />
            </div>
            <div className='min-w-0 flex-1'>
              <p className='font-medium text-brown text-sm truncate'>
                {post.attachment.name}
              </p>
              <p className='text-xs text-muted'>{post.attachment.size}</p>
            </div>
            <button
              type='button'
              className='flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline shrink-0'
            >
              {/* <FaDownload className='text-xs' /> */}
              <MdOutlineFileDownload className='text-base' />
              Download
            </button>
          </div>
        )}
      </div>

      {post.image && (
        <img
          src={post.image}
          alt=''
          className='w-full aspect-[16/9] object-cover'
        />
      )}

      <div className='px-5 sm:px-6 py-4 border-t border-border flex items-center justify-between text-sm text-muted'>
        <div className='flex items-center gap-5'>
          <button
            type='button'
            className='flex items-center gap-2 hover:text-gold transition'
          >
            {/* <FaHeart className='text-gold' /> */}
            <MdFavoriteBorder className='text-[20px]' />
            {post.likes}
          </button>
          <button
            type='button'
            className='flex items-center gap-2 hover:text-gold transition'
          >
            {/* <FaComment /> */}
            <MdOutlineChatBubbleOutline className='text-[19px]' />
            {post.comments}
          </button>
        </div>
        <button
  type='button'
  onClick={() => {
    if (navigator.share) {
      navigator.share({
        title: post.author,
        text: post.content,
        url: window.location.href,
      })
    } else {
      alert('Sharing not supported on this browser')
    }
  }}
  className='flex items-center gap-2 hover:text-gold transition'
>
  <MdOutlineShare className='text-[20px]' />
  Share
</button>
        {/* <button
          type='button'
          className='flex items-center gap-2 hover:text-gold transition'
        >
          <FaShare />
          Share
        </button> */}
      </div>
    </article>
  )
}

export default FeedPost
