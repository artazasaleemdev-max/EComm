import axios from "axios";

export const productSlice = (set, get) => ({
  productLoading: false,
  products: [],
  productError: null,
  limit: 4,

  fetchProducts: async () => {
    try {
      const currentLimit = get().limit;
      set({ productLoading: true, productError: null });
      const res = await axios.get(`https://fakestoreapi.com/products?limit=${currentLimit}`);
      set({ products: res.data, productLoading: false });
    } catch (error) {
      set({ productError: "something went wrong", productLoading: false });
    }
  },

  loadMore: async () => {
    const newLimit = get().limit + 4;
    set({ limit: newLimit });
    
    // We call fetchProducts to get the updated list from the server
    const fetchProducts = get().fetchProducts;
    await fetchProducts();
  },
});