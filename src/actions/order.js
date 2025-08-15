"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";
import { generateOrderNumber } from "@/lib/utils/genrateRandomId";
import Stripe from "stripe";
const stripe = new Stripe(process.env.SECRET_KEY)

export async function createOrder({ formData }) {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };
        // console.log(formData, 'orderData from createOrder action');

        const paymentMethodMap = {
            1: "Cash On Delivery",
            2: "Credit or Debit Card",
            3: "Net Banking",
            4: "My Wallet",
        };

        const payment = paymentMethodMap[formData?.deliveryMethod]

        const orderNumber = generateOrderNumber();

        const address = await prisma.address.findUnique({
            where: { id: formData.addressId }
        })

        console.log(payment, "payment method from create order actions")

        if (payment === "Credit or Debit Card" || payment === "Net Banking") {

            const customer = await stripe.customers.create({
                name: address.fullName,
                address: {
                    line1: address.street,
                    postal_code: address.postalCode,
                    city: address.city,
                    state: address.state,
                    country: address.country
                },
                email: user.email
            })

            const baseUrl = process.env.BASE_URL

            const checkOutSession = await stripe.checkout.sessions.create({
                payment_method_types: ['card'],
                customer: customer.id,
                mode: "payment",
                success_url: `${baseUrl}/success?token=` + customer.id,
                cancel_url: `${baseUrl}/cancel?token=` + customer.id,
                line_items: formData?.orderItems?.map(item => ({
                    quantity: item.quantity,
                    price_data: {
                        currency: "USD",
                        unit_amount: Math.round(item.price * 100),
                        product_data: {
                            name: item.name,
                        }
                    }
                })),
            });

            const orderData = {
                orderNumber: orderNumber,
                userId: user.id,
                addressId: formData.addressId,
                couponId: formData.couponId,
                orderItems: formData?.orderItems,
                totalAmount: formData.totalAmount,
                paymentMethod: payment,
            }

            return { url: checkOutSession.url, orderData };
        }

        // Create the order
        const order = await prisma.order.create({
            data: {
                orderNumber: orderNumber,
                userId: user.id,
                addressId: formData?.addressId,
                couponId: formData?.couponId,
                orderItems: {
                    create: formData?.orderItems?.map((product) => ({
                        product: {
                            connect: { id: product.id },
                        },
                        quantity: product.quantity,
                        price: parseFloat(product.price),
                    })),
                },
                totalAmount: formData?.totalAmount || 0,
                paymentMethod: payment,
                status: formData?.status || "PENDING",
            }
        });

        for (const item of formData?.orderItems) {
            await prisma.product.update({
                where: { id: item.id },
                data: {
                    stock: {
                        decrement: item.quantity,
                    },
                },
            });
        }

        // Handle coupon logic
        if (formData.couponId) {
            await prisma.coupon.update({
                where: { id: formData.couponId },
                data: {
                    usedCount: { increment: 1 },
                },
            });
        }

        return { success: true, message: "Order created successfully", order };
    } catch (error) {
        console.error("Order creation failed:", error);
        return { error: "Failed to create order", detail: error };
    }
}

export async function confirmOrder({ orderData }) {
    try {
        const user = await getSession()
        if (!user) return { error: "Unauthorized!" }

        console.log(orderData, "orderData from confirm order action")

        const existingOrder = await prisma.order.findUnique({
            where: { orderNumber: orderData.orderNumber }
        });

        console.log(existingOrder, "existingOrder")

        // Create order in DB
        if (!existingOrder) {
            await prisma.order.create({
                data: {
                    orderNumber: orderData.orderNumber,
                    userId: orderData.userId,
                    addressId: orderData.addressId,
                    couponId: orderData.couponId,
                    totalAmount: orderData.totalAmount,
                    paymentMethod: orderData.paymentMethod,
                    paymentStatus: "PAID",
                    status: "PROCESSING",
                    orderItems: {
                        create: orderData?.orderItems?.map((product) => ({
                            product: {
                                connect: { id: product.id },
                            },
                            quantity: product.quantity,
                            price: parseFloat(product.price),
                        })),
                    },
                },
            });

            for (const item of orderData?.orderItems) {
                await prisma.product.update({
                    where: { id: item.id },
                    data: {
                        stock: {
                            decrement: item.quantity,
                        },
                    },
                });
            }

            // Handle coupon logic
            if (orderData.couponId) {
                await prisma.coupon.update({
                    where: { id: orderData.couponId },
                    data: {
                        usedCount: { increment: 1 },
                    },
                });
            }
        } else {
            console.log("Order Already Exists!")
        }

        return { success: true, message: "Order Created Successfully" }
    } catch (error) {
        console.error(error);
        return { error: "Internal Server Error" };
    }
}

export async function createOrderForStore({ formData }) {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };
        // console.log(formData, 'orderData from createOrder action');

        const paymentMethodMap = {
            1: "Cash On Delivery",
            2: "Credit or Debit Card",
            3: "Net Banking",
            4: "My Wallet",
        };

        const payment = paymentMethodMap[formData?.deliveryMethod]

        const orderNumber = generateOrderNumber();

        console.log(payment, "payment method from create order actions")

        // Create the order
        const order = await prisma.order.create({
            data: {
                orderNumber: orderNumber,
                userId: formData.userId,
                addressId: formData?.addressId,
                orderItems: {
                    create: formData?.orderItems?.map((product) => ({
                        product: {
                            connect: { id: product.productId },
                        },
                        quantity: product.quantity,
                        price: parseFloat(product.price),
                    })),
                },
                totalAmount: formData?.totalAmount || 0,
                paymentMethod: payment,
                status: formData?.status || "PENDING",
                orderById: user.id
            }
        });

        for (const item of formData?.orderItems) {
            await prisma.product.update({
                where: { id: item.productId },
                data: {
                    stock: {
                        decrement: item.quantity,
                    },
                },
            });
        }

        return { success: true, message: "Order created successfully", order };
    } catch (error) {
        console.error("Order creation failed:", error);
        return { error: "Failed to create order", detail: error };
    }
}

// export async function getAllOrders() {
//     try {
//         const user = await getSession();

//         if (!user) return { error: "Unauthorized" };

//         const orders = await prisma.order.findMany({
//             orderBy: {
//                 createdAt: 'desc',
//             },
//             include: {
//                 user: true,
//                 coupon: true,
//                 shippingAddress: true,
//                 orderItems: {
//                     include: {
//                         product: true,
//                     },
//                 },
//             },
//         });

//         return { success: true, orders };
//     } catch (error) {
//         console.error("Failed to fetch orders:", error);
//         return { error: "Failed to fetch orders", detail: error };
//     }
// }

// export async function getAllOrders() {
//     try {
//         const user = await getSession();
//         if (!user) return { error: "Unauthorized" };

//         let orders;

//         if (user.role === "ADMIN") {
//             // Admin sees everything
//             orders = await prisma.order.findMany({
//                 orderBy: {
//                     createdAt: "desc",
//                 },
//                 include: {
//                     user: true,
//                     coupon: true,
//                     shippingAddress: true,
//                     orderItems: {
//                         include: {
//                             product: {
//                                 include: {
//                                     createdBy: true,
//                                 }
//                             },
//                         },
//                     },
//                 },
//             });
//         } else {
//             // Sellers: get all orders and filter them
//             const allOrders = await prisma.order.findMany({
//                 orderBy: {
//                     createdAt: "desc",
//                 },
//                 include: {
//                     user: true,
//                     coupon: true,
//                     shippingAddress: true,
//                     orderItems: {
//                         include: {
//                             product: {
//                                 include: {
//                                     createdBy: true,
//                                 }
//                             },
//                         },
//                     },
//                 },
//             });

//             // Filter to only include orders that have at least one product by the seller
//             orders = allOrders
//                 .map(order => {
//                     // Keep only seller's products in the orderItems
//                     const filteredItems = order.orderItems.filter(item =>
//                         item.product?.createdById === user.id || item.product?.ownedById === user.id
//                     );

//                     // If there's at least one item, include this order
//                     if (filteredItems.length > 0) {
//                         return {
//                             ...order,
//                             orderItems: filteredItems,
//                         };
//                     }

//                     return null;
//                 })
//                 .filter(order => order !== null); // Remove nulls
//         }

//         return { success: true, orders };
//     } catch (error) {
//         console.error("Failed to fetch orders:", error);
//         return { error: "Failed to fetch orders", detail: error };
//     }
// }

