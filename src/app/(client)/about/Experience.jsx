// components/about/Experience.tsx
import Link from 'next/link';

const Experience = () => {
  return (
    <section
      className="py-[90px] md:py-[160px] bg-cover bg-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5ba07ec0b6c1443e4b7b1_Experience%20Bg.webp')"
      }}
    >
      <div className="max-w-[1290px] mx-auto px-6 md:px-8 flex justify-end">
        <div className="max-w-full lg:max-w-[660px] flex flex-col gap-4 md:gap-6">
          <h2 className="font-cabinet font-black text-3xl md:text-4xl lg:text-5xl xl:text-[4.625rem] leading-tight lg:leading-[5.375rem] text-[#e6fbcc]">
            Extraordinary dining experience
          </h2>
          <p className="font-ptsans text-xl md:text-2xl text-white">
            Our success would not be possible without you, our valued guests. We
            are humbled by your support and express our heartfelt gratitude
            every day.
          </p>
          <div className="mt-6 md:mt-8">
            <Link
              href="/contact"
              className="inline-flex bg-[#e6fbcc] text-[#3f7b54] font-bold text-xl py-3 px-10 rounded-lg hover:bg-white hover:text-black transition"
            >
              Book a Table
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;