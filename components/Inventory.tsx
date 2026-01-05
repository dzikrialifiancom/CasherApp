
import React, { useState } from 'react';
import { Product } from '../types';

interface InventoryProps {
  products: Product[];
  onUpdate: (p: Product) => void;
  onAdd: (p: Product) => void;
  onDelete: (id: string) => void;
}

const Inventory: React.FC<InventoryProps> = ({ products, onUpdate, onAdd, onDelete }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Product>>({});

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData(product);
  };

  const handleSave = () => {
    if (!formData.name || !formData.category || isNaN(Number(formData.price))) {
      alert("Please fill in all required fields correctly.");
      return;
    }

    if (editingId) {
      onUpdate(formData as Product);
      setEditingId(null);
    } else {
      const newP: Product = {
        ...(formData as Product),
        id: `PROD-${Date.now()}`,
        unit: formData.unit || 'pcs',
        image: formData.image || `https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=200`
      };
      onAdd(newP);
      setShowAddForm(false);
    }
    setFormData({});
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Stockroom Inventory</h2>
          <p className="text-slate-500 font-medium">Manage your poultry batches, cuts, and slaughter services.</p>
        </div>
        <button 
          onClick={() => { setShowAddForm(true); setEditingId(null); setFormData({ unit: 'pcs' }); }}
          className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black hover:bg-emerald-700 transition-all flex items-center shadow-xl shadow-emerald-100 active:scale-95"
        >
          <span className="mr-3 text-2xl leading-none">+</span> Add New Product
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] bg-slate-50/50">
              <th className="px-8 py-5">Product Details</th>
              <th className="px-8 py-5">Category</th>
              <th className="px-8 py-5">Unit Type</th>
              <th className="px-8 py-5">Price per Unit</th>
              <th className="px-8 py-5">Current Stock</th>
              <th className="px-8 py-5 text-right">Control</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-8 py-20 text-center">
                  <div className="flex flex-col items-center justify-center opacity-30">
                    <span className="text-6xl mb-4">📦</span>
                    <p className="text-xl font-black text-slate-800">Inventory is empty</p>
                    <p className="text-sm">Start by adding your first poultry product.</p>
                  </div>
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border-2 border-white shadow-sm">
                        <img src={product.image} className="w-full h-full object-cover" />
                      </div>
                      <div>
                         <span className="font-bold text-slate-800 text-lg block leading-tight">{product.name}</span>
                         <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">{product.sku}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-4 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-black uppercase tracking-wider">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-slate-500 font-black text-sm uppercase">{product.unit || 'pcs'}</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-emerald-600 font-black text-lg">${product.price.toFixed(2)}</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2.5 h-2.5 rounded-full ${product.stock < 15 ? 'bg-rose-500 animate-pulse' : 'bg-emerald-500'}`}></div>
                      <span className={`font-black text-lg ${product.stock < 15 ? 'text-rose-600' : 'text-slate-700'}`}>
                        {product.stock}
                      </span>
                      <span className="text-[10px] font-black text-slate-400 uppercase">{product.unit || 'pcs'}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => handleEdit(product)}
                        className="p-3 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                        title="Edit Product"
                      >
                        <span className="text-xl">✏️</span>
                      </button>
                      <button 
                        onClick={() => onDelete(product.id)}
                        className="p-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                        title="Delete Product"
                      >
                        <span className="text-xl">🗑️</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit */}
      {(showAddForm || editingId) && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">
                  {editingId ? 'Edit Product File' : 'Register New Item'}
                </h3>
                <p className="text-sm text-slate-500 font-medium mt-1">Update your slaughterhouse inventory records.</p>
              </div>
              <button 
                onClick={() => { setShowAddForm(false); setEditingId(null); }}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-all"
              >
                ✕
              </button>
            </div>
            
            <div className="p-10 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Product Designation</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Organic Whole Chicken"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-slate-800 shadow-inner"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Sector / Category</label>
                  <select 
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-slate-800 shadow-inner appearance-none cursor-pointer"
                    value={formData.category || ''}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="">Select Category...</option>
                    <option value="Fresh Poultry">Fresh Poultry</option>
                    <option value="Specialty">Specialty</option>
                    <option value="Offal">Offal</option>
                    <option value="Services">Services</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Unit of Measure</label>
                  <select 
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-slate-800 shadow-inner appearance-none cursor-pointer"
                    value={formData.unit || 'pcs'}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value as 'pcs' | 'kg' })}
                  >
                    <option value="pcs">Pieces (pcs)</option>
                    <option value="kg">Kilo (kg)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Price per {formData.unit || 'unit'} ($)</label>
                  <div className="relative">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-emerald-600">$</span>
                    <input 
                      type="number" 
                      step="0.01"
                      className="w-full pl-10 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-slate-800 shadow-inner"
                      value={formData.price || ''}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Current Stock ({formData.unit || 'pcs'})</label>
                  <input 
                    type="number" 
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-slate-800 shadow-inner"
                    value={formData.stock || ''}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                  />
                </div>
              </div>
            </div>

            <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end space-x-4">
              <button 
                onClick={() => { setShowAddForm(false); setEditingId(null); }}
                className="px-8 py-4 text-slate-500 font-bold hover:text-slate-800 transition-all"
              >
                Discard Changes
              </button>
              <button 
                onClick={handleSave}
                className="px-10 py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center"
              >
                {editingId ? '💾 Sync Record' : '✨ Register Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
