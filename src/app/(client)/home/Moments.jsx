// components/Moments.tsx
import Image from 'next/image';

const Moments = () => {
  return (
    <section className="bg-[#474a45] py-[90px] md:py-[160px] overflow-hidden">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-[100px]">
          {/* Images */}
          <div className="flex flex-col gap-6 md:gap-12 pb-0 md:pb-0">
            <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d0e466b126fda15b678f_Moments%20Image.webp" alt="dish" width={420} height={330} className="w-full h-auto md:h-[330px] rounded-2xl object-cover" />
            <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d0e5bfb0eee685e0905b_Moments%20Image-1.webp" alt="dish" width={420} height={330} className="w-full h-auto md:h-[330px] rounded-2xl object-cover" />
            <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d0e539f5ae1e377784ef_Moments%20Image-2.webp" alt="dish" width={420} height={330} className="w-full h-auto md:h-[330px] rounded-2xl object-cover" />
          </div>
          {/* Text Content */}
          <div className="relative pb-0 lg:pb-[440px]">
            <div className="sticky top-[100px] flex flex-col gap-6 md:gap-8 max-w-full lg:max-w-[555px]">
              <h2 className="font-cabinet font-black text-3xl md:text-4xl lg:text-5xl xl:text-[4.625rem] leading-tight lg:leading-[5.375rem] text-[#e6fbcc]">
                For your best unforgettable moments
              </h2>
              <p className="font-ptsans text-xl md:text-2xl text-white">
                From the moment you step through our doors, you'll be embraced by an ambiance that exudes warmth and elegance, setting the stage for a truly remarkable dining experience.
              </p>
              <div className="flex flex-col gap-4 md:gap-5 mt-4 md:mt-8">
                <div className="flex items-center gap-3">
                  <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d283bd56de20c6f87e49_Checkmark.svg" alt="check" width={20} height={20} />
                  <span className="font-ptsans text-base md:text-lg text-white">Private dining</span>
                </div>
                <div className="flex items-center gap-3">
                  <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d283bd56de20c6f87e49_Checkmark.svg" alt="check" width={20} height={20} />
                  <span className="font-ptsans text-base md:text-lg text-white">Best for your groups</span>
                </div>
                <div className="flex items-center gap-3">
                  <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d283bd56de20c6f87e49_Checkmark.svg" alt="check" width={20} height={20} />
                  <span className="font-ptsans text-base md:text-lg text-white">Special offers</span>
                </div>
              </div>
            </div>
            {/* Floating Image */}
            <div className="absolute bottom-[-80px] md:bottom-[-110px] right-0 left-auto flex justify-center lg:justify-end w-full">
              <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d4f139f5ae1e377b7c21_Moment%20Dish.webp" alt="dish" width={435} height={435} className="w-64 h-64 md:w-[435px] md:h-[435px] object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Moments;