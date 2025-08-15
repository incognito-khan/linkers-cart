"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";

export async function getHomePageData({ limit }) {
    try {
        if (!limit) limit = 10
        const categories = await prisma.category.findMany({
            where: { visibility: true },
            include: {
                createdBy: true,
            },
            take: limit
        });

        const now = new Date();
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000); // 7 days ago

        const newArrivals = await prisma.product.findMany({
            where: {
                createdAt: {
                    gte: oneWeekAgo,
                },
                isPublished: true,
                status: "APPROVED",
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

        const trendingProducts = await prisma.product.findMany({
            where: {
                isPublished: true,
                status: "APPROVED",
                orderItems: {
                    some: {
                        order: {
                            createdAt: { gte: thirtyDaysAgo },
                        },
                    },
                },
            },
            orderBy: {
                orderItems: { _count: "desc" },
            },
            take: limit,
        });

        // Best Seller Products (based on soldCount)
        const bestSellers = await prisma.product.findMany({
            where: {
                isPublished: true,
                status: "APPROVED",
            },
            orderBy: {
                soldCount: "desc",
            },
            take: limit,
        });


        return { success: true, categories, newArrivals, trendingProducts, bestSellers };
    } catch (error) {
        console.error("Error fetching home data:", error);
        return { error: "Internal server error" };
    }
}