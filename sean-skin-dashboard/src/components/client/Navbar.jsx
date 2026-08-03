import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X, User } from "lucide-react";
import { AppContext } from "../../context/AppContext";

const Navbar = () => {
    const { cartItems = [] } = useContext(AppContext);
    const [isOpen, setIsOpen] = useState(false);
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );
    return (
        <nav className="bg-[#F3EEE6] border-b border-[#E5DFD5] sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex justify-between items-center">
                    {/* LOGO */}
                    <Link 
                        to="/"
                        className="text-2xl font-bold text-[#2D312E] tracking-wide"
                    >
                        SEAN SKIN
                    </Link>
                    {/* DESKTOP MENU */}

                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            to="/"
                            className="text-[#2D312E] font-medium hover:text-[#7F8C7D] transition"
                        >
                            Home
                        </Link>

                        <Link
                            to="/products"
                            className="text-[#2D312E] font-medium hover:text-[#7F8C7D] transition"
                        >
                            Products
                        </Link>

                        <Link
                            to="/about"
                            className="text-[#2D312E] font-medium hover:text-[#7F8C7D] transition"
                        >
                            About
                        </Link>
                        {/* CART */}
                        <Link
                            to="/cart"
                            className="relative text-[#2D312E] hover:text-[#7F8C7D] transition"
                        >
                            <ShoppingCart size={23}/>
                            {
                                cartCount > 0 &&
                                <span className="absolute -top-3 -right-3 bg-[#2D312E] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            }
                        </Link>
                        {/* ADMIN LOGIN */}
                        <Link
                            to="/admin/login"
                            className="flex items-center gap-2 bg-[#2D312E] text-white px-4 py-2 rounded-lg hover:bg-[#414741] transition"
                        >
                            <User size={16}/>
                            Admin
                        </Link>
                    </div>
                    {/* MOBILE BUTTON */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-[#2D312E]"
                    >
                        {
                            isOpen ?
                            <X size={28}/>
                            :
                            <Menu size={28}/>
                        }
                    </button>
                </div>
                {/* MOBILE MENU */}
                {
                    isOpen &&
                    <div className="md:hidden mt-5 space-y-4 pb-4">
                        <Link
                            to="/"
                            onClick={()=>setIsOpen(false)}
                            className="block text-[#2D312E] font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            to="/products"
                            onClick={()=>setIsOpen(false)}
                            className="block text-[#2D312E] font-medium"
                        >
                            Products
                        </Link>

                        <Link
                            to="/about"
                            onClick={()=>setIsOpen(false)}
                            className="block text-[#2D312E] font-medium"
                        >
                            About
                        </Link>
                        <Link
                            to="/cart"
                            onClick={()=>setIsOpen(false)}
                            className="flex items-center gap-2 text-[#2D312E] font-medium"
                        >
                            <ShoppingCart size={20}/>
                            Cart ({cartCount})
                        </Link>

                        <Link
                            to="/admin/login"
                            onClick={()=>setIsOpen(false)}
                            className="flex items-center justify-center gap-2 bg-[#2D312E] text-white px-4 py-2 rounded-lg"
                        >
                            <User size={16}/>
                            Admin Login
                        </Link>
                    </div>
                }
            </div>
        </nav>
    );
};
export default Navbar;