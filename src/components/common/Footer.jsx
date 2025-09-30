import React from 'react';

const Footer = () => (
    <footer className={`bg-stone-800 text-white py-8 px-4 mt-auto`}>
        <div className="max-w-7xl mx-auto text-center border-t border-gray-700 pt-8">
            <p className="text-sm text-gray-300">Crafting quality since 2020. | Address: 1982 street, Phnom Penh| Phone: 088 3467234</p>
            <p className="text-sm text-gray-300 mt-2">© {new Date().getFullYear()} Pause & Pour Kh. All Rights Reserved.</p>
        </div>
    </footer>
);
export default Footer;