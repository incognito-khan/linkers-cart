"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";

export async function addAddress(formData) {
    try {
        console.log(formData, 'formData from address actions');

        const user = await getSession();

        if (!user) {
            return { error: "Unauthorized" };
        }

        await prisma.address.create({
            data: {
                userId: user.id,
                fullName: formData.fullName,
                phoneNumber: formData.phoneNumber,
                street: formData.street,
                city: formData.city,
                state: formData.state,
                postalCode: formData.postalCode,
                country: formData.country,
            },
        });

        return { success: "Address added successfully" };
    } catch (err) {
        console.error(err);
        return { error: "Failed to add address.", err };
    }
}

export async function getAllAddresses() {
    try {
        const user = await getSession();

        console.log(user, "user from address fetch")

        if (!user) {
            return { error: "Unauthorized" };
        }

        const addresses = await prisma.address.findMany({
            where: {
                userId: user.id,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return { success: true, addresses };
    } catch (err) {
        console.error(err);
        return { error: "Failed to fetch addresses.", err };
    }
}
