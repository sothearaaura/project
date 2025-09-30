import React, { useState } from 'react';
import { CheckCircleIcon } from '../ui/Icons';

const OrderModal = ({ cart, setCart, total, closeModal, confirmOrder }) => {
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [orderId, setOrderId] = useState(null);

    const generateOrderId = () => Math.random().toString(36).substring(2, 8).toUpperCase();

    const qrCodeUrl = orderId ? 'https://scontent.fpnh10-1.fna.fbcdn.net/v/t1.15752-9/552669083_4166313363609096_2212109441816364360_n.jpg?stp=dst-jpg_s480x480_tt6&_nc_cat=104&ccb=1-7&_nc_sid=0024fc&_nc_eui2=AeFjI-YvgwNvu9SD8Ep6l3zqmb-U5vWDQwiZv5Tm9YNDCAtyjkpM73VLl2NWU0Af0ZKUMZyn_sDdT2zGElOO8oKM&_nc_ohc=H531iruvJn0Q7kNvwFxwJFl&_nc_oc=AdnMHlSeUhPCh1gPvMeNo3o_L-vGoTzZmSnvVTC-ULXkuTVCV94DkP3UGVKywiQZJts&_nc_zt=23&_nc_ht=scontent.fpnh10-1.fna&oh=03_Q7cD3QGhs2ZhzWc55jfaHG4XyMdsO9zroGMEemKxRaieaYkgJg&oe=69005007' : null;

    const updateQuantity = (id, change) => {
        setCart(prevCart => prevCart.map(item =>
            item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item
        ).filter(item => item.quantity > 0));
    };

    const removeItem = (id) => {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    };

    const handleConfirm = () => {
        if (cart.length > 0) {
            setOrderId(generateOrderId());
            setIsConfirmed(true);
        }
    };

    const handleNewOrder = () => {
        confirmOrder(); // Clear cart and close modal
        setIsConfirmed(false);
        setOrderId(null);
    };

    if (isConfirmed) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
                <div className="bg-white p-4 rounded-xl shadow-lg max-w-xs w-full text-center border-t-4 border-green-500">
                    <CheckCircleIcon className="w-12 h-12 mx-auto text-green-600 mb-2"/>
                    <h3 className="text-xl font-semibold text-stone-800">Paid — Pick Up Ready</h3>
                    <p className="text-sm text-gray-600 mt-1">#{orderId} • ${total.toFixed(2)}</p>
                    {qrCodeUrl && <img src={qrCodeUrl} alt="qr" className="w-28 h-28 mx-auto my-3 border rounded" />}
                    <button onClick={handleNewOrder} className="mt-2 w-full py-2 bg-stone-800 text-white rounded-md text-sm">Done</button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50 transition-opacity duration-300">
            <div className={`bg-white p-8 rounded-2xl shadow-2xl max-w-lg w-full border-t-8 border-yellow-500`}>
                <div className="flex justify-between items-center border-b pb-4 mb-6">
                    <h2 className={`text-3xl font-serif font-bold text-stone-800`}>Your Premium Order</h2>
                    <button onClick={closeModal} className="text-gray-500 hover:text-red-600 transition">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                {cart.length === 0 ? (
                    <p className="text-center text-gray-500 py-10 text-lg">Your basket is waiting for exquisite treats!</p>
                ) : (
                    <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                        {cart.map((item, index) => (
                            <div key={`${item.id}-${index}`} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg shadow-sm border border-gray-200 transition hover:shadow-md">
                                <div className="flex-1 min-w-0 pr-4">
                                    <p className={`font-semibold text-stone-800 truncate`}>{item.name}</p>
                                    <p className="text-sm text-gray-700">${item.price.toFixed(2)} each</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 w-7 h-7 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition" disabled={item.quantity <= 1}>-</button>
                                    <span className={`font-bold w-6 text-center text-stone-800`}>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 w-7 h-7 bg-green-100 text-green-600 rounded-full hover:bg-green-200 transition">+</button>
                                </div>
                                <div className="ml-4 w-20 text-right">
                                    <p className={`font-bold text-lg text-stone-800`}>${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <button onClick={() => removeItem(item.id)} className="ml-4 text-red-400 hover:text-red-600 transition" title="Remove Item">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-8 pt-6 border-t-4 border-double border-gray-300">
                    <div className="flex justify-between items-center mb-6">
                        <p className={`text-2xl font-bold text-stone-800`}>Grand Total:</p>
                        <p className={`text-4xl font-extrabold text-yellow-500`}>${total.toFixed(2)}</p>
                    </div>
                    <button
                        onClick={handleConfirm}
                        disabled={cart.length === 0}
                        className={`w-full py-4 font-semibold rounded-xl shadow-lg transition duration-300 transform hover:scale-[1.01] 
                            ${cart.length > 0 ? `bg-stone-800 text-white hover:bg-yellow-600 hover:text-stone-900` : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                        `}
                    >
                        Confirm & Pay
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderModal;