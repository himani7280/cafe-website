// components/Hero.tsx
import Link from 'next/link';

const Hero = () => {
  return (
    <section
      className="relative bg-[#e6fbcc] bg-cover bg-center pt-[190px] md:pt-[330px] pb-[125px] md:pb-[260px]"
      style={{ backgroundImage: "url('https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f49081bca35ec50e96a15b_Hero%20Image.webp')" }}
    >
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center text-center gap-6 md:gap-8">
          <h1 className="font-cabinet font-black text-4xl md:text-6xl lg:text-[5.625rem] leading-tight lg:leading-[6.375rem] text-[#e6fbcc] max-w-[830px]">
            A Symphony of flavors in every dish
          </h1>
          <p className="text-white font-ptsans text-lg md:text-xl lg:text-2xl leading-relaxed max-w-[575px]">
            Takes great pride in crafting unforgettable dishes, and look forward to creating a memorable moment for you.
          </p>
          <div className="mt-6 md:mt-9">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#e6fbcc] text-[#3f7b54] font-bold text-xl py-2.5 px-8 md:py-3 md:px-10 rounded-lg hover:bg-black hover:text-white transition"
            >
              <svg width={19} height={19} viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.65 0V1.9H12.35V0H14.25V1.9H18.05C18.5747 1.9 19 2.32533 19 2.85V18.05C19 18.5747 18.5747 19 18.05 19H0.95C0.425334 19 0 18.5747 0 18.05V2.85C0 2.32533 0.425334 1.9 0.95 1.9H4.75V0H6.65ZM17.1 9.5H1.9V17.1H17.1V9.5ZM5.7 11.4V13.3H3.8V11.4H5.7ZM10.45 11.4V13.3H8.55V11.4H10.45ZM15.2 11.4V13.3H13.3V11.4H15.2ZM4.75 3.8H1.9V7.6H17.1V3.8H14.25V5.7H12.35V3.8H6.65V5.7H4.75V3.8Z" fill="currentColor" />
              </svg>
              <span>Reserve Today</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;