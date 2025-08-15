"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";

/**
 * Updates quantity (+1 or -1) of a specific product in the user's cart.
 * @param {string} productId
 * @param {"increment" | "decrement"} action
 */

export async function addItemsToCart({ productId, quantity }) {
    try {
        console.log("Adding to cart in actions:", productId);

        if (!quantity) quantity = 1;
        console.log(quantity, "quantity in addItemsToCart");

        const session = await getSession();
        if (!session) return { error: "Please login to add items in cart" };

        const user = await prisma.user.findUnique({
            where: { id: session.id },
            select: { cart: true },
        });


        const updatedCart = [...(user.cart || [])];

        const productIdStr = String(productId);

        const existingItemIndex = updatedCart.findIndex(
            (item) => item.productId === productIdStr
        );

        if (existingItemIndex !== -1) {
            // If item already in cart, increment quantity
            updatedCart[existingItemIndex].quantity += 1;
        } else {
            // Add new item to cart
            updatedCart.push({
                productId: productIdStr,
                quantity: quantity || 1,
            });
        }

        await prisma.user.update({
            where: { id: session.id },
            data: {
                cart: updatedCart,
            },
        });

        return { success: "Added To Cart", productId: productIdStr };
    } catch (err) {
        console.error("Cart Error:", err);
        return { error: "Failed to add item into cart" };
    }
}

export async function removeItemFromCart({ productId }) {
    try {
        console.log("Removing from cart in actions:", productId);

        const session = await getSession();
        if (!session) return { error: "Please login to remove items from cart" };

        const user = await prisma.user.findUnique({
            where: { id: session.id },
            select: { cart: true },
        });

        if (!user || !user.cart) {
            return { error: "Cart is empty" };
        }

        const productIdStr = String(productId);

        const updatedCart = user.cart.filter(
            (item) => item.productId !== productIdStr
        );

        await prisma.user.update({
            where: { id: session.id },
            data: {
                cart: updatedCart,
            },
        });

        return { success: "Removed From Cart", productId: productIdStr };
    } catch (err) {
        console.error("Remove Cart Error:", err);
        return { error: "Failed to remove item from cart" };
    }
}


export async function getCartItems({ sessionId }) {
    try {
        // console.log('Get Cart Items runs...')
        const session = await getSession();
        if (!session) return { error: "Please login to view cart items" };

        // console.log(session, "session from get cart items")

        const user = await prisma.user.findUnique({
            where: { id: sessionId },
            select: { cart: true },
        });
        console.log(user, "user from get cart items");
        const cart = user?.cart || [];
        if (cart.length === 0) return { cart: [] };

        // console.log(cart, "cart from get cart items");

        // console.log(cart, 'cart from actions')

        // Extract product IDs
        // const productIds = cart.map((item) => new ObjectId(item.productId));
        const productIds = cart.map((item) => item.productId);
        // console.log(productIds, "productIds being used in findMany");


        // Fetch full product details from database
        const products = await prisma.product.findMany({
            where: {
                id: { in: productIds },
            },
        });

        // console.log(products, "products from get cart items");

        // Merge quantity with product data
        const fullCartItems = products.map((product) => {
            const quantity = cart.find((item) => item.productId === product.id)?.quantity || 0;
            return { ...product, quantity };
        });

        // console.log(fullCartItems, "fullCartItems from get cart items");

        return { cart: fullCartItems, success: true };
    } catch (err) {
        console.error("Fetch Cart Error:", err);
        return { error: "Failed to fetch cart items" };
    }
}

export async function updateCartQuantity({ productId, action }) {
    try {
        const session = await getSession();
        if (!session) return { error: "Please login to update quantity" };

        const user = await prisma.user.findUnique({
            where: { id: session.id },
            select: { cart: true },
        });

        if (!user) return { error: "Please Login to Add Items in Cart" };

        let updatedCart = [...(user.cart || [])];
        console.log(updatedCart, "updatedCart in updateCartQuantity");

        const productIdStr = String(productId);

        const index = updatedCart.findIndex((item) => item.productId === productIdStr);

        if (index === -1) {
            return { error: "Item not found in cart" };
        }

        if (action === "increment") {
            updatedCart[index].quantity += 1;
        } else if (action === "decrement") {
            updatedCart[index].quantity -= 1;
            // Remove item if quantity drops to 0 or below
            if (updatedCart[index].quantity <= 0) {
                updatedCart.splice(index, 1);
            }
        }

        await prisma.user.update({
            where: { id: session.id },
            data: { cart: updatedCart },
        });

        return { success: true, cart: updatedCart };
    } catch (err) {
        console.error("Update Cart Error:", err);
        return { error: "Failed to update cart item quantity" };
    }
}
