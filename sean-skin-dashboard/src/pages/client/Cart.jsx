import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { Trash2, Plus, Minus } from "lucide-react";
const Cart = () => {
    const {
        cartItems,
        removeFromCart,
        updateQuantity
    } = useContext(AppContext);
    const totalPrice = cartItems.reduce(
        (total,item)=>
        total + item.price * item.quantity,
        
    );
    return (
        <div className="min-h-screen bg-[#FBF9F5] px-6 py-10">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-[#2D312E] mb-8">
                    Shopping Cart
                </h1>
                {
                    cartItems.length === 0 ?
                    (
                        <div className="bg-[#F3EEE6] border border-[#E5DFD5] rounded-2xl p-10 text-center">
                            <h2 className="text-xl font-semibold text-[#2D312E]">
                                Your cart is empty
                            </h2>
                            <p className="text-[#7F8C7D] mt-2">
                                Add skincare products to your cart.
                            </p>
                        </div>
                    )
                    :
                    (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* PRODUCTS */}
                        <div className="lg:col-span-2 space-y-5">
                        {
                            cartItems.map(item => (
                                <div
                                    key={item.id}
                                    className="bg-[#F3EEE6] border border-[#E5DFD5] rounded-2xl p-5 flex items-center gap-5"
                                >
                                    <img
                                        src={item.image || "https://placehold.co/150"}
                                        alt={item.name}
                                        className="w-24 h-24 object-cover rounded-xl"
                                    />
                                    <div className="flex-1">
                                        <h2 className="font-bold text-[#2D312E]">
                                            {item.name}
                                        </h2>
                                        <p className="text-sm text-[#7F8C7D]">
                                            ${item.price}
                                        </p>
                                        <div className="flex items-center gap-3 mt-3">
                                            <button
                                                onClick={()=>updateQuantity(item.id,item.quantity-1)}
                                                className="w-8 h-8 rounded-full bg-white border border-[#E5DFD5] flex items-center justify-center"
                                            >
                                                <Minus size={15}/>
                                            </button>
                                            <span className="font-semibold text-[#2D312E]">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={()=>updateQuantity(item.id,item.quantity+1)}
                                                className="w-8 h-8 rounded-full bg-white border border-[#E5DFD5] flex items-center justify-center"
                                            >
                                                <Plus size={15}/>
                                            </button>
                                        </div>
                                    </div>
                                    <button
                                        onClick={()=>removeFromCart(item.id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <Trash2 size={20}/>

                                    </button>
                                </div>
                            ))
                        }
                        </div>
                        {/* SUMMARY */}
                        <div className="bg-[#F3EEE6] border border-[#E5DFD5] rounded-2xl p-6 h-fit">
                            <h2 className="text-xl font-bold text-[#2D312E] mb-5">
                                Order Summary
                            </h2>
                            <div className="flex justify-between text-[#7F8C7D] mb-3">
                                <span>
                                    Items
                                </span>
                                <span>
                                    {cartItems.length}
                                </span>
                            </div>
                            <div className="border-t border-[#E5DFD5] pt-4 flex justify-between">
                                <span className="font-bold text-[#2D312E]">
                                    Total
                                </span>
                                <span className="font-bold text-[#2D312E]">
                                    ${totalPrice.toFixed(2)}
                                </span>
                            </div>
                            <button
                                className="mt-6 w-full bg-[#2D312E] text-white py-3 rounded-xl hover:bg-[#414741] transition"
                            >
                                Checkout
                            </button>
                        </div>

                    </div>
                    )
                }
            </div>
        </div>
    );
};
export default Cart;

