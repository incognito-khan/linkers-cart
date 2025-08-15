import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { addAddress, getAllAddresses } from "@/actions/address";
import { toast } from "react-hot-toast";

const initialState = {
    addresses: [],
};

export const createAddress = createAsyncThunk(
    "addressSlice/createAddress",
    async ({ formData, setLoading }) => {
        try {
            setLoading(true);
            console.log("Creating Address:", formData);
            const data = await addAddress(formData);
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success("Address created successfully", { duration: 2000 });
            }
            console.log("Created Address:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const gettingAllAddress = createAsyncThunk(
    "addressSlice/gettingAllAddress",
    async ({ setLoading }) => {
        try {
            setLoading(true);
            console.log("fetching Address:");
            const data = await getAllAddresses();
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("fetched Address:", data);
            return data.addresses;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

const addressSlice = createSlice({
    name: "address",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(gettingAllAddress.fulfilled, (state, action) => {
            state.addresses = action.payload || [];
        })
    },
});

export default addressSlice.reducer;