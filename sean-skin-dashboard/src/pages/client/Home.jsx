import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { ShoppingCart } from "lucide-react";
const Home = () => {
    const { products, addToCart } = useContext(AppContext);
    const categories = [
        {
            name: "Cleanser",
            image: "https://placehold.co/300x300?text=Cleanser"
        },
        {
            name: "Toner",
            image: "https://placehold.co/300x300?text=Toner"
        },
        {
            name: "Treatment & Serum",
            image: "https://placehold.co/300x300?text=Serum"
        },
        {
            name: "Moisturizer",
            image: "https://placehold.co/300x300?text=Moisturizer"
        },
        {
            name: "Sunscreen",
            image: "https://placehold.co/300x300?text=Sunscreen"
        }
    ];
    return (
        <div className="bg-[#FBF9F5] min-h-screen">
            {/* HERO SECTION */}
            <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                <div>
                    <p className="text-[#7F8C7D] font-semibold mb-3">
                        SEAN SKIN BEAUTY
                    </p>
                    <h1 className="text-4xl md:text-5xl font-bold text-[#2D312E] leading-tight">
                        Healthy Skin
                        <br />
                        Starts Here
                    </h1>
                    <p className="mt-5 text-[#7F8C7D] leading-relaxed">
                        Discover premium skincare products
                        designed to nourish, protect,
                        and enhance your natural beauty.
                    </p>
                    <Link
                        to="/products"
                        className="inline-block mt-7 bg-[#2D312E] text-white px-7 py-3 rounded-xl font-semibold hover:bg-[#414741] transition"
                    >
                        Shop Now
                    </Link>
                </div>
                <div className="flex justify-center">
                    <img
                        src="https://placehold.co/600x500?text=SEAN+SKIN"
                        alt="Skincare"
                        className="rounded-3xl shadow-lg"
                    />
                </div>
            </section>
            {/* CATEGORY SECTION */}
            <section className="max-w-7xl mx-auto px-6 py-10">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-[#2D312E]">
                        Shop By Category
                    </h2>
                    <p className="text-[#7F8C7D] mt-2">
                        Find the perfect skincare for your routine
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
                    {
                        categories.map((category,index)=>(
                            <div
                                key={index}

                                className="bg-[#F3EEE6] border border-[#E5DFD5] rounded-2xl p-4 text-center hover:-translate-y-1 transition"
                            >
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-full h-32 object-cover rounded-xl mb-3"
                                />
                                <h3 className="font-semibold text-[#2D312E] text-sm">
                                    {category.name}
                                </h3>
                            </div>
                        ))
                    }
                </div>
            </section>
            {/* FEATURED PRODUCTS */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-[#2D312E]">
                        Featured Products
                    </h2>
                    <Link
                        to="/products"
                        className="text-[#7F8C7D] hover:text-[#2D312E]"
                    >
                        View All
                    </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {
                        products.slice(0,4).map(product=>(
                            <div
                                key={product.id}
                                className="bg-[#F3EEE6] border border-[#E5DFD5] rounded-2xl overflow-hidden hover:shadow-lg transition"
                            >
                                <img
                                    src={product.image || "https://placehold.co/300"}
                                    alt={product.name}
                                    className="w-full h-52 object-cover"
                                />
                                <div className="p-5">
                                    <p className="text-xs text-[#7F8C7D] mb-1">
                                        {product.category}
                                    </p>
                                    <h3 className="font-bold text-[#2D312E]">
                                        {product.name}
                                    </h3>
                                    <p className="font-bold text-[#2D312E] mt-2">
                                        ${product.price}
                                    </p>
                                    <button
                                        onClick={()=>addToCart(product)}
                                        className="mt-4 w-full flex items-center justify-center gap-2 bg-[#2D312E] text-white py-2 rounded-lg hover:bg-[#414741] transition"
                                    >
                                        <ShoppingCart size={17}/>
                                        Add To Cart
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </section>
            {/* WHY CHOOSE US */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <div className="bg-[#F3EEE6] border border-[#E5DFD5] rounded-3xl p-10 text-center">
                    <h2 className="text-3xl font-bold text-[#2D312E]">
                        Why Choose SEAN SKIN?
                    </h2>
                    <p className="mt-4 text-[#7F8C7D] max-w-2xl mx-auto">
                        We provide carefully selected skincare products
                        to help you achieve healthy and beautiful skin.
                    </p>
                </div>
            </section>
        </div>
    );
};
export default Home;
