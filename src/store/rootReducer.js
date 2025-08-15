import { combineReducers } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import productReducer from './slices/productSlice';
import wishlistReducer from './slices/wishlistSlice';
import categoryReducer from './slices/categorySlice';
import userReducer from './slices/userSlice';
import couponReducer from './slices/couponSlice';
import addressReducer from './slices/addressSlice';
import orderReducer from './slices/orderSlice';
import shipmentReducer from './slices/shipmentSlice';
import dashboardReducer from './slices/dashboardSlice';
import reportReducer from './slices/reportSlice';
import homeReducer from './slices/homeSlice';
import wishReducer from './slices/wishlistSlice';
import reviewReducer from './slices/reviewSlice';
import newsReducer from './slices/newsletterSlice';

const rootReducer = combineReducers({
  product: productReducer,
  cart: cartReducer,
  wishlist: wishlistReducer,
  category: categoryReducer,
  user: userReducer,
  coupon: couponReducer,
  address: addressReducer,
  order: orderReducer,
  shipment: shipmentReducer,
  dashboard: dashboardReducer,
  report: reportReducer,
  home: homeReducer,
  wish: wishReducer,
  review: reviewReducer,
  news: newsReducer,
});

export default rootReducer;
