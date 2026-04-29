// components/about/Values.tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';

const valuesData = [
  {
    title: 'Passion for Flavor',
    description: 'We are fueled by a deep passion for culinary artistry, pushing the boundaries of taste to create dishes that excite and delight. The exceptional dining experience we strive to provide.',
  },
  {
    title: 'Hospitality with Heart',
    description: 'We are fueled by a deep passion for culinary artistry, pushing the boundaries of taste to create dishes that excite and delight. The exceptional dining experience we strive to provide.',
  },
  {
    title: 'Gratitude',
    description: 'We are fueled by a deep passion for culinary artistry, pushing the boundaries of taste to create dishes that excite and delight. The exceptional dining experience we strive to provide.',
  },
];

const Values = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#fff0de] py-[90px] md:py-[160px]">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-[130px] items-center">
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <Image
              src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5b5cd04969d1344912599_Value%20image.webp"
              alt="Value Image"
              width={575}
              height={585}
              className="w-full h-auto rounded-2xl object-cover"
            />
          </div>

          {/* Accordion */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
              Our values
            </h2>
            <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
              We are dedicated to continuous improvement, seeking to elevate our
              craft and enhance your dining pleasure.
            </p>

            <div className="flex flex-col gap-4 mt-4">
              {valuesData.map((value, index) => (
                <div key={index} className="border-b border-black/20 pb-4">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    className="w-full flex items-center justify-between py-3"
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5b8372dd6541f2557611a_Black%20Checkmark.svg"
                        alt="check mark"
                        width={20}
                        height={20}
                      />
                      <span className="font-ptsans font-bold text-xl md:text-2xl">
                        {value.title}
                      </span>
                    </div>
                    <svg
                      className={`w-6 h-6 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index ? 'max-h-40 mt-2' : 'max-h-0'
                    }`}
                  >
                    <p className="font-ptsans text-base md:text-lg text-[#474a45] pl-8">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;