export async function getAllOrders() {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };

        let orders;

        if (user.role === "ADMIN") {
            // Admin sees everything except orders where:
            // orderById exists AND orderBy.id === current admin.id
            orders = await prisma.order.findMany({
                orderBy: {
                    createdAt: "desc",
                },
                include: {
                    user: true,
                    orderBy: true, // so we can check its id
                    coupon: true,
                    shippingAddress: true,
                    orderItems: {
                        include: {
                            product: {
                                include: {
                                    createdBy: true,
                                }
                            },
                        },
                    },
                },
            });

            // Exclude those orders
            orders = orders.filter(order => !(order.orderById && order.userId === user.id));

        } else {
            // Sellers / other roles
            const allOrders = await prisma.order.findMany({
                orderBy: {
                    createdAt: "desc",
                },
                include: {
                    user: true,
                    orderBy: true, // needed to check orderById
                    coupon: true,
                    shippingAddress: true,
                    orderItems: {
                        include: {
                            product: {
                                include: {
                                    createdBy: true,
                                }
                            },
                        },
                    },
                },
            });

            orders = allOrders
                .map(order => {
                    // Keep only seller's products
                    const filteredItems = order.orderItems.filter(item =>
                        item.product?.createdById === user.id || item.product?.ownedById === user.id
                    );

                    // Include if seller owns any product
                    // OR if orderById matches seller's id
                    if (filteredItems.length > 0 || order.orderById === user.id) {
                        return {
                            ...order,
                            orderItems: filteredItems.length > 0 ? filteredItems : order.orderItems,
                        };
                    }

                    return null;
                })
                .filter(order => order !== null);
        }

        return { success: true, orders };
    } catch (error) {
        console.error("Failed to fetch orders:", error);
        return { error: "Failed to fetch orders", detail: error };
    }
}


// export async function deleteOrder({ orderId }) {
//     try {
//         const user = await getSession();
//         if (!user) return { error: "Unauthorized" };

//         // 1. Fetch the order along with orderItems → product → createdBy
//         const order = await prisma.order.findUnique({
//             where: { id: orderId },
//             include: {
//                 orderItems: {
//                     include: {
//                         product: {
//                             select: {
//                                 createdBy: true, // the user who owns the product
//                             },
//                         },
//                     },
//                 },
//             },
//         });

//         if (!order) return { error: "Order not found" };

//         // 2. If the user is not an ADMIN, check if all products in the order are created by the user
//         if (user.role !== "ADMIN") {
//             const isOwnerOfAnyProduct = order.orderItems.some(
//                 (item) => {
//                     console.log(item.product.createdBy.id, "item.product.createdBy.id", user.id, "user.id");
//                     return item.product.createdBy.id === user.id
//                 }
//             );

//             if (!isOwnerOfAnyProduct) {
//                 return { error: "You are not authorized to delete this order" };
//             }
//         }

//         // 3. Delete related order items
//         await prisma.orderItem.deleteMany({
//             where: { orderId },
//         });

//         // 4. Delete the order
//         await prisma.order.delete({
//             where: { id: orderId },
//         });

//         return { success: "Order and related items deleted successfully" };
//     } catch (error) {
//         console.error("Failed to delete order:", error);
//         return { error: "Failed to delete order", detail: error };
//     }
// }

export async function deleteOrder({ orderId }) {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };

        const order = await prisma.order.findUnique({
            where: { id: orderId },
            include: {
                orderItems: {
                    include: {
                        product: {
                            select: {
                                createdBy: true,
                            },
                        },
                    },
                },
            },
        });

        if (!order) return { error: "Order not found" };

        const deleteShipmentAndItems = async () => {
            const shipment = await prisma.shipment.findFirst({
                where: { orderId },
                select: { id: true },
            });

            if (shipment) {
                await prisma.shipmentItem.deleteMany({ where: { shipmentId: shipment.id } });
                await prisma.shipment.delete({ where: { id: shipment.id } });
            }
        };

        const incrementProductStock = async (items) => {
            for (const item of items) {
                await prisma.product.update({
                    where: { id: item.productId },
                    data: {
                        stock: {
                            increment: item.quantity,
                        },
                    },
                });
            }
        };


        // Admin case — delete entire order and orderItems
        if (user.role === "ADMIN") {
            await incrementProductStock(order.orderItems);
            await prisma.orderItem.deleteMany({ where: { orderId } });
            await deleteShipmentAndItems();
            await prisma.order.delete({ where: { id: orderId } });
            return { success: "Order and related items deleted successfully (ADMIN)" };
        }

        // Check how many items were created by the current user
        const userOwnedItems = order.orderItems.filter(
            (item) => {
                console.log(item.product.createdBy.id, "item.product.createdBy.id", user.id, "user.id");
                return item.product.createdBy?.id?.toString() === user.id.toString()
            }
        );

        if (userOwnedItems.length === 0) {
            return { error: "You are not authorized to delete this order" };
        }

        const otherItems = order.orderItems.filter(
            (item) => item.product.createdBy?.id?.toString() !== user.id.toString()
        );

        if (otherItems.length === 0) {
            // All items belong to the user → delete full order
            await incrementProductStock(order.orderItems);
            await prisma.orderItem.deleteMany({ where: { orderId } });
            await deleteShipmentAndItems();
            await prisma.order.delete({ where: { id: orderId } });
            return { success: "Order and related items deleted successfully (OWNER)" };
        } else {
            // Only delete the user-owned items from this order
            await incrementProductStock(userOwnedItems);
            const userItemIds = userOwnedItems.map((item) => item.id);
            await prisma.orderItem.deleteMany({
                where: {
                    id: { in: userItemIds },
                },
            });

            return { success: "Your products from this order were deleted" };
        }
    } catch (error) {
        console.error("Failed to delete order:", error);
        return { error: "Failed to delete order", detail: error };
    }
}

