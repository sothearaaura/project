import React, { useState } from 'react';
const MenuItemCard = ({ item, onAddToCart }) => {
    const [quantity, setQuantity] = useState(1);
    const handleSelect = () => {
        onAddToCart(item, quantity);
        setQuantity(1);
    };
    const placeholderColorDark = '4a2a1a'; 
    return (
        <div className={`bg-white rounded-2xl shadow-xl border border-gray-100 transition duration-500 overflow-hidden hover:shadow-2xl hover:scale-[1.03] hover:border-yellow-500/50`}>
            <div className="relative overflow-hidden">
                 <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-56 object-cover transition duration-500 group-hover:scale-105"
                    onError={(e) => e.target.src = `https://placehold.co/400x300/${placeholderColorDark}/f7f7f7?text=${item.name.replace(/\s/g, '+')}`}
                />
                <div className={`absolute top-4 right-4 bg-yellow-500 text-stone-800 font-extrabold text-xl py-2 px-4 rounded-full shadow-lg`}>
                    ${item.price.toFixed(2)}
                </div>
            </div>
            <div className="p-6">
                <h3 className={`text-2xl font-semibold font-serif text-stone-800 mb-1`}>{item.name}</h3>
                <p className="text-sm text-gray-800/80 mb-4 h-10 overflow-hidden">{item.description}</p>
                <div className="flex items-center justify-between mb-4 mt-6">
                    <div className="flex items-center border-2 border-gray-300 rounded-xl overflow-hidden">
                        <button 
                            onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                            className={`p-2 w-8 h-10 text-gray-700 bg-gray-100 hover:bg-gray-200 transition text-xl font-bold text-stone-800`}
                        >-</button>
                        <span className={`font-semibold px-3 text-lg text-stone-800`}>{quantity}</span>
                        <button 
                            onClick={() => setQuantity(quantity + 1)} 
                            className={`p-2 w-8 h-10 text-gray-700 bg-gray-100 hover:bg-gray-200 transition text-xl font-bold text-stone-800`}
                        >+</button>
                    </div>
                    <button
                        onClick={handleSelect}
                        aria-label={`Add ${item.name} to order`}
                        className={`px-8 py-3 text-sm bg-stone-800 text-white font-medium rounded-lg shadow-sm hover:bg-yellow-500 hover:text-stone-800 transition`}
                    >
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MenuItemCard;