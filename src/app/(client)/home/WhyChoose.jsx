// components/WhyChoose.tsx
import Image from 'next/image';

const features = [
  {
    icon: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4cc76c9a2047edb00766f_Fresh%20Food.svg',
    title: 'Fresh Food',
    desc: 'The freshest and highest quality produce available.',
  },
  {
    icon: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4cc20e5685905ad440e39_Chef%27s%20Special.svg',
    title: "Chef's Special",
    desc: 'The freshest and highest quality produce available.',
  },
  {
    icon: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4cc20d1c0205e9c76e825_Exquisite%20Culinary.svg',
    title: 'Exquisite Culinary',
    desc: 'The freshest and highest quality produce available.',
  },
  {
    icon: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4cc20366fe5c8cbcd9901_No%20Hidden%20Fees.svg',
    title: 'No Hidden Fees',
    desc: 'The freshest and highest quality produce available.',
  },
];

const WhyChoose = () => {
  return (
    <section className="bg-[#e6fbcc] py-[90px] md:py-[160px]">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center text-center gap-4 md:gap-6">
          <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight lg:leading-[4.375rem] tracking-[-0.03rem]">
            Why choose us
          </h2>
          <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
            Crafting memories bite by bite for remarkable experiences
          </p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-16 lg:gap-20 xl:gap-24 mt-8 md:mt-10">
            {features.map((feature, idx) => (
              <div key={idx} className="max-w-[245px] flex flex-col items-center text-center gap-3 md:gap-4">
                <Image src={feature.icon} alt={feature.title} width={169} height={169} className="w-32 h-32 md:w-[169px] md:h-[169px] object-contain mb-2 md:mb-4" />
                <h4 className="font-ptsans font-bold text-xl md:text-2xl">{feature.title}</h4>
                <p className="font-ptsans text-base md:text-lg text-[#474a45]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;