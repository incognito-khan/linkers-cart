import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createReview } from "@/actions/review";
import { toast } from "react-hot-toast";

const initialState = {
    review: {},
    reviews: [],
};

export const addReview = createAsyncThunk(
    "reviewSlice/addReview",
    async ({ formData, setLoading, productId }) => {
        try {
            setLoading(true);
            console.log("Creating Review:", formData);
            const data = await createReview({ formData, productId });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success("Review created successfully", { duration: 2000 });
            }
            console.log("Created Review:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

const reviewSlice = createSlice({
    name: "review",
    initialState,
    extraReducers: (builder) => {
        
    },
});

export default reviewSlice.reducer;