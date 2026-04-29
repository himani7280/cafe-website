// components/Footer.tsx
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#3f7b54] text-[#e6fbcc] pt-12 md:pt-24 pb-6 md:pb-8">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-wrap justify-between gap-8 md:gap-12">
          {/* Logo */}
          <div className="w-full md:w-auto mb-4 md:mb-0">
            <Image src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f58c0304969d1344625c7a_Footer%20Logo.svg" alt="Footer Logo" width={101} height={46} />
          </div>
          {/* Contact */}
          <div className="flex flex-col gap-3">
            <a href="tel:1234567890" className="flex items-center gap-2">
              <svg width={14} height={19} viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.8049 15.0545L13.0993 17.9798C12.9945 18.4141 12.5718 18.6935 12.1312 18.6196C11.7632 18.5579 11.465 18.4994 11.2364 18.4443C3.9261 16.6808 -0.570454 9.32519 1.19299 2.0149C1.24813 1.78633 1.33212 1.49421 1.44497 1.13855C1.58009 0.712763 2.02142 0.463912 2.45568 0.568666L5.38112 1.27436C5.59346 1.32559 5.73251 1.52933 5.70286 1.74574C5.67625 1.94003 5.65732 2.0966 5.64605 2.21546C5.53147 3.42452 5.60495 4.61936 5.84582 5.76619C5.88448 5.95026 5.78561 6.13558 5.61118 6.20597L3.518 7.0507C3.9925 9.85207 5.53753 12.3795 7.81446 14.0791L9.51753 12.6037C9.66148 12.4791 9.87401 12.4756 10.022 12.5952C10.9329 13.3321 11.9628 13.9418 13.0911 14.3906C13.2013 14.4346 13.3483 14.4887 13.5321 14.5532C13.7382 14.6255 13.8562 14.8421 13.8049 15.0545Z" fill="currentColor" />
              </svg>
              <span className="font-cabinet font-bold tracking-wide">123.456.7890</span>
            </a>
            <p className="font-ptsans text-base">Everyday : 10 AM to 10 PM</p>
            <Link href="/contact" className="inline-flex bg-[#e6fbcc] text-[#3f7b54] font-bold text-lg py-2 px-6 rounded-lg w-fit hover:bg-white transition mt-2">
              Book a Table
            </Link>
          </div>
          {/* Navigation */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <Link href="/about" className="hover:text-white transition">About</Link>
            <Link href="/menu" className="hover:text-white transition">Menu</Link>
            <Link href="/contact" className="hover:text-white transition">Contact</Link>
          </div>
          {/* Legal */}
          <div className="flex flex-col gap-3">
            <Link href="/template-info/license" className="hover:text-white transition">License</Link>
            <Link href="/template-info/changelog" className="hover:text-white transition">Changelog</Link>
          </div>
          {/* Social */}
          <div className="flex flex-col gap-4">
            <h6 className="font-cabinet font-bold text-lg">Social media</h6>
            <div className="flex gap-5">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                <svg width={8} height={17} viewBox="0 0 8 17" fill="none">
                  <path d="M5.28571 9.82375H7.17347L7.92857 6.49375H5.28571V4.82875C5.28571 3.97179 5.28571 3.16375 6.79592 3.16375H7.92857V0.366633C7.68263 0.330628 6.75288 0.25 5.77117 0.25C3.72145 0.25 2.26531 1.62934 2.26531 4.16251V6.49375H0V9.82375H2.26531V16.9H5.28571V9.82375Z" fill="currentColor" />
                </svg>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                <svg width={18} height={18} viewBox="0 0 18 18" fill="none">
                  <path d="M13.5271 3.50391C12.9357 3.50391 12.4922 3.94744 12.4922 4.53883C12.4922 5.13021 12.9357 5.57375 13.5271 5.57375C14.1185 5.57375 14.562 5.13021 14.562 4.53883C14.562 3.94744 14.1185 3.50391 13.5271 3.50391Z" fill="currentColor" />
                  <path d="M8.86927 4.83203C6.42981 4.83203 4.50781 6.82795 4.50781 9.19349C4.50781 11.559 6.50373 13.5549 8.86927 13.5549C11.2348 13.5549 13.2307 11.559 13.2307 9.19349C13.2307 6.82795 11.3087 4.83203 8.86927 4.83203ZM8.86927 12.0026C7.31688 12.0026 6.06019 10.7459 6.06019 9.19349C6.06019 7.6411 7.31688 6.38441 8.86927 6.38441C10.4216 6.38441 11.6783 7.6411 11.6783 9.19349C11.6783 10.7459 10.4216 12.0026 8.86927 12.0026Z" fill="currentColor" />
                  <path d="M12.4191 0.25H5.39638C2.36553 0.25 0 2.61553 0 5.57245V12.5951C0 15.5521 2.36553 17.9176 5.32245 17.9176H12.3451C15.302 17.9176 17.6676 15.5521 17.6676 12.5951V5.57245C17.7415 2.61553 15.376 0.25 12.4191 0.25ZM16.0413 12.6691C16.0413 14.665 14.415 16.3652 12.3451 16.3652H5.32245C3.32653 16.3652 1.6263 14.7389 1.6263 12.6691V5.64638C1.6263 3.65046 3.25261 1.95023 5.32245 1.95023H12.3451C14.3411 1.95023 16.0413 3.57653 16.0413 5.64638V12.6691Z" fill="currentColor" />
                </svg>
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                <svg width={20} height={17} viewBox="0 0 20 17" fill="none">
                  <path d="M19.8214 0.258886C19.8214 0.258886 18.0033 1.31228 16.9924 1.61097C16.4498 0.999009 15.7286 0.565264 14.9265 0.368402C14.1243 0.17154 13.2799 0.221059 12.5074 0.510263C11.7349 0.799466 11.0716 1.3144 10.6072 1.98542C10.1427 2.65644 9.89963 3.45117 9.91071 4.26213V5.14584C8.32737 5.18611 6.75845 4.84168 5.34369 4.14322C3.92892 3.44476 2.71222 2.41395 1.80195 1.1426C1.80195 1.1426 -1.80195 9.09606 6.30682 12.6309C4.45129 13.8663 2.24086 14.4858 0 14.3984C8.10877 18.8169 18.0195 14.3984 18.0195 4.23561C18.0195 3.98994 17.9943 3.74427 17.9474 3.50213C18.8664 2.61311 19.8214 0.258886 19.8214 0.258886Z" fill="currentColor" />
                </svg>
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                <svg width={20} height={17} viewBox="0 0 20 17" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M6.16715 2.24392C8.50203 1.9222 11.3194 1.9222 13.6542 2.24392C15.7757 2.53622 17.4195 3.98434 17.7339 5.54417C18.1146 7.43245 18.1146 9.71753 17.7339 11.6058C17.4195 13.1656 15.7757 14.6138 13.6543 14.9061C11.3194 15.2278 8.50203 15.2278 6.16715 14.9061C4.04581 14.6138 2.40199 13.1656 2.08747 11.6058C1.70675 9.71753 1.70679 7.43245 2.08748 5.54418C2.40196 3.98433 4.0458 2.53622 6.16715 2.24392ZM13.9071 0.508616C11.4045 0.163795 8.41698 0.163795 5.9144 0.508616C3.19833 0.882864 0.81102 2.76749 0.319206 5.20693C-0.10638 7.31791 -0.106427 9.83206 0.319215 11.943C0.811065 14.3825 3.19831 16.2671 5.9144 16.6414C8.41698 16.9862 11.4045 16.9862 13.9071 16.6414C16.6231 16.2671 19.0104 14.3825 19.5023 11.943C19.9278 9.83206 19.9278 7.31791 19.5023 5.20694C19.0104 2.76748 16.6231 0.882864 13.9071 0.508616ZM8.60853 4.34059C8.33202 4.16132 7.97659 4.14461 7.68363 4.29711C7.39067 4.4496 7.20779 4.74654 7.20779 5.06973V12.0802C7.20779 12.4034 7.39067 12.7004 7.68363 12.8529C7.97659 13.0054 8.33202 12.9886 8.60853 12.8094L14.0144 9.30417C14.265 9.14161 14.4156 8.86803 14.4156 8.57499C14.4156 8.28195 14.265 8.00836 14.0144 7.84581L8.60853 4.34059ZM11.8903 8.57499L9.00973 10.4429V6.70714L11.8903 8.57499Z" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="w-full h-px bg-[#e6fbcc]/25 my-10 md:my-16" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="font-ptsans text-sm text-[#e6fbcc]">Copyright © Dine. All rights reserved. Designed by Vik Studio</p>
          <a href="https://webflow.com/" target="_blank" rel="noopener noreferrer" className="font-ptsans text-sm text-[#e6fbcc] hover:underline">
            Powered by Webflow
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;