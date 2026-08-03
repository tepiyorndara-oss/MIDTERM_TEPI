import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const [categories, setCategories] = useState([
    {
      id: 'cat_001',
      catId: 'cat_001',
      name: 'Cleanser',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300'
    },
    {
      id: 'cat_002',
      catId: 'cat_002',
      name: 'Toner',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=300'
    }
  ]);

  const addCategory = (newCat) => {
    const formattedCat = {
      id: newCat.catId || `cat_${Date.now()}`,
      catId: newCat.catId,
      name: newCat.name,
      image: newCat.image
    };
    setCategories((prev) => [...prev, formattedCat]);
  };

  const updateCategory = (id, updatedData) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id || cat.catId === id || cat._id === id
          ? { ...cat, ...updatedData }
          : cat
      )
    );
  };

  const deleteCategory = (id) => {
    setCategories((prev) =>
      prev.filter((cat) => cat.id !== id && cat.catId !== id && cat._id !== id)
    );
  };

  // Login status
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('sean_skin_admin_auth') === 'true';
  });

  const login = (username, password) => {
    if (username === 'admin' && password === '123456') {
      setIsAuthenticated(true);
      localStorage.setItem('sean_skin_admin_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('sean_skin_admin_auth');
  };

  //Data State Products 
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('sean_skin_products');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Centella Ampoule', price: 25, category: 'Serums', stock: 15, image: 'https://placehold.co/150' },
      { id: 2, name: 'Hydrating Cleanser', price: 18, category: 'Cleansers', stock: 20, image: 'https://placehold.co/150' }
    ];
  });

  // Data State Orders
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('sean_skin_orders');
    return saved ? JSON.parse(saved) : [
      { id: 'ORD-101', customer: 'Sokha', total: 43, status: 'Pending', date: '2026-07-29' }
    ];
  });

  // Data State Messages
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('sean_skin_messages');
    return saved ? JSON.parse(saved) : [
      { id: 1, sender: 'Bopha', email: 'bopha@gmail.com', message: 'Do you have free delivery?' }
    ];
  });

  // Data State Cart (For Client/Frontend)
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('sean_skin_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Auto-Save ចូល LocalStorage
  useEffect(() => { localStorage.setItem('sean_skin_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('sean_skin_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('sean_skin_messages', JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem('sean_skin_cart', JSON.stringify(cart)); }, [cart]);

  // Product Actions
  const addProduct = (newProd) => setProducts([...products, { ...newProd, id: Date.now() }]);
  const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));
  const updateOrderStatus = (id, status) => setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  
  // Cart Actions
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
  
  const checkoutCart = (customerName) => {
    if (cart.length === 0) return;
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const newOrder = {
      id: `ORD-${Date.now()}`,
      customer: customerName || 'Guest Customer',
      total: totalAmount,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };
    setOrders([...orders, newOrder]);
    setCart([]);
  };

  return (
    <AppContext.Provider value={{
      isAuthenticated, login, logout,
      products, setProducts, addProduct, deleteProduct,
      orders, setOrders, updateOrderStatus,
      messages, setMessages,
      cart, addToCart, removeFromCart, checkoutCart, 
      categories, addCategory, updateCategory, deleteCategory, setCategories
    }}>
      {children}
    </AppContext.Provider>
  );
};