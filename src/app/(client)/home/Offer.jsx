// components/Offer.tsx
'use client';
import Image from 'next/image';
import { useState } from 'react';

const Offer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Subscribed with: ${email}`);
    setEmail('');
  };

  return (
    <section className="py-[90px] md:py-[160px] overflow-hidden">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-[100px] items-center">
          {/* Images Grid */}
          <div className="relative w-full max-w-[475px] grid grid-cols-2 gap-6">
            <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d7af3a44b053aa3e0369_Offer%20image%204.png" alt="dish" width={222} height={222} className="w-full rounded-2xl" />
            <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d6b258fe75c66620f3fa_Offer%20image-2.webp" alt="dish" width={222} height={222} className="w-full rounded-2xl" />
            <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d6b2a5f2e8bea514baea_Offer%20image-1.webp" alt="dish" width={222} height={222} className="w-full rounded-2xl" />
            <div className="relative">
              <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d6b23a44b053aa3d13fc_Offer%20Decorative.webp" alt="decorative" width={180} height={170} className="absolute -top-16 -left-12 -z-10 w-36 h-auto" />
            </div>
          </div>
          {/* Text & Form */}
          <div className="flex flex-col gap-4 md:gap-6 max-w-full lg:max-w-[475px]">
            <h3 className="font-cabinet font-bold text-2xl md:text-3xl">
              Your special offers are here so don't miss out!
            </h3>
            <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
              We hope this email finds you well and ready for a <strong>delightful surprise!</strong> As a token of our appreciation for your support to get our exclusive special offers.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 mt-6 md:mt-8">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 w-full sm:w-auto flex-1 border-2 border-black rounded-lg pl-12 bg-white bg-[url('https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4d9396ef461a95e042ba7_Mail%20Icon.svg')] bg-no-repeat bg-[position:17px_center] font-ptsans text-lg"
              />
              <button type="submit" className="bg-[#3f7b54] text-[#e6fbcc] font-bold text-xl py-2.5 px-8 rounded-lg hover:bg-black hover:text-white transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offer;