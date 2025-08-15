import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { addItemsToCart, updateCartQuantity, getCartItems, removeItemFromCart } from '@/actions/cart';
import { toast } from "react-hot-toast";

const initialState = {
    cartItems: [],
};

export const addToCart = createAsyncThunk(
    'cartSlice/addToCart',
    async ({ productId, quantity }) => {
        try {
            console.log("Adding to cart:", productId);
            const data = await addItemsToCart({ productId, quantity });
            if (data.error) {
                toast.error(data.error, { duration: 2000 });
            } else {
                toast.success(data.success, { duration: 2000 });
            }
            console.log("Added to cart:", productId);
            return data
        } catch (error) {
            console.error(error)
        }
    }
)

export const removeToCart = createAsyncThunk(
    'cartSlice/removeToCart',
    async ({ productId }) => {
        try {
            console.log("Removing from cart:", productId);
            const data = await removeItemFromCart({ productId });
            if (data.error) {
                toast.error(data.error, { duration: 2000 });
            } else {
                toast.success(data.success, { duration: 2000 });
            }
            console.log("Removed from cart:", productId);
            return data
        } catch (error) {
            console.error(error)
        }
    }
)

export const fetchCartItems = createAsyncThunk(
    'cartSlice/fetchCartItems',
    async ({ setLoading, sessionId }, { rejectWithValue }) => {
        try {
            if (setLoading) {
                setLoading(true)
            }
            console.log("Getting Cart Items");
            const data = await getCartItems({ sessionId });
            if (data?.error) {
                return rejectWithValue(data.error); // 💥 stop here if session is missing
            }
            console.log("All cart items fetched:", data);
            return data.cart
        } catch (error) {
            console.error(error)
        } finally {
            if (setLoading) {
                setLoading(false)
            }
        }
    }
)

export const updateQuantity = createAsyncThunk(
    'cart/updateQuantity',
    async ({ productId, action }) => {
        try {
            const data = await updateCartQuantity({ productId, action });
            console.log(data)
            return data;
        } catch (error) {
            console.error(error);
        }
    }
);

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(fetchCartItems.fulfilled, (state, action) => {
                state.cartItems = action.payload;
            })
            .addCase(updateQuantity.fulfilled, (state, action) => {
                state.cartItems = action.payload.cart;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                const product = action.payload;
                const existingItem = state.cartItems.find((item) => item.productId === product.productId);

                if (!existingItem) {
                    state.cartItems.push({ ...product });
                }
            })
            .addCase(removeToCart.fulfilled, (state, action) => {
                const { success, productId } = action.payload || {};

                if (success && productId) {
                    state.cartItems = state.cartItems.filter(
                        (item) => item.productId !== productId
                    );
                }
            })

    },
    reducers: {
        // addToCart: (state, action) => {
        //     const product = action.payload;
        //     const existingItem = state.cartItems.find((item) => item.productId === product.productId);

        //     if (!existingItem) {
        //         state.cartItems.push({ ...product });
        //     }
        // },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            if (quantity <= 0) {
                state.cartItems = state.cartItems.filter((item) => item.id !== id);
            } else {
                state.cartItems = state.cartItems.map((item) =>
                    item.id === id ? { ...item, quantity } : item
                );
            }
        },
        removeFromCart: (state, action) => {
            const id = action.payload;
            state.cartItems = state.cartItems.filter((item) => item.id !== id);
        },
    },
});

export const { removeFromCart } = cartSlice.actions;

// Selectors
export const isItemAddedInCart = (productId) => (state) =>
    state.cart.cartItems.some(item => item.productId === productId);
export const selectCartItems = (state) => state.cart.cartItems;
export const selectTotalItems = (state) =>
    (state.cart?.cartItems || []).reduce((total, item) => total + item.quantity, 0);
export const selectSubtotal = (state) =>
    (state.cart?.cartItems || [])?.reduce((total, item) => total + item.price * item.quantity || 1, 0);
export const selectTotalWeight = (state) =>
    (state.cart?.cartItems || []).reduce((total, item) => total + (item.weight || 0) * item.quantity, 0);

export default cartSlice.reducer;
