import { buffer } from "micro";
import Stripe from "stripe";
import prisma from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const config = {
  api: {
    bodyParser: false, // Stripe needs raw body
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end("Method Not Allowed");
  }

  const rawBody = await buffer(req);
  const signature = req.headers["stripe-signature"];

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    try {
      // Assuming orderData was stored in session.metadata as a JSON string
      const orderData = JSON.parse(session.metadata.orderData);

      const paymentMethodMap = {
        1: "Cash On Delivery",
        2: "Credit or Debit Card",
        3: "Net Banking",
        4: "My Wallet",
    };

    const payment = paymentMethodMap[orderData?.deliveryMethod]

      await prisma.order.create({
        data: {
          orderNumber: orderData.orderNumber,
          userId: orderData.userId,
          addressId: orderData.addressId,
          couponId: orderData.couponId,
          totalAmount: orderData.totalAmount,
          paymentMethod: payment,
          paymentStatus: "Paid",
          status: "PROCESSING",
          orderItems: {
            create: orderData.orderItems.map((item) => ({
              product: { connect: { id: item.id } },
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });

      console.log("Order created successfully after Stripe payment");
    } catch (error) {
      console.error("Error creating order after payment:", error);
      return res.status(500).send("Internal Server Error");
    }
  }

  // Return a 200 response to acknowledge receipt of the event
  res.status(200).json({ received: true });
}
