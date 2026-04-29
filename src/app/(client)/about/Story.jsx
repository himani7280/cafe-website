// components/about/Story.tsx
import Image from 'next/image';

const Story = () => {
  return (
    <section className="py-[90px] md:py-[160px] overflow-hidden">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-[110px]">
          {/* Left Column */}
          <div className="flex-1 flex flex-col gap-12">
            <div className="flex flex-col gap-6">
              <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
                The story
              </h2>
              <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
                Beyond the restaurant, is also known for their compassion and
                dedication to giving back to the community. Through various
                initiatives and partnerships, we continues to make a positive
                impact, to join in creating a better world.
              </p>
            </div>
            <div>
              <Image
                src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5b2bfbc77c145a43b93d3_Story%20Image.webp"
                alt="Story Image"
                width={520}
                height={460}
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="flex-1 flex flex-col gap-12">
            <div>
              <Image
                src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5b2c0b3bd2af3caa3133b_Founder%20Image.webp"
                alt="Founder Image"
                width={520}
                height={460}
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <p className="font-cabinet font-medium text-2xl md:text-3xl text-[#3f7b54]">
                "A story of tradition, innovation, and a genuine love for artistry."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-0.5 bg-black" />
                <span className="uppercase text-sm font-bold tracking-wide">by founder</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;