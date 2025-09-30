import React from 'react';
import { CATEGORIES } from '../data/constants';
import { DessertIcon } from '../components/ui/Icons';
const HomePage = ({ setPage }) => (
    <>
        <section 
            id="hero" 
            className="h-[100vh] md:h-[90vh] bg-cover bg-center flex items-center justify-center text-white pt-24 relative"
            style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('https://i.pinimg.com/736x/33/0c/30/330c305bcb959a4517041e43edae0c31.jpg')` }}
        >
            <div className="text-center p-8 max-w-5xl z-10 animate-in fade-in duration-1000">
                <h1 className={`text-6xl md:text-8xl font-serif font-extrabold tracking-tight mb-4 text-yellow-500 drop-shadow-lg`}>
                    Savour the Art of Fine Baking.
                </h1>
                <p className="text-xl md:text-3xl font-light mb-10 text-gray-100">
                    Experience world-class espresso, fresh pastries, and artisanal brunch in an elegant setting.
                </p>
                <button 
                    onClick={() => setPage('menu')}
                    className={`py-4 px-10 bg-yellow-500 text-stone-800 font-bold text-xl rounded-full shadow-2xl hover:bg-amber-600 transition duration-300 transform hover:scale-[1.05] border-4 border-transparent hover:border-white`}
                >
                    Discover the Full Menu
                </button>
            </div>
        </section>
        <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-serif font-extrabold text-center text-stone-800 mb-12">
                    Our Culinary Philosophy
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {CATEGORIES.map(cat => (
                        <div 
                            key={cat.key} 
                            className={`p-8 bg-white rounded-2xl shadow-xl border-t-4 ${cat.key === 'coffee' ? 'border-amber-700' : cat.key === 'pastry' ? 'border-pink-700' : 'border-green-700'} text-center transition duration-300 hover:shadow-2xl hover:scale-[1.03] cursor-pointer`}
                            onClick={() => setPage('menu')}
                        >
                            <cat.icon className={`w-12 h-12 mx-auto mb-4 ${cat.color} stroke-[2.5]`}/>
                            <h3 className="text-2xl font-semibold text-stone-800 mb-3">{cat.name}</h3>
                            <p className="text-gray-600 text-base">
                                {cat.key === 'coffee' && "From single origin beans to expertly pulled shots, our espresso is crafted for true connoisseurs."}
                                {cat.key === 'pastry' && "Delicate croissants, rich tarts, and fresh desserts baked daily with European flair."}
                                {cat.key === 'brunch' && "Satisfying savory and sweet brunch options using fresh, seasonal, and quality ingredients."}
                            </p>
                            <p className={`mt-4 font-bold text-sm ${cat.color}`}>Explore Now &rarr;</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <section 
            className={`py-20 md:py-32 bg-stone-900 flex items-center justify-center text-center`}
            style={{ 
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://i.pinimg.com/736x/0d/69/f5/0d69f51cf1f2c9bd275b0ccd5c5c1f28.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div className="max-w-4xl px-4">
                <blockquote className="text-4xl md:text-5xl italic font-light leading-snug text-gray-100 font-serif">
                    "The simplest things are often the most profound. A perfect cup, a perfect bite."
                </blockquote>
                <p className={`mt-8 text-2xl font-bold text-yellow-500`}>— Our Artisan Promise</p>
                <button 
                    onClick={() => setPage('story')}
                    className={`mt-10 py-3 px-8 bg-white text-stone-800 font-bold text-lg rounded-full shadow-xl hover:bg-yellow-500 hover:text-stone-800 transition duration-300 transform hover:scale-[1.03]`}
                >
                    Read Our Story
                </button>
            </div>
        </section>
    </>
);

export default HomePage;