// components/about/ChefSlider.tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';

const chefs = [
  {
    name: 'James Turner',
    role: 'Founder & Executive Chef',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5c1ecf6f2d9b891f12c05_Mask%20group.webp',
    instagram: 'https://www.instagram.com/',
  },
  {
    name: 'Richard Darden',
    role: 'Founder & Executive Chef',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5c1ec04969d13449f03ab_Mask%20group-1.webp',
    instagram: 'https://www.instagram.com/',
  },
  {
    name: 'Zachary Bustamante',
    role: 'Chef Assistant',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5c1f74ee87c113feb45ec_Mask%20group-2.webp',
    instagram: 'https://www.instagram.com/',
  },
  {
    name: 'Rebecca Gutierrez',
    role: 'Kitchen Porter',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5c1ec37f3c9809b9f5d0f_Mask%20group-3.webp',
    instagram: 'https://www.instagram.com/',
  },
];

const ChefSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % chefs.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + chefs.length) % chefs.length);
  };

  return (
    <section className="bg-[#e6fbcc] py-[90px] md:py-[160px]">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center text-center gap-4">
          <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
            Meet with chef’s
          </h2>
          <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
            Meet the mastermind of our delectable creations for best Flavors.
          </p>

          {/* Slider - Mobile View */}
          <div className="block lg:hidden w-full relative mt-8">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {chefs.map((chef, idx) => (
                  <div key={idx} className="w-full flex-shrink-0 px-4">
                    <div className="bg-white rounded-2xl overflow-hidden">
                      <div className="relative h-80">
                        <Image
                          src={chef.image}
                          alt={chef.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col items-center text-center p-6">
                        <a
                          href={chef.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-11 h-11 bg-[#e6fbcc] rounded-full flex items-center justify-center text-[#3f7b54] hover:bg-[#3f7b54] hover:text-white transition mb-4"
                        >
                          <svg width={22} height={22} viewBox="0 0 22 22" fill="currentColor">
                            <path d="M16.5895 3.98828C15.8643 3.98828 15.3203 4.53223 15.3203 5.2575C15.3203 5.98277 15.8643 6.52672 16.5895 6.52672C17.3148 6.52672 17.8588 5.98277 17.8588 5.2575C17.8588 4.53223 17.3148 3.98828 16.5895 3.98828Z" />
                            <path d="M10.8801 5.62109C7.88837 5.62109 5.53125 8.06887 5.53125 10.9699C5.53125 13.871 7.97903 16.3188 10.8801 16.3188C13.7812 16.3188 16.2289 13.871 16.2289 10.9699C16.2289 8.06887 13.8718 5.62109 10.8801 5.62109ZM10.8801 14.415C8.97627 14.415 7.43508 12.8738 7.43508 10.9699C7.43508 9.06612 8.97627 7.52492 10.8801 7.52492C12.7839 7.52492 14.3251 9.06612 14.3251 10.9699C14.3251 12.8738 12.7839 14.415 10.8801 14.415Z" />
                            <path d="M15.2306 0H6.61807C2.90107 0 0 2.90107 0 6.52741V15.14C0 18.7663 2.90107 21.6674 6.52741 21.6674H15.14C18.7663 21.6674 21.6674 18.7663 21.6674 15.14V6.52741C21.758 2.90107 18.857 0 15.2306 0ZM19.6729 15.2306C19.6729 17.6784 17.6784 19.7635 15.14 19.7635H6.52741C4.07963 19.7635 1.99449 17.7691 1.99449 15.2306V6.61807C1.99449 4.17029 3.98897 2.08514 6.52741 2.08514H15.14C17.5877 2.08514 19.6729 4.07963 19.6729 6.61807V15.2306Z" />
                          </svg>
                        </a>
                        <h4 className="font-ptsans font-bold text-xl md:text-2xl">{chef.name}</h4>
                        <p className="font-ptsans text-base md:text-lg text-[#474a45]">{chef.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-6">
              {chefs.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? 'bg-[#3f7b54] w-6' : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden lg:grid grid-cols-4 gap-8 w-full mt-10">
            {chefs.map((chef, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden">
                <div className="relative h-80">
                  <Image
                    src={chef.image}
                    alt={chef.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col items-center text-center p-6">
                  <a
                    href={chef.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 bg-[#e6fbcc] rounded-full flex items-center justify-center text-[#3f7b54] hover:bg-[#3f7b54] hover:text-white transition mb-4"
                  >
                    <svg width={22} height={22} viewBox="0 0 22 22" fill="currentColor">
                      <path d="M16.5895 3.98828C15.8643 3.98828 15.3203 4.53223 15.3203 5.2575C15.3203 5.98277 15.8643 6.52672 16.5895 6.52672C17.3148 6.52672 17.8588 5.98277 17.8588 5.2575C17.8588 4.53223 17.3148 3.98828 16.5895 3.98828Z" />
                      <path d="M10.8801 5.62109C7.88837 5.62109 5.53125 8.06887 5.53125 10.9699C5.53125 13.871 7.97903 16.3188 10.8801 16.3188C13.7812 16.3188 16.2289 13.871 16.2289 10.9699C16.2289 8.06887 13.8718 5.62109 10.8801 5.62109ZM10.8801 14.415C8.97627 14.415 7.43508 12.8738 7.43508 10.9699C7.43508 9.06612 8.97627 7.52492 10.8801 7.52492C12.7839 7.52492 14.3251 9.06612 14.3251 10.9699C14.3251 12.8738 12.7839 14.415 10.8801 14.415Z" />
                      <path d="M15.2306 0H6.61807C2.90107 0 0 2.90107 0 6.52741V15.14C0 18.7663 2.90107 21.6674 6.52741 21.6674H15.14C18.7663 21.6674 21.6674 18.7663 21.6674 15.14V6.52741C21.758 2.90107 18.857 0 15.2306 0ZM19.6729 15.2306C19.6729 17.6784 17.6784 19.7635 15.14 19.7635H6.52741C4.07963 19.7635 1.99449 17.7691 1.99449 15.2306V6.61807C1.99449 4.17029 3.98897 2.08514 6.52741 2.08514H15.14C17.5877 2.08514 19.6729 4.07963 19.6729 6.61807V15.2306Z" />
                    </svg>
                  </a>
                  <h4 className="font-ptsans font-bold text-xl md:text-2xl">{chef.name}</h4>
                  <p className="font-ptsans text-base md:text-lg text-[#474a45]">{chef.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChefSlider;