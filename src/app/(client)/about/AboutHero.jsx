// components/about/AboutHero.tsx
'use client';
import { useEffect, useRef } from 'react';

const AboutHero = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log('Video autoplay failed:', e));
    }
  }, []);

  return (
    <section className="relative h-[500px] md:h-[660px] overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64fc6fd0a1fe9a092b41082c_Bg%20video-poster-00001.jpg"
        >
          <source
            src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64fc6fd0a1fe9a092b41082c_Bg%20video-transcode.mp4"
            type="video/mp4"
          />
          <source
            src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64fc6fd0a1fe9a092b41082c_Bg%20video-transcode.webm"
            type="video/webm"
          />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="max-w-[1290px] mx-auto px-6 md:px-8 text-center">
          <h1 className="font-cabinet font-black text-4xl md:text-5xl lg:text-[4.625rem] leading-tight lg:leading-[5.375rem] text-[#e6fbcc]">
            Discover our culinary story
          </h1>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;