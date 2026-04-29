// components/Stats.tsx
const stats = [
  { number: '3k', label: 'Main Course Options' },
  { number: '4k+', label: 'Happy Customers' },
  { number: '20', label: 'Tables in Total' },
  { number: '16', label: 'Years of Experience' },
];

const Stats = () => {
  return (
    <section className="bg-[#e6fbcc] py-[90px] md:py-[160px]">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-wrap justify-center gap-10 md:gap-16 lg:gap-24">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-2 md:gap-3">
              <div className="font-cabinet font-bold text-4xl md:text-5xl lg:text-[4.25rem] leading-tight lg:leading-[4.375rem]">
                {stat.number}
              </div>
              <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;