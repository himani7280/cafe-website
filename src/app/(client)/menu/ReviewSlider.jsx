// components/menu/ReviewSlider.tsx
'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

const reviews = [
  {
    id: 1,
    text: "Great food, great service, and great company at here. We'll definitely be back for more culinary delights!",
    name: 'Rebecca Gutierrez',
    dish: 'Seafood Paella',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4de4dbd56de20c603c9b7_Reviewer%20Image.webp',
  },
  {
    id: 2,
    text: "Great food, great service, and great company at here. We'll definitely be back for more culinary delights!",
    name: 'John Smith',
    dish: 'Grilled Salmon',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4de4dbd56de20c603c9b7_Reviewer%20Image.webp',
  },
  {
    id: 3,
    text: "Great food, great service, and great company at here. We'll definitely be back for more culinary delights!",
    name: 'Emily Davis',
    dish: 'Pasta Carbonara',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4de4dbd56de20c603c9b7_Reviewer%20Image.webp',
  },
];

const ReviewSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="py-[90px] md:py-[160px] bg-cover bg-top bg-no-repeat"
      style={{ backgroundImage: "url('https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5e87ac2124dbce9780f4b_Review%20Bg.svg')" }}
    >
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {reviews.map((review) => (
                <div key={review.id} className="w-full flex-shrink-0 px-4">
                  <div className="max-w-[555px] mx-auto text-center">
                    <h5 className="font-cabinet font-medium text-xl md:text-2xl lg:text-[1.875rem] leading-relaxed lg:leading-[3.125rem]">
                      "{review.text}"
                    </h5>
                    <div className="flex flex-col items-center mt-8 md:mt-10">
                      <Image
                        src={review.image}
                        alt={review.name}
                        width={73}
                        height={73}
                        className="w-16 h-16 md:w-[73px] md:h-[73px] rounded-full mb-4"
                      />
                      <div className="font-ptsans font-bold text-lg md:text-xl">{review.name}</div>
                      <div className="font-ptsans text-base md:text-lg text-[#474a45]">{review.dish}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-3 mt-8 md:mt-10">
            {reviews.map((_, idx) => (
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
    </section>
  );
};

export default ReviewSlider;