const Dashboard = () => {
  return (
    <section className='rounded-2xl border border-sand/80 bg-white/50 px-5 py-6 shadow-[0_22px_52px_-44px_rgba(61,47,36,0.6)] sm:px-7 sm:py-8'>
      <p className='text-[10px] font-semibold uppercase tracking-[0.24em] text-sage-deep'>
        Overview
      </p>
      <h1 className='mt-2 font-serif text-2xl text-brown sm:text-3xl'>Dashboard</h1>
      <p className='mt-2 max-w-xl text-sm leading-relaxed text-brown/65'>
        Welcome to the Aryabhumi admin panel. Use the navigation above to manage
        products and orders.
      </p>
    </section>
  )
}

export default Dashboard
