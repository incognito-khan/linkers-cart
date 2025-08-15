import React from "react";
import { products } from "@/components/data/Home/DealsData"

export default function Deals() {
    return (
        <div className="bg-white my-10">
            <h1 className="text-4xl font-semibold max-w-[1300px] px-4 mx-auto w-full">Today's Best Deals</h1>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 py-10 px-4 w-full max-w-[1300px] mx-auto ">
                {products.map((product, idx) => (
                    <div
                        key={idx}
                        className="relative rounded-xl overflow-hidden group"
                    >
                        {/* Background Image with Zoom */}
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                            style={{ backgroundImage: `url(${product.image})` }}
                        ></div>

                        {/* Overlay Content */}
                        <div className={`relative z-10 p-6 h-full flex flex-col justify-between ${product.textColor}`}>
                            <div className="my-5">
                                <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                                <div className="flex items-center gap-2 text-lg font-bold">
                                    <span className={product.priceColor}>{product.price}</span>
                                    {product.oldPrice && (
                                        <span className="line-through text-gray-400">{product.oldPrice}</span>
                                    )}
                                </div>
                                <p className="text-sm mt-1">{product.description}</p>
                                <button className={`mt-4 cursor-pointer border border-white px-5 py-2 rounded-full text-sm hover:bg-white hover:text-black transition`}>
                                    {product.buttonText}
                                </button>
                            </div>
                        </div>

                        {/* Overlay dim for readability */}
                        <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-30 transition duration-500 z-0"></div>
                    </div>
                ))}
            </div>
        </div>
    );
}
