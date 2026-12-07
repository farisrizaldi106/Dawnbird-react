export default function Footer() {
  return (
    <footer className='mt-10 md:mt-14 lg:mt-16 bg-[#F5F3EF] text-neutral-900'>
      <div className='max-w-3xl mx-auto px-8 py-12 md:py-16'>
        <div className='grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10'>
          {/* Kolom 1: SHOP */}
          <div>
            <h3 className='text-xs font-semibold tracking-[0.12em] uppercase mb-4'>
              Shop
            </h3>
            <ul className='space-y-2.5 text-xs font-light text-neutral-700'>
              <li>
                <a href='#men' className='hover:text-neutral-950 transition'>
                  Men
                </a>
              </li>
              <li>
                <a href='#women' className='hover:text-neutral-950 transition'>
                  Women
                </a>
              </li>
              <li>
                <a
                  href='#accessories'
                  className='hover:text-neutral-950 transition'
                >
                  Accessories
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 2: SUPPORT */}
          <div>
            <h3 className='text-xs font-semibold tracking-[0.12em] uppercase mb-4'>
              Support
            </h3>
            <ul className='space-y-2.5 text-xs font-light text-neutral-700'>
              <li>
                <a href='#faqs' className='hover:text-neutral-950 transition'>
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href='#delivery'
                  className='hover:text-neutral-950 transition'
                >
                  Delivery
                </a>
              </li>
              <li>
                <a
                  href='#warranty'
                  className='hover:text-neutral-950 transition'
                >
                  Warranty
                </a>
              </li>
              <li>
                <a
                  href='#contact'
                  className='hover:text-neutral-950 transition'
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: ABOUT US */}
          <div>
            <h3 className='text-xs font-semibold tracking-[0.12em] uppercase mb-4'>
              About Us
            </h3>
            <ul className='space-y-2.5 text-xs font-light text-neutral-700'>
              <li>
                <a
                  href='#stories'
                  className='hover:text-neutral-950 transition'
                >
                  Stories
                </a>
              </li>
              <li>
                <a href='#blogs' className='hover:text-neutral-950 transition'>
                  Blogs
                </a>
              </li>
              <li>
                <a
                  href='#community'
                  className='hover:text-neutral-950 transition'
                >
                  Community
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
