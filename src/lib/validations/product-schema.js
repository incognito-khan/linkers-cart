import { z } from "zod";

// ObjectId regex (MongoDB _id format)
const objectId = z.string().regex(/^[a-f\d]{24}$/i);

export const productValidationSchema = z.object({
  // Mandatory fields
  name: z.string().min(3).max(100),
  description: z.string().min(10),
  images: z.array().min(1),
  price: z.number().positive(),
  stock: z.number().int().min(0),
  tags: z.array(z.string().min(1)).min(1),
  createdByRole: z.enum(["ADMIN", "FACTORY"]),
  createdBy: objectId,
  ownedBy: objectId,
  metaTitle: z.string().min(5).max(100),
  metaDescription: z.string().min(10).max(255),
  category: z.string().min(3),

  // Optional Fields
  discountPrice: z.number().positive().optional(),
  brand: z.string().optional(),
  digitalProduct: z.boolean().optional(),
  shippingWeight: z.number().optional(),
  shippingDetails: z.string().optional(),
  isFeatured: z.boolean().optional(),
  hasVariants: z.boolean().optional(),
  variants: z.array(z.any()).optional(),
  soldCount: z.number().int().optional(),
  isPublished: z.boolean().optional(),
});
