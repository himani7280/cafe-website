// components/OurSuccess.tsx
import Image from 'next/image';
import Link from 'next/link';

const OurSuccess = () => {
  return (
    <section className="bg-[#e6fbcc] py-[90px] md:py-[125px]">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-[215px]">
          <div className="flex flex-col gap-6 md:gap-8 max-w-full lg:max-w-[595px]">
            <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight lg:leading-[4.375rem] tracking-[-0.03rem]">
              The recipe behind our culinary success
            </h2>
            <p className="font-ptsans text-xl md:text-2xl text-[#474a45] leading-relaxed">
              We are more than just a dining establishment; we are culinary artisans on a mission to create extraordinary experiences for our guests. A passionate food enthusiast with a dream of the world.
            </p>
            <div className="mt-4 md:mt-6">
              <Link href="/about" className="inline-flex bg-[#3f7b54] text-[#e6fbcc] font-bold text-xl py-2.5 px-9 md:py-3 md:px-10 rounded-lg hover:bg-black hover:text-white transition">
                Learn More
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-8 md:gap-12 w-full max-w-full lg:max-w-[420px]">
            <Image
              src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f49e016ef461a95ecb1ebe_Our%20Story%20Image.webp"
              alt="our story image"
              width={420}
              height={280}
              className="w-full h-auto rounded-2xl object-cover"
            />
            <div className="bg-white rounded-2xl p-6 md:p-10 flex flex-col gap-3">
              <h6 className="font-cabinet font-bold text-xl md:text-2xl text-black">Visit us for the ultimate culinary adventure</h6>
              <a href="https://maps.google.com/" target="_blank" rel="noopener noreferrer" className="flex items-start gap-5 text-black">
                <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f49f7ec9a2047edbd403c4_Story%20link%20icon.svg" alt="location" width={20} height={20} className="mt-2" />
                <p className="font-ptsans text-xl">179 Murphy Court Riverside, CA 92501</p>
              </a>
              <div className="flex items-start gap-5">
                <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f49f7ee5685905ad1709e6_Story%20link%20icon%202.svg" alt="time" width={20} height={20} className="mt-2" />
                <p className="font-ptsans text-xl">Everyday : 10 AM to 10 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurSuccess;