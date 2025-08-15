"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";
import { generateTrackingNumber } from "@/lib/utils/genrateRandomId";

export async function createShipment({ formData }) {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };

        console.log(formData, 'Creating Shipment with formData:');

        const order = await prisma.order.findUnique({
            where: { id: formData.orderId },
            include: {
                user: true,
                orderItems: {
                    include: {
                        product: true,
                    },
                },
            },
        })

        if (!order) return { error: "Order not found" };
        if (!formData.addressId) return { error: "Address ID is required" };

        const trackingNumber = generateTrackingNumber()

        const shipment = await prisma.shipment.create({
            data: {
                orderId: formData.orderId,
                addressId: formData.addressId,
                trackingNumber: trackingNumber,
                carrier: formData.carrier,
                status: formData.status || "PENDING",
                createdById: user.id,
                items: {
                    create: formData.items.map((item) => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.price,
                    })),
                },
                deliveredAt: formData?.deliveredAt ? new Date(formData.deliveredAt) : null,
                shippedAt: formData?.shippedAt ? new Date(formData.shippedAt) : null,
            }
        })

        await prisma.order.update({
            where: { id: formData.orderId },
            data: { shipmentId: shipment.id }
        });

        return { success: "Shipment Created Successfully!", shipment };

    } catch (error) {
        console.error("Shipment creation failed:", error);
        return { error: "Failed to create shipment", detail: error };
    }
}

export async function getAllShipments() {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };

        const isAdmin = user.role === "ADMIN";
        let shipments;
        if (isAdmin) {
            shipments = await prisma.shipment.findMany({
                include: {
                    order: true,
                    address: true,
                    items: {
                        include: {
                            product: true,
                        },
                    },
                    createdBy: true,
                },
            })
            shipments = shipments.filter(
                shipment => !(shipment.order?.orderById && shipment.order?.userId === user.id)
            );
        } else {
            shipments = await prisma.shipment.findMany({
                where: {
                    createdBy: {
                        id: user.id,
                    },
                },
                include: {
                    order: true,
                    address: true,
                    items: {
                        include: {
                            product: true,
                        },
                    },
                    createdBy: true,
                },
            })
        }

        return { success: true, shipments };

    } catch (error) {
        console.error("Shipment fetching failed:", error);
        return { error: "Failed to fetch shipment", detail: error };
    }
}

export async function getShipmentById({ shipmentId }) {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };

        const shipment = await prisma.shipment.findUnique({
            where: { id: shipmentId },
            include: {
                address: true,
                items: {
                    include: {
                        product: true,
                    },
                },
                order: {
                    include: {
                        user: true,
                        orderItems: {
                            include: {
                                product: true,
                            },
                        },
                    },
                },
                createdBy: true,
            },
        })

        return { success: true, shipment };

    } catch (error) {
        console.error("Shipment fetching failed:", error);
        return { error: "Failed to fetch shipment", detail: error };
    }
}

export async function updateShipmentStatus({ shipmentId, status }) {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };

        const validStatuses = ["PENDING", "SHIPPED", "PARTIAL_SHIPPED", "IN_TRANSIT", "DELIVERED", "CANCELLED", "RETURNED"];

        if (status && !validStatuses.includes(status)) {
            return { error: "Invalid order status" };
        }

        const updatedShipment = await prisma.shipment.update({
            where: { id: shipmentId },
            data: {
                ...(status && { status }),
            },
        });

        return { success: "Shipment updated successfully", shipment: updatedShipment };
    } catch (error) {
        console.error("Failed to update Shipment:", error);
        return { error: "Something went wrong", detail: error };
    }
}

export async function deleteShipment({ shipmentId }) {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };

        const shipment = await prisma.shipment.findFirst({
            where: { id: shipmentId },
        });

        if (!shipment) {
            return { error: "No Shipment Found with this shipment ID" }
        }

        await prisma.shipmentItem.deleteMany({
            where: { shipmentId }
          });

        await prisma.shipment.delete({
            where: { id: shipmentId }
        })

        return { success: "Shipment deleted successfully" };
    } catch (error) {
        console.error("Failed to deleted Shipment:", error);
        return { error: "Something went wrong", detail: error };
    }
}  