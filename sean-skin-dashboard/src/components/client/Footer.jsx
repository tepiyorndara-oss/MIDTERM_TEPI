import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone } from "lucide-react";
const Footer = () => {
    return (
        <footer className="bg-[#F3EEE6] border-t border-[#E5DFD5] mt-16">
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* BRAND */}
                    <div>
                        <h2 className="text-2xl font-bold text-[#2D312E] mb-3">
                            SEAN SKIN
                        </h2>
                        <p className="text-sm text-[#7F8C7D] leading-relaxed">
                            Your trusted skincare store for healthy,
                            glowing, and confident skin.
                        </p>
                    </div>
                    {/* QUICK LINKS */}
                    <div>
                        <h3 className="font-bold text-[#2D312E] mb-4">
                            Quick Links
                        </h3>
                        <div className="space-y-3">
                            <Link
                                to="/"
                                className="block text-sm text-[#7F8C7D] hover:text-[#2D312E] transition"
                            >
                                Home
                            </Link>

                            <Link
                                to="/products"
                                className="block text-sm text-[#7F8C7D] hover:text-[#2D312E] transition"
                            >
                                Products
                            </Link>

                            <Link
                                to="/cart"
                                className="block text-sm text-[#7F8C7D] hover:text-[#2D312E] transition"
                            >
                                Cart
                            </Link>
                        </div>
                    </div>
                    {/* CUSTOMER SERVICE */}
                    <div>
                        <h3 className="font-bold text-[#2D312E] mb-4">
                            Customer Service
                        </h3>
                        <div className="space-y-3">
                            <p className="text-sm text-[#7F8C7D]">
                                Shipping Information
                            </p>

                            <p className="text-sm text-[#7F8C7D]">
                                Return Polic
                            </p>
                            <p className="text-sm text-[#7F8C7D]">
                                Privacy Policy
                            </p>
                        </div>
                    </div>
                    {/* CONTACT */}
                    <div>

                        <h3 className="font-bold text-[#2D312E] mb-4">
                            Contact Us
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-[#7F8C7D]">
                                <Mail size={16}/>
                                <span>
                                    info@seanskin.com
                                </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-[#7F8C7D]">
                                <Phone size={16}/>
                                <span>
                                    +855 12 345 678
                                </span>
                            </div>
                            <div className="flex gap-3 mt-4">
                                <a
                                    href="#"
                                    className="w-9 h-9 rounded-full bg-[#FBF9F5] border border-[#E5DFD5] flex items-center justify-center text-[#7F8C7D] hover:text-[#2D312E] transition"

                                >
                                    <Instagram size={18}/>
                                </a>
                                <a
                                    href="#"
                                    className="w-9 h-9 rounded-full bg-[#FBF9F5] border border-[#E5DFD5] flex items-center justify-center text-[#7F8C7D] hover:text-[#2D312E] transition"
                                >
                                    <Facebook size={18}/>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                {/* COPYRIGHT */}
                <div className="border-t border-[#E5DFD5] mt-8 pt-5 text-center">
                    <p className="text-sm text-[#7F8C7D]">
                        © {new Date().getFullYear()} SEAN SKIN.
                        All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};
export default Footer;
