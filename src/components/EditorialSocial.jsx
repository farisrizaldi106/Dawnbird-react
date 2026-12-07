export default function EditorialSocial() {
  return (
    <section className='w-full mt-10 md:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-2'>
      {/* Kiri di Desktop (Bawah di Mobile/Tablet): LAYERING BASICS */}
      <div className='relative w-full h-[360px] md:h-[600px] lg:h-[680px] bg-neutral-900 overflow-hidden'>
        <img
          src='/assets/socialmedia/layering-basics.png'
          alt='Layering Basics'
          className='w-full h-full object-cover object-center'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent' />

        <div className='absolute inset-x-0 bottom-10 md:bottom-12 lg:bottom-14 px-4 text-center text-white'>
          <h2 className='text-base md:text-xl lg:text-2xl font-semibold tracking-[0.14em] uppercase mb-4'>
            Layering Basics
          </h2>
          <a
            href='#layering'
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

      {/* Kanan di Desktop (Atas di Mobile/Tablet): SOCIAL MEDIA INSTAGRAM */}
      <div className='order-first lg:order-none relative w-full h-[360px] md:h-[600px] lg:h-[680px] bg-neutral-900 overflow-hidden'>
        <img
          src='/assets/socialmedia/socialmedia-1.png'
          alt='Dawnbird Instagram Feed'
          className='w-full h-full object-cover object-center'
        />
      </div>
    </section>
  );
}
