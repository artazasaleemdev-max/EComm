import axios from "axios";

export const cartSlice = (set, get) => ({
  cart: [],
  cartLoading: false,
  cartError: null,

  fetchCart: async () => {
    const currentCart = get().cart;
    if (currentCart && currentCart.length > 0) {
      return { success: true, message: "Using local cart data" };
    }

    set({ cartLoading: true, cartError: null });

    try {
      const loginUser = get().loginUser;
      if (!loginUser) {
        set({ cartLoading: false });
        return;
      }

      const [resCart, resProducts] = await Promise.all([
        axios.get(`https://fakestoreapi.com/carts`),
        axios.get(`https://fakestoreapi.com/products`)
      ]);

      const userCart = resCart?.data?.find((cart) => cart?.userId === loginUser?.id);

      if (!userCart) {
        set({ cart: [], cartLoading: false });
        return;
      }

      const enrichedProducts = userCart.products.map((item) => {
        const product = resProducts?.data?.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...product, quantity: item.quantity };
      });
      
      set({ cart: enrichedProducts, cartLoading: false });
    } catch (error) {
      set({ cartLoading: false, cartError: error.message });
    }
  },
  
  addToCart: (product) => {
    const { cart, loginUser } = get();
    
    if (!loginUser) {
      return {success: false, message: "Please login to add items to cart"};
    }

    const existingItem = cart.find(item => item.id === product.id);
    let updatedCart;

    if (existingItem) {
      updatedCart = cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    set({ cart: updatedCart });
    return { success: true, message: "Item added to cart" };
  },
  
  updateCartQuantity: (id, val) => {
    const { cart } = get();
    const updatedCart = cart.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + val) } : item
    );
    set({ cart: updatedCart });
  },

  removeFromCart: (id) => {
    const { cart } = get();
    const updatedCart = cart.filter(item => item.id !== id);
    set({ cart: updatedCart });
  }
});
