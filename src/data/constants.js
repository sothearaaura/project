export const COLOR_DARK = 'stone-800'; 
export const COLOR_GOLD = 'yellow-500';
export const MENU_ITEMS = [
    { id: 'c1', name: "Espresso Latte", description: "Smooth espresso with creamy steamed milk. A classic favorite.", price: 4.50, category: 'coffee', img: 'https://i.pinimg.com/736x/57/30/51/5730512538c6c2c357d239c7a55c3e45.jpg' },
    { id: 'c2', name: "Single Origin Black", description: "Rich, aromatic, and bold black coffee. Served hot or over ice.", price: 4.00, category: 'coffee', img: 'https://i.pinimg.com/1200x/bc/0c/ff/bc0cffc8b21c24b4b571e98b9ab5da12.jpg' },
    { id: 'c3', name: "Caramel Macchiato", description: "Layered drink with vanilla syrup, espresso, and caramel drizzle.", price: 5.00, category: 'coffee', img: 'https://i.pinimg.com/1200x/ff/fb/f2/fffbf2ff6caf46fdea4bdf3ca57020da.jpg' },
    { id: 'c4', name: "Iced Cold Brew", description: "Slow-steeped for a smooth, low-acidity, refreshing taste.", price: 4.75, category: 'coffee', img: 'https://i.pinimg.com/1200x/a0/8b/61/a08b618b6bbe45c5f3ae62ffdaff1d7d.jpg' },
    { id: 'c5', name: "Hazelnut Cappuccino", description: "Velvety foam, rich espresso, and sweet hazelnut syrup.", price: 5.25, category: 'coffee', img: 'https://i.pinimg.com/736x/6a/86/c3/6a86c387495a30851e5843a582c7b6f2.jpg' },
    { id: 'c6', name: "Matcha Green Tea Latte", description: "Vibrant, ceremonial-grade matcha whisked with milk.", price: 5.50, category: 'coffee', img: 'https://i.pinimg.com/736x/4c/b8/af/4cb8af7cc09df2251a6f49cfe7b25ad8.jpg' },
    { id: 'b1', name: "Classic Butter Croissant", description: "Flaky, buttery, and baked fresh daily. The perfect Parisian start.", price: 3.50, category: 'pastry', img: 'https://i.pinimg.com/736x/17/13/ba/1713ba14e4712cdaa02a781864b6558c.jpg' },
    { id: 'b2', name: "Dark Chocolate Tart", description: "Intense 70% dark chocolate ganache in a crisp, sweet pastry shell.", price: 6.50, category: 'pastry', img: 'https://i.pinimg.com/736x/df/fc/31/dffc3199ebf377cc43967df281e33c1a.jpg' },
    { id: 'b3', name: "Almond Twice-Baked", description: "Our croissant filled with almond cream and baked again till golden.", price: 5.00, category: 'pastry', img: 'https://i.pinimg.com/736x/f5/ad/2f/f5ad2f8642b7bbeb2b5ada054f18dedc.jpg' },
    { id: 'b4', name: "Pistachio Madeleines (3pc)", description: "Shell-shaped sponge cakes with a hint of vibrant pistachio.", price: 4.25, category: 'pastry', img: 'https://i.pinimg.com/736x/34/d2/c1/34d2c1ad9b21c39bd8edd11a85974551.jpg' },
    { id: 'b5', name: "Strawberry Cheesecake", description: "Creamy New York style cheesecake with fresh strawberry topping.", price: 7.00, category: 'pastry', img: 'https://i.pinimg.com/1200x/ad/9d/17/ad9d179d29a1c33978878e544f5f9b1f.jpg' },
    { id: 'b6', name: "Lemon Meringue Pie", description: "Tangy lemon curd topped with sweet, fluffy meringue.", price: 6.00, category: 'pastry', img: 'https://i.pinimg.com/1200x/f2/67/9d/f2679d6b09b2e9d9881b49e1ae11cf49.jpg' },
    { id: 'l1', name: "Smoked Salmon Bagel", description: "Toasted bagel with capers, cream cheese, red onion, and fresh dill.", price: 8.50, category: 'brunch', img: 'https://i.pinimg.com/1200x/54/58/99/545899557ee0482e68b9ecf4e738337e.jpg' },
    { id: 'l2', name: "Avocado Toast", description: "Artisan sourdough, smashed avocado, toasted seeds, and chili flakes.", price: 7.00, category: 'brunch', img: 'https://i.pinimg.com/1200x/a9/4e/5a/a94e5a0bcba4bd10bd47274a3cd197fa.jpg' },
    { id: 'l3', name: "Truffle Mushroom Omelet", description: "Fluffy eggs with sautéed mushrooms, cheese, and a hint of truffle oil.", price: 9.00, category: 'brunch', img: 'https://i.pinimg.com/736x/61/34/21/6134215d8b2c3aee67b344b2dc36637d.jpg' },
    { id: 'l4', name: "Granola & Berries Bowl", description: "House-made crunchy granola, Greek yogurt, and seasonal fresh berries.", price: 6.00, category: 'brunch', img: 'https://i.pinimg.com/1200x/91/77/d8/9177d891c8c7fa584af2fadf115c6ffc.jpg' },
    { id: 'l5', name: "Turkey and Cheese Panini", description: "Roasted turkey, Swiss cheese, and pesto pressed on crusty bread.", price: 8.00, category: 'brunch', img: 'https://i.pinimg.com/736x/dc/b5/d0/dcb5d0f92a7967fa9eea8ce8b1040cf5.jpg' },
    { id: 'l6', name: "Soup of the Day", description: "Seasonal soup served with toasted artisan sourdough bread.", price: 5.50, category: 'brunch', img: 'https://i.pinimg.com/736x/28/f7/2d/28f72d7f434e500d9399837bb45c0d21.jpg' },
];
export const PAGES = {
    home: { name: "Home", icon: 'HomeIcon' },
    menu: { name: "Menu", icon: 'UtensilsIcon' },
    story: { name: "Our Story", icon: 'InfoIcon' },
    contact: { name: "Contact", icon: 'MailIcon' },
};
export const CATEGORIES = [
    { key: 'coffee', name: 'Coffee & Beverages', icon: 'CoffeeIcon', color: 'text-amber-700' },
    { key: 'pastry', name: 'Patisserie & Desserts', icon: 'DessertIcon', color: 'text-pink-700' },
    { key: 'brunch', name: 'Brunch & Meals', icon: 'UtensilsIcon', color: 'text-green-700' },
];