import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { addNewsletter } from "@/actions/newsletter";
import { toast } from "react-hot-toast";

const initialState = {
    newsletters: []
}

export const createNewsletter = createAsyncThunk(
    "newsSlice/createNewsletter",
    async ({ email, setLoading }) => {
        try {
            setLoading(true);
            console.log("Subscribing Newsletter:", email);
            const data = await addNewsletter({ email });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success(data.success, { duration: 2000 })
            }
            console.log("Newsletter Subscribed:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

const newsSlice = createSlice({
    name: "news",
    initialState,
    extraReducers: (builder) => {
        
    },
});

export default newsSlice.reducer;