import React, { useState } from 'react';

const ContentManagement = () => {
  const [activeTab, setActiveTab] = useState('Hero Section');

  const [contentData, setContentData] = useState({
    hero: {
      headline: 'Reveal Your Glowing Skin Today',
      subheadline: 'Healthy Skin Starts Here with organic ingredients.',
      buttonText: 'Shop Now',
    },
    promotion: {
      title: 'Special Summer Sale',
      discount: '25%',
      description: 'Get 25% off on all hydrating serums this week only!',
    },
    about: {
      history: 'SEAN SKIN was founded in 2024 with a simple mission: to provide high-quality, organic skincare products that enhance your natural beauty.',
      vision: 'To become the leading skincare brand in Cambodia, known for our commitment to quality, sustainability, and real results.',
    },
    storeInfo: {
      address: '123 Norodom Blvd, Phnom Penh, Cambodia',
      phone: '+855 12 345 678',
      email: 'contact@seanskin.com',
      facebook: 'https://facebook.com/seanskin',
      instagram: 'https://instagram.com/seanskin',
      telegram: 'https://t.me/seanskin',
    }
  });

  // State for Reviews 
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Sophea Kim', stars: 5, comment: 'This cleanser is amazing! It leaves my skin so soft.' },
    { id: 2, name: 'Bora Chan', stars: 4, comment: 'Love the serum, but shipping took a bit long.' }
  ]);

  const [newReview, setNewReview] = useState({ name: '', stars: 5, comment: '' });

  const handleChange = (section, field, value) => {
    setContentData({
      ...contentData,
      [section]: {
        ...contentData[section],
        [field]: value
      }
    });
  };


