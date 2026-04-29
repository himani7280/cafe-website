// components/menu/Brochure.tsx
"use client"
import Image from 'next/image';
import Link from 'next/link';

const Brochure = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = 'https://assets.website-files.com/64ecda9e111f2b1eb46de10f/64f5e5b650f50f66f7bd3eb1_Brochure%20Image.webp';
    link.download = 'brochure.jpg';
    link.click();
  };

  return (
    <section className="py-[90px] md:py-[160px] overflow-hidden">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-[95px] items-center">
          <div className="flex-1 flex flex-col gap-4 md:gap-8">
            <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
              Discover more in our brochure
            </h2>
            <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
              Our brochure is your key to unlocking and highlight the diverse range of cuisines and culinary offerings available at our restaurant.
            </p>
            <div className="mt-4 md:mt-8">
              <button
                onClick={handleDownload}
                className="inline-flex bg-[#3f7b54] text-[#e6fbcc] font-bold text-xl py-3 px-10 rounded-lg hover:bg-black hover:text-white transition"
              >
                Download Brochure
              </button>
            </div>
          </div>
          <div className="flex-1">
            <Image
              src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5e5b650f50f66f7bd3eb1_Brochure%20Image.webp"
              alt="Brochure"
              width={545}
              height={410}
              className="w-full h-auto rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brochure;