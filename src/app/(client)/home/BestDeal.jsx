// components/BestDeal.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';

const deals = [
  {
    id: 1,
    title: 'Special offer',
    description: 'An epicurean adventure awaits for your lunch unleashed!',
    bgImage: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4a6695c8901d87ea50448_deal%20card%20bg%201.png',
    btnClass: 'primary',
  },
  {
    id: 2,
    title: 'Special offer',
    description: 'Delight your palate unbeatable offers for every appetite.',
    bgImage: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4a669be17b6544a27fb9e_deal%20card%20bg%202.png',
    btnClass: 'secondary',
  },
  {
    id: 3,
    title: 'Special offer',
    description: 'An epicurean adventure awaits for your lunch unleashed!',
    bgImage: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4a6695c8901d87ea50448_deal%20card%20bg%201.png',
    btnClass: 'primary',
  },
];

const BestDeal = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % deals.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + deals.length) % deals.length);

  return (
    <section className="py-[90px] md:py-[160px] overflow-hidden">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center text-center gap-12 md:gap-[60px]">
          <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight lg:leading-[4.375rem] tracking-[-0.03rem]">
            Today’s best deals
          </h2>
          <div className="relative w-full">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {deals.map((deal) => (
                  <div key={deal.id} className="w-full flex-shrink-0 px-4 md:px-8">
                    <div
                      className="rounded-3xl p-8 md:p-16 flex flex-col items-start gap-2"
                      style={{ backgroundImage: `url(${deal.bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                    >
                      <h4 className="font-cabinet font-bold text-2xl md:text-3xl text-black">Special offer</h4>
                      <p className="font-ptsans text-lg md:text-xl max-w-[310px]">{deal.description}</p>
                      <div className="mt-6">
                        <Link
                          href="/menu"
                          className={`inline-block font-bold text-base md:text-xl px-4 md:px-5 py-1.5 md:py-2 rounded-lg ${
                            deal.btnClass === 'primary'
                              ? 'bg-[#3f7b54] text-[#e6fbcc] hover:bg-black hover:text-white'
                              : 'bg-[#e6fbcc] text-[#3f7b54] hover:bg-black hover:text-white'
                          } transition`}
                        >
                          Get offer
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Dots */}
            <div className="flex justify-center gap-3 md:gap-4 mt-6 md:mt-8">
              {deals.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    current === idx ? 'bg-[#3f7b54] w-6' : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestDeal;