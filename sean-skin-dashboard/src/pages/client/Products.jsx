import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { ShoppingCart, Search } from "lucide-react";
const Product = () => {
    const { products, addToCart } = useContext(AppContext);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const categories = [
        "All",
        "Cleanser",
        "Toner",
        "Treatment & Serum",
        "Moisturizer",
        "Sunscreen"
    ];
    const filteredProducts = products.filter((product)=>{
        const matchSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());
        const matchCategory =
            selectedCategory === "All"
            ||
            product.category === selectedCategory
            ||
            product.category === selectedCategory.replace(" & Serum","s")
        return matchSearch && matchCategory;
    });
    return (
        <div className="min-h-screen bg-[#FBF9F5] px-6 py-10">
            <div className="max-w-7xl mx-auto">
                {/* HEADER */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-[#2D312E]">
                        Our Skincare Products
                    </h1>
                    <p className="text-[#7F8C7D] mt-3">
                        Discover skincare products made for your beauty routine
                    </p>
                </div>
                {/* SEARCH */}
                <div className="flex justify-center mb-8">
                    <div className="relative w-full max-w-md">
                        <Search
                            size={20}
                            className="absolute left-3 top-3 text-[#7F8C7D]"
                        />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e)=>setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5DFD5] bg-white focus:outline-none focus:ring-1 focus:ring-[#7F8C7D]"
                        />
                    </div>
                </div>
                {/* CATEGORY FILTER */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {
                        categories.map((category)=>(
                            <button
                                key={category}
                                onClick={()=>setSelectedCategory(category)}
                                className={
                                    selectedCategory === category
                                    ?
                                    "bg-[#2D312E] text-white px-5 py-2 rounded-full text-sm"
                                    :
                                    "bg-[#F3EEE6] text-[#2D312E] border border-[#E5DFD5] px-5 py-2 rounded-full text-sm hover:bg-[#E5DFD5]"
                                }
                            >
                                {category}
                            </button>
                        ))
                    }

                </div>
                {/* PRODUCT GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {
                        filteredProducts.length > 0 ?
                        filteredProducts.map((product)=>(
                            <div
                                key={product.id}
                                className="bg-[#F3EEE6] border border-[#E5DFD5] rounded-2xl overflow-hidden hover:shadow-lg transition"
                            >
                                {/* IMAGE */}
                                <div className="relative">
                                    <img
                                        src={product.image || "https://placehold.co/300"}
                                        alt={product.name}
                                        className="w-full h-60 object-cover"
                                    />
                                    {
                                        product.badge &&
                                        <span className="absolute top-3 left-3 bg-[#2D312E] text-white text-xs px-3 py-1 rounded-full">
                                            {product.badge}
                                        </span>
                                    }
                                </div>
                                <div className="p-5">
                                    <p className="text-xs text-[#7F8C7D]">
                                        {product.category}
                                    </p>
                                    <h2 className="font-bold text-lg text-[#2D312E] mt-1">
                                        {product.name}
                                    </h2>
                                    {
                                        product.description &&
                                        <p className="text-sm text-[#7F8C7D] mt-2 line-clamp-2">
                                            {product.description}
                                        </p>
                                    }
                                    {/* PRICE */}
                                    <div className="mt-3">
                                        {
                                            product.discount ?
                                            <div>
                                                <span className="text-gray-400 line-through text-sm">
                                                    ${product.price}
                                                </span>
                                                <span className="ml-2 font-bold text-[#2D312E]">
                                                    ${
                                                    (
                                                        product.price -
                                                        (product.price * product.discount / 100)
                                                    ).toFixed(2)
                                                    }
                                                </span>
                                            </div>
                                            :
                                            <p className="font-bold text-[#2D312E]">
                                                ${product.price}
                                            </p>
                                        }
                                    </div>
                                    {/* STOCK */}

                                    <p className={
                                        product.stock > 0
                                        ?
                                        "text-xs text-green-700 mt-2"
                                        :
                                        "text-xs text-red-600 mt-2"
                                    }>
                                        {
                                            product.stock > 0
                                            ?
                                            `In Stock (${product.stock})`
                                            :
                                            "Out of Stock"
                                        }
                                    </p>
                                    <button
                                        disabled={product.stock === 0}
                                        onClick={()=>addToCart(product)}
                                        className="mt-4 w-full flex items-center justify-center gap-2 bg-[#2D312E] text-white py-2.5 rounded-xl hover:bg-[#414741] transition disabled:bg-gray-400"
                                    >
                                        <ShoppingCart size={17}/>
                                        Add To Cart
                                    </button>
                                </div>
                            </div>
                        ))
                        :
                        <p className="col-span-full text-center text-[#7F8C7D]">
                            No products found
                        </p>
                    }
                </div>
            </div>
        </div>
    );
};
export default Product;