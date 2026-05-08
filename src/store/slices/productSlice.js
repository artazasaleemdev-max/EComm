import axios from "axios";

export const productSlice = (set, get) => ({
  loading: false,
  products: [],
  error: null,
  limit: 4,

  fetchProducts: async () => {
    try {
      const currentLimit = get().limit;
      set({ loading: true, error: null });
      const res = await axios.get(`https://fakestoreapi.com/products?limit=${currentLimit}`);
      set({ products: res.data, loading: false });
    } catch (error) {
      set({ error: "something went wrong", loading: false });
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