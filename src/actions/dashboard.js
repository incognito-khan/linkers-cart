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
    format,
} from "date-fns";

// export async function getDashboardData(range = "7d") {
//     try {
//         const user = await getSession();
//         if (!user) return { error: "Unauthorized" };

//         let startDate;
//         const endDate = new Date();
//         let groupBy = "day";

//         switch (range) {
//             case "12h":
//               startDate = subHours(endDate, 12);
//               groupBy = "hour";
//               break;
//             case "1d":
//               startDate = subDays(endDate, 1);
//               groupBy = "hour";
//               break;
//             case "7d":
//               startDate = subDays(endDate, 6); // includes today + 6 = 7 days
//               groupBy = "day";
//               break;
//             case "15d":
//               startDate = subDays(endDate, 14);
//               groupBy = "day";
//               break;
//             case "1m":
//               startDate = subMonths(endDate, 1);
//               groupBy = "day";
//               break;
//             case "6m":
//               startDate = subMonths(endDate, 6);
//               groupBy = "month";
//               break;
//             case "1y":
//               startDate = subYears(endDate, 1);
//               groupBy = "month";
//               break;
//             default:
//               startDate = subDays(endDate, 6);
//               groupBy = "day";
//           }


//         const orders = await prisma.order.findMany({
//             where: {
//                 createdAt: {
//                     gte: startDate,
//                     lte: endDate,
//                 },
//             },
//             select: {
//                 createdAt: true,
//                 totalAmount: true,
//             },
//         });

//         const interval =
//             groupBy === "hour"
//                 ? eachHourOfInterval({ start: startDate, end: endDate })
//                 : groupBy === "day"
//                     ? eachDayOfInterval({ start: startDate, end: endDate })
//                     : eachMonthOfInterval({ start: startDate, end: endDate });

//         const formatStr =
//             groupBy === "month"
//                 ? "MMM yyyy"
//                 : groupBy === "hour"
//                     ? "HH:mm"
//                     : "dd MMM";

//         const ordersPerDayGraph = interval.map((date) => {
//             const label = format(date, formatStr);
//             const count = orders.filter(
//                 (o) => format(o.createdAt, formatStr) === label
//             ).length;

//             return {
//                 date: label,
//                 orders: count,
//             };
//         });

//         const salesPerDayGraph = interval.map((date) => {
//             const label = format(date, formatStr);
//             const total = orders
//                 .filter((o) => format(o.createdAt, formatStr) === label)
//                 .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

//             return {
//                 date: label,
//                 sales: parseFloat(total.toFixed(2)),
//             };
//         });

//         const last7DaysSales = orders
//             .filter((o) => isAfter(o.createdAt, subDays(new Date(), 7)))
//             .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

//         const [
//             totalOrders,
//             totalProducts,
//             totalUsers,
//             totalRevenueAgg,
//             last7DaysUsers,
//         ] = await Promise.all([
//             prisma.order.count(),
//             prisma.product.count(),
//             prisma.user.count(),
//             prisma.order.aggregate({ _sum: { totalAmount: true } }),
//             prisma.user.count({
//                 where: {
//                     createdAt: {
//                         gte: subDays(new Date(), 7),
//                     },
//                 },
//             }),

//         ]);

//         return {
//             totalOrders,
//             totalProducts,
//             totalUsers,
//             totalRevenue: parseFloat(totalRevenueAgg._sum.totalAmount?.toFixed(2) || 0),
//             last7DaysUsers,
//             ordersPerDayGraph,
//             salesPerDayGraph,
//             last7DaysSales: parseFloat(last7DaysSales.toFixed(2)),
//         };
//     } catch (error) {
//         console.error(error)
//         return { error: "Failed to fetch dashboard data." };
//     }
// }

// export async function getDashboardData({ range }) {
//     try {
//         const user = await getSession();
//         if (!user) return { error: "Unauthorized" };

//         console.log(range, "range in actions")

//         const endDate = new Date();
//         let startDate;
//         let timeBuckets;
//         let formatStr;

