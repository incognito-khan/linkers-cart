import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addProduct,
  getNewArrivals,
  getProductById,
  getShopProducts,
  getProductsByUserId,
  deleteProduct,
  getDashboardProducts,
  updateProduct,
} from "@/actions/product";
import { toast } from "react-hot-toast";

const initialState = {
  newArrivals: [],
  product: {},
  products: [],
  ownedProducts: []
};

export const createProduct = createAsyncThunk(
  "productSlice/createProduct",
  async ({ formData, setLoading }) => {
    try {
      setLoading(true)
      console.log("Creating Product:", formData);
      const data = await addProduct(formData);
      console.log("Created Product:", data);
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      } else {
        toast.success('Product created successfully', { duration: 2000 });
      }
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const getNewArrivalProducts = createAsyncThunk(
  "productSlice/getNewArrivalProducts",
  async ({ setLoading }) => {
    try {
      setLoading(true)
      const data = await getNewArrivals();
      return data.products;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const getAllProductsByUserId = createAsyncThunk(
  "productSlice/getAllProductsByUserId",
  async ({ setLoading, search }) => {
    try {
      setLoading(true)
      const data = await getProductsByUserId({ search });
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      }
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const getAllDashboardProducts = createAsyncThunk(
  "productSlice/getAllDashboardProducts",
  async ({ setLoading, search }) => {
    try {
      setLoading(true)
      const data = await getDashboardProducts({ search });
      // if (data.error !== "No Product Found!") {
      //   return toast.error(data.error);
      // }
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      }
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const getSingleProduct = createAsyncThunk(
  "productSlice/getSingleProduct",
  async ({ productId, setLoading }) => {
    try {
      setLoading(true)
      const data = await getProductById({ productId });
      return data.product;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const getAllShopProducts = createAsyncThunk(
  "productSlice/getAllShopProducts",
  async ({ search, setLoading, cat, setSearchLoading, minPrice, maxPrice }) => {
    try {
      const setLoader = typeof setSearchLoading === "function"
        ? setSearchLoading
        : typeof setLoading === "function"
          ? setLoading
          : null;

      if (setLoader) setLoader(true);
      console.log("Shop Slice works...");
      const data = await getShopProducts({ search, cat: cat || "", minPrice: minPrice || "", maxPrice: maxPrice || "" });
      console.log("shop products thunk:", data)
      return data.products;
    } catch (error) {
      console.error(error);
    } finally {
      const setLoader = typeof setSearchLoading === "function"
        ? setSearchLoading
        : typeof setLoading === "function"
          ? setLoading
          : null;

      if (setLoader) setLoader(false);
    }
  }
);

export const delProduct = createAsyncThunk(
  "productSlice/delProduct",
  async ({ productIds, setLoading }) => {
    try {
      setLoading(true)
      console.log("Deleting Products:", productIds);
      if (!productIds || productIds.length === 0) {
        return toast.error("No products selected for deletion");
      }
      const data = await deleteProduct({ productIds });
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      } else {
        toast.success(data?.success || 'Products deleted successfully', { duration: 2000 });
      }
      console.log("Deleted Products:", data);
      return data.products;
    } catch (error) {
      console.error(error);
      return toast.error(data.error, { duration: 2000 });
    } finally {
      setLoading(false)
    }
  }
);

export const editProduct = createAsyncThunk(
  "productSlice/editProduct",
  async ({ formData, setLoading, productId }) => {
    try {
      setLoading(true)
      console.log("updating Product:", formData, productId);
      const data = await updateProduct({ formData, productId });
      console.log("updated Product:", data);
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      } else {
        toast.success('Product updated successfully', { duration: 2000 });
      }
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

const productSlice = createSlice({
  name: "product",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getNewArrivalProducts.fulfilled, (state, action) => {
        state.newArrivals = action.payload;
      })
      .addCase(getSingleProduct.fulfilled, (state, action) => {
        state.product = action.payload;
      })
      .addCase(getAllShopProducts.fulfilled, (state, action) => {
        state.products = action.payload;
      })
      .addCase(getAllDashboardProducts.fulfilled, (state, action) => {
        state.products = action.payload.products;
      })
      .addCase(getAllProductsByUserId.fulfilled, (state, action) => {
        state.ownedProducts = action.payload.products;
      });
  },
});

export default productSlice.reducer;
