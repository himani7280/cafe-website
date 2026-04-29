// components/MeetChef.tsx
import Image from 'next/image';
import Link from 'next/link';

const MeetChef = () => {
  return (
    <section
      className="py-[90px] md:py-[235px] bg-cover bg-center"
      style={{ backgroundImage: "url('https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c45089a029c41fc13a63_Meet%20chef%20image.webp')" }}
    >
      <div className="max-w-[1290px] mx-auto px-6 md:px-8 flex justify-end">
        <div className="bg-white rounded-3xl p-6 md:p-16 max-w-full md:max-w-[540px] flex flex-col gap-4 md:gap-6">
          <h4 className="font-cabinet font-bold text-2xl md:text-3xl">The flavor of magicians with every dish.</h4>
          <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
            We are culinary artisans on a mission to create best extraordinary experiences for our guests.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
            <div className="flex -space-x-3">
              <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c5e1d1c0205e9c70db67_chef%20image.webp" alt="chef" width={40} height={40} className="w-10 h-10 rounded-full border-4 border-white object-cover" />
              <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c5e1882ad7a75c193b2d_chef%20image-1.webp" alt="chef" width={40} height={40} className="w-10 h-10 rounded-full border-4 border-white object-cover" />
              <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c5e1bd56de20c6eb47cc_chef%20image-2.webp" alt="chef" width={40} height={40} className="w-10 h-10 rounded-full border-4 border-white object-cover" />
              <div className="w-10 h-10 rounded-full border-4 border-white bg-white flex items-center justify-center">
                <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c6b36ef461a95ef2da6a_chef%20plus.png" alt="more" width={20} height={20} />
              </div>
            </div>
            <Link href="/our-chef" className="inline-flex bg-[#3f7b54] text-[#e6fbcc] font-bold text-xl py-2.5 px-8 rounded-lg hover:bg-black hover:text-white transition">
              Meet with Chef’s
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetChef;