import React, { useState } from 'react';

const Messages = () => {
  const [selectedMessage, setSelectedMessage] = useState(0);

  const messages = [
    {
      id: 1,
      sender: "Sokha Chen",
      email: "sokha.chen@gmail.com",
      subject: "Inquiry about Gentle Cleanser ingredients",
      date: "Jul 30, 2026",
      status: "Unread",
      content: "Hello SEAN SKIN team,\n\nI would like to know if the Gentle Cleanser is safe for sensitive acne-prone skin? Does it contain any synthetic fragrances?\n\nThanks,\nSokha"
    },
    {
      id: 2,
      sender: "Vannak Nimol",
      email: "vannak.n@gmail.com",
      subject: "Shipping delay for Order #ORD-8910",
      date: "Jul 29, 2026",
      status: "Read",
      content: "Hi Admin, my order #ORD-8910 was placed 3 days ago but I haven't received a tracking update yet. Could you please check for me?"
    },
    {
      id: 3,
      sender: "Kanya Rath",
      email: "kanya.r@yahoo.com",
      subject: "Wholesale partnership proposal",
      date: "Jul 27, 2026",
      status: "Read",
      content: "Dear Team, We own a beauty store chain in Phnom Penh and are interested in carrying SEAN SKIN products in our stores."
    }
  ];

  const currentMsg = messages[selectedMessage];

  return (
    <div className="min-h-screen bg-[#FBF9F5] font-sans text-[#2D312E] space-y-6 ">
     
      {/* Header */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#7F8C7D]">SEAN SKIN Inquiries</span>
        <h1 className="text-3xl font-Sans font-bold text-[#2D312E] tracking-tight mt-0.5">Messages & Customer Support</h1>
        <p className="text-sm text-[#7F8C7D] mt-1">Manage all customer inquiries and support tickets.</p>
      </div>

      {/* Main Grid: Inbox + View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Messages List (Left side) */}
        <div className="lg:col-span-5 bg-[#F3EEE6] rounded-2xl border border-[#E5DFD5] p-4 space-y-3 shadow-sm">
          <div className="flex justify-between items-center mb-2 px-1">
            <h2 className="font-bold text-sm">Inbox</h2>
            <span className="text-xs bg-[#2D312E] text-white px-2 py-0.5 rounded-full">
              {messages.filter(m => m.status === 'Unread').length} New
            </span>
          </div>

          <div className="space-y-2">
            {messages.map((msg, index) => (
              <div
                key={msg.id}
                onClick={() => setSelectedMessage(index)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  selectedMessage === index
                    ? 'bg-[#FBF9F5] border-[#2D312E] shadow-sm'
                    : 'border-[#E5DFD5] bg-[#F3EEE6] hover:bg-[#FBF9F5]/70'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-xs text-[#2D312E]">{msg.sender}</h3>
                  <span className="text-[10px] text-[#7F8C7D]">{msg.date}</span>
                </div>
                <p className="text-xs font-medium text-[#2D312E] truncate">{msg.subject}</p>
                <p className="text-[11px] text-[#7F8C7D] line-clamp-1 mt-1">{msg.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Message Content & Reply Box (Right side) */}
        <div className="lg:col-span-7 bg-[#F3EEE6] rounded-2xl border border-[#E5DFD5] p-6 space-y-5 shadow-sm">
          {currentMsg ? (
            <>
              {/* Sender Details */}
              <div className="border-b border-[#E5DFD5] pb-4 flex justify-between items-start">
                <div>
                  <h2 className="text-base font-bold text-[#2D312E]">{currentMsg.subject}</h2>
                  <p className="text-xs text-[#7F8C7D] mt-1">From: <span className="font-medium text-[#2D312E]">{currentMsg.sender}</span> ({currentMsg.email})</p>
                </div>
                <span className="text-xs text-[#7F8C7D]">{currentMsg.date}</span>
              </div>

              {/* Message Body */}
              <div className="text-xs text-[#2D312E] leading-relaxed whitespace-pre-line min-h-140px">
                {currentMsg.content}
              </div>

              {/* Reply Section */}
              <div className="border-t border-[#E5DFD5] pt-4 space-y-3">
                <h3 className="text-xs font-bold text-[#2D312E]">Reply to {currentMsg.sender}</h3>
                <textarea
                  rows="4"
                  placeholder="Type your reply here..."
                  className="w-full p-3 text-xs bg-[#FBF9F5] border border-[#E5DFD5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D312E] text-[#2D312E]"
                ></textarea>
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 text-xs border border-[#E5DFD5] bg-[#FBF9F5] hover:bg-[#E5DFD5] rounded-xl font-medium transition">
                    Discard
                  </button>
                  <button className="px-5 py-2 text-xs bg-[#2D312E] hover:bg-[#404640] text-white rounded-xl font-semibold shadow-sm transition">
                    Send Reply
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-[#7F8C7D] text-xs">Select a message to read</div>
          )}
        </div>

      </div>

    </div>
  );
};

export default Messages;