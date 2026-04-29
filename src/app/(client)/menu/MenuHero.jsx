// components/menu/MenuHero.tsx
const MenuHero = () => {
  return (
    <section
      className="text-center bg-cover bg-center pt-[155px] md:pt-[310px] pb-[90px] md:pb-[265px]"
      style={{
        backgroundImage: "url('https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f5ea76726ca70c224a453f_Menu%20Hero%20bg.webp')"
      }}
    >
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <h1 className="font-cabinet font-black text-4xl md:text-5xl lg:text-[4.625rem] leading-tight lg:leading-[5.375rem] text-[#e6fbcc]">
          Delicious Dishes
        </h1>
      </div>
    </section>
  );
};

export default MenuHero;