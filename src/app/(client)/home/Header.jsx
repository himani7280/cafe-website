// components/Header.tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="absolute top-0 left-0 right-0 z-50 flex flex-col">
      {/* Top bar */}
      <div className="hidden md:flex justify-between items-center max-w-[1290px] mx-auto w-full px-6 md:px-8 mt-4">
        <div className="text-white font-bold tracking-wide text-sm md:text-base font-cabinet">
          179 Murphy Court Riverside, CA 92501
        </div>
        <div className="flex items-center gap-6 md:gap-8">
          <a href="tel:123.456.7890" className="text-white font-bold tracking-wide text-sm md:text-base font-cabinet">
            123.456.7890
          </a>
          <div className="w-px h-5 bg-white/30" />
          <div className="text-white font-bold tracking-wide text-sm md:text-base font-cabinet">
            Everyday : 10 AM to 10 PM
          </div>
        </div>
      </div>
      <div className="w-full h-px bg-white/30 mt-5 mb-6 hidden md:block" />

      {/* Navbar */}
      <nav className="w-full bg-transparent">
        <div className="max-w-[1290px] mx-auto flex justify-between items-center px-6 md:px-8 py-5 md:py-7">
          <Link href="/" className="block">
            <Image
              src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f6707cd0eaf3fefc399c2f_Logo.svg"
              alt="Logo"
              width={120}
              height={44}
              className="w-20 md:w-[120px] h-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex gap-9">
              <Link href="/" className="text-white font-bold tracking-wide text-base font-cabinet hover:text-[#e6fbcc] transition">
                Home
              </Link>
              <Link href="/about" className="text-white font-bold tracking-wide text-base font-cabinet hover:text-[#e6fbcc] transition">
                About
              </Link>
              <Link href="/menu" className="text-white font-bold tracking-wide text-base font-cabinet hover:text-[#e6fbcc] transition">
                Menu
              </Link>
              <Link href="/contact" className="text-white font-bold tracking-wide text-base font-cabinet hover:text-[#e6fbcc] transition">
                Contact
              </Link>
            </div>
            <Link
              href="/contact"
              className="border-2 border-[#e6fbcc] text-[#e6fbcc] font-bold text-xl px-8 py-2.5 rounded-lg hover:bg-[#e6fbcc] hover:text-[#3f7b54] transition"
            >
              Book a Table
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden w-8 h-8 flex flex-col justify-center items-center relative z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {!isMenuOpen ? (
              <Image
                src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f677328e6420e45c2efaf3_Menu%20icon.svg"
                alt="Menu"
                width={32}
                height={32}
              />
            ) : (
              <div className="w-6 h-6 flex flex-col justify-center items-center gap-1">
                <div className="w-6 h-0.5 bg-white rotate-45 translate-y-1.5"></div>
                <div className="w-6 h-0.5 bg-white -rotate-45 -translate-y-1.5"></div>
              </div>
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-black z-40 lg:hidden">
            <div className="flex flex-col h-full justify-between p-8 pt-24">
              <div className="flex flex-col gap-8">
                <Link href="/" className="text-white text-2xl font-bold" onClick={() => setIsMenuOpen(false)}>
                  Home
                </Link>
                <Link href="/about" className="text-white text-2xl font-bold" onClick={() => setIsMenuOpen(false)}>
                  About
                </Link>
                <Link href="/menu" className="text-white text-2xl font-bold" onClick={() => setIsMenuOpen(false)}>
                  Menu
                </Link>
                <Link href="/contact" className="text-white text-2xl font-bold" onClick={() => setIsMenuOpen(false)}>
                  Contact
                </Link>
              </div>
              <Link
                href="/contact"
                className="border-2 border-[#e6fbcc] text-[#e6fbcc] text-center py-3 rounded-lg text-xl font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Book a Table
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Header;