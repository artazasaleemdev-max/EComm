import React, { useEffect } from "react";
import useStore from "../store/useStore";
import ProductCard from "../components/ProductCard";
import { Package } from "lucide-react";
import { toast } from "sonner";

function Products() {
  const products = useStore((state) => state.products);
  const fetchProducts = useStore((state) => state.fetchProducts);
  const productLoading = useStore((state) => state.productLoading);
  const loadMore = useStore((state) => state.loadMore);
  const fetchCart = useStore((state) => state.fetchCart);
  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, [fetchProducts]);

  function handleAddToCart(product){    
    const res = addToCart(product)    
    if(res.success){
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-purple-600/10 rounded-2xl mb-6 border border-purple-500/20">
          <Package className="w-8 h-8 text-purple-500" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
          Explore Our <span className="text-purple-500">Products</span>
        </h1>
        <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
          Discover our curated collection of premium products, fetched directly from the backend.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={handleAddToCart} />
          ))}
        </div>

        <div className="text-center mt-16 min-h-[64px]">
          {productLoading ? (
            <div className="flex justify-center">
              <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            products.length > 0 && (
              <button 
                onClick={loadMore}
                className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-full transition-all active:scale-95 shadow-lg shadow-purple-600/20 cursor-pointer"
              >
                Load More...
              </button>
            )
          )}
        </div>
      </div>

      {!productLoading && products.length === 0 && (
        <div className="text-center py-24">
          <p className="text-neutral-500 text-xl font-medium">
            No products found.
          </p>
        </div>
      )}
    </div>
  );
}

export default Products;
