"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";

export async function toggleWishlistItem({ productId }) {
    try {
        console.log("Toggling wishlist item:", productId);

        const session = await getSession();
        if (!session) return { error: "Please login to manage wishlist" };

        const user = await prisma.user.findUnique({
            where: { id: session.id },
            select: { wish: true },
        });

        const updatedWishlist = [...(user.wish || [])];
        const productIdStr = String(productId);

        const existingItemIndex = updatedWishlist.findIndex(
            (item) => item.productId === productIdStr
        );

        if (existingItemIndex !== -1) {
            // Remove from wishlist
            updatedWishlist.splice(existingItemIndex, 1);
            await prisma.user.update({
                where: { id: session.id },
                data: {
                    wish: updatedWishlist,
                },
            });
            return { success: "Product removed from wishlist", removed: true, productId: productIdStr };
        } else {
            // Add to wishlist
            updatedWishlist.push({ productId: productIdStr });
            await prisma.user.update({
                where: { id: session.id },
                data: {
                    wish: updatedWishlist,
                },
            });
            return { success: "Product added in wishlist", added: true, productId: productIdStr };
        }
    } catch (err) {
        console.error("Wishlist Toggle Error:", err);
        return { error: "Failed to update wishlist" };
    }
}

export async function getWishlistItems({ sessionId }) {
    try {
        const session = await getSession();
        if (!session) return { error: "Please login to view wishlist items" };

        if (!sessionId) sessionId = session.id;

        const user = await prisma.user.findUnique({
            where: { id: sessionId },
            select: { wish: true },
        });

        const wish = user?.wish || [];
        if (wish.length === 0) return { wishlist: [] };

        // Extract product IDs
        const productIds = wish.map((item) => item.productId);

        // Fetch full product details from database
        const products = await prisma.product.findMany({
            where: {
                id: { in: productIds },
            },
        });

        return { wishlist: products, success: true };
    } catch (err) {
        console.error("Fetch Wishlist Error:", err);
        return { error: "Failed to fetch wishlist items" };
    }
}
