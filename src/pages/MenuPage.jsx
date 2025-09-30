import React, { useState, useMemo } from 'react';
import { MENU_ITEMS, CATEGORIES } from '../data/constants';
import MenuItemCard from '../components/menu/MenuItemCard';
const MenuPage = ({ onAddToCart }) => {
    const [activeCategory, setActiveCategory] = useState('coffee');
    const filteredItems = useMemo(() => {
        return MENU_ITEMS.filter(item => item.category === activeCategory);
    }, [activeCategory]);
    const activeCategoryData = CATEGORIES.find(c => c.key === activeCategory);
    return (
        <section className="min-h-[90vh] py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className={`text-6xl font-serif font-extrabold text-stone-800 text-center mb-4`}>Our Complete Selection</h2>
                <p className="text-xl text-gray-700 font-light text-center mb-16">
                    A thoughtfully curated collection of coffee, delicate pastries, and satisfying brunch items.
                </p>
                <div className={`flex justify-center flex-wrap gap-4 mb-16 p-4 rounded-xl bg-white shadow-lg`}>
                    {CATEGORIES.map(category => {
                        const Icon = category.icon;
                        return (
                            <button
                                key={category.key}
                                onClick={() => setActiveCategory(category.key)}
                                className={`py-3 px-6 rounded-full font-semibold transition duration-300 flex items-center text-lg
                                    ${activeCategory === category.key
                                        ? `bg-stone-800 text-white shadow-xl transform scale-[1.05] ring-4 ring-yellow-500/50`
                                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200 hover:text-stone-900'
                                    }
                                `}
                            >
                                <Icon className={`w-6 h-6 mr-2 ${activeCategory === category.key ? `text-yellow-500` : category.color}`} />
                                {category.name}
                            </button>
                        );
                    })}
                </div>
                <div className={`mb-10 p-6 rounded-xl border-t-8 border-yellow-500/70 bg-white shadow-xl`}>
                    <h3 className={`text-4xl font-serif font-bold text-stone-800 mb-8 text-center`}>
                        {activeCategoryData.name}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                        {filteredItems.map(item => (
                            <MenuItemCard key={item.id} item={item} onAddToCart={onAddToCart} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
export default MenuPage;