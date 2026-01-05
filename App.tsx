
import React, { useState, useEffect, useMemo } from 'react';
import { AppView, Product, CartItem, Sale } from './types';
import { INITIAL_PRODUCTS, TAX_RATE } from './constants';
import Sidebar from './components/Sidebar';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Reports from './components/Reports';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  // Persistence
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('omnipos_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [sales, setSales] = useState<Sale[]>(() => {
    const saved = localStorage.getItem('omnipos_sales');
    return saved ? JSON.parse(saved) : [];
  });
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    localStorage.setItem('omnipos_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('omnipos_sales', JSON.stringify(sales));
  }, [sales]);

  // Cart Logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setCart([]);

  const completeSale = (paymentMethod: Sale['paymentMethod'], customerName?: string) => {
    if (cart.length === 0) return;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    const newSale: Sale = {
      id: `SALE-${Date.now()}`,
      timestamp: Date.now(),
      items: [...cart],
      total,
      tax,
      paymentMethod,
      customerName
    };

    // Update Sales History
    setSales(prev => [...prev, newSale]);

    // Update Inventory Stock (only for non-service items if needed, but here simple subtraction)
    setProducts(prev => prev.map(p => {
      const cartItem = cart.find(ci => ci.id === p.id);
      if (cartItem) {
        // If it's a piece, decrement by quantity. If it's kg, decrement stock by weight.
        return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
      }
      return p;
    }));

    clearCart();
    alert(`Sale successful for ${customerName || 'Walk-in Customer'}! Total: $${total.toFixed(2)}`);
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const handleAddProduct = (newP: Product) => {
    setProducts(prev => [...prev, newP]);
  };

  const handleDeleteProduct = (productId: string) => {
    if (window.confirm("Are you sure you want to delete this product? This will remove it from the inventory list permanently.")) {
      setProducts(prev => prev.filter(p => p.id !== productId));
      removeFromCart(productId);
    }
  };

  const renderView = () => {
    switch (view) {
      case AppView.DASHBOARD:
        return <Dashboard sales={sales} products={products} />;
      case AppView.REGISTER:
        return (
          <Register 
            products={products} 
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            updateCartQuantity={updateCartQuantity}
            onCheckout={completeSale}
          />
        );
      case AppView.INVENTORY:
        return (
          <Inventory 
            products={products} 
            onUpdate={handleUpdateProduct} 
            onAdd={handleAddProduct}
            onDelete={handleDeleteProduct}
          />
        );
      case AppView.REPORTS:
        return <Reports sales={sales} />;
      case AppView.AI_ASSISTANT:
        return <AIAssistant products={products} sales={sales} />;
      default:
        return <Dashboard sales={sales} products={products} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar currentView={view} setView={setView} />
      <main className="flex-1 overflow-y-auto relative h-screen">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-black text-slate-800 tracking-tight capitalize">{view.replace('_', ' ')}</h1>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Terminal</span>
            </div>
            <div className="flex items-center space-x-3 pl-6 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">Jane Smith</p>
                <p className="text-[10px] font-black text-emerald-600 uppercase">Supervisor</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white text-sm font-black shadow-lg shadow-slate-200">JS</div>
            </div>
          </div>
        </header>
        <div className="p-8 h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