export async function updateOrderStatus({ orderId, status, paymentStatus }) {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };

        // Optional: Restrict to admin only
        //   if (user.role !== "ADMIN") {
        //     return { error: "You are not authorized to update order status" };
        //   }

        // Validate status and paymentStatus
        const validStatuses = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];
        const validPaymentStatuses = ["PENDING", "PAID", "FAILED", "REFUNDED"];

        if (status && !validStatuses.includes(status)) {
            return { error: "Invalid order status" };
        }

        if (paymentStatus && !validPaymentStatuses.includes(paymentStatus)) {
            return { error: "Invalid payment status" };
        }

        const existingOrder = await prisma.order.findUnique({
            where: { id: orderId },
            include: {
                orderItems: { include: { product: true } }
            }
        });

        const updatedOrder = await prisma.order.update({
            where: { id: orderId },
            data: {
                ...(status && { status }),
                ...(paymentStatus && { paymentStatus }),
            },
        });

        if (status === "DELIVERED" && existingOrder.userId) {
            await prisma.$transaction(async (tx) => {
                for (const item of existingOrder.orderItems) {
                    const existingProduct = await tx.product.findFirst({
                        where: {
                            ownedById: existingOrder.userId,
                            name: item.product.name,
                        },
                    });

                    if (existingProduct) {
                        // Increment stock
                        await tx.product.update({
                            where: { id: existingProduct.id },
                            data: { stock: existingProduct.stock + item.quantity },
                        });
                    } else {
                        await tx.product.create({
                            data: {
                                name: item.product.name,
                                description: item.product.description,
                                price: item.product.price,
                                discountPrice: item.product.discountPrice,
                                stock: item.quantity,
                                hasVariants: item.product.hasVariants,
                                brand: item.product.brand,
                                tags: item.product.tags,
                                metaTitle: item.product.metaTitle,
                                metaDescription: item.product.metaDescription,
                                createdById: item.product.createdById,
                                createdByRole: item.product.createdByRole,
                                ownedById: existingOrder.userId,
                                images: item.product.images,
                                status: "APPROVED",
                                isPublished: true,
                            },
                        });
                    }

                    const sellerProduct = await tx.product.findFirst({
                        where: {
                            ownedById: existingOrder.orderedById,
                            name: item.product.name
                        },
                    });

                    if (sellerProduct) {
                        await tx.product.update({
                            where: { id: sellerProduct.id },
                            data: { stock: Math.max(0, sellerProduct.stock - item.quantity) },
                        });
                    }
                }
            });
        }

        return { success: "Order updated successfully", order: updatedOrder };
    } catch (error) {
        console.error("Failed to update order:", error);
        return { error: "Something went wrong", detail: error };
    }
}

export async function getOrderById({ orderId }) {
    try {
        const user = await getSession()
        if (!user) return { error: "Unauthorized" };

        const order = await prisma.order.findMany({
            where: {
                id: orderId,
            },
            orderBy: {
                createdAt: "desc",
            },
            include: {
                user: true,
                coupon: true,
                shippingAddress: true,
                orderItems: {
                    include: {
                        product: {
                            include: {
                                createdBy: true,
                            },
                        },
                    },
                },
                shipment: true,
            },
        });

        return { success: true, order };
    } catch (error) {
        console.error("Failed to fetch user orders:", error);
        return { error: "Failed to fetch user orders", detail: error };
    }
}

export async function getUserOrders() {
    try {
        const user = await getSession()
        if (!user) return { error: "Unauthorized" };

        const orders = await prisma.order.findMany({
            where: {
                userId: user.id,
            },
            orderBy: {
                createdAt: "desc",
            },
            include: {
                user: true,
                coupon: true,
                shippingAddress: true,
                orderItems: {
                    include: {
                        product: {
                            include: {
                                createdBy: true,
                            },
                        },
                    },
                },
            },
        });

        return { success: true, orders };
    } catch (error) {
        console.error("Failed to fetch user orders:", error);
        return { error: "Failed to fetch user orders", detail: error };
    }
}
