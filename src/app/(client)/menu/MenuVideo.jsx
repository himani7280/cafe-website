// components/menu/MenuVideo.tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';

const MenuVideo = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      className="py-[90px] md:py-[210px] bg-cover bg-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5ea36b2064353a5b78c45_Menu%20Video%20Bg.webp')"
      }}
    >
      <div className="max-w-[1290px] mx-auto px-6 md:px-8 text-center">
        <div className="flex flex-col items-center gap-4 md:gap-6">
          <h2 className="font-cabinet font-black text-4xl md:text-5xl lg:text-[5.625rem] leading-tight lg:leading-[6.375rem] text-[#e6fbcc]">
            It looks delicious
          </h2>
          <p className="font-ptsans text-xl md:text-2xl text-white">
            From our kitchen to your table, with love and flavor
          </p>
          <button
            onClick={() => setIsPlaying(true)}
            className="w-[110px] h-[110px] md:w-[135px] md:h-[135px] rounded-full bg-black/30 border-4 border-white flex items-center justify-center text-white hover:bg-[#3f7b54] hover:border-[#3f7b54] transition group"
          >
            <svg
              width={33}
              height={50}
              viewBox="0 0 33 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="ml-2"
            >
              <path
                d="M2 4.7028L29.6224 25L2 45.2972L2 4.7028Z"
                stroke="currentColor"
                strokeWidth={4}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Video Modal */}
      {isPlaying && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setIsPlaying(false)}
              className="absolute -top-12 right-0 text-white text-3xl hover:text-[#e6fbcc] transition"
            >
              ✕
            </button>
            <video
              controls
              autoPlay
              className="w-full rounded-2xl"
              src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64fc6fd0a1fe9a092b41082c_Bg%20video-transcode.mp4"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default MenuVideo;