const StarRating = ({ rating = 5 }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill={star <= rating ? "#F59E0B" : "#E5DFD5"} 
          className="w-4 h-4 transition-colors"
        >
          <path
            fillRule="evenodd"
            d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005z"
            clipRule="evenodd"
          />
        </svg>
      ))}
    </div>
  );
};

  // Function Save Changes
  const handleSaveChanges = (e) => {
    e.preventDefault();
    alert(`${activeTab} content has been successfully updated on the website!`);

  };

  // Function Add new Review
  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;
    setReviews([{ id: Date.now(), ...newReview }, ...reviews]);
    setNewReview({ name: '', stars: 5, comment: '' });
  };

  // Function Delete Review
  const handleDeleteReview = (id) => {
    setReviews(reviews.filter(r => r.id !== id));
  };

  const tabs = ['Hero Section', 'Promotion', 'About Us', 'Reviews', 'Store Info'];

  return (
    <div className="min-h-screen bg-[#FBF9F5] font-sans text-[#2D312E] space-y-6 relative pb-10">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7F8C7D]">Admin Panel</span>
          <h1 className="text-3xl font-Sans font-bold text-[#2D312E] tracking-tight mt-0.5">Content Management</h1>
          <p className="text-sm text-[#7F8C7D] mt-1">Manage texts, promotions, and store info displayed on the website.</p>
        </div>
      </div>


      <div className="flex flex-col lg:flex-row gap-6">

        <div className="w-full lg:w-64 flex flex-col gap-2 bg-[#F3EEE6] p-4 rounded-2xl border border-[#E5DFD5] shadow-sm h-fit">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F8C7D] mb-2 px-2">Website Sections</h3>
          {tabs.map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl transition-all duration-200 text-sm font-semibold ${activeTab === tab
                  ? 'bg-[#2D312E] text-[#FBF9F5] shadow-md'
                  : 'text-[#7F8C7D] hover:bg-[#E5DFD5]/50 hover:text-[#2D312E]'
                }`}
            >

              <span className={`w-6 h-6 flex items-center justify-center rounded-full text-[15px] ${activeTab === tab ? 'bg-[#FBF9F5] text-[#2D312E]' : 'bg-[#E5DFD5] text-[#7F8C7D]'
                }`}>
                {index + 1}
              </span>
              {tab}
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div className="flex-1 bg-[#F3EEE6] p-6 sm:p-8 rounded-2xl border border-[#E5DFD5] shadow-sm">

          {/* HERO SECTION */}
          {activeTab === 'Hero Section' && (
            <form onSubmit={handleSaveChanges} className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-[#2D312E] mb-1">Hero Section</h2>
                <p className="text-xs text-[#7F8C7D]">Edit the main sliding text at the top of the homepage.</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Main Headline</label>
                  <input
                    type="text"
                    value={contentData.hero.headline}
                    onChange={(e) => handleChange('hero', 'headline', e.target.value)}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Sub-headline</label>
                  <input
                    type="text"
                    value={contentData.hero.subheadline}
                    onChange={(e) => handleChange('hero', 'subheadline', e.target.value)}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Button Text</label>
                  <input
                    type="text"
                    value={contentData.hero.buttonText}
                    onChange={(e) => handleChange('hero', 'buttonText', e.target.value)}
                    className="w-full md:w-1/2 bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  />
                </div>
              </div>
              <div className="pt-4 border-t border-[#E5DFD5]">
                <button type="submit" className="bg-[#2D312E] hover:bg-[#404640] text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow transition cursor-pointer">Save Hero Changes</button>
              </div>
            </form>
          )}

          {/* PROMOTION SECTION */}
          {activeTab === 'Promotion' && (
            <form onSubmit={handleSaveChanges} className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-[#2D312E] mb-1">Promotion Section</h2>
                <p className="text-xs text-[#7F8C7D]">Update current discounts, promo texts, and special offers.</p>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Promo Title</label>
                    <input
                      type="text"
                      value={contentData.promotion.title}
                      onChange={(e) => handleChange('promotion', 'title', e.target.value)}
                      className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Discount Percentage (%)</label>
                    <input
                      type="text"
                      value={contentData.promotion.discount}
                      onChange={(e) => handleChange('promotion', 'discount', e.target.value)}
                      placeholder="e.g. 25%"
                      className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Promotion Description</label>
                  <textarea
                    rows="3"
                    value={contentData.promotion.description}
                    onChange={(e) => handleChange('promotion', 'description', e.target.value)}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  ></textarea>
                </div>
              </div>
              <div className="pt-4 border-t border-[#E5DFD5]">
                <button type="submit" className="bg-[#2D312E] hover:bg-[#404640] text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow transition cursor-pointer">Save Promotion</button>
              </div>
            </form>
          )}

          {/* ABOUT US SECTION */}
          {activeTab === 'About Us' && (
            <form onSubmit={handleSaveChanges} className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-[#2D312E] mb-1">About Us </h2>
                <p className="text-xs text-[#7F8C7D]">Tell your customers about SEAN SKIN's story and goals.</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Brand History </label>
                  <textarea
                    rows="4"
                    value={contentData.about.history}
                    onChange={(e) => handleChange('about', 'history', e.target.value)}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Brand Vision </label>
                  <textarea
                    rows="3"
                    value={contentData.about.vision}
                    onChange={(e) => handleChange('about', 'vision', e.target.value)}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  ></textarea>
                </div>
              </div>
              <div className="pt-4 border-t border-[#E5DFD5]">
                <button type="submit" className="bg-[#2D312E] hover:bg-[#404640] text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow transition cursor-pointer">Save About Us</button>
              </div>
            </form>
          )}

          {/*CUSTOMER REVIEWS */}
          {activeTab === 'Reviews' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-[#2D312E] mb-1">Customer Reviews</h2>
                <p className="text-xs text-[#7F8C7D]">Manage what customers say on your website.</p>
              </div>

              {/* Add New Review Form */}
              <form onSubmit={handleAddReview} className="bg-[#E5DFD5]/40 p-4 rounded-xl border border-[#E5DFD5] space-y-4">
                <h3 className="text-sm font-bold text-[#2D312E]">Add New Review</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Customer Name"
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3 py-2 rounded-xl text-sm focus:outline-none"
                  />
                  <select
                    value={newReview.stars}
                    onChange={(e) => setNewReview({ ...newReview, stars: parseInt(e.target.value) })}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3 py-2 rounded-xl text-sm focus:outline-none"
                  >
                    {[5, 4, 3, 2, 1].map(num => (
                      <option key={num} value={num}>{num} Stars</option>
                    ))}
                  </select>
                </div>
                <textarea
                  required
                  placeholder="Customer Comment..."
                  rows="2"
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-3 py-2 rounded-xl text-sm focus:outline-none"
                ></textarea>
                <button type="submit" className="bg-[#2D312E] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#404640] cursor-pointer transition">
                  + Add Review
                </button>
              </form>

              {/* List of Existing Reviews */}
              <div className="space-y-3 mt-4">
                {reviews.map(review => (
                  <div key={review.id} className="flex justify-between items-start bg-[#FBF9F5] p-4 rounded-xl border border-[#E5DFD5] shadow-xs">
                    <div>
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="font-bold text-sm text-[#2D312E]">{review.name}</span>
                        
                        <StarRating rating={review.stars} />
                      </div>
                      <p className="text-sm text-[#7F8C7D]">"{review.comment}"</p>
                    </div>
                    <button
                      onClick={() => handleDeleteReview(review.id)}
                      className="text-rose-600 hover:text-rose-800 text-xs font-bold px-2.5 py-1 bg-rose-100/80 rounded-lg cursor-pointer transition"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ៥. STORE INFO (FOOTER) */}
          {activeTab === 'Store Info' && (
            <form onSubmit={handleSaveChanges} className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-[#2D312E] mb-1">Store Info (Footer)</h2>
                <p className="text-xs text-[#7F8C7D]">Update address, contact details, and social media links.</p>
              </div>
              <div className="space-y-4">

                {/* Contact Section */}
                <h3 className="text-sm font-bold text-[#2D312E] border-b border-[#E5DFD5] pb-2 mt-4">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Phone Number</label>
                    <input
                      type="text"
                      value={contentData.storeInfo.phone}
                      onChange={(e) => handleChange('storeInfo', 'phone', e.target.value)}
                      className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={contentData.storeInfo.email}
                      onChange={(e) => handleChange('storeInfo', 'email', e.target.value)}
                      className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Store Address / Location</label>
                    <input
                      type="text"
                      value={contentData.storeInfo.address}
                      onChange={(e) => handleChange('storeInfo', 'address', e.target.value)}
                      className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                </div>

                {/* Social Media Section */}
                <h3 className="text-sm font-bold text-[#2D312E] border-b border-[#E5DFD5] pb-2 mt-6">Social Media Links</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Facebook</label>
                    <input
                      type="url"
                      value={contentData.storeInfo.facebook}
                      onChange={(e) => handleChange('storeInfo', 'facebook', e.target.value)}
                      className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Instagram</label>
                    <input
                      type="url"
                      value={contentData.storeInfo.instagram}
                      onChange={(e) => handleChange('storeInfo', 'instagram', e.target.value)}
                      className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Telegram</label>
                    <input
                      type="url"
                      value={contentData.storeInfo.telegram}
                      onChange={(e) => handleChange('storeInfo', 'telegram', e.target.value)}
                      className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                </div>

              </div>
              <div className="pt-4 border-t border-[#E5DFD5] mt-6">
                <button type="submit" className="bg-[#2D312E] hover:bg-[#404640] text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow transition cursor-pointer">Save Store Info</button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};

export default ContentManagement;