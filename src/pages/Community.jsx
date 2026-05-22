import StickySidebarLayout from '../components/layout/StickySidebarLayout'
import ComposePost from '../components/community/ComposePost'
import FeedPost from '../components/community/FeedPost'
import TrendingSidebar from '../components/community/TrendingSidebar'

const feedPosts = [
  {
    author: 'Ramesh Kumar',
    role: 'President',
    time: '2h ago',
    badge: 'ANNOUNCEMENT',
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop',
    content:
      'General Body Meeting on Sunday, 26 May at 10:00 AM in the Function Hall. All members and shop representatives are requested to attend. Agenda includes maintenance budget and AGM planning.',
    attachment: {
      name: 'Meeting-Minutes-Apr-2024.pdf',
      size: '245 KB',
    },
    likes: 48,
    comments: 12,
  },
  {
    author: 'Priya Sharma',
    role: 'Treasurer',
    time: '5h ago',
    badge: 'MEETING',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop',
    content:
      'AGM preparation notes are ready for committee review. Please share feedback on the draft financial summary before Friday.',
    likes: 31,
    comments: 8,
  },
  {
    author: 'MCHS Events',
    role: 'Events Team',
    time: 'Yesterday',
    badge: 'EVENT',
    avatar:
      'https://images.unsplash.com/photo-1529156069898-e53a187ba5bb?w=80&h=80&fit=crop',
    content:
      'Annual community dinner — registrations are open! Join us for an evening of food, music, and fellowship. Member families welcome.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=500&fit=crop',
    likes: 124,
    comments: 24,
  },
  {
    author: 'Maintenance Desk',
    role: 'Facilities',
    time: '2 days ago',
    badge: 'UPDATE',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop',
    content:
      'Parking zone resurfacing is complete. Temporary barriers near Block B will be removed by Thursday. Thank you for your patience.',
    likes: 67,
    comments: 9,
  },
  {
    author: 'Anitha Naidu',
    role: 'Community Coordinator',
    time: '3 days ago',
    badge: 'EVENT',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
    content:
      'Music recital this Saturday at 6 PM — young performers from our community schools. Free entry for all members.',
    image:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&h=500&fit=crop',
    likes: 89,
    comments: 15,
  },
]

const pageHeader = (
  <header className='mb-8 lg:mb-10'>
    <p className='uppercase tracking-[5px] text-[#b54848] text-sm mb-4'>
      Community Feed
    </p>
    <h1 className='font-serif text-4xl sm:text-5xl lg:text-[52px] text-brown font-medium leading-tight'>
      Posts & meetings
    </h1>
  </header>
)

function Community({ isLoggedIn }) {
  return (
    <StickySidebarLayout
      header={pageHeader}
      sidebar={<TrendingSidebar />}
    >
      {/* <ComposePost /> */}
      <ComposePost isLoggedIn={isLoggedIn} />
      {feedPosts.map((post, index) => (
        <FeedPost key={index} post={post} />
      ))}
    </StickySidebarLayout>
  )
}

export default Community
