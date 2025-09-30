import React, { useState } from 'react';
import { PAGES } from '../../data/constants';
import { CoffeeIcon, ShoppingCartIcon } from '../ui/Icons';
const Navbar = ({ currentPage, setPage, cartCount, setIsModalOpen }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleNavigate = (key) => {
        setPage(key);
        setIsOpen(false);
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-40 bg-stone-800 shadow-2xl transition duration-300`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-24">
                <button 
                    onClick={() => { setPage('home'); setIsOpen(false); }}
                    className={`text-3xl font-serif font-extrabold text-white flex items-center tracking-wider transition duration-300 hover:text-yellow-500`}
                >
                    <CoffeeIcon className={`w-8 h-8 text-yellow-100 mr-2 transform rotate-0 hover:rotate-6 transition duration-300`}/>
                    Pause & Pour
                </button>

                {/* Desktop nav */}
                <nav className="hidden lg:flex space-x-10">
                    {Object.entries(PAGES).map(([key, item]) => (
                        <button
                            key={key}
                            onClick={() => handleNavigate(key)}
                            className={`font-medium transition duration-150 flex items-center text-lg py-2 
                                ${currentPage === key 
                                    ? `text-yellow-500 border-b-2 border-yellow-500`
                                    : 'text-gray-200 hover:text-white border-b-2 border-transparent hover:border-white/50'
                                }
                            `}
                        >
                            {item.name}
                        </button>
                    ))}
                </nav>

                {/* Mobile: hamburger + cart */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsOpen((s) => !s)}
                        aria-expanded={isOpen}
                        aria-label="Toggle menu"
                        className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-200 hover:text-white focus:outline-none"
                    >
                        {/* simple hamburger */}
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                        </svg>
                    </button>

                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className={`relative p-3 bg-yellow-500 text-stone-800 rounded-full shadow-xl hover:bg-amber-600 transition duration-150 transform hover:scale-110`}
                    >
                        <ShoppingCartIcon className="w-6 h-6 stroke-[3]"/>
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 h-6 w-6 rounded-full ring-2 ring-white bg-red-600 text-xs font-bold text-white flex items-center justify-center -translate-y-1 translate-x-1 animate-pulse">
                                    {cartCount}
                                </span>
                            )}
                    </button>
                </div>
            </div>

            {/* Mobile menu panel */}
            <div className={`lg:hidden absolute left-0 right-0 top-24 z-30 transition-all ${isOpen ? 'block' : 'hidden'}`}>
                <div className="bg-stone-800 border-t border-stone-700 px-4 py-4">
                    <div className="flex flex-col space-y-2">
                        {Object.entries(PAGES).map(([key, item]) => (
                            <button
                                key={key}
                                onClick={() => handleNavigate(key)}
                                className={`text-left w-full py-2 px-2 rounded-md font-medium transition-colors 
                                    ${currentPage === key ? 'text-yellow-500' : 'text-gray-200 hover:text-white hover:bg-stone-700'}`}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;