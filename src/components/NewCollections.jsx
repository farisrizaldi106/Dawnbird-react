import { useRef } from 'react';
import { newCollections } from '../data/products';

export default function NewCollections() {
  const trackRef = useRef(null);

  const handleNext = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
  };

  return (
    <section id='new-collections' className='w-full py-10 md:py-14 lg:py-16'>
      <div className='max-w-[230px] md:max-w-md lg:max-w-xl mx-auto px-4 text-center'>
        <h2 className='text-base md:text-xl font-semibold tracking-[0.14em] uppercase mb-2.5'>
          New Collections
        </h2>
        <p className='text-xs md:text-sm font-light text-neutral-600 leading-[1.4]'>
          Browse through our curated selection of coats, knitwear, boots, and
          more to ensure you&apos;re ready for whatever winter throws your way.
        </p>
      </div>

      {/* PRODUCT CATEGORIES CAROUSEL / GRID */}
      <div className='relative max-w-[1366px] mx-auto mt-8 md:mt-10'>
        <div
          ref={trackRef}
          className='flex lg:grid lg:grid-cols-4 gap-2 md:gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar px-4 md:px-8 lg:px-12'
        >
          {newCollections.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className='group shrink-0 w-[30.5%] md:w-[31%] lg:w-full snap-start block text-center'
            >
              <div className='bg-[#F5F3EF] aspect-[3/4] flex items-center justify-center p-3 md:p-6 overflow-hidden'>
                <img
                  src={item.image}
                  alt={item.name}
                  className='w-full h-full object-contain group-hover:scale-105 transition duration-300'
                />
              </div>
              <div className='mt-2.5 inline-flex items-center justify-center gap-1.5 text-[11px] md:text-xs font-medium tracking-[0.12em] uppercase'>
                <span>{item.name}</span>
                <img
                  src='/assets/icon/right-arrow-filled.png'
                  alt=''
                  className='w-3 h-3 object-contain'
                />
              </div>
            </a>
          ))}
        </div>

        {/* Floating Next Arrow Button (Mobile & Tablet Only) */}
        <button
          type='button'
          onClick={handleNext}
          aria-label='Next products'
          className='lg:hidden absolute right-2 md:right-4 top-[42%] -translate-y-1/2 w-7 h-7 md:w-8 md:h-8 rounded-full bg-white shadow-md flex items-center justify-center text-neutral-800 hover:bg-neutral-50 transition'
        >
          <svg
            className='w-3.5 h-3.5'
            fill='none'
            stroke='currentColor'
            strokeWidth={2}
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M8.25 4.5l7.5 7.5-7.5 7.5'
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
