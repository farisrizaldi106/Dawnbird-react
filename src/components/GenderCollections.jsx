export default function GenderCollections() {
  return (
    <section className='w-full grid grid-cols-1 lg:grid-cols-2'>
      {/* MEN COLLECTION */}
      <div className='relative w-full h-[360px] md:h-[600px] lg:h-[680px] bg-neutral-900 overflow-hidden'>
        <img
          src='/assets/Collection/Mens-collection.png'
          alt='Men Winter Collection'
          className='w-full h-full object-cover object-center'
        />
        <div className='absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45' />

        <div className='absolute inset-0 flex flex-col items-center justify-between py-8 md:py-12 lg:py-14 px-4 text-center'>
          <h2 className='text-white text-base md:text-xl lg:text-2xl font-semibold tracking-[0.15em] uppercase'>
            Men Collection
          </h2>

          <a
            href='#men'
            className='inline-flex items-center gap-2 bg-white text-neutral-900 text-xs font-medium tracking-wide px-6 py-3 hover:bg-neutral-100 transition'
          >
            <span>Shop Now</span>
            <img
              src='/assets/icon/right-arrow-filled.png'
              alt=''
              className='w-3.5 h-3.5 object-contain'
            />
          </a>
        </div>
      </div>

      {/* WOMEN COLLECTION */}
      <div className='relative w-full h-[360px] md:h-[600px] lg:h-[680px] bg-neutral-900 overflow-hidden'>
        <img
          src='/assets/Collection/Women-collection.png.png'
          alt='Women Winter Collection'
          className='w-full h-full object-cover object-center'
        />
        <div className='absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45' />

        <div className='absolute inset-0 flex flex-col items-center justify-between py-8 md:py-12 lg:py-14 px-4 text-center'>
          <h2 className='text-white text-base md:text-xl lg:text-2xl font-semibold tracking-[0.15em] uppercase'>
            Women Collection
          </h2>

          <a
            href='#women'
            className='inline-flex items-center gap-2 bg-white text-neutral-900 text-xs font-medium tracking-wide px-6 py-3 hover:bg-neutral-100 transition'
          >
            <span>Shop Now</span>
            <img
              src='/assets/icon/right-arrow-filled.png'
              alt=''
              className='w-3.5 h-3.5 object-contain'
            />
          </a>
        </div>
      </div>
    </section>
  );
}
