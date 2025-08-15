"use server";

import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function getSession() {
  try {
    const cookieStore = await cookies();
    if (!cookieStore) {
      return null;
    }
    const token = cookieStore.get("token")?.value;
    if (!token) {
      return null;
    }
    try {
      const tokenPayload = jwt.verify(token, process.env.JWT_SECRET);
      if (!tokenPayload) {
        return null;
      }
      // console.log(tokenPayload, 'tokenPayload')
      const user = {
        id: tokenPayload.id,
        name: tokenPayload.name,
        email: tokenPayload.email,
        role: tokenPayload.role,
        cart: tokenPayload.cart || [],
      };
      return user;
    } catch (error) {
      return null;
    }
  } catch (error) {
    return null;
  }
}
