// components/Dishes.tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const tabs = ['Starters', 'Main Course', 'Lunch', 'Desserts', 'Drinks'];
const dishesData = {
  Starters: [
    { name: 'Bruschetta', desc: 'Toasted bread topped with fresh tomatoes, basil, garlic, and drizzled with olive oil.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
    { name: 'Chicken Wings', desc: 'Crispy chicken wings served with a variety of flavorful sauces.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
    { name: 'Caprese Salad', desc: 'Slices of fresh mozzarella, tomatoes, and basil leaves, drizzled with balsamic glaze.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
    { name: 'Hummus', desc: 'A smooth dip made from chickpeas, tahini, lemon juice, and garlic, served with pita bread.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
  ],
  'Main Course': [
    { name: 'Grilled Salmon', desc: 'Perfectly grilled salmon with lemon butter sauce and seasonal vegetables.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
    { name: 'Steak Frites', desc: 'Juicy steak served with crispy fries and peppercorn sauce.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
    { name: 'Pasta Carbonara', desc: 'Creamy pasta with pancetta, eggs, and parmesan cheese.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
    { name: 'Vegetable Stir Fry', desc: 'Fresh vegetables stir-fried in a savory Asian sauce.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
  ],
  Lunch: [
    { name: 'Club Sandwich', desc: 'Triple-decker sandwich with turkey, bacon, lettuce, and tomato.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
    { name: 'Quinoa Bowl', desc: 'Healthy bowl with quinoa, avocado, chickpeas, and tahini dressing.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
    { name: 'Fish Tacos', desc: 'Crispy fish tacos with slaw and chipotle mayo.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
    { name: 'Caesar Salad', desc: 'Romaine lettuce, parmesan, croutons, and creamy caesar dressing.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
  ],
  Desserts: [
    { name: 'Chocolate Lava Cake', desc: 'Warm chocolate cake with a molten center, served with vanilla ice cream.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
    { name: 'Cheesecake', desc: 'Creamy New York style cheesecake with berry compote.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
    { name: 'Tiramisu', desc: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
    { name: 'Fruit Tart', desc: 'Buttery tart filled with pastry cream and fresh seasonal fruits.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
  ],
  Drinks: [
    { name: 'Signature Cocktail', desc: 'House special blend of premium spirits and fresh juices.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
    { name: 'Fresh Lemonade', desc: 'Hand-squeezed lemons with a hint of mint.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
    { name: 'Espresso', desc: 'Rich and bold Italian-style espresso.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
    { name: 'Wine Selection', desc: 'Curated selection of red and white wines from around the world.', img: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
  ],
};

const Dishes = () => {
  const [activeTab, setActiveTab] = useState('Starters');

  return (
    <section className="bg-[#fff0de] py-[90px] md:py-[160px]">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center text-center gap-8 md:gap-10">
          <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight lg:leading-[4.375rem] tracking-[-0.03rem]">
            Our delicious dishes
          </h2>
          <div className="w-full">
            {/* Tabs */}
            <div className="flex flex-nowrap gap-4 md:gap-8 lg:gap-12 overflow-x-auto pb-4 mb-8 md:mb-12 justify-center">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`font-bold text-sm uppercase tracking-wide pb-2 transition-all ${
                    activeTab === tab
                      ? 'border-b-2 border-black text-black opacity-100'
                      : 'text-black/60 opacity-60'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            {/* Dishes Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
              {dishesData[activeTab]?.map((dish, idx) => (
                <div key={idx} className="flex gap-5 md:gap-8 bg-white rounded-2xl p-4 md:p-8">
                  <Image src={dish.img} alt={dish.name} width={108} height={108} className="w-20 h-20 md:w-[108px] md:h-[108px] rounded-full object-cover" />
                  <div className="flex flex-col gap-1 md:gap-2">
                    <h4 className="font-ptsans font-bold text-xl md:text-2xl">{dish.name}</h4>
                    <p className="font-ptsans text-base md:text-lg text-[#474a45]">{dish.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 md:mt-10">
            <Link href="/menu" className="inline-flex bg-[#3f7b54] text-[#e6fbcc] font-bold text-xl py-2.5 px-9 md:py-3 md:px-10 rounded-lg hover:bg-black hover:text-white transition">
              Browse All menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dishes;