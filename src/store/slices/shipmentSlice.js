import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createShipment, getAllShipments, updateShipmentStatus, getShipmentById, deleteShipment } from "@/actions/shipment";
import { toast } from "react-hot-toast";

const initialState = {
    shipment: {},
    shipments: [],
};

export const addShipment = createAsyncThunk(
    "shipmentSlice/addShipment",
    async ({ formData, setLoading }) => {
        try {
            setLoading(true);
            console.log("Creating Shipment:", formData);
            const data = await createShipment({ formData });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success("Shipment created successfully", { duration: 2000 });
            }
            console.log("Created Shipment:", data);
            return data;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const gettingAllShipments = createAsyncThunk(
    "shipmentSlice/gettingAllShipments",
    async ({ setLoading }) => {
        try {
            setLoading(true);
            console.log("Fetching Shipment:");
            const data = await getAllShipments();
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("Fetched Shipment:", data);
            return data.shipments;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const gettingShipmentById = createAsyncThunk(
    "shipmentSlice/gettingShipmentById",
    async ({ setLoading, shipmentId }) => {
        try {
            setLoading(true);
            console.log("Fetching Shipment:");
            const data = await getShipmentById({ shipmentId });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            }
            console.log("Fetched Shipment:", data);
            return data.shipment;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const updateShipment = createAsyncThunk(
    "shipmentSlice/updateShipment",
    async ({ setLoading, status, shipmentId }) => {
        try {
            setLoading(true);
            console.log("Updating Shipment:");
            const data = await updateShipmentStatus({ status, shipmentId });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success("Shipment updated successfully");
            }
            console.log("Updated Shipment:", data);
            return data.shipment;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

export const delShipment = createAsyncThunk(
    "shipmentSlice/delShipment",
    async ({ setLoading, shipmentId }) => {
        try {
            setLoading(true);
            console.log("Updating Shipment:");
            const data = await deleteShipment({ shipmentId });
            if (data.error) {
                return toast.error(data.error, { duration: 2000 });
            } else {
                toast.success("Shipment deleted successfully");
            }
            console.log("Deleted Shipment:", data);
            return data.shipment;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
);

const shipmentSlice = createSlice({
    name: "shipment",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(gettingAllShipments.fulfilled, (state, action) => {
            state.shipments = action.payload || [];
        })
        builder.addCase(gettingShipmentById.fulfilled, (state, action) => {
            state.shipment = action.payload || {};
        })
    },
});

export default shipmentSlice.reducer;