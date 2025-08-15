import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toggleWishlistItem, getWishlistItems } from '@/actions/wishlist';
import { toast } from "react-hot-toast";

const initialState = {
  wishItems: [],
};

export const toggleWishList = createAsyncThunk(
  'wishSlice/toggleWishList',
  async ({ productId }) => {
    try {
      console.log("toggling to WishList:", productId);
      const data = await toggleWishlistItem({ productId });
      if (data.error) {
        toast.error(data.error, { duration: 2000 });
      } else {
        toast.success(data.success, { duration: 2000 });
      }
      console.log("toggled to WishList:", productId);
      return data;
    } catch (error) {
      console.error(error)
    }
  }
)

export const fetchWishlistItems = createAsyncThunk(
  'wishSlice/fetchWishlistItems',
  async ({ sessionId, setLoading }) => {
    try {
      setLoading(true);
      console.log("fetching to WishList:", sessionId);
      const data = await getWishlistItems({ sessionId });
      if (data.error) {
        toast.error(data.error, { duration: 2000 });
      }
      console.log("fetched to WishList:", sessionId);
      return data.wishlist;
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false);
    }
  }
)

const wishSlice = createSlice({
  name: 'wish',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(toggleWishList.fulfilled, (state, action) => {
        const { added, removed, productId } = action.payload || {};

        if (added) {
          // Add new item to wishlist
          state.wishItems = [...state.wishItems, { productId }];
        } else if (removed) {
          // Remove item from wishlist
          state.wishItems = state.wishItems.filter(item => item.productId !== productId);
        }
      })
      .addCase(fetchWishlistItems.fulfilled, (state, action) => {
        state.wishItems = action.payload;
      })
  }
});

export const isWishListed = (productId) => (state) =>
  state.wish.wishItems.some(item => item.productId === productId);

export default wishSlice.reducer;
