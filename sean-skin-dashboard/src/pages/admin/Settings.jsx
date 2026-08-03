import React, { useState } from 'react';

const Setting = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="min-h-screen bg-[#FBF9F5] font-sans text-[#2D312E] space-y-6">
      
      {/* Header */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#7F8C7D]">SEAN SKIN Administration</span>
        <h1 className="text-3xl font-Sans font-bold text-[#2D312E] tracking-tight mt-0.5">Admin Settings</h1>
        <p className="text-sm text-[#7F8C7D] mt-1">Manage your account profile and store configurations.</p>
      </div>

      {/* Settings Tab Menu */}
      <div className="flex gap-2 border-b border-[#E5DFD5] pb-2">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition ${
            activeTab === 'profile' ? 'bg-[#2D312E] text-[#FBF9F5]' : 'text-[#7F8C7D] hover:bg-[#F3EEE6]'
          }`}
        >
          Admin Profile
        </button>
        <button
          onClick={() => setActiveTab('website')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition ${
            activeTab === 'website' ? 'bg-[#2D312E] text-[#FBF9F5]' : 'text-[#7F8C7D] hover:bg-[#F3EEE6]'
          }`}
        >
          Website Settings
        </button>
      </div>

      {/* Main Settings Card */}
      <div className="bg-[#F3EEE6] rounded-2xl border border-[#E5DFD5] p-6 max-w-4xl shadow-sm space-y-6">
        
        {activeTab === 'profile' ? (
          /* Admin Profile Settings */
          <div className="space-y-6">
            <h2 className="text-sm font-bold tracking-wide uppercase border-b border-[#E5DFD5] pb-2 text-[#7F8C7D]">
              Profile Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Admin Name</label>
                <input
                  type="text"
                  defaultValue="Tepi Yorn Dara"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Email Address</label>
                <input
                  type="email"
                  defaultValue="admin@seanskin.com"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Phone Number</label>
                <input
                  type="text"
                  defaultValue="+855 12 345 678"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Role</label>
                <input
                  type="text"
                  defaultValue="Super Admin"
                  disabled
                  className="w-full px-3.5 py-2.5 bg-[#E5DFD5]/50 border border-[#E5DFD5] rounded-xl text-[#7F8C7D] cursor-not-allowed"
                />
              </div>
            </div>

            <h2 className="text-sm font-bold tracking-wide uppercase border-b border-[#E5DFD5] pb-2 pt-2 text-[#7F8C7D]">
              Change Password
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Current Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">New Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
            </div>
          </div>
        ) : (
          /* Website Settings */
          <div className="space-y-6">
            <h2 className="text-sm font-bold tracking-wide uppercase border-b border-[#E5DFD5] pb-2 text-[#7F8C7D]">
              Store Configuration
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Store Name</label>
                <input
                  type="text"
                  defaultValue="SEAN SKIN"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Support Email</label>
                <input
                  type="email"
                  defaultValue="support@seanskin.com"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block font-semibold mb-1 text-[#2D312E]">Store Address</label>
                <input
                  type="text"
                  defaultValue="Street 271, Phnom Penh, Cambodia"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
            </div>

            <h2 className="text-sm font-bold tracking-wide uppercase border-b border-[#E5DFD5] pb-2 pt-2 text-[#7F8C7D]">
              Social Media Links
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Facebook</label>
                <input
                  type="text"
                  defaultValue="https://facebook.com/seanskin"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Instagram</label>
                <input
                  type="text"
                  defaultValue="https://instagram.com/seanskin"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-[#2D312E]">Telegram</label>
                <input
                  type="text"
                  defaultValue="https://t.me/seanskin"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-[#E5DFD5]">
          <button className="px-5 py-2.5 text-xs font-semibold border border-[#E5DFD5] bg-[#FBF9F5] rounded-xl hover:bg-[#E5DFD5] transition">
            Reset Changes
          </button>
          <button className="px-6 py-2.5 text-xs font-semibold bg-[#2D312E] hover:bg-[#404640] text-white rounded-xl shadow-sm transition">
            Save Settings
          </button>
        </div>

      </div>

    </div>
  );
};

export default Setting;