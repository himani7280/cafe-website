// components/contact/ContactForm.tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    guests: '',
    time: '',
    date: '',
    note: '',
    terms: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? (e.target).checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setIsLoading(false);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        guests: '',
        time: '',
        date: '',
        note: '',
        terms: false,
      });
    }, 3000);
  };

  return (
    <section className="bg-[#e6fbcc] pb-[90px] md:pb-[140px]">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col gap-12 md:gap-[100px]">
          {/* Form Wrapper */}
          <div className="bg-white rounded-3xl mt-[-300px] md:mt-[-378px] p-6 md:p-12 lg:p-[100px] shadow-[0_10px_#3f7b54]">
            <form onSubmit={handleSubmit} className="flex flex-col items-center text-center gap-6 md:gap-8">
              <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
                Book a table now!
              </h2>
              <p className="font-ptsans text-xl md:text-2xl text-[#474a45] max-w-2xl">
                We have the perfect setting and delectable menu to make you unforgettable.
              </p>

              {/* Form Fields Grid */}
              <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-10">
                <input
                  id="firstName"
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="h-12 md:h-[50px] bg-[#fff0de] border border-[#fff0de] rounded-lg px-4 md:px-5 font-ptsans text-base md:text-lg focus:border-[#474a45] outline-none transition"
                />
                <input
                  id="lastName"
                  type="text"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="h-12 md:h-[50px] bg-[#fff0de] border border-[#fff0de] rounded-lg px-4 md:px-5 font-ptsans text-base md:text-lg focus:border-[#474a45] outline-none transition"
                />
                <input
                  id="email"
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="h-12 md:h-[50px] bg-[#fff0de] border border-[#fff0de] rounded-lg px-4 md:px-5 font-ptsans text-base md:text-lg focus:border-[#474a45] outline-none transition"
                />
                <input
                  id="guests"
                  type="number"
                  placeholder="Number of guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                  min="1"
                  max="20"
                  className="h-12 md:h-[50px] bg-[#fff0de] border border-[#fff0de] rounded-lg px-4 md:px-5 font-ptsans text-base md:text-lg focus:border-[#474a45] outline-none transition"
                />
                <input
                  id="time"
                  type="time"
                  placeholder="Time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="h-12 md:h-[50px] bg-[#fff0de] border border-[#fff0de] rounded-lg px-4 md:px-5 font-ptsans text-base md:text-lg focus:border-[#474a45] outline-none transition"
                />
                <input
                  id="date"
                  type="date"
                  placeholder="Date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="h-12 md:h-[50px] bg-[#fff0de] border border-[#fff0de] rounded-lg px-4 md:px-5 font-ptsans text-base md:text-lg focus:border-[#474a45] outline-none transition"
                />
                <textarea
                  id="note"
                  placeholder="Add a note"
                  value={formData.note}
                  onChange={handleChange}
 rows={4}
                  className="col-span-1 md:col-span-2 lg:col-span-3 min-h-[150px] md:min-h-[230px] bg-[#fff0de] border border-[#fff0de] rounded-lg px-4 md:px-5 py-3 md:py-4 font-ptsans text-base md:text-lg focus:border-[#474a45] outline-none transition resize-none"
                />
              </div>

              {/* Submit Section */}
              <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-4 md:gap-6 mt-4 md:mt-8">
                <label className="flex items-center gap-3 md:gap-4 cursor-pointer">
                  <input
                    id="terms"
                    type="checkbox"
                    checked={formData.terms}
                    onChange={handleChange}
                    required
                    className="w-5 h-5 border-2 border-[#474a45] rounded checked:bg-black checked:border-black"
                  />
                  <span className="font-ptsans text-base md:text-lg text-[#474a45]">
                    Read our terms and conditions
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#3f7b54] text-[#e6fbcc] font-bold text-xl py-3 px-8 md:px-10 rounded-lg hover:bg-black hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Please wait...' : 'Reserve now'}
                </button>
              </div>

              {/* Success/Error Messages */}
              {isSubmitted && (
                <div className="w-full bg-green-100 text-green-700 py-3 px-4 rounded-lg text-center">
                  Thank you! Your reservation has been received!
                </div>
              )}
            </form>
          </div>

          {/* Contact Links */}
          <div className="flex flex-col lg:flex-row justify-between gap-8 md:gap-12">
            {/* Left Section */}
            <div className="relative max-w-full lg:max-w-[340px]">
              <h2 className="font-cabinet font-bold text-2xl md:text-3xl">
                Find us and{" "}
                <span className="block">savor the experience.</span>
              </h2>
              <Image
                src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f62db1d09b159311c0b5d5_Arrow.svg"
                alt="arrow"
                width={120}
                height={40}
                className="hidden lg:block absolute -right-20 top-10"
              />
            </div>

            {/* Right Section - Contact Cards */}
            <div className="flex flex-col sm:flex-row gap-6 md:gap-8 w-full">
              {/* Location Card */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Image
                    src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f62cc987a4946a08ec9b37_Vector-1.svg"
                    alt="location"
                    width={24}
                    height={24}
                  />
                  <h4 className="font-ptsans font-bold text-xl md:text-2xl text-black">
                    Our location
                  </h4>
                </div>
                <p className="font-ptsans text-base md:text-lg text-[#474a45]">
                  179 Murphy Court Riverside, <br />
                  CA 92501
                </p>
              </div>

              {/* Email Card */}
              <Link href="mailto:info@yourdomain.com" className="flex-1 group">
                <div className="flex items-center gap-3 mb-3">
                  <Image
                    src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f62cc987a4946a08ec9b37_Vector-1.svg"
                    alt="email"
                    width={24}
                    height={24}
                  />
                  <h4 className="font-ptsans font-bold text-xl md:text-2xl text-black group-hover:text-[#3f7b54] transition">
                    Email us
                  </h4>
                </div>
                <p className="font-ptsans text-base md:text-lg text-[#474a45] group-hover:text-[#3f7b54] transition">
                  info@yourdomain.com
                </p>
              </Link>

              {/* Phone Card */}
              <Link href="tel:123.456.7890" className="flex-1 group">
                <div className="flex items-center gap-3 mb-3">
                  <Image
                    src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f62cc987a4946a08ec9b37_Vector-1.svg"
                    alt="phone"
                    width={24}
                    height={24}
                  />
                  <h4 className="font-ptsans font-bold text-xl md:text-2xl text-black group-hover:text-[#3f7b54] transition">
                    Call us
                  </h4>
                </div>
                <p className="font-ptsans text-base md:text-lg text-[#474a45] group-hover:text-[#3f7b54] transition">
                  123.456.7890
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;