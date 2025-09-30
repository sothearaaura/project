import React, { useState, useMemo, useCallback } from 'react';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import OrderModal from './components/menu/OrderModal';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
export default function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const [cart, setCart] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const cartTotal = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }, [cart]);

    const cartCount = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    }, [cart]);

    const handleAddToCart = useCallback((item, quantity) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(i => i.id === item.id);
            if (existingItem) {
                return prevCart.map(i =>
                    i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
                );
            } else {
                return [...prevCart, { ...item, quantity }];
            }
        });
        setIsModalOpen(true); // Automatically open cart after adding
    }, []);
    const confirmOrderAndClose = useCallback(() => {
        setCart([]); // Clear the cart
        setIsModalOpen(false); // Close the modal
    }, []);
    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage setPage={setCurrentPage} />;
            case 'menu':
                return <MenuPage onAddToCart={handleAddToCart} />;
            case 'story':
                return <AboutPage />;
            case 'contact':
                return <ContactPage />;
            default:
                return <HomePage setPage={setCurrentPage} />;
        }
    };
    return (
        <div className="min-h-screen flex flex-col font-sans bg-white">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
                .font-sans { font-family: 'Inter', sans-serif; }
                .font-serif { font-family: 'Playfair Display', serif; }
            `}</style>
            <Navbar 
                currentPage={currentPage} 
                setPage={setCurrentPage} 
                cartCount={cartCount} 
                setIsModalOpen={setIsModalOpen} 
            />
            <main className="flex-grow pt-24">
                {renderPage()}
            </main>
            <Footer />
            {isModalOpen && (
                <OrderModal
                    cart={cart}
                    setCart={setCart}
                    total={cartTotal}
                    closeModal={() => setIsModalOpen(false)}
                    confirmOrder={confirmOrderAndClose}
                />
            )}
        </div>
    )
}