import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getReportData } from "@/actions/report";
import { toast } from "react-hot-toast";

const initialState = {
    reportData: {}
}

export const fetchReportData = createAsyncThunk(
    "reportSlice/fetchReportData",
    async ({ range, setLoading }) => {
        try {
            setLoading(true);
            console.log("Fetching Report Data:", range);
            const data = await getReportData({ range });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("Fetched Report Data:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

const reportSlice = createSlice({
    name: "report",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchReportData.fulfilled, (state, action) => {
           state.reportData = action.payload;
        });
    },
});

export default reportSlice.reducer;