//         // Determine time range and formatting
//         switch (range) {
//             case "12h":
//                 startDate = subHours(endDate, 12);
//                 timeBuckets = eachHourOfInterval({ start: startDate, end: endDate });
//                 formatStr = "ha";
//                 break;
//             case "1d":
//                 startDate = subDays(endDate, 1);
//                 timeBuckets = eachHourOfInterval({ start: startDate, end: endDate });
//                 formatStr = "ha";
//                 break;
//             case "7d":
//                 startDate = subDays(endDate, 6);
//                 timeBuckets = eachDayOfInterval({ start: startDate, end: endDate });
//                 formatStr = "dd MMM";
//                 break;
//             case "15d":
//                 startDate = subDays(endDate, 14);
//                 timeBuckets = eachDayOfInterval({ start: startDate, end: endDate });
//                 formatStr = "dd MMM";
//                 break;
//             case "1m":
//                 startDate = subMonths(endDate, 1);
//                 timeBuckets = eachDayOfInterval({ start: startDate, end: endDate });
//                 formatStr = "dd MMM";
//                 break;
//             case "6m":
//                 startDate = subMonths(endDate, 6);
//                 timeBuckets = eachMonthOfInterval({ start: startDate, end: endDate });
//                 formatStr = "MMM yyyy";
//                 break;
//             case "1y":
//                 startDate = subYears(endDate, 1);
//                 timeBuckets = eachMonthOfInterval({ start: startDate, end: endDate });
//                 formatStr = "MMM yyyy";
//                 break;
//             default:
//                 startDate = subDays(endDate, 6);
//                 timeBuckets = eachDayOfInterval({ start: startDate, end: endDate });
//                 formatStr = "dd MMM";
//         }

//         const orders = await prisma.order.findMany({
//             where: {
//                 createdAt: {
//                     gte: startDate,
//                     lte: endDate,
//                 },
//             },
//             select: {
//                 createdAt: true,
//                 totalAmount: true,
//             },
//         });

//         const ordersPerDayGraph = timeBuckets.map((date) => {
//             const label = format(date, formatStr);
//             const count = orders.filter(
//                 (o) => format(o.createdAt, formatStr) === label
//             ).length;

//             return {
//                 date: label,
//                 orders: count,
//             };
//         });

//         const salesPerDayGraph = timeBuckets.map((date) => {
//             const label = format(date, formatStr);
//             const total = orders
//                 .filter((o) => format(o.createdAt, formatStr) === label)
//                 .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

//             return {
//                 date: label,
//                 sales: parseFloat(total.toFixed(2)),
//             };
//         });

//         const last7DaysSales = orders
//             .filter((o) => isAfter(o.createdAt, subDays(new Date(), 7)))
//             .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

//         const [
//             totalOrders,
//             totalProducts,
//             totalUsers,
//             totalRevenueAgg,
//             last7DaysUsers,
//             topSellingProductsRaw,
//             recentOrdersRaw,
//         ] = await Promise.all([
//             prisma.order.count(),
//             prisma.product.count(),
//             prisma.user.count(),
//             prisma.order.aggregate({ _sum: { totalAmount: true } }),
//             prisma.user.count({
//                 where: {
//                     createdAt: {
//                         gte: subDays(new Date(), 7),
//                     },
//                 },
//             }),
//             prisma.orderItem.groupBy({
//                 by: ['productId'],
//                 _sum: {
//                     quantity: true,
//                 },
//                 orderBy: {
//                     _sum: {
//                         quantity: 'desc',
//                     },
//                 },
//                 take: 5, // Top 5 products
//             }),
//             prisma.order.findMany({
//                 orderBy: { createdAt: 'desc' },
//                 take: 5,
//                 select: {
//                     id: true,
//                     createdAt: true,
//                     totalAmount: true,
//                     status: true,
//                     paymentMethod: true,
//                     paymentStatus: true,
//                     user: {
//                         select: { id: true, name: true, email: true }
//                     },
//                     shippingAddress: true,
//                     orderItems: {
//                         select: {
//                             id: true,
//                             quantity: true,
//                             product: {
//                                 select: { id: true, name: true, images: true, price: true }
//                             }
//                         }
//                     }
//                 }
//             }),
//         ]);

//         const productIds = topSellingProductsRaw.map(p => p.productId);

//         const productDetails = await prisma.product.findMany({
//             where: { id: { in: productIds } },
//             select: { id: true, name: true, images: true, price: true },
//         });

//         const topSellingProducts = topSellingProductsRaw.map((item) => {
//             const product = productDetails.find(p => p.id === item.productId);
//             return {
//                 id: item.productId,
//                 name: product?.name || "Unknown",
//                 images: product?.images || null,
//                 price: product?.price || 0,
//                 unitsSold: item._sum.quantity || 0,
//             };
//         });

//         return {
//             totalOrders,
//             totalProducts,
//             totalUsers,
//             totalRevenue: parseFloat(
//                 totalRevenueAgg._sum.totalAmount?.toFixed(2) || 0
//             ),
//             last7DaysUsers,
//             ordersPerDayGraph,
//             salesPerDayGraph,
//             last7DaysSales: parseFloat(last7DaysSales.toFixed(2)),
//             topSellingProducts,
//             recentOrders: recentOrdersRaw,
//         };
//     } catch (error) {
//         console.error(error);
//         return { error: "Failed to fetch dashboard data." };
//     }
// }

