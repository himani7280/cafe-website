// components/menu/MenuTabs.tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';

const menuData = {
  Starters: {
    title: 'Starters',
    description: 'Our starters menu promises to please every palate. Join us and embark on a culinary adventure like no other to your main course.',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f620e1dd4abb3f413338f5_Menu%20Tab%20Details%20Image.webp',
    items: [
      { name: 'Bruschetta', description: 'Toasted bread topped with fresh tomatoes, basil, garlic, and drizzled with olive oil.', price: '$ 12.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
      { name: 'Caprese Salad', description: 'Slices of fresh mozzarella, tomatoes, and basil leaves, drizzled with balsamic glaze.', price: '$ 12.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
      { name: 'Chicken Wings', description: 'Crispy chicken wings served with a variety of flavorful sauces.', price: '$ 12.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
      { name: 'Hummus', description: 'A smooth dip made from chickpeas, tahini, lemon juice, and garlic pita bread.', price: '$ 12.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
      { name: 'Stuffed Mushrooms', description: 'Mushrooms filled with a savory mixture of breadcrumbs, herbs, and cheese.', price: '$ 12.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f62376a6812b6064df08c4_Stuffed%20Mushrooms.webp' },
    ],
  },
  'Main Course': {
    title: 'Main Course',
    description: 'Our main course menu promises to please every palate. Join us and embark on a culinary adventure like no other.',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f620e1dd4abb3f413338f5_Menu%20Tab%20Details%20Image.webp',
    items: [
      { name: 'Grilled Salmon', description: 'Perfectly grilled salmon with lemon butter sauce and seasonal vegetables.', price: '$ 24.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
      { name: 'Steak Frites', description: 'Juicy steak served with crispy fries and peppercorn sauce.', price: '$ 28.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
      { name: 'Pasta Carbonara', description: 'Creamy pasta with pancetta, eggs, and parmesan cheese.', price: '$ 18.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
      { name: 'Vegetable Stir Fry', description: 'Fresh vegetables stir-fried in a savory Asian sauce.', price: '$ 16.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
      { name: 'Lobster Ravioli', description: 'Homemade ravioli filled with lobster in a creamy tomato sauce.', price: '$ 32.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f62376a6812b6064df08c4_Stuffed%20Mushrooms.webp' },
    ],
  },
  Lunch: {
    title: 'Lunch',
    description: 'Our lunch menu offers quick and delicious options for your midday break.',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f620e1dd4abb3f413338f5_Menu%20Tab%20Details%20Image.webp',
    items: [
      { name: 'Club Sandwich', description: 'Triple-decker sandwich with turkey, bacon, lettuce, and tomato.', price: '$ 14.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
      { name: 'Quinoa Bowl', description: 'Healthy bowl with quinoa, avocado, chickpeas, and tahini dressing.', price: '$ 15.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
      { name: 'Fish Tacos', description: 'Crispy fish tacos with slaw and chipotle mayo.', price: '$ 16.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
      { name: 'Caesar Salad', description: 'Romaine lettuce, parmesan, croutons, and creamy caesar dressing.', price: '$ 12.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
      { name: 'Burger & Fries', description: 'Classic beef burger with lettuce, tomato, onion, and crispy fries.', price: '$ 15.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f62376a6812b6064df08c4_Stuffed%20Mushrooms.webp' },
    ],
  },
  Desserts: {
    title: 'Desserts',
    description: 'End your meal on a sweet note with our delightful dessert selection.',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f620e1dd4abb3f413338f5_Menu%20Tab%20Details%20Image.webp',
    items: [
      { name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.', price: '$ 9.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
      { name: 'Cheesecake', description: 'Creamy New York style cheesecake with berry compote.', price: '$ 8.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
      { name: 'Tiramisu', description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone.', price: '$ 9.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
      { name: 'Fruit Tart', description: 'Buttery tart filled with pastry cream and fresh seasonal fruits.', price: '$ 8.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
      { name: 'Ice Cream Sundae', description: 'Vanilla ice cream with chocolate sauce, nuts, and a cherry on top.', price: '$ 7.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f62376a6812b6064df08c4_Stuffed%20Mushrooms.webp' },
    ],
  },
  Drinks: {
    title: 'Drinks',
    description: 'Refresh yourself with our selection of beverages, from classic cocktails to fresh juices.',
    image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f620e1dd4abb3f413338f5_Menu%20Tab%20Details%20Image.webp',
    items: [
      { name: 'Signature Cocktail', description: 'House special blend of premium spirits and fresh juices.', price: '$ 12.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f871f8213468befcb3_Mask%20group.png' },
      { name: 'Fresh Lemonade', description: 'Hand-squeezed lemons with a hint of mint.', price: '$ 5.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8e5685905ad377e46_Mask%20group-2.png' },
      { name: 'Espresso', description: 'Rich and bold Italian-style espresso.', price: '$ 3.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f83a44b053aa270e46_Mask%20group-1.png' },
      { name: 'Wine Selection', description: 'Curated selection of red and white wines from around the world.', price: '$ 9.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f4c0f8be17b6544a426051_Mask%20group-3.png' },
      { name: 'Craft Beer', description: 'Local craft beers on tap, rotating selection.', price: '$ 7.00', image: 'https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f62376a6812b6064df08c4_Stuffed%20Mushrooms.webp' },
    ],
  },
};

const tabs = ['Starters', 'Main Course', 'Lunch', 'Desserts', 'Drinks'];

const MenuTabs = () => {
  const [activeTab, setActiveTab] = useState('Starters');
  const currentMenu = menuData[activeTab];

  return (
    <section className="bg-[#e6fbcc] py-[90px] md:py-[160px]">
      <div className="max-w-[1290px] mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center text-center gap-6 md:gap-10">
          <div className="max-w-[430px] flex flex-col gap-4 md:gap-8">
            <h2 className="font-cabinet font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
              Our Menu
            </h2>
            <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
              Welcome to our menu, where culinary delights and exceptional flavors take center stage.
            </p>
          </div>

          {/* Tabs */}
          <div className="w-full overflow-x-auto">
            <div className="flex gap-0 justify-start md:justify-center border-b border-black/20 mb-8 md:mb-12">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`font-bold text-sm uppercase tracking-wide py-3 px-4 md:px-8 transition-all ${
                    activeTab === tab
                      ? 'border-b-2 border-black text-black opacity-100'
                      : 'text-black/60 opacity-60'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="w-full">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-[125px]">
              {/* Left Side - Description & Image */}
              <div className="flex-1 flex flex-col gap-4 md:gap-8">
                <h3 className="font-cabinet font-bold text-2xl md:text-3xl">
                  {currentMenu.title}
                </h3>
                <p className="font-ptsans text-xl md:text-2xl text-[#474a45]">
                  {currentMenu.description}
                </p>
                <div className="relative mt-4 md:mt-8">
                  <Image
                    src={currentMenu.image}
                    alt={currentMenu.title}
                    width={430}
                    height={375}
                    className="w-full h-auto rounded-2xl"
                  />
                  <Image
                    src="https://cdn.prod.website-files.com/64ecda9e111f2b1eb46de10f/64f621478dae7c6d5a690cad_Menu%20Tab%20Details%20Image%20Decorative.svg"
                    alt="decorative"
                    width={131}
                    height={128}
                    className="absolute -bottom-10 -left-10 md:-bottom-20 md:-left-16 -z-10"
                  />
                </div>
              </div>

              {/* Right Side - Menu Items */}
              <div className="flex-1 flex flex-col gap-4 md:gap-6">
                {currentMenu.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white rounded-2xl p-4 md:p-6"
                  >
                    <div className="flex gap-4 md:gap-6">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={93}
                        height={93}
                        className="w-16 h-16 md:w-[93px] md:h-[93px] rounded-full object-cover"
                      />
                      <div className="flex flex-col gap-1">
                        <h4 className="font-ptsans font-bold text-lg md:text-xl">
                          {item.name}
                        </h4>
                        <p className="font-ptsans text-sm md:text-base text-[#474a45] max-w-[280px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="font-ptsans text-base md:text-lg font-bold whitespace-nowrap">
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuTabs;