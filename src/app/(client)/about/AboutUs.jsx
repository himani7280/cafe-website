// components/about/AboutUs.tsx
import Image from 'next/image';
import Link from 'next/link';

const AboutUs = () => {
  return (
    <section className="bg-[#e6fbcc] py-[90px] md:py-[160px]">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-[90px] items-center">
          {/* Image */}
          <div className="w-full lg:w-1/2 fade-in-100ms">
            <Image
              src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5afa12ee859647d9df5ab_About%20us%20image.webp"
              alt="About image"
              width={540}
              height={600}
              className="w-full h-auto rounded-2xl object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6 md:gap-8">
            <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
              About us
            </h2>
            <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
              Share the history and journey of your restaurant, from its inception
              to the present. Highlight any significant milestones, challenges
              overcome, and achievements that have shaped your establishment.
            </p>

            {/* Image Blocks */}
            <div className="flex flex-col sm:flex-row gap-6 my-4">
              <div className="w-full sm:w-1/2">
                <Image
                  src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5b0af2ee859647d9f08e6_Mask%20group.webp"
                  alt="dish image"
                  width={275}
                  height={210}
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
              <div className="w-full sm:w-1/2">
                <Image
                  src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5b0af4ee87c113fd7c6de_Mask%20group-1.webp"
                  alt="dish image"
                  width={275}
                  height={210}
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </div>

            <Link
              href="/our-chef"
              className="inline-flex bg-[#3f7b54] text-[#e6fbcc] font-bold text-xl py-3 px-10 rounded-lg hover:bg-black hover:text-white transition w-fit"
            >
              Meet with Chef’s
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;