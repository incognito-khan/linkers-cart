import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createOrder, confirmOrder, getAllOrders, deleteOrder, updateOrderStatus, getUserOrders, getOrderById, createOrderForStore } from "@/actions/order";
import { toast } from "react-hot-toast";

const initialState = {
    orders: [],
    order: {},
    pendingOrder: {}
};

// export const addOrder = createAsyncThunk(
//     "orderSlice/createOrder",
//     async ({ formData, setLoading }) => {
//         try {
//             setLoading(true);
//             console.log("Creating Order:", formData);
//             const data = await createOrder({ formData });
//             if (data.error) {
//                 return toast.error(data.error);
//             } else {
//                 toast.success("Order created successfully");
//             }
//             console.log("Created Order:", data);
//             return data;
//         } catch (error) {
//             console.error(error);
//         } finally {
//             setLoading(false);
//         }
//     }
// );

export const addOrder = createAsyncThunk(
    "orderSlice/createOrder",
    async ({ formData, setLoading }) => {
        try {
            setLoading(true);
            console.log("Creating Order:", formData);

            const data = await createOrder({ formData });
            localStorage.removeItem("orderConfirmed");

            if (data.error) {
                toast.error(data.error, { duration: 2000 });
                return;
            }
            if (data.url) {
                window.location.href = data.url
            }

            if (data.success) {
                toast.success(data.message, { duration: 2000 })
            }
            return data;
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong while creating order", { duration: 2000 });
        } finally {
            setLoading(false);
        }
    }
);

export const confirmingOrder = createAsyncThunk(
    "orderSlice/confirmingOrder",
    async ({ pendingOrder, setLoading }) => {
        try {
            setLoading(true);
            console.log("Confirming Order:", pendingOrder);

            const data = await confirmOrder({ orderData: pendingOrder });

            if (data.error) {
                toast.error(data.error, { duration: 2000 });
                return;
            }
            if (data.success) {
                localStorage.setItem("orderConfirmed", "true");
                toast.success(data.message, { duration: 2000 })
            }
            return data;
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong while confirming order", { duration: 2000 });
        } finally {
            setLoading(false);
        }
    }
);

export const addOrderForStore = createAsyncThunk(
    "orderSlice/addOrderForStore",
    async ({ formData, setLoading }) => {
        try {
            setLoading(true);
            console.log("Creating Order:", formData);

            const data = await createOrderForStore({ formData });

            if (data.error) {
                toast.error(data.error, { duration: 2000 });
                return;
            }
            if (data.success) {
                toast.success(data.message, { duration: 2000 })
            }
            return data;
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong while creating order", { duration: 2000 });
        } finally {
            setLoading(false);
        }
    }
);

export const gettingAllOrder = createAsyncThunk(
    "orderSlice/gettingAllOrder",
    async ({ setLoading }) => {
        try {
            setLoading(true);
            console.log("Getting Order:");
            const data = await getAllOrders();
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("Get Order:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const updateOrder = createAsyncThunk(
    "orderSlice/updateOrder",
    async ({ orderId, setLoading, status, paymentStatus }) => {
        try {
            setLoading(true);
            console.log("Updating Order:", orderId, status, paymentStatus);
            const data = await updateOrderStatus({ orderId, status, paymentStatus });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success("Order updated successfully", { duration: 2000 });
            }
            console.log("Updated Order:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const getAllUserOrders = createAsyncThunk(
    "orderSlice/getAllUserOrders",
    async ({ setLoading }) => {
        try {
            setLoading(true);
            console.log("fetching user Order:");
            const data = await getUserOrders();
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("fetched user Order:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const gettingOrderById = createAsyncThunk(
    "orderSlice/gettingOrderById",
    async ({ setLoading, orderId }) => {
        try {
            setLoading(true);
            console.log("fetching Order by id:", orderId);
            const data = await getOrderById({ orderId });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("fetched Order by id:", data);
            return data.order[0];
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const delOrder = createAsyncThunk(
    "orderSlice/delOrder",
    async ({ orderId, setLoading }) => {
        try {
            setLoading(true);
            console.log("Deleting Order:", orderId);
            const data = await deleteOrder({ orderId });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success("Order deleted successfully", { duration: 2000 });
            }
            console.log("Deleted Order:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);


const orderSlice = createSlice({
    name: "order",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(gettingAllOrder.fulfilled, (state, action) => {
            console.log("All Orders Fetched:", action.payload);
            state.orders = action.payload.orders || [];
        })
        builder.addCase(addOrder.fulfilled, (state, action) => {
            if (action.payload.orderData) {
                console.log("All Orders Fetched:", action.payload.orderData);
                localStorage.setItem('pendingOrder', JSON.stringify(action.payload.orderData))
                state.pendingOrder = action.payload.orderData || {};
            }
        })
        builder.addCase(confirmingOrder.fulfilled, (state, action) => {
            state.pendingOrder = {};
            localStorage.removeItem('pendingOrder')
        })
        builder.addCase(getAllUserOrders.fulfilled, (state, action) => {
            console.log("All User Orders Fetched:", action.payload);
            state.orders = action.payload.orders || [];
        })
        builder.addCase(gettingOrderById.fulfilled, (state, action) => {
            console.log("All Orders Fetched By ID:", action.payload);
            state.order = action.payload || {};
        })
    },
});

export default orderSlice.reducer;