"use server";

import { prisma } from "@/lib/prisma";

export async function addNewsletter({ email }) {
    try {
        console.log(email, 'email from coupon actions')

        const existingEmail = await prisma.newsletter.findUnique({
            where: {
                email: email
            }
        })

        console.log("After existing!")

        if (existingEmail) {
            return { error: "You Already Subscribed The Newsletter!" }
        }

        await prisma.newsletter.create({
            data: {
                email: email
            },
        });

        return { success: "Successfully Subscribed Newsletter" };
    } catch (err) {
        return { error: "Failed to subscribe newsletter.", err };
    }
}