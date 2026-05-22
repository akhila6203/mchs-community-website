import { recentReports } from '../../data/recentReportsData'

const statusStyles = {
  PENDING: 'bg-amber-100 text-amber-800',
  PROCESSING: 'bg-sky-100 text-sky-800',
  COMPLETED: 'bg-emerald-100 text-emerald-800',
  FAKE: 'bg-[#f3d4d6] text-[#8b3a42]',
}

function RecentReports() {
  return (
    <div className='bg-[#f8f1e8] border border-border rounded-[24px] p-4 sm:p-5 shadow-sm h-fit lg:sticky lg:top-24'>
      <h2 className='font-serif text-xl sm:text-2xl text-brown font-medium mb-5'>
        Recent reports
      </h2>

      <ul className='divide-y divide-[#e6dcd0]'>
        {recentReports.map((report) => (
          <li
            key={report.id}
            className='flex items-center gap-3 py-3 first:pt-0 last:pb-0'
          >
            <img
              src={report.image}
              alt=''
              className='w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover shrink-0 shadow-sm'
            />

            <div className='min-w-0 flex-1'>
              <p className='font-semibold text-brown text-sm leading-snug'>
                {report.title}
              </p>
              <p className='text-muted text-xs sm:text-sm mt-1'>
                {report.location} · {report.id}
              </p>
            </div>

            <span
            className={`shrink-0 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                statusStyles[report.status] ?? statusStyles.PENDING
              }`}
            >
              {report.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RecentReports
