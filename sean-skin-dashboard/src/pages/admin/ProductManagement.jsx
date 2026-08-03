import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { Search, LayoutGrid, Table, X, Plus } from 'lucide-react';

const ProductManagement = () => {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useContext(AppContext);

  // Filter & View States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form State
  const initialForm = {
    name: '',
    category: 'Treatment & Serum',
    price: '',
    discount: '',
    stock: '',
    badge: 'Bestseller',
    description: '',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400'
  };

  const [form, setForm] = useState(initialForm);

  // Handle Image Upload File
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Open Modal for Create or Edit
  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingId(product.id);
      setForm({
        name: product.name,
        category: product.category || 'Treatment & Serum',
        price: product.price,
        discount: product.discount || '',
        stock: product.stock,
        badge: product.badge || '',
        description: product.description || '',
        image: product.image
      });
    } else {
      setEditingId(null);
      setForm(initialForm);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;

    const productData = {
      ...form,
      price: Number(form.price),
      discount: Number(form.discount || 0),
      stock: Number(form.stock || 0)
    };

    if (editingId) {
      if (updateProduct) updateProduct(editingId, productData);
    } else {
      addProduct(productData);
    }

    setIsModalOpen(false);
  };

  // Filtered Products List
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fadeIn transition-all duration-300 relative">
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5DFD5] pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7F8C7D]">SEAN SKIN Inventory</span>
          <h1 className="text-3xl font-Sans font-bold text-[#2D312E] tracking-tight mt-0.5">Products Management</h1>
          <p className="text-xs text-[#7F8C7D] mt-1">Manage bottles, tubes, stock levels, and special badges.</p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="bg-[#2D312E] text-[#FBF9F5] hover:bg-[#4A4E4B] transition-all px-6 py-3 rounded-2xl text-sm font-medium shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>


      {/* 2. SEARCH, CATEGORY FILTERS & VIEW MODE */}
      <div className="bg-[#F3EEE6] p-4 rounded-2xl border border-[#E5DFD5] flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7F8C7D]" />
          <input
            type="text"
            placeholder="Search Centella, Cleanser..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#FBF9F5] border border-[#E5DFD5] pl-10 pr-4 py-2.5 rounded-xl text-sm text-[#2D312E] placeholder-[#7F8C7D] focus:outline-none focus:border-[#2D312E]"
          />
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto overflow-x-auto">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1 bg-[#FBF9F5] p-1 rounded-xl border border-[#E5DFD5]">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === 'All' ? 'bg-[#2D312E] text-[#FBF9F5]' : 'text-[#7F8C7D] hover:text-[#2D312E]'
              }`}
            >
              All
            </button>
            {['Cleanser', 'Toner', 'Treatment & Serum', 'Moisturizer', 'Sunscreen'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat ? 'bg-[#2D312E] text-[#FBF9F5]' : 'text-[#7F8C7D] hover:text-[#2D312E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Table / Grid Toggle */}
          <div className="flex items-center bg-[#FBF9F5] p-1 rounded-xl border border-[#E5DFD5]">
            <button
              onClick={() => setViewMode('table')}
              title="Table View"
              className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-[#2D312E] text-[#FBF9F5]' : 'text-[#7F8C7D]'}`}
            >
              <Table className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              title="Grid View"
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[#2D312E] text-[#FBF9F5]' : 'text-[#7F8C7D]'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. PRODUCT DISPLAY (READ & ACTIONS) */}
      {viewMode === 'table' ? (
        <div className="bg-[#F3EEE6] rounded-2xl border border-[#E5DFD5] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5DFD5] bg-[#F3EEE6] text-[11px] font-bold uppercase tracking-wider text-[#7F8C7D]">
                  <th className="py-4 px-6">Product Image & Name</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Price ($)</th>
                  <th className="py-4 px-6">Stock Status</th>
                  <th className="py-4 px-6">Badge Tag</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DFD5] bg-[#FBF9F5] text-sm text-[#2D312E]">
                {filteredProducts.map((p) => {
                  const hasDiscount = p.discount > 0;
                  const finalPrice = hasDiscount ? (p.price * (1 - p.discount / 100)).toFixed(2) : p.price;


                  return (
                    <tr key={p.id} className="hover:bg-[#F3EEE6]/60 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-12 h-12 object-cover rounded-xl border border-[#E5DFD5] bg-white `flex-shrink-0`"
                          />
                          <div>
                            <p className="font-bold text-[#2D312E]">{p.name}</p>
                            <p className="text-xs text-[#7F8C7D] line-clamp-1">{p.description || 'No description'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-medium text-[#7F8C7D]">
                        <span className="bg-[#F3EEE6] border border-[#E5DFD5] px-2.5 py-1 rounded-lg text-xs text-[#2D312E]">
                          {p.category}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {hasDiscount ? (
                          <div>
                            <span className="font-bold text-[#2D312E]">${finalPrice}</span>
                            <span className="text-xs text-rose-500 line-through ml-2">${p.price}</span>
                            <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-1.5 py-0.5 rounded ml-1.5">-{p.discount}%</span>
                          </div>
                        ) : (
                          <span className="font-bold text-[#2D312E]">${p.price}</span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                          p.stock > 5 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {p.stock} in stock
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {p.badge ? (
                          <span className="bg-[#2D312E] text-[#FBF9F5] px-2.5 py-0.5 rounded text-[11px] font-medium">
                            {p.badge}
                          </span>
                        ) : '-'}
                      </td>
                      <td className="py-4 px-6 text-right space-x-2">
                        <button
                          onClick={() => handleOpenModal(p)}
                          className="text-xs font-semibold text-[#2D312E] hover:underline px-2 py-1"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="text-xs font-semibold text-rose-600 hover:underline px-2 py-1"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div key={p.id} className="bg-[#F3EEE6] rounded-2xl border border-[#E5DFD5] overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="relative h-48 bg-[#FBF9F5]">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  {p.badge && (
                    <span className="absolute top-3 left-3 bg-[#2D312E] text-[#FBF9F5] px-2.5 py-0.5 rounded-lg text-[10px] uppercase font-bold">
                      {p.badge}
                    </span>
                  )}

                </div>
                <div className="p-4 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-[#7F8C7D]">{p.category}</span>
                  <h3 className="font-bold text-[#2D312E] text-sm">{p.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#2D312E]">${p.price}</span>
                    {p.discount > 0 && <span className="text-xs text-rose-600">(-{p.discount}%)</span>}
                  </div>
                </div>
              </div>
              <div className="p-4 pt-0 flex justify-between border-t border-[#E5DFD5] mt-3 `pt-3` text-xs">
                <button onClick={() => handleOpenModal(p)} className="text-[#2D312E] font-bold">Edit</button>
                <button onClick={() => deleteProduct(p.id)} className="text-rose-600 font-bold">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. MODAL FORM FOR CREATE / UPDATE */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#2D312E]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#F3EEE6] border border-[#E5DFD5] rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
            <div className="bg-[#FBF9F5] px-6 py-4 border-b border-[#E5DFD5] flex items-center justify-between">
              <h2 className="text-lg font-serif font-bold text-[#2D312E]">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="text-[#2D312E] hover:text-[#4A4E4B] transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">Product Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="e.g. Centella Ampoule"
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-sm text-[#2D312E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-sm text-[#2D312E] focus:outline-none"
                  >
                    <option value="Cleanser">Cleanser</option>
                    <option value="Toner">Toner</option>
                    <option value="Treatment & Serum">Treatment & Serum</option>
                    <option value="Moisturizer">Moisturizer</option>
                    <option value="Sunscreen">Sunscreen</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">Regular Price ($)</label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={form.price}
                    onChange={(e) => {const val = e.target.value;
                      if (val === '' || Number(val) >= 0) {setForm({ ...form, price: val });}}}
                    required
                    placeholder="25"
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-sm text-[#2D312E] focus:outline-none"
                  />
                </div>


                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">Discount (% Optional)</label>
                  <input
                    type="number"
                    min="0"
                    value={form.discount}
                    onChange={(e) => setForm({ ...form, discount: e.target.value })}
                    placeholder="20"
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-sm text-[#2D312E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(e) => {const val = e.target.value;
                      if (val === '' || Number(val) >= 0) {setForm({ ...form, stock: val });}}
                    }
                    required
                    placeholder="15"
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-sm text-[#2D312E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">Badge Tag</label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="Bestseller / -20% OFF / New"
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-sm text-[#2D312E] focus:outline-none"
                  />
                </div>
              </div>

              {/* Upload Image File / Image URL */}
              <div>
                <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">Upload Bottle/Tube Image or URL</label>
                <div className="flex gap-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="text-xs text-[#7F8C7D] file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#2D312E] file:text-[#FBF9F5]"
                  />
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="Or paste image URL"
                    className="flex-1 bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-sm text-[#2D312E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">Description</label>
                <textarea
                  rows="2"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Key skin benefits, soothing properties..."
                  className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-sm text-[#2D312E]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-[#E5DFD5]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-[#7F8C7D]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#2D312E] text-[#FBF9F5] px-6 py-2 rounded-xl text-xs font-bold"
                >
                  {editingId ? 'Update Product' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;
