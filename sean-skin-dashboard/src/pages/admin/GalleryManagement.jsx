import React, { useState } from 'react';
import { Image as ImageIcon, Upload, Trash2, CheckCircle, Edit2, Calendar, Tag, X } from 'lucide-react';

const GalleryManagement = () => {
  const [images, setImages] = useState([
    { id: 1, url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', title: 'Our Shop Aesthetic', uploadDate: '2026-03-15' },
    { id: 2, url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', title: 'Customer Results', uploadDate: '2026-03-18' },
    { id: 3, url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', title: 'Organic Serum Glow', uploadDate: '2026-03-20' },
    { id: 4, url: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=500', title: 'Daily Cleanser Routine', uploadDate: '2026-03-22' },
    { id: 5, url: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500', title: 'Before & After Results', uploadDate: '2026-03-25' },
    { id: 6, url: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=500', title: 'Store Atmosphere', uploadDate: '2026-03-28' },
  ]);

  const [successMsg, setSuccessMsg] = useState(false);
  const [pendingFiles, setPendingFiles] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState(null);

  // Handle Photo Upload
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const formattedFiles = files.map((file, index) => ({
      tempId: Date.now() + index,
      file,
      url: URL.createObjectURL(file),
      title: file.name.split('.')[0] || 'New Image', 
        }));

    setPendingFiles(formattedFiles);
    setIsModalOpen(true);
    e.target.value = null; // Reset input file
  };

  // Handle Save Uploaded Images to Gallery
  const handleSaveUploadedImages = () => {
    const today = new Date().toISOString().split('T')[0]; 
    
    const newUploadedImages = pendingFiles.map((item) => ({
      id: item.tempId,
      url: item.url,
      title: item.title || 'Untitled Image',
      uploadDate: today,
    }));

    setImages([...newUploadedImages, ...images]);
    setIsModalOpen(false);
    setPendingFiles([]);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  // Handle Delete Image from Gallery
  const handleDelete = (id) => {
    setImages(images.filter(img => img.id !== id));
  };

  // Handle Edit Image Title
  const handleUpdateTitle = (id, newTitle) => {
    setImages(images.map(img => img.id === id ? { ...img, title: newTitle } : img));
    setEditingImage(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7F8C7D]">SEAN SKIN Showcases</span>
          <h1 className="text-3xl font-Sans font-bold text-[#2D312E] tracking-tight mt-0.5">Gallery Management</h1>
          <p className="text-xs text-[#7F8C7D] mt-1">Manage, upload, and label your lifestyle & product showcase images.</p>
        </div>
        {successMsg && (
          <span className="flex items-center gap-1.5 text-xs text-green-600 bg-green-50 px-3 py-1.5 rounded-xl font-medium animate-fadeIn border border-green-200 shadow-sm">
            <CheckCircle className="w-4 h-4" /> Images uploaded successfully!
          </span>
        )}
      </div>

      
      <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-gray-200 text-center hover:border-[#2D312E] transition-colors relative group shadow-xs">
        <input 
          type="file" 
          multiple 
          accept="image/*" 
          onChange={handleUpload}
          className="absolute inset-0 opacity-0 cursor-pointer z-10"
        />
        <div className="w-12 h-12 bg-[#2D312E] text-[#FBF9F5] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
          <Upload className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-gray-800">Upload New Images</h3>
        <p className="text-xs text-gray-400 mt-1">Drag and drop your images here, or click to browse</p>
        <button className="mt-4 px-4 py-2 bg-[#2D312E] text-[#FBF9F5] text-xs font-semibold rounded-xl shadow-sm hover:bg-[#325b3a] transition-all">
          Browse Files
        </button>
        <p className="text-[10px] text-gray-400 mt-2">Supports JPG, PNG, WEBP (Max 5MB per file)</p>
      </div>

  
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <h2 className="text-xs font-bold text-gray-700 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-[#3F7249]" /> All Gallery Images ({images.length})
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {images.map((img) => (
            <div key={img.id} className="bg-gray-50 border border-gray-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col group">
            
              <div className="relative aspect-square overflow-hidden bg-gray-200">
                <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                
                
                <button 
                  onClick={() => handleDelete(img.id)}
                  title="Delete image"
                  className="absolute top-2 right-2 bg-red-500/90 hover:bg-red-600 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              
              <div className="p-3 flex-1 flex flex-col justify-between bg-white border-t border-gray-100">
                {editingImage === img.id ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      defaultValue={img.title}
                      autoFocus
                      className="w-full text-xs p-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2D312E]"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleUpdateTitle(img.id, e.target.value);
                      }}
                      onBlur={(e) => handleUpdateTitle(img.id, e.target.value)}
                    />
                    <span className="text-[10px] text-gray-400">Press Enter to save</span>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-gray-800 line-clamp-1" title={img.title}>
                        {img.title}
                      </h4>
                      <button 
                        onClick={() => setEditingImage(img.id)}
                        className="text-gray-400 hover:text-[#2D312E] transition-colors"
                        title="Edit Caption"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </div>

                    
                    <div className="flex items-center gap-1 mt-2 text-[11px] text-gray-400">
                      <Calendar className="w-3 h-3 text-[#7F8C7D]" />
                      <span>{img.uploadDate}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#3F7249]" /> Add Image Captions / Titles
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
              {pendingFiles.map((item, idx) => (
                <div key={item.tempId} className="flex items-center gap-3 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                  <img src={item.url} alt="preview" className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1">
                    <label className="text-[10px] text-gray-400 font-medium block">Image Caption #{idx + 1}</label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPendingFiles(pendingFiles.map(f => f.tempId === item.tempId ? { ...f, title: val } : f));
                      }}
                      placeholder="e.g. Our Shop Aesthetic, Before/After Result..."
                      className="w-full text-xs font-semibold bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#2D312E]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-500 hover:bg-gray-100 rounded-xl transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveUploadedImages}
                className="px-4 py-2 text-xs font-semibold bg-[#2D312E] text-white rounded-xl shadow-sm hover:bg-[#325b3a] transition"
              >
                Save to Gallery
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryManagement;