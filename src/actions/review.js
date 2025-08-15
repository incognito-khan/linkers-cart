"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";

export async function createReview({ productId, formData }) {
    try {
        // Get logged-in user
        const user = await getSession();
        if (!user) {
            return { error: "Please login to add a review." };
        }

        // Validate input
        if (!productId || !formData.rating || !formData.comment) {
            return { error: "All fields are required." };
        }

        if (formData.rating < 1 || formData.rating > 5) {
            return { error: "Rating must be between 1 and 5." };
        }

        // Optional: Check if user already reviewed this product
        const existingReview = await prisma.review.findFirst({
            where: {
                productId,
                userId: user.id,
            },
        });

        if (existingReview) {
            return { error: "You have already reviewed this product." };
        }

        // Create review
        const newReview = await prisma.review.create({
            data: {
                productId,
                rating: formData.rating,
                comment: formData.comment,
                userId: user.id,
            },
        });

        return { success: "Review added successfully!", review: newReview };
    } catch (error) {
        console.error("Error adding review:", error);
        return { error: "Something went wrong. Please try again later." };
    }
}
