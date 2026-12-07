import { useRef } from 'react';

export default function ProductCarousel({ title, products }) {
  const trackRef = useRef(null);

  const handleNext = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
  };

  return (
    <section className='max-w-[1366px] mx-auto mt-10 md:mt-14 lg:mt-20'>
      <h2 className='text-center text-sm md:text-base lg:text-lg font-medium tracking-[0.18em] uppercase mb-6 md:mb-8'>
        {title}
      </h2>

      <div className='relative'>
        <div
          ref={trackRef}
          className='flex gap-2 md:gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar px-4 md:px-8 lg:px-12'
        >
          {products.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className='group shrink-0 w-[30.5%] md:w-[31%] lg:w-[18.2%] snap-start flex flex-col items-center text-center'
            >
              <div className='w-full aspect-[3/4] bg-[#F5F2EE] flex items-center justify-center p-4 mb-3 overflow-hidden'>
                <img
                  src={item.image}
                  alt={item.name}
                  className='w-full h-full object-contain group-hover:scale-105 transition duration-300'
                />
              </div>
              <h3 className='text-[11px] md:text-xs font-medium tracking-wider uppercase text-neutral-900'>
                {item.name}
              </h3>
              <p className='text-[11px] md:text-xs text-neutral-500 mt-1'>
                {item.price}
              </p>
            </a>
          ))}
        </div>

        <button
          type='button'
          onClick={handleNext}
          aria-label={`Next ${title}`}
          className='absolute right-2 md:right-4 lg:right-8 top-[38%] -translate-y-1/2 w-7 h-7 md:w-8 md:h-8 lg:w-10 lg:h-10 rounded-full bg-white shadow-md flex items-center justify-center text-neutral-800 hover:bg-neutral-50 transition'
        >
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M9 5l7 7-7 7'
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
