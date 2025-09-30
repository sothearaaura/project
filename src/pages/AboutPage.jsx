import React from 'react';
import { DessertIcon } from '../components/ui/Icons';

const AboutPage = () => (
    <section className="min-h-[90vh] py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
            <h2 className={`text-6xl font-serif font-extrabold text-stone-800 text-center mb-4`}>Our Commitment to Craft</h2>
            <p className="text-xl text-gray-700 font-light text-center mb-16">
                The passion behind every cup and every pastry.
            </p>
            <div className={`max-w-4xl mx-auto bg-gray-50 p-10 rounded-2xl shadow-2xl border-t-8 border-yellow-500`}>
                <p className={`text-gray-800 text-xl leading-relaxed mb-6 font-serif text-stone-800`}>Artisan Patisserie was founded on a simple principle: **perfection in every detail**. We believe that the ritual of enjoying coffee and pastry should be an unparalleled experience. We source our coffee ethically from small, sustainable farms and use only premium, local ingredients for our baked goods.
                </p>
                <p className="text-gray-800 text-xl leading-relaxed">
                    From the careful preparation of the dough to the perfect espresso shot, our team is dedicated to crafting moments of pure indulgence for our valued customers. We invite you to sit back, relax, and savor the finest in artisanal cafe culture.
                </p>
                <div className={`mt-8 text-center text-yellow-500 text-3xl font-serif font-bold`}>
                    <DessertIcon className='w-8 h-8 inline-block mr-2'/> Savor the Moment
                </div>
            </div>
        </div>
    </section>
);

export default AboutPage;