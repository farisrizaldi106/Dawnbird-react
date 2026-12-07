import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className='sticky top-0 z-50 bg-white border-b border-neutral-100'>
      <nav className='max-w-[1366px] mx-auto px-4 md:px-8 lg:px-12 h-14 lg:h-16 flex items-center justify-between'>
        {/* Desktop Left Menu (Muncul di 1366px) */}
        <div className='hidden lg:flex items-center space-x-8 text-xs font-medium tracking-widest uppercase'>
          <a href='#men' className='hover:text-neutral-500 transition'>
            Men
          </a>
          <a href='#women' className='hover:text-neutral-500 transition'>
            Women
          </a>
          <a href='#accessories' className='hover:text-neutral-500 transition'>
            Accessories
          </a>
        </div>

        {/* Brand Logo (Kiri di Mobile/Tablet, Tengah di Desktop) */}
        <a
          href='#'
          className='text-base lg:text-lg font-bold tracking-[0.2em] uppercase'
        >
          DAWNBIRD.
        </a>

        {/* Desktop Right Menu (Muncul di 1366px) */}
        <div className='hidden lg:flex items-center text-xs font-medium tracking-widest uppercase'>
          <a href='#about' className='hover:text-neutral-500 transition'>
            About Us
          </a>
        </div>

        {/* Mobile & Tablet Hamburger Button (Sembunyi di 1366px) */}
        <button
          type='button'
          onClick={() => setIsOpen(!isOpen)}
          aria-label='Open Menu'
          className='lg:hidden p-2 -mr-2 text-neutral-900 focus:outline-none'
        >
          <svg
            className='w-5 h-5'
            fill='none'
            stroke='currentColor'
            strokeWidth={1.5}
            viewBox='0 0 24 24'
          >
            {isOpen ? (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M6 18L18 6M6 6l12 12'
              />
            ) : (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5'
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile & Tablet Drawer Menu */}
      {isOpen && (
        <div className='lg:hidden bg-white border-b border-neutral-200 px-4 md:px-8 pt-2 pb-6 space-y-4'>
          <a
            href='#men'
            onClick={() => setIsOpen(false)}
            className='block text-xs font-medium tracking-widest uppercase py-2 border-b border-neutral-100'
          >
            Men
          </a>
          <a
            href='#women'
            onClick={() => setIsOpen(false)}
            className='block text-xs font-medium tracking-widest uppercase py-2 border-b border-neutral-100'
          >
            Women
          </a>
          <a
            href='#accessories'
            onClick={() => setIsOpen(false)}
            className='block text-xs font-medium tracking-widest uppercase py-2 border-b border-neutral-100'
          >
            Accessories
          </a>
          <a
            href='#about'
            onClick={() => setIsOpen(false)}
            className='block text-xs font-medium tracking-widest uppercase py-2'
          >
            About Us
          </a>
        </div>
      )}
    </header>
  );
}
