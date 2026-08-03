import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { LayoutGrid, Table, Plus, Pencil, Trash2, X, Upload } from 'lucide-react';

const CategoryManagement = () => {
  const { categories = [], addCategory, updateCategory, deleteCategory, products = [] } = useContext(AppContext) || {};
  const [name, setName] = useState('');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300');
  const [editingCategory, setEditingCategory] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); 
      };
      reader.readAsDataURL(file);
    }
  };

  const generateCatId = () => {
    const nextNum = (categories || []).length + 1;
    return `cat_${String(nextNum).padStart(3, '0')}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingCategory) {
      if (updateCategory) {
        // ប្រើ Safe Target ID
        const targetId = editingCategory.id || editingCategory._id || editingCategory.catId;
        updateCategory(targetId, { 
          ...editingCategory,
          name: name.trim(), 
          image 
        });
      }
      setEditingCategory(null);
    } else {
      if (addCategory) {
        addCategory({
          id: Date.now().toString(), // បន្ថែម ID សម្រាប់ React Key & Context matching
          catId: generateCatId(),
          name: name.trim(),
          image
        });
      }
    }

    setName('');
    setImage('https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300');
  };

  const handleEdit = (cat) => {
    setEditingCategory(cat);
    setName(cat.name || '');
    setImage(cat.image || 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300');
    // Scroll ទៅកាន់ Form ស្វ័យប្រវត្តិនៅលើ Mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingCategory(null);
    setName('');
    setImage('https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300');
  };

  return (
    <div className="space-y-6 animate-fadeIn transition-all duration-300 relative">
      {/* HEADER - កែប្រែឱ្យ Responsive លែងធ្លាយលើ Mobile */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E5DFD5] pb-5 gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7F8C7D]">SEAN SKIN Taxonomy</span>
          <h1 className="text-2xl sm:text-3xl font-Sans font-bold text-[#2D312E] tracking-tight mt-0.5">Categories Management</h1>
          <p className="text-xs text-[#7F8C7D] mt-1">Organize Skincare types with auto-generated IDs and dynamic product counts.</p>
        </div>

        {/* View Switcher */}
        <div className="flex items-center bg-[#F3EEE6] p-1 rounded-xl border border-[#E5DFD5] self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'grid' ? 'bg-[#2D312E] text-[#FBF9F5]' : 'text-[#7F8C7D]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid Cards</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'table' ? 'bg-[#2D312E] text-[#FBF9F5]' : 'text-[#7F8C7D]'
            }`}
          >
            <Table className="w-3.5 h-3.5" />
            <span>Summary Table</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* CREATE / UPDATE FORM */}
        <div className="bg-[#F3EEE6] p-5 sm:p-6 rounded-2xl border border-[#E5DFD5] shadow-sm">
          <h2 className="text-base font-bold text-[#2D312E] mb-4 pb-2 border-b border-[#E5DFD5] flex items-center gap-2">
            {editingCategory ? (
              <>
                <Pencil className="w-4 h-4 text-[#7F8C7D]" />
                <span>Update: {editingCategory.name}</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-[#7F8C7D]" />
                <span>Create New Category</span>
              </>
            )}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">
                Category Code (ID)
              </label>
              <input
                type="text"
                disabled
                value={editingCategory ? (editingCategory.catId || editingCategory.id) : generateCatId()}
                className="w-full bg-[#E5DFD5]/50 border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-[#2D312E]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">
                Category Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g. Mask, Cleanser, Toner..."
                className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-sm text-[#2D312E] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1">
                Category Image
              </label>
              
              <label className="flex items-center justify-center gap-2 w-full bg-[#FBF9F5] border border-dashed border-[#7F8C7D] p-3 rounded-xl cursor-pointer hover:bg-[#E5DFD5]/30 transition-all text-xs font-semibold text-[#2D312E] mb-2">
                <Upload className="w-4 h-4 text-[#7F8C7D]" />
                <span>Choose From File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
                placeholder="ឬ បិទភ្ជាប់ Image URL..."
                className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-1.5 rounded-xl text-xs text-[#2D312E] focus:outline-none"
              />
            </div>

            {/* Preview Image */}
            {image && (
              <div>
                <span className="text-[10px] text-[#7F8C7D] uppercase font-bold">Image Preview</span>
                <img
                  src={image}
                  alt="Preview"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300'; }}
                  className="w-full h-28 object-cover rounded-xl border border-[#E5DFD5] mt-1"
                />
              </div>
            )}

            <div className="flex gap-2 pt-2">
              {editingCategory && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 bg-[#E5DFD5] text-[#2D312E] py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1 hover:bg-[#d8d1c5] transition-all cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Cancel</span>
                </button>
              )}
              <button
                type="submit"
                className="flex-1 bg-[#2D312E] text-[#FBF9F5] py-2.5 rounded-xl text-xs font-bold hover:bg-[#4A4E4B] transition-all shadow-sm flex items-center justify-center gap-1 cursor-pointer"
              >
                {editingCategory ? <Pencil className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{editingCategory ? 'Update Category' : 'Save Category'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* READ CATEGORIES (GRID OR TABLE) */}
        <div className="lg:col-span-2">
          {(!categories || categories.length === 0) ? (
            <div className="bg-[#F3EEE6] p-12 rounded-2xl border border-[#E5DFD5] text-center flex flex-col items-center justify-center text-[#7F8C7D]">
              <div className="w-12 h-12 rounded-full bg-[#E5DFD5]/50 flex items-center justify-center mb-3">
                <Plus className="w-6 h-6 text-[#7F8C7D]" />
              </div>
              <p className="font-bold text-sm text-[#2D312E]">No Categories Found</p>
              <p className="text-xs text-[#7F8C7D] mt-1">Please input Category</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(categories || []).map((c, index) => {
                const count = (products || []).filter(p => p && (p.category === c.name || p.categoryId === c.id || p.categoryId === c.catId)).length;
                const catCode = c.catId || c.id || `cat_${String(index + 1).padStart(3, '0')}`;

                return (
                  <div
                    key={c.id || c._id || c.catId || index}
                    className="bg-[#F3EEE6] p-4 rounded-2xl border border-[#E5DFD5] flex items-center justify-between group hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={c.image}
                        alt={c.name}
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300'; }}
                        className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-xl border border-[#E5DFD5] bg-white group-hover:scale-105 transition-transform"
                      />
                      <div>
                        <span className="text-[10px] font-mono font-bold text-[#7F8C7D] uppercase tracking-wider">{catCode}</span>
                        <h3 className="font-bold text-[#2D312E] text-sm sm:text-base">{c.name}</h3>
                        <p className="text-xs text-[#7F8C7D] font-medium">{count} items in store</p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => handleEdit(c)}
                        className="text-xs text-[#2D312E] font-bold hover:underline px-2 py-1 flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory && deleteCategory(c.id || c._id || c.catId)}
                        className="text-xs text-rose-600 font-bold hover:underline px-2 py-1 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* TABLE VIEW - បន្ថែម overflow-x-auto ការពារធ្លាយលើ Mobile */
            <div className="bg-[#F3EEE6] rounded-2xl border border-[#E5DFD5] overflow-x-auto shadow-sm">
              <table className="w-full text-left border-collapse min-w-[480px]">
                <thead>
                  <tr className="border-b border-[#E5DFD5] text-[11px] font-bold uppercase text-[#7F8C7D] bg-[#F3EEE6]">
                    <th className="py-3 px-4">Code ID</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Total Products</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DFD5] bg-[#FBF9F5] text-sm text-[#2D312E]">
                  {(categories || []).map((c, index) => {
                    const count = (products || []).filter(p => p && (p.category === c.name || p.categoryId === c.id || p.categoryId === c.catId)).length;
                    const catCode = c.catId || c.id || `cat_${String(index + 1).padStart(3, '0')}`;

                    return (
                      <tr key={c.id || c._id || c.catId || index} className="hover:bg-[#F3EEE6]/50">
                        <td className="py-3 px-4 font-mono font-bold text-xs text-[#7F8C7D]">{catCode}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={c.image}
                              alt={c.name}
                              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300'; }}
                              className="w-8 h-8 rounded-lg object-cover border border-[#E5DFD5]"
                            />
                            <span className="font-bold">{c.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-semibold text-[#7F8C7D]">{count} items</td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleEdit(c)}
                              className="text-xs font-bold text-[#2D312E] hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteCategory && deleteCategory(c.id || c._id || c.catId)}
                              className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryManagement;