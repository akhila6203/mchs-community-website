function StickySidebarLayout({ header, children, sidebar }) {
  return (
    <div className='bg-cream min-h-screen'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-20'>
        {header}

        <div className='grid lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px] gap-8 lg:gap-10 items-start'>
          <div className='min-w-0'>{children}</div>

          <aside className='lg:sticky lg:top-24 lg:self-start w-full space-y-5'>
            {sidebar}
          </aside>
        </div>
      </div>
    </div>
  )
}

export default StickySidebarLayout
