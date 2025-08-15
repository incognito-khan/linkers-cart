import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { addCategory, getCategoriesByUserId, getAllCategories, editCategory, getDashboardCategories, deleteCategory, getCategoryWithProductsById } from "@/actions/category";
import { toast } from "react-hot-toast";

const initialState = {
  ownedCategories: [],
  categories: [],
  dashboardCategories: [],
  category: {}
};

export const createCategory = createAsyncThunk(
  "categorySlice/createCategory",
  async ({ formData, setLoading }) => {
    try {
      setLoading(true)
      console.log("Creating Category:", formData);
      const data = await addCategory(formData);
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      } else {
        toast.success('Category created successfully', { duration: 2000 });
      }
      console.log("Created Category:", data);
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const getAllUserCategories = createAsyncThunk(
  "categorySlice/getAllUserCategories",
  async ({ setLoading }) => {
    try {
      setLoading(true)
      console.log("Fetching All User Categories:");
      const data = await getCategoriesByUserId();
      console.log("Fetched All User Categories:", data);
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const fetchAllCategories = createAsyncThunk(
  "categorySlice/fetchAllCategories",
  async ({ setLoading, limit }) => {
    try {
      setLoading(true)
      console.log("Fetching All Categories:");
      const data = await getAllCategories({ limit });
      console.log("Fetched All Categories:", data);
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const getCategoryByIdWithProducts = createAsyncThunk(
  "categorySlice/getCategoryByIdWithProducts",
  async ({ setLoading, categoryId }) => {
    try {
      setLoading(true)
      console.log("Fetching All Category Details with Products:", categoryId);
      const data = await getCategoryWithProductsById({ categoryId });
      console.log("Fetched All Category Details with Products:", data);
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const fetchDashboardCategories = createAsyncThunk(
  "categorySlice/fetchDashboardCategories",
  async ({ setLoading, limit }) => {
    try {
      setLoading(true)
      console.log("Fetching All Dashboard Categories:");
      const data = await getDashboardCategories({ limit });
      console.log("Fetched All Dashboard Categories:", data);
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const categoryEdit = createAsyncThunk(
  "categorySlice/categoryEdit",
  async ({ setLoading, formData, id }) => {
    try {
      setLoading(true)
      console.log("Editing Category:");
      const data = await editCategory(formData, id);
      console.log("Edited Category:", data);
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      } else {
        toast.success('Category updated successfully', { duration: 2000 });
      }
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

export const categoryDelete = createAsyncThunk(
  "categorySlice/categoryDelete",
  async ({ setLoading, categoryId }) => {
    try {
      setLoading(true)
      console.log("Deleting Category:", categoryId);
      const data = await deleteCategory({ categoryId });
      console.log("Category Delete:", data);
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      } else {
        toast.success('Category deleted successfully', { duration: 2000 });
      }
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
);

const categorySlice = createSlice({
  name: "category",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(getAllUserCategories.fulfilled, (state, action) => {
      state.ownedCategories = action.payload.categories
    })
    builder.addCase(fetchAllCategories.fulfilled, (state, action) => {
      state.categories = action.payload.categories
    })
    builder.addCase(fetchDashboardCategories.fulfilled, (state, action) => {
      console.log(action.payload.categories, 'action.payload.categories')
      state.dashboardCategories = action.payload.categories
    })
    builder.addCase(getCategoryByIdWithProducts.fulfilled, (state, action) => {
      console.log(action.payload.category, 'action.payload.categories')
      state.category = action.payload.category[0]
    })
  },
});

export default categorySlice.reducer;