import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

const ProductCard = ({ product,addToCart }) => {
  const { title, price, image, rating, category } = product;

  return (
    <div className="group bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 flex flex-col h-full shadow-lg hover:shadow-purple-500/10">
      <div className="relative aspect-square overflow-hidden bg-white p-6">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-neutral-900/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-purple-400 rounded-full border border-purple-500/20">
            {category}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-neutral-200 font-semibold text-sm line-clamp-2 leading-tight group-hover:text-white transition-colors">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex items-center text-yellow-500">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="ml-1 text-xs font-bold text-neutral-300">{rating.rate}</span>
          </div>
          <span className="text-[10px] text-neutral-500 font-medium mt-0.5">({rating.count} reviews)</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-neutral-800">
          <div className="flex flex-col">
            <span className="text-xs text-neutral-500 font-medium">Price</span>
            <span className="text-lg font-bold text-white">${price.toFixed(2)}</span>
          </div>
          <button className="p-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all active:scale-95 shadow-lg shadow-purple-600/20" onClick={() => addToCart(product)}>
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
