import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';

const OrderManagement = () => {
  const context = useContext(AppContext);
  const productsList = context?.products || [
    { id: 1, name: 'Gentle Cleanser', price: 24 },
    { id: 2, name: 'Cream Hydrator', price: 35.5 },
    { id: 3, name: 'Serum', price: 40 },
    { id: 4, name: 'Sunscreen SPF50', price: 29 },
    { id: 5, name: 'Hydrating Mask', price: 20.66 }
  ];

  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOrderId, setEditingOrderId] = useState(null); 

  // Form Data State
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [formData, setFormData] = useState({
    customer: '',
    email: '',
    items: '',
    total: '',
    status: 'Pending'
  });

  const stats = [
    { title: "Total Orders", value: "1,248", change: "+12.5%" },
    { title: "Pending Orders", value: "18", change: "-2.1%" },
    { title: "Completed Orders", value: "1,180", change: "+8.4%" },
    { title: "Total Revenue", value: "$42,850.00", change: "+15.3%" },
  ];

  const [orders, setOrders] = useState([
    { id: '#ORD-8921', customer: 'Sophea Kim', email: 'sophea@gmail.com', items: '2x Gentle Cleanser', total: '$48.00', status: 'Completed', date: 'Jul 28, 2026' },
    { id: '#ORD-8922', customer: 'Bora Chan', email: 'bora@gmail.com', items: '1x Cream Hydrator, 1x Serum', total: '$75.50', status: 'Processing', date: 'Jul 29, 2026' },
    { id: '#ORD-8923', customer: 'Dara Heng', email: 'dara@gmail.com', items: '1x Sunscreen SPF50', total: '$29.00', status: 'Pending', date: 'Jul 30, 2026' },
    { id: '#ORD-8924', customer: 'Srey Leak', email: 'sreyleak@gmail.com', items: '3x Hydrating Mask', total: '$62.00', status: 'Cancelled', date: 'Jul 30, 2026' },
  ]);

  // Modal Control Functions
  const handleOpenCreateModal = () => {
    setEditingOrderId(null);
    setFormData({ customer: '', email: '', items: '', total: '', status: 'Pending' });
    setSelectedProduct('');
    setQuantity(1);
    setIsModalOpen(true);
  };

  // Modal សម្រាប់ Edit Order
  const handleOpenEditModal = (order) => {
    setEditingOrderId(order.id);
    setFormData({
      customer: order.customer,
      email: order.email,
      items: order.items,
      total: order.total.replace('$', ''),
      status: order.status
    });
    setSelectedProduct('');
    setQuantity(1);
    setIsModalOpen(true);
  };

  
  const handleAddProductToItems = () => {
    if (!selectedProduct) return;
    const prodObj = productsList.find(p => p.name === selectedProduct);
    const prodPrice = prodObj ? prodObj.price : 0;

    const newItemString = `${quantity}x ${selectedProduct}`;
    const updatedItems = formData.items ? `${formData.items}, ${newItemString}` : newItemString;
    
    const addedCost = prodPrice * quantity;
    const currentTotal = parseFloat(formData.total) || 0;
    const updatedTotal = (currentTotal + addedCost).toFixed(2);

    setFormData({
      ...formData,
      items: updatedItems,
      total: updatedTotal
    });

    // Reset selection
    setSelectedProduct('');
    setQuantity(1);
  };

  // Save Order (Create or Update)
  const handleSaveOrder = (e) => {
    e.preventDefault();
    if (!formData.customer || !formData.items) return;

    const formattedTotal = formData.total.startsWith('$') ? formData.total : `$${formData.total || '0.00'}`;

    if (editingOrderId) {
      // UPDATE ACTION
      setOrders(orders.map(o => o.id === editingOrderId ? {
        ...o,
        customer: formData.customer,
        email: formData.email,
        items: formData.items,
        total: formattedTotal,
        status: formData.status
      } : o));
    } else {
      // CREATE ACTION
      const newOrderObj = {
        id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        customer: formData.customer,
        email: formData.email || 'customer@gmail.com',
        items: formData.items,
        total: formattedTotal,
        status: formData.status,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      setOrders([newOrderObj, ...orders]);
    }

    setIsModalOpen(false);
  };

  const handleDeleteOrder = (id) => {
    setOrders(orders.filter(o => o.id !== id));
  };

  const filteredOrders = orders.filter(order => {
    const matchesTab = activeTab === 'All' || order.status === activeTab;
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Processing': return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'Pending': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Cancelled': return 'bg-rose-100 text-rose-800 border-rose-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn transition-all duration-300 relative">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7F8C7D]">SEAN SKIN Commerce</span>
          <h1 className="text-3xl font-Sans font-bold text-[#2D312E] tracking-tight mt-0.5">Order Management</h1>
          <p className="text-sm text-[#7F8C7D] mt-1">Manage and track customer purchases for SEAN SKIN.</p>
        </div>
        <button 
          onClick={handleOpenCreateModal}
          className="bg-[#2D312E] hover:bg-[#404640] text-[#FBF9F5] px-5 py-2.5 rounded-xl text-sm font-medium shadow-sm transition-all duration-200 cursor-pointer"
        >
          + Create New Order
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-[#F3EEE6] p-5 rounded-2xl border border-[#E5DFD5] shadow-sm hover:shadow transition">
            <p className="text-xs font-medium text-[#7F8C7D] uppercase tracking-wider">{stat.title}</p>
            <div className="flex items-baseline justify-between mt-2">
              <h2 className="text-2xl font-extrabold text-[#2D312E]">{stat.value}</h2>
              <span className="text-xs font-semibold text-[#7F8C7D]">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-[#F3EEE6] p-4 rounded-2xl border border-[#E5DFD5] flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {['All', 'Pending', 'Processing', 'Completed', 'Cancelled'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-medium rounded-xl transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-[#2D312E] text-[#FBF9F5] shadow'
                  : 'text-[#7F8C7D] hover:bg-[#E5DFD5]/50 hover:text-[#2D312E]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="w-full md:w-72">
          <input
            type="text"
            placeholder="Search Order ID or Customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 text-xs bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E] text-[#2D312E] placeholder-[#7F8C7D]"
          />
        </div>
      </div>

      {/* Orders Table Container */}
      <div className="bg-[#F3EEE6] rounded-2xl border border-[#E5DFD5] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#2D312E] text-[#FBF9F5] font-semibold uppercase tracking-wider">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Items</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DFD5] text-[#2D312E]">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FBF9F5] transition duration-150">
                    <td className="p-4 font-bold">{order.id}</td>
                    <td className="p-4">
                      <div className="font-semibold">{order.customer}</div>
                      <div className="text-[10px] text-[#7F8C7D]">{order.email}</div>
                    </td>
                    <td className="p-4 text-[#7F8C7D]">{order.items}</td>
                    <td className="p-4 text-[#7F8C7D]">{order.date}</td>
                    <td className="p-4 font-bold">{order.total}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-semibold border ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button className="px-2.5 py-1 text-[11px] bg-[#2D312E] text-white rounded-lg hover:bg-[#404640] transition">View</button>
                        <button onClick={() => handleOpenEditModal(order)} className="px-2.5 py-1 text-[11px] bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition cursor-pointer">Edit</button>
                        <button onClick={() => handleDeleteOrder(order.id)} className="px-2.5 py-1 text-[11px] bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition cursor-pointer">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-[#7F8C7D]">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 bg-[#F3EEE6] border-t border-[#E5DFD5] flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#7F8C7D]">
          <span>Showing 1 to {filteredOrders.length} of {orders.length} entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] hover:bg-[#E5DFD5] transition">Prev</button>
            <button className="px-3 py-1 rounded-lg bg-[#2D312E] text-white font-semibold">1</button>
            <button className="px-3 py-1 rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] hover:bg-[#E5DFD5] transition">Next</button>
          </div>
        </div>
      </div>

      {/* POPUP MODAL FOR CREATE & EDIT ORDER */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-[#F3EEE6] rounded-2xl border border-[#E5DFD5] shadow-2xl w-full max-w-xl overflow-hidden animate-fadeIn">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-[#E5DFD5] bg-[#F3EEE6]">
              <h2 className="text-lg font-serif font-bold text-[#2D312E]">
                {editingOrderId ? `Edit Order (${editingOrderId})` : 'Add New Order'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-[#7F8C7D] hover:text-[#2D312E] text-lg font-bold transition"
              >
                &times;
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveOrder} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#7F8C7D] mb-1">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sophea Kim"
                    value={formData.customer}
                    onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-xs text-[#2D312E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#7F8C7D] mb-1">
                    Customer Email
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. sophea@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-xs text-[#2D312E] focus:outline-none"
                  />
                </div>
              </div>

              {/* Quick Select Product Section */}
              <div className="bg-[#E5DFD5]/40 p-3 rounded-xl border border-[#E5DFD5] space-y-2">
                <label className="block text-[10px] font-bold uppercase text-[#7F8C7D]">
                  Select Product to Add Items Automatically
                </label>
                <div className="flex gap-2">
                  <select
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="flex-1 bg-[#FBF9F5] border border-[#E5DFD5] px-3 py-1.5 rounded-xl text-xs text-[#2D312E] focus:outline-none"
                  >
                    <option value="">-- Select Product --</option>
                    {productsList.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} (${p.price || 0})
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-16 bg-[#FBF9F5] border border-[#E5DFD5] px-2 py-1.5 rounded-xl text-xs text-center font-bold text-[#2D312E] focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={handleAddProductToItems}
                    className="bg-[#2D312E] text-white px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-[#404640] transition"
                  >
                    + Add
                  </button>
                </div>
              </div>

              
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#7F8C7D] mb-1">
                  Purchased Items
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2x Gentle Cleanser, 1x Serum"
                  value={formData.items}
                  onChange={(e) => setFormData({ ...formData, items: e.target.value })}
                  className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-xs text-[#2D312E] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#7F8C7D] mb-1">
                    Total Amount ($)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 48.00"
                    value={formData.total}
                    onChange={(e) => setFormData({ ...formData, total: e.target.value })}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-xs text-[#2D312E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#7F8C7D] mb-1">
                    Order Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3.5 py-2 rounded-xl text-xs text-[#2D312E] focus:outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Modal Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5DFD5] mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2 rounded-xl text-xs font-semibold text-[#7F8C7D] hover:bg-[#E5DFD5]/50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#2D312E] hover:bg-[#404640] text-[#FBF9F5] px-5 py-2 rounded-xl text-xs font-semibold shadow-sm transition"
                >
                  {editingOrderId ? 'Update Order' : 'Save Order'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default OrderManagement;