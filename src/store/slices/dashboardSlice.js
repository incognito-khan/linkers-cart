import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getDashboardData } from "@/actions/dashboard";
import { toast } from "react-hot-toast";

const initialState = {
    dashboardData: {}
}

export const fetchDashboardData = createAsyncThunk(
    "dashboardSlice/fetchDashboardData",
    async ({ range, setLoading }) => {
        try {
            setLoading(true);
            console.log("Fetching Dashboard Data:", range);
            const data = await getDashboardData({ range });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("Fetched Dashboard Data:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

const dashboardSlice = createSlice({
    name: "dashboard",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchDashboardData.fulfilled, (state, action) => {
           state.dashboardData = action.payload;
        });
    },
});

export default dashboardSlice.reducer;