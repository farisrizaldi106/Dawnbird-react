export default function Hero() {
  return (
    <section className='relative w-full h-[360px] md:h-[620px] lg:h-[760px] bg-neutral-900 overflow-hidden'>
      <img
        src='/assets/hero/hero-1.png'
        alt='Dawnbird Winter Collection'
        className='w-full h-full object-cover object-top'
      />
      <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent' />

      <div className='absolute inset-x-0 bottom-10 md:bottom-14 lg:bottom-16 px-4 text-center text-white'>
        <h1 className='text-base md:text-2xl lg:text-3xl font-semibold tracking-[0.12em] uppercase mb-4'>
          Stay Warm, Look Cool
        </h1>
        <a
          href='#new-collections'
          className='inline-flex items-center gap-2 bg-white text-neutral-900 text-xs font-medium tracking-wide px-6 py-3 hover:bg-neutral-100 transition'
        >
          <span>Discover</span>
          <img
            src='/assets/icon/right-arrow-filled.png'
            alt=''
            className='w-3.5 h-3.5 object-contain'
          />
        </a>
      </div>
    </section>
  );
}
