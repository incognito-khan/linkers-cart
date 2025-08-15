import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    addCoupon,
    getDashboardCoupons,
    deleteCoupon,
    editCoupon,
    getCouponByCode,
} from "@/actions/coupon";
import { toast } from "react-hot-toast";

const initialState = {
    coupons: [],
    coupon: {},
};

export const createCoupon = createAsyncThunk(
    "couponSlice/createCoupon",
    async ({ formData, setLoading }) => {
        try {
            setLoading(true);
            console.log("Creating Coupon:", formData);
            const data = await addCoupon(formData);
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success("Coupon created successfully", { duration: 2000 });
            }
            console.log("Created Coupon:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const getAllDashboardCoupons = createAsyncThunk(
    "couponSlice/getAllDashboardCoupons",
    async ({ limit, setLoading, page, setCount, search }) => {
        try {
            setLoading(true);
            console.log("Fetching Coupon:");
            const data = await getDashboardCoupons({ limit, page, search });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("Fetched Coupon:", data);
            setCount(data?.count);
            return data?.data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const fetchCouponByCode = createAsyncThunk(
    "couponSlice/fetchCouponByCode",
    async ({ couponCode, setCouponLoading }) => {
        try {
            setCouponLoading(true);
            console.log("Fetching Coupon By Code:", couponCode);
            const data = await getCouponByCode({ couponCode });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("Fetched Coupon By Code:", data);
            return data?.coupon;
        } catch (error) {
            console.error(error);
        } finally {
            setCouponLoading(false);
        }
    }
);

export const couponEdit = createAsyncThunk(
    "couponSlice/couponEdit",
    async ({ setLoading, formData, id }) => {
        try {
            setLoading(true);
            console.log("Editing Coupon:");
            const data = await editCoupon(formData, id);
            console.log("Edited Coupon:", data);
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success("Coupon updated successfully", { duration: 2000 });
            }
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const delCoupon = createAsyncThunk(
    "couponSlice/delCoupon",
    async ({ setLoading, couponIds }) => {
        try {
            setLoading(true);
            console.log("Deleting Coupon:");
            const data = await deleteCoupon({ couponIds });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success(data?.success, { duration: 2000 });
            }
            console.log("Deleted Coupon:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

const couponSlice = createSlice({
    name: "coupon",
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(getAllDashboardCoupons.fulfilled, (state, action) => {
                state.coupons = action.payload;
            })
            .addCase(fetchCouponByCode.fulfilled, (state, action) => {
                state.coupon = action.payload;
            });
    },
});

export default couponSlice.reducer;
