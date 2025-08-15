import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getHomePageData } from "@/actions/home";
import { toast } from "react-hot-toast";

const initialState = {
    homeData: {}
}

export const fetchHomeData = createAsyncThunk(
    "homeSlice/fetchHomeData",
    async ({ limit, setLoading }) => {
        try {
            setLoading(true);
            console.log("Fetching Home Data:", limit);
            const data = await getHomePageData({ limit });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("Fetched Home Data:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

const homeSlice = createSlice({
    name: "home",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchHomeData.fulfilled, (state, action) => {
            state.homeData = action.payload;
        });
    },
});

export default homeSlice.reducer;