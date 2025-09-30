import React from 'react';
import { MailIcon, HomeIcon } from '../components/ui/Icons';

const ContactPage = () => (
    <section className="min-h-[90vh] py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
            <h2 className={`text-6xl font-serif font-extrabold text-stone-800 text-center mb-4`}>Visit Our Location</h2>
            <p className="text-xl text-gray-700 font-light text-center mb-16"> We look forward to welcoming you to our elegant space.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className={`p-8 rounded-xl bg-stone-800 text-white shadow-xl transition duration-300 hover:bg-amber-900 border-b-4 border-yellow-500`}>
                    <MailIcon className={`w-10 h-10 mx-auto text-yellow-500 mb-4`} />
                    <h3 className="font-bold text-2xl mb-1 font-serif">Email Us</h3>
                    <p className="text-gray-200">Pause&ourkh@gmail.com</p>
                </div>
                <div className={`p-8 rounded-xl bg-stone-800 text-white shadow-xl transition duration-300 hover:bg-amber-900 border-b-4 border-yellow-500`}>
                    <svg className={`w-10 h-10 mx-auto text-yellow-500 mb-4`} xmlns="" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.64A2 2 0 0 1 3.08 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <h3 className="font-bold text-2xl mb-1 font-serif">Call Us</h3>
                    <p className="text-gray-200">088 3467234</p>
                </div>
                <div className={`p-8 rounded-xl bg-stone-800 text-white shadow-xl transition duration-300 hover:bg-amber-900 border-b-4 border-yellow-500`}>
                    <HomeIcon className={`w-10 h-10 mx-auto text-yellow-500 mb-4`} />
                    <h3 className="font-bold text-2xl mb-1 font-serif">Visit Us</h3>
                    <p className="text-gray-200">1982 street, Phnom Penh</p>
                </div>
            </div>
            // In src/pages/ContactPage.jsx - REPLACE the image with this:
<div className={`mt-16 bg-white p-4 rounded-xl shadow-2xl overflow-hidden`}>
    <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2531.55198282564!2d104.87843830048706!3d11.575586552312767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310951ffc4b7d107%3A0x71bc1e9780602db6!2z4Z6V4Z-S4Z6f4Z624Z6a4Z6A4Z-S4Z6a4Z6Y4Z694Z6TIOGel-GfkuGek-GfhuGeluGfgeGeieGekOGfkuGemOGeuA!5e0!3m2!1sen!2skh!4v1759160100793!5m2!1sen!2skh" allowfullscreen=""  referrerpolicy="no-referrer-when-downgrade"
        width="100%" 
        height="400" 
        style={{ border: 0, borderRadius: '8px' }}
        allowFullScreen 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        title="Our Cafe Location"
    >
    </iframe>
</div>
        </div>
    </section>
);

export default ContactPage;
