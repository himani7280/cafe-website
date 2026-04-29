// components/Testimonial.tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    text: "I highly recommend this restaurant for anyone looking for a delightful culinary adventure. The menu offers a great variety, and the flavors are spot-on.",
    name: "Rebecca Gutierrez",
    dish: "Seafood Paella",
    img: "https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4de4dbd56de20c603c9b7_Reviewer%20Image.webp",
  },
  {
    id: 2,
    text: "I highly recommend this restaurant for anyone looking for a delightful culinary adventure. The menu offers a great variety, and the flavors are spot-on.",
    name: "John Smith",
    dish: "Grilled Salmon",
    img: "https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4de4dbd56de20c603c9b7_Reviewer%20Image.webp",
  },
  {
    id: 3,
    text: "I highly recommend this restaurant for anyone looking for a delightful culinary adventure. The menu offers a great variety, and the flavors are spot-on.",
    name: "Emily Davis",
    dish: "Pasta Carbonara",
    img: "https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4de4dbd56de20c603c9b7_Reviewer%20Image.webp",
  },
];

const Testimonial = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section className="bg-[#e6fbcc] py-[90px] md:py-[160px] bg-no-repeat bg-center" style={{ backgroundImage: "url('https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4dcbe08cf3526fdf9ca64_Testimonial%20Decorative.svg')", backgroundSize: '1920px' }}>
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="relative">
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }}>
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className="max-w-[690px] mx-auto flex flex-col items-center text-center gap-6 md:gap-10">
                    <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4dcf0be17b6544a5ecf8a_Rating%20stars.svg" alt="5 stars" width={129} height={23} />
                    <h5 className="font-cabinet font-medium text-xl md:text-2xl lg:text-[1.875rem] leading-relaxed lg:leading-[3.125rem]">
                      "{testimonial.text}"
                    </h5>
                    <div className="relative w-full max-w-[300px]">
                      <div className="bg-white border-2 border-black rounded-2xl p-4 flex items-center gap-4">
                        <Image src={testimonial.img} alt={testimonial.name} width={80} height={80} className="w-12 h-12 md:w-20 md:h-20 rounded-full" />
                        <div>
                          <div className="font-ptsans font-bold text-base md:text-xl">{testimonial.name}</div>
                          <div className="font-ptsans text-sm md:text-base">{testimonial.dish}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8 md:mt-10">
            {testimonials.map((_, idx) => (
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

export default Testimonial;