export async function getDashboardData({ range }) {
    try {
      const user = await getSession();
      if (!user) return { error: "Unauthorized" };
  
      const isAdmin = user.role === "ADMIN"; // or whatever your admin role is
  
      const endDate = new Date();
      let startDate, timeBuckets, formatStr;
  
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
  
      // Admin sees all orders, non-admin sees only orders containing their products
      const orderWhereClause = isAdmin
        ? {
            createdAt: {
              gte: startDate,
              lte: endDate,
            },
          }
        : {
            createdAt: {
              gte: startDate,
              lte: endDate,
            },
            orderItems: {
              some: {
                product: {
                  createdById: user.id, // your schema's seller field
                },
              },
            },
          };
  
      const orders = await prisma.order.findMany({
        where: orderWhereClause,
        select: {
          createdAt: true,
          totalAmount: true,
        },
      });
  
      const ordersPerDayGraph = timeBuckets.map((date) => {
        const label = format(date, formatStr);
        const count = orders.filter(
          (o) => format(o.createdAt, formatStr) === label
        ).length;
  
        return {
          date: label,
          orders: count,
        };
      });
  
      const salesPerDayGraph = timeBuckets.map((date) => {
        const label = format(date, formatStr);
        const total = orders
          .filter((o) => format(o.createdAt, formatStr) === label)
          .reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  
        return {
          date: label,
          sales: parseFloat(total.toFixed(2)),
        };
      });
  
      const last7DaysSales = orders
        .filter((o) => isAfter(o.createdAt, subDays(new Date(), 7)))
        .reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  
      const [
        totalOrders,
        totalProducts,
        totalUsers,
        totalRevenueAgg,
        last7DaysUsers,
        topSellingProductsRaw,
        recentOrdersRaw,
      ] = await Promise.all([
        prisma.order.count({
          where: isAdmin
            ? {}
            : {
                orderItems: {
                  some: { product: { createdById: user.id } },
                },
              },
        }),
        prisma.product.count({
          where: isAdmin ? {} : { createdById: user.id },
        }),
        isAdmin ? prisma.user.count() : Promise.resolve(null),
        prisma.order.aggregate({
          _sum: { totalAmount: true },
          where: isAdmin
            ? {}
            : {
                orderItems: {
                  some: { product: { createdById: user.id } },
                },
              },
        }),
        isAdmin
          ? prisma.user.count({
              where: {
                createdAt: {
                  gte: subDays(new Date(), 7),
                },
              },
            })
          : Promise.resolve(null),
        prisma.orderItem.groupBy({
          by: ["productId"],
          _sum: {
            quantity: true,
          },
          where: isAdmin
            ? {}
            : { product: { createdById: user.id } },
          orderBy: {
            _sum: {
              quantity: "desc",
            },
          },
          take: 5,
        }),
        prisma.order.findMany({
          where: orderWhereClause,
          orderBy: { createdAt: "desc" },
          take: 5,
          select: {
            id: true,
            createdAt: true,
            totalAmount: true,
            status: true,
            paymentMethod: true,
            paymentStatus: true,
            user: {
              select: { id: true, name: true, email: true },
            },
            shippingAddress: true,
            orderItems: {
              select: {
                id: true,
                quantity: true,
                product: {
                  select: {
                    id: true,
                    name: true,
                    images: true,
                    price: true,
                  },
                },
              },
            },
          },
        }),
      ]);
  
      const productIds = topSellingProductsRaw.map((p) => p.productId);
  
      const productDetails = await prisma.product.findMany({
        where: { id: { in: productIds } },
        select: { id: true, name: true, images: true, price: true },
      });
  
      const topSellingProducts = topSellingProductsRaw.map((item) => {
        const product = productDetails.find((p) => p.id === item.productId);
        return {
          id: item.productId,
          name: product?.name || "Unknown",
          images: product?.images || null,
          price: product?.price || 0,
          unitsSold: item._sum.quantity || 0,
        };
      });
  
      return {
        totalOrders,
        totalProducts,
        totalUsers: isAdmin ? totalUsers : undefined,
        totalRevenue: parseFloat(
          totalRevenueAgg._sum.totalAmount?.toFixed(2) || 0
        ),
        last7DaysUsers: isAdmin ? last7DaysUsers : undefined,
        ordersPerDayGraph,
        salesPerDayGraph,
        last7DaysSales: parseFloat(last7DaysSales.toFixed(2)),
        topSellingProducts,
        recentOrders: recentOrdersRaw,
      };
    } catch (error) {
      console.error(error);
      return { error: "Failed to fetch dashboard data." };
    }
  }
  