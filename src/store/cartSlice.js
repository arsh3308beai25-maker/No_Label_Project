import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const loadCartFromStorage = () => {
  try {
    const saved = localStorage.getItem('nolabel_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (cart) => {
  try {
    localStorage.setItem('nolabel_cart', JSON.stringify(cart));
  } catch {
    // ignore
  }
};

export const checkoutOrder = createAsyncThunk(
  'cart/checkoutOrder',
  async (orderData, { rejectWithValue }) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!orderData || !orderData.name || !orderData.email) {
          reject(rejectWithValue('Missing required order details'));
        } else {
          const receipt = {
            orderId: 'NL-' + Math.floor(100000 + Math.random() * 900000),
            date: new Date().toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }),
            customer: orderData,
            totalAmount: orderData.totalAmount,
            items: orderData.items
          };
          resolve(receipt);
        }
      }, 1200);
    });
  }
);

const initialState = {
  items: loadCartFromStorage(),
  appliedCoupon: '',
  discountPercent: 0,
  status: 'idle',
  error: null,
  lastOrder: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, size } = action.payload;
      const existing = state.items.find(
        (item) => item.product.id === product.id && item.size === size
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product, size, quantity: 1 });
      }
      saveCartToStorage(state.items);
    },
    removeFromCart: (state, action) => {
      const { productId, size } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.product.id === productId && item.size === size)
      );
      saveCartToStorage(state.items);
    },
    updateQuantity: (state, action) => {
      const { productId, size, newQuantity } = action.payload;
      if (newQuantity <= 0) {
        state.items = state.items.filter(
          (item) => !(item.product.id === productId && item.size === size)
        );
      } else {
        const item = state.items.find(
          (i) => i.product.id === productId && i.size === size
        );
        if (item) {
          item.quantity = newQuantity;
        }
      }
      saveCartToStorage(state.items);
    },
    applyCoupon: (state, action) => {
      const code = action.payload.trim().toUpperCase();
      if (code === 'NEW10') {
        state.appliedCoupon = 'NEW10';
        state.discountPercent = 10;
      } else {
        state.appliedCoupon = '';
        state.discountPercent = 0;
      }
    },
    removeCoupon: (state) => {
      state.appliedCoupon = '';
      state.discountPercent = 0;
    },
    clearCart: (state) => {
      state.items = [];
      state.appliedCoupon = '';
      state.discountPercent = 0;
      saveCartToStorage([]);
    },
    resetOrderStatus: (state) => {
      state.status = 'idle';
      state.error = null;
      state.lastOrder = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkoutOrder.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(checkoutOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.lastOrder = action.payload;
        state.items = [];
        state.appliedCoupon = '';
        state.discountPercent = 0;
        saveCartToStorage([]);
      })
      .addCase(checkoutOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to place order';
      });
  }
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  applyCoupon,
  removeCoupon,
  clearCart,
  resetOrderStatus
} = cartSlice.actions;

export default cartSlice.reducer;
