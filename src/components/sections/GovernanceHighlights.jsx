// import {
//   FaBalanceScale,
//   FaFileInvoiceDollar,
//   FaHandshake,
//   FaVoteYea,
// } from 'react-icons/fa'

// const highlights = [
//   {
//     icon: FaBalanceScale,
//     title: 'Transparent Governance',
//     desc: 'Open meetings, published minutes, and accountable leadership for every member.',
//   },
//   {
//     icon: FaFileInvoiceDollar,
//     title: 'Fair Maintenance',
//     desc: 'Clear dues structure with digital receipts and timely facility upkeep.',
//   },
//   {
//     icon: FaHandshake,
//     title: 'Member Support',
//     desc: 'Dedicated help desk for shops, residents, and function-hall bookings.',
//   },
//   {
//     icon: FaVoteYea,
//     title: 'Community Voice',
//     desc: 'Polls, suggestions, and issue tracking so every concern is heard.',
//   },
// ]

// function GovernanceHighlights() {
//   return (
//     <section className='bg-cream py-16 lg:py-24'>
//       <div className='max-w-4xl mx-auto px-5 sm:px-8'>
//         <p className='text-center uppercase tracking-[5px] text-[#b54848] text-sm mb-4'>
//           How we operate
//         </p>
//         <h2 className='font-serif text-center text-3xl sm:text-4xl lg:text-5xl text-brown font-medium'>
//           Built on trust,{' '}
//           <span className='italic text-gold font-normal'>together</span>
//         </h2>

//         <div className='mt-12 space-y-5'>
//           {highlights.map((item, index) => {
//             const Icon = item.icon
//             return (
//             <div
//               key={index}
//               className='flex items-start gap-5 sm:gap-6 bg-card border border-border rounded-[28px] p-6 sm:p-8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-300'
//             >
//               <div className='min-w-[56px] h-[56px] sm:min-w-[64px] sm:h-[64px] rounded-full bg-gradient-to-b from-[#dca42f] to-goldDark text-brown text-xl sm:text-2xl flex items-center justify-center shadow-md shrink-0'>
//                 {Icon ? <Icon aria-hidden /> : null}
//               </div>
//               <div>
//                 <h3 className='text-xl sm:text-2xl font-medium text-brown'>
//                   {item.title}
//                 </h3>
//                 <p className='mt-2 text-muted text-base sm:text-lg leading-relaxed'>
//                   {item.desc}
//                 </p>
//               </div>
//             </div>
//             )
//           })}
//         </div>
//       </div>
//     </section>
//   )
// }

// export default GovernanceHighlights
