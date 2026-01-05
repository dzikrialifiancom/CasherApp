
import React, { useState, useMemo } from 'react';
import { Product, CartItem, Sale } from '../types';
import { CATEGORIES, TAX_RATE } from '../constants';

interface RegisterProps {
  products: Product[];
  cart: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, q: number) => void;
  onCheckout: (method: Sale['paymentMethod'], customerName: string) => void;
}

const Register: React.FC<RegisterProps> = ({ 
  products, 
  cart, 
  addToCart, 
  removeFromCart, 
  updateCartQuantity, 
  onCheckout 
}) => {
  const [search, setSearch] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<Sale['paymentMethod'] | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                           p.sku.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || p.category.toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const handleInitiateCheckout = (method: Sale['paymentMethod']) => {
    if (!customerName.trim()) {
      alert("Please enter a customer name for the records.");
      return;
    }
    setPaymentMethod(method);
    setShowConfirmModal(true);
  };

  const finalizeTransaction = () => {
    if (paymentMethod) {
      onCheckout(paymentMethod, customerName);
      setShowConfirmModal(false);
      setPaymentMethod(null);
      setCustomerName('');
    }
  };

  return (
    <div className="flex gap-6 h-full overflow-hidden">
      {/* Product Selection Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="mb-6 flex space-x-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search poultry or SKU..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">🔍</span>
          </div>
        </div>

        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2 rounded-xl whitespace-nowrap transition-all font-semibold text-sm ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pr-2 scrollbar-hide">
          {filteredProducts.map(product => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              disabled={product.stock <= 0}
              className={`group bg-white rounded-2xl border border-slate-100 p-3 text-left transition-all hover:shadow-xl hover:-translate-y-1 ${
                product.stock <= 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <div className="relative aspect-square mb-3 overflow-hidden rounded-xl bg-slate-50">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute bottom-2 left-2 bg-slate-900/80 text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest">
                  {product.unit === 'kg' ? 'Per Kilo' : 'Per Piece'}
                </span>
                {product.stock <= 10 && product.stock > 0 && (
                  <span className="absolute top-2 right-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Low Stock</span>
                )}
              </div>
              <h3 className="font-bold text-slate-800 truncate mb-0.5 leading-tight">{product.name}</h3>
              <p className="text-emerald-600 font-black">${product.price.toFixed(2)} <span className="text-[10px] text-slate-400 font-bold uppercase">/ {product.unit || 'pcs'}</span></p>
              <p className="text-[10px] text-slate-400 uppercase tracking-tighter mt-1">{product.sku}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Cart / Sidebar */}
      <div className="w-96 bg-white border border-slate-200 rounded-3xl flex flex-col shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-800 tracking-tight">Active Batch</h2>
            <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-black">
              {cart.length} Items
            </span>
          </div>
          
          <div className="relative">
            <input 
              type="text" 
              placeholder="Customer Name..."
              className="w-full pl-4 pr-10 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all text-sm font-bold shadow-sm"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300">👤</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
              <span className="text-6xl grayscale opacity-50">🍗</span>
              <p className="text-sm font-bold uppercase tracking-widest opacity-60">Ready for Slaughter</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex flex-col space-y-2 group animate-in fade-in slide-in-from-right-2 duration-300">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-50 flex-shrink-0">
                    <img src={item.image} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-slate-800 truncate">{item.name}</h4>
                    <p className="text-xs text-emerald-600 font-black">
                      ${item.price.toFixed(2)} / {item.unit || 'pcs'}
                    </p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-1 text-slate-300 hover:text-rose-500 transition-colors"
                  >✕</button>
                </div>
                
                <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl">
                  <div className="flex items-center space-x-2">
                    {item.unit === 'kg' ? (
                      <div className="relative">
                        <input 
                          type="number" 
                          step="0.01"
                          className="w-24 px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-black text-center focus:ring-2 focus:ring-emerald-500 outline-none"
                          value={item.quantity}
                          onChange={(e) => updateCartQuantity(item.id, parseFloat(e.target.value))}
                        />
                        <span className="absolute -top-4 left-0 text-[8px] font-black text-slate-400 uppercase">Weight (KG)</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2 bg-white rounded-lg p-1 border border-slate-200 shadow-sm">
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-slate-50 transition-colors"
                        >-</button>
                        <span className="text-xs font-black w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-slate-50 transition-colors"
                        >+</button>
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-slate-900 leading-none">Subtotal</p>
                    <p className="text-sm font-black text-emerald-600">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-slate-500 font-semibold">
              <span>Items Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-500 font-semibold">
              <span>Slaughter Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-black text-slate-900 pt-2 border-t border-slate-200">
              <span>Grand Total</span>
              <span className="text-emerald-600">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button 
              onClick={() => handleInitiateCheckout('qris')}
              disabled={cart.length === 0}
              className="py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 transition-all flex flex-col items-center"
            >
              <span className="text-[10px] font-bold opacity-80 uppercase tracking-tighter mb-0.5">Pay with</span>
              QRIS
            </button>
            <button 
              onClick={() => handleInitiateCheckout('cash')}
              disabled={cart.length === 0}
              className="py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg shadow-emerald-200 hover:bg-emerald-700 disabled:opacity-50 transition-all flex flex-col items-center"
            >
              <span className="text-[10px] font-bold opacity-80 uppercase tracking-tighter mb-0.5">Pay with</span>
              Cash
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-[2rem] w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-100 text-center">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                {paymentMethod === 'qris' ? '📱' : '💵'}
              </div>
              <h3 className="text-2xl font-black text-slate-800">Final Confirmation</h3>
              <p className="text-slate-500 font-medium">Verify batch details for <strong>{customerName}</strong></p>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="bg-slate-50 rounded-2xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Batch ID</span>
                  <span className="font-mono font-bold">BATCH-{Date.now().toString().slice(-6)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Customer</span>
                  <span className="font-bold text-slate-800">{customerName}</span>
                </div>
                <div className="flex justify-between text-lg font-black pt-2 border-t border-slate-200 text-slate-900">
                  <span>Grand Total</span>
                  <span className="text-emerald-600">${total.toFixed(2)}</span>
                </div>
              </div>

              {paymentMethod === 'qris' && (
                <div className="flex flex-col items-center justify-center space-y-4 animate-in slide-in-from-bottom-4">
                   <div className="p-4 bg-white border-4 border-slate-100 rounded-3xl shadow-inner">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=POULTRY-${Date.now()}-${total.toFixed(2)}&bgcolor=ffffff&color=10b981`} 
                        alt="QRIS Bill"
                        className="w-40 h-40"
                      />
                   </div>
                   <div className="text-center">
                     <p className="text-xs font-black text-emerald-600 uppercase tracking-widest">Automatic Bill QR</p>
                     <p className="text-[10px] text-slate-400 font-bold">Please show to customer for scanning</p>
                   </div>
                </div>
              )}

              {paymentMethod === 'cash' && (
                <div className="p-6 text-center bg-amber-50 rounded-2xl border border-amber-100">
                  <p className="text-amber-800 font-bold text-sm uppercase tracking-widest">Collect Payment</p>
                  <p className="text-4xl font-black text-amber-900 mt-2">${total.toFixed(2)}</p>
                </div>
              )}

              <div className="flex flex-col gap-3">
                <button 
                  onClick={finalizeTransaction}
                  className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center justify-center space-x-2"
                >
                  <span>✅ Complete & Print Receipt</span>
                </button>
                <button 
                  onClick={() => setShowConfirmModal(false)}
                  className="w-full py-4 text-slate-400 font-bold hover:text-slate-600 transition-all"
                >
                  Adjust Order
                </button>
              </div>
            </div>
            
            <div className="px-8 py-4 bg-slate-50 text-[10px] text-center text-slate-400 font-black uppercase tracking-[0.2em]">
              Transaction Logged for Station 01
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;
