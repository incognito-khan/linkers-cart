"use server";

import { getSession } from "./session";
import { prisma } from "@/lib/prisma";
import {
    eachHourOfInterval,
    eachDayOfInterval,
    eachMonthOfInterval,
    subDays,
    subMonths,
    subHours,
    subYears,
    isAfter,
    isBefore,
    format,
} from "date-fns";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
countries.registerLocale(enLocale);

export async function getReportData({ range }) {
    try {
        const user = await getSession();
        if (!user) return { error: "Unauthorized" };

        console.log(range, "range in actions")

        const endDate = new Date();
        let startDate;
        let timeBuckets;
        let formatStr;

        // Determine time range and formatting
        switch (range) {
            case "12h":
                startDate = subHours(endDate, 12);
                timeBuckets = eachHourOfInterval({ start: startDate, end: endDate });
                formatStr = "ha";
                break;
            case "1d":
                startDate = subDays(endDate, 1);
                timeBuckets = eachHourOfInterval({ start: startDate, end: endDate });
                formatStr = "ha";
                break;
            case "7d":
                startDate = subDays(endDate, 6);
                timeBuckets = eachDayOfInterval({ start: startDate, end: endDate });
                formatStr = "dd MMM";
                break;
            case "15d":
                startDate = subDays(endDate, 14);
                timeBuckets = eachDayOfInterval({ start: startDate, end: endDate });
                formatStr = "dd MMM";
                break;
            case "1m":
                startDate = subMonths(endDate, 1);
                timeBuckets = eachDayOfInterval({ start: startDate, end: endDate });
                formatStr = "dd MMM";
                break;
            case "6m":
                startDate = subMonths(endDate, 6);
                timeBuckets = eachMonthOfInterval({ start: startDate, end: endDate });
                formatStr = "MMM yyyy";
                break;
            case "1y":
                startDate = subYears(endDate, 1);
                timeBuckets = eachMonthOfInterval({ start: startDate, end: endDate });
                formatStr = "MMM yyyy";
                break;
            default:
                startDate = subDays(endDate, 6);
                timeBuckets = eachDayOfInterval({ start: startDate, end: endDate });
                formatStr = "dd MMM";
        }

        const [
            totalUsers,
            last7DaysUsers,
            totalRevenueAgg,
            topSellingProductsRaw, ,
        ] = await Promise.all([
            prisma.user.count(),
            prisma.user.count({
                where: {
                    createdAt: {
                        gte: subDays(new Date(), 7),
                    },
                },
            }),
            prisma.order.aggregate({ _sum: { totalAmount: true } }),
            prisma.orderItem.groupBy({
                by: ['productId'],
                _sum: {
                    quantity: true,
                },
                orderBy: {
                    _sum: {
                        quantity: 'desc',
                    },
                },
                take: 5,
            }),
        ]);

        const existingUsers = totalUsers - last7DaysUsers;

        const productIds = topSellingProductsRaw.map(p => p.productId);

        const productDetails = await prisma.product.findMany({
            where: { id: { in: productIds } },
            select: { id: true, name: true, images: true, price: true },
        });

        const topSellingProducts = topSellingProductsRaw.map((item) => {
            const product = productDetails.find(p => p.id === item.productId);
            return {
                id: item.productId,
                name: product?.name || "Unknown",
                images: product?.images || null,
                price: product?.price || 0,
                unitsSold: item._sum.quantity || 0,
            };
        });

        // --- Graph Data (New & Returning Customers) ---
        const users = await prisma.user.findMany({
            where: {
                OR: [
                    { createdAt: { gte: startDate, lte: endDate } },
                    { orders: { some: { createdAt: { gte: startDate, lte: endDate } } } },
                ],
            },
            include: { orders: true },
        });

        const graphData = timeBuckets.map((bucketDate) => {
            const label = format(bucketDate, formatStr);
            let newCustomers = 0;
            let returningCustomers = 0;

            users.forEach((user) => {
                const userCreatedAtLabel = format(user.createdAt, formatStr);
                const isUserNew = userCreatedAtLabel === label;

                const hasReturningOrder =
                    isBefore(user.createdAt, bucketDate) &&
                    user.orders.some(
                        (order) => format(order.createdAt, formatStr) === label
                    );

                if (isUserNew) newCustomers++;
                if (hasReturningOrder) returningCustomers++;
            });

            return {
                label,
                newCustomers,
                returningCustomers,
            };
        });

        const orders = await prisma.order.findMany({
            include: {
                user: true,
            },
        });

        const customerStats = {};

        orders.forEach((order) => {
            const { id, name, email, images } = order.user;

            if (!customerStats[id]) {
                customerStats[id] = {
                    id,
                    name,
                    email,
                    images,
                    totalSpend: 0,
                    orderCount: 0,
                };
            }

            customerStats[id].totalSpend += Number(order.totalAmount);
            customerStats[id].orderCount += 1;
        });

        // Return only top 5
        const topCustomers = Object.values(customerStats)
            .sort((a, b) => b.totalSpend - a.totalSpend)
            .slice(0, 5);

        const avgStartDate = subDays(new Date(), 6);
        const avgEndDate = new Date();
        const avgTimeBuckets = eachDayOfInterval({ start: avgStartDate, end: avgEndDate });

        const allOrders = await prisma.order.findMany({
            where: {
                createdAt: {
                    gte: avgStartDate,
                    lte: avgEndDate,
                },
            },
        });

        const averageOrderValueGraph = avgTimeBuckets.map((bucketDate) => {
            const label = format(bucketDate, "dd MMM");

            const dayOrders = allOrders.filter(o =>
                format(o.createdAt, "dd MMM") === label
            );

            const total = dayOrders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
            const average = dayOrders.length > 0 ? total / dayOrders.length : 0;

            return {
                label,
                averageOrderValue: Number(average.toFixed(2)),
            };
        });

        // 🟩 NEW: Monthly Sales Graph
        const salesStartDate = subMonths(new Date(), 1);
        const salesEndDate = new Date();
        const salesBuckets = eachDayOfInterval({ start: salesStartDate, end: salesEndDate });

        const monthlyOrders = await prisma.order.findMany({
            where: {
                createdAt: {
                    gte: salesStartDate,
                    lte: salesEndDate,
                },
            },
        });

        const monthlySalesGraph = salesBuckets.map((bucketDate) => {
            const label = format(bucketDate, "dd MMM");
            const dayOrders = monthlyOrders.filter(order =>
                format(order.createdAt, "dd MMM") === label
            );
            const totalSales = dayOrders.reduce((sum, order) => sum + Number(order.totalAmount), 0);
            return {
                label,
                totalSales: Number(totalSales.toFixed(2)),
            };
        });

        // 🟩 NEW: Monthly total sales value
        const monthlyTotalSales = monthlyOrders.reduce((sum, order) => sum + Number(order.totalAmount), 0);

        const statsData = {
            totalUsers,
            last7DaysUsers,
            existingUsers,
            totalRevenue: parseFloat(
                totalRevenueAgg._sum.totalAmount?.toFixed(2) || 0
            ),
        }

        // Top Countries
        const topCountriesRaw = await prisma.order.findMany({
            where: {
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
                shippingAddress: {
                    // Ensures only orders that have shipping addresses are included
                    isNot: null,
                },
            },
            select: {
                shippingAddress: {
                    select: {
                        country: true,
                    },
                },
            },
        });


        const countryCounts = {};

        topCountriesRaw.forEach((order) => {
            const country = order.shippingAddress?.country?.trim();
            if (!country) return;

            countryCounts[country] = (countryCounts[country] || 0) + 1;
        });

        const topCountries = Object.entries(countryCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([countryName, totalOrders], index) => {
                const id = countries.getAlpha3Code(countryName, "en") || "UNK";
                return {
                    id,
                    country: countryName,
                    totalOrders,
                    color: ["#4F46E5", "#6D28D9", "#7C3AED", "#8B5CF6", "#A78BFA"][index],
                };
            });


        return {
            success: true,
            statsData: statsData,
            graphData,
            topSellingProducts,
            topCustomers,
            averageOrderValueGraph,
            monthlySalesGraph,
            monthlyTotalSales,
            topCountries,
        };
    } catch (error) {
        console.error(error);
        return { error: "Failed to fetch report data." };
    }
}
