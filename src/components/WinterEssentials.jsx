export default function WinterEssentials() {
  return (
    <section
      id='discover-essential-collections'
      className='w-full pt-4 md:pt-8 lg:pt-12'
    >
      {/* Heading & Subtitle */}
      <div className='max-w-[260px] md:max-w-md lg:max-w-xl mx-auto px-4 pb-8 md:pb-12 text-center'>
        <h2 className='text-base md:text-xl font-semibold tracking-[0.14em] uppercase mb-2.5'>
          Discover Winter Essentials
        </h2>
        <p className='text-xs md:text-sm font-light text-neutral-600 leading-[1.4]'>
          Embrace the chill in style with us. From cozy knits to chic outerwear,
          we&apos;ve got everything you need to stay warm and fashionable this
          season.
        </p>
      </div>

      {/* 3-Column Grid on Desktop (1366px), 1-Column on Mobile/Tablet */}
      <div className='w-full grid grid-cols-1 lg:grid-cols-3'>
        {/* Kartu 1 di Desktop: MEN */}
        <div className='relative w-full h-[360px] md:h-[600px] lg:h-[640px] bg-neutral-900 overflow-hidden'>
          <img
            src='/assets/New-Collection/New-Collection-Men.png'
            alt='Men Winter Essentials'
            className='w-full h-full object-cover object-top'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent' />

          <div className='absolute inset-x-0 bottom-10 md:bottom-12 px-4 text-center text-white'>
            <h3 className='text-base md:text-xl font-semibold tracking-[0.14em] uppercase mb-4'>
              Men
            </h3>
            <a
              href='#men'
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
        </div>

        {/* Kartu 2 di Desktop (Urutan Pertama di Mobile/Tablet): NEW COLLECTION */}
        <div className='order-first lg:order-none relative w-full h-[360px] md:h-[600px] lg:h-[640px] bg-neutral-900 overflow-hidden'>
          <img
            src='/assets/New-Collection/New-Collection-1.png'
            alt='New Collection Winter Essentials'
            className='w-full h-full object-cover object-top'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent' />

          <div className='absolute inset-x-0 bottom-10 md:bottom-12 px-4 text-center text-white'>
            <h3 className='text-base md:text-xl font-semibold tracking-[0.14em] uppercase mb-4'>
              New Collection
            </h3>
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
        </div>

        {/* Kartu 3 di Desktop: WOMEN */}
        <div className='relative w-full h-[360px] md:h-[600px] lg:h-[640px] bg-neutral-900 overflow-hidden'>
          <img
            src='/assets/New-Collection/New-Collection-Women.png'
            alt='Women Winter Essentials'
            className='w-full h-full object-cover object-top'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent' />

          <div className='absolute inset-x-0 bottom-10 md:bottom-12 px-4 text-center text-white'>
            <h3 className='text-base md:text-xl font-semibold tracking-[0.14em] uppercase mb-4'>
              Women
            </h3>
            <a
              href='#women'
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
        </div>
      </div>
    </section>
  );
}
