// components/menu/PrivateDining.tsx
import Link from 'next/link';

const PrivateDining = () => {
  return (
    <section
      className="py-[90px] md:py-[160px] bg-cover bg-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5e90152d3de080381b22f_Private%20Dinin%20Bg.webp')"
      }}
    >
      <div className="max-w-[1290px] mx-auto px-6 md:px-8 flex justify-start lg:justify-end">
        <div className="max-w-full lg:max-w-[485px] flex flex-col gap-4 md:gap-8">
          <h2 className="font-cabinet font-black text-3xl md:text-4xl lg:text-5xl xl:text-[4.625rem] leading-tight lg:leading-[5.375rem] text-[#e6fbcc]">
            Reserved for private dining
          </h2>
          <p className="font-ptsans text-xl md:text-2xl text-white">
            A passionate food enthusiast with a dream of the world to create extraordinary experiences.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 mt-4 md:mt-6">
            <Link
              href="/about"
              className="inline-flex bg-[#e6fbcc] text-[#3f7b54] font-bold text-xl py-3 px-8 rounded-lg hover:bg-white hover:text-black transition"
            >
              Learn More
            </Link>
            <a href="tel:123.456.7890" className="flex items-center gap-2 text-[#e6fbcc] font-bold tracking-wide">
              <svg width={14} height={19} viewBox="0 0 14 19" fill="currentColor">
                <path d="M13.8049 15.0545L13.0993 17.9798C12.9945 18.4141 12.5718 18.6935 12.1312 18.6196C11.7632 18.5579 11.465 18.4994 11.2364 18.4443C3.9261 16.6808 -0.570454 9.32519 1.19299 2.0149C1.24813 1.78633 1.33212 1.49421 1.44497 1.13855C1.58009 0.712763 2.02142 0.463912 2.45568 0.568666L5.38112 1.27436C5.59346 1.32559 5.73251 1.52933 5.70286 1.74574C5.67625 1.94003 5.65732 2.0966 5.64605 2.21546C5.53147 3.42452 5.60495 4.61936 5.84582 5.76619C5.88448 5.95026 5.78561 6.13558 5.61118 6.20597L3.518 7.0507C3.9925 9.85207 5.53753 12.3795 7.81446 14.0791L9.51753 12.6037C9.66148 12.4791 9.87401 12.4756 10.022 12.5952C10.9329 13.3321 11.9628 13.9418 13.0911 14.3906C13.2013 14.4346 13.3483 14.4887 13.5321 14.5532C13.7382 14.6255 13.8562 14.8421 13.8049 15.0545Z" />
              </svg>
              <span>123.456.7890</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivateDining;