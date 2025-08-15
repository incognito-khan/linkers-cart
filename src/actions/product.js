"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";
import { productValidationSchema } from "@/lib/validations/product-schema";
import { uploadImageToCloudinary } from "@/lib/utils/upload-image";
import { reviewValidationSchema } from "@/lib/validations/review-schema";
import { deleteImageFromCloudinary } from "@/lib/utils/delete-image";

export async function addProduct(formData) {
  try {
    const user = await getSession();
    if (!user || !["FACTORY", "ADMIN", "WHOLESELLER"].includes(user.role)) {
      return { error: "Unauthorized" };
    }

    // validating fields with zod schema
    // const result = productValidationSchema.safeParse(formData);
    // if (!result.success) {
    //   return { error: result.error.errors[0].message };
    // }

    // uploading images on cloudinary
    const files = formData.images;
    const folderName = "products";
    let uploadedImages = [];

    for (let file of files) {
      const res = await uploadImageToCloudinary(file, folderName);
      if (res.success) {
        uploadedImages.push(res.uploadedImage);
      } else {
        return { error: "Error while uploading images" };
      }
    }

    // creating product and storing in db
    const newProduct = await prisma.product.create({
      data: {
        name: formData.name,
        description: formData.description,
        price: formData.price,
        discountPrice: formData?.discountPrice,
        stock: formData.stock,
        tags: formData.tags,
        images: uploadedImages,
        createdByRole: user.role,
        createdBy: {
          connect: { id: user.id },
        },
        ownedBy: {
          connect: { id: user.id },
        },
        metaTitle: formData.metaTitle,
        metaDescription: formData.metaDescription,
        Category: {
          connect: { id: formData.categoryId }
        },

        isPublished: formData.isPublished ?? true,
        hasVariants: formData.hasVariants ?? false,
        isFeatured: formData.isFeatured ?? false,
        variants: formData.variants ?? [],
        brand: formData?.brand,
        digitalProduct: formData.digitalProduct ?? false,
        shippingWeight: formData?.shippingWeight,
        shippingDetails: formData?.shippingDetails,
        status: "APPROVED"
        // status: user.role === "ADMIN" ? "APPROVED" : "PENDING", // auto approve for admin only
      },
    });

    return { success: true, product: newProduct };
  } catch (error) {
    console.error("Error adding product:", error);
    return { success: false, error: error.message };
  }
}

export async function updateProduct({ formData, productId }) {
  try {
    const user = await getSession();
    if (!user || !["FACTORY", "ADMIN", "WHOLESELLER"].includes(user.role)) {
      return { error: "Unauthorized" };
    }

    // Separate new images (Files) and existing image objects/URLs
    const folderName = "products";
    const files = formData.images;
    const uploadedImages = [];

    for (let file of files) {
      if (file instanceof File || typeof file === "object" && file?.name && file?.type) {
        const res = await uploadImageToCloudinary(file, folderName);
        if (res.success) {
          uploadedImages.push(res.uploadedImage);
        } else {
          return { error: "Error while uploading images" };
        }
      } else {
        // Keep already uploaded image URLs/objects
        uploadedImages.push(file);
      }
    }

    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        name: formData.name,
        description: formData.description,
        price: formData.price,
        discountPrice: formData?.discountPrice,
        stock: formData.stock,
        tags: formData.tags,
        images: uploadedImages,
        createdByRole: user.role,
        metaTitle: formData.metaTitle,
        metaDescription: formData.metaDescription,
        Category: {
          connect: { id: formData.categoryId }
        },
        isPublished: formData.isPublished ?? true,
        hasVariants: formData.hasVariants ?? false,
        isFeatured: formData.isFeatured ?? false,
        variants: formData.variants ?? [],
        brand: formData?.brand,
        digitalProduct: formData.digitalProduct ?? false,
        shippingWeight: formData?.shippingWeight,
        shippingDetails: formData?.shippingDetails,
        status: "APPROVED",
      },
    });

    return { success: true, product: updatedProduct };
  } catch (error) {
    console.error("Error updating product:", error);
    return { success: false, error: error.message };
  }
}


export async function getShopProducts({ limit, search, cat, minPrice, maxPrice }) {
  console.log('Shop Products API runs...');
  try {
    if (!limit) limit = 10;

    const where = {
      isPublished: true,
      status: "APPROVED",
    };

    if (search?.trim()) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { tags: { has: search.toLowerCase() } },
      ];
    }

    // Add category filter if `cat` exists
    if (cat?.trim()) {
      where.Category = {
        name: {
          equals: cat,
          mode: "insensitive",
        },
      };
    }

    if (minPrice !== undefined && minPrice !== "" && maxPrice !== undefined && maxPrice !== "") {
      where.price = {
        gte: Number(minPrice), // Greater than or equal to
        lte: Number(maxPrice), // Less than or equal to
      };
    }

    const products = await prisma.product.findMany({
      where,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        reviews: true
      }
    });

    console.log('Fetched Data from Shop Products API', products);

    return { success: true, products };
  } catch (error) {
    console.error("Error fetching new arrivals:", error);
    return { success: false, error: error.message };
  }
}


export async function getNewArrivals() {
  try {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000); // 7 days ago

    const products = await prisma.product.findMany({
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
      include: {
        reviews: true
      }
    });

    return { success: true, products };
  } catch (error) {
    console.error("Error fetching new arrivals:", error);
    return { success: false, error: error.message };
  }
}

export async function getProductById({ productId }) {
  try {
    console.log(productId, 'productId from actions')
    // Validate MongoDB ObjectId
    // if (!ObjectId.isValid(productId)) {
    //   return { error: "Invalid Product ID" };
    // }

    const product = await prisma.product.findUnique({
      where: {
        id: productId,
      },
      include: {
        createdBy: true,
        ownedBy: true,
        reviews: {
          include: {
            user: true
          }
        },
      },
    });

    if (!product) {
      return { error: "Product not found" };
    }

    return { success: true, product };
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return { error: "Internal server error" };
  }
}

export async function getDashboardProducts({ search }) {
  try {
    const user = await getSession();
    if (!user) {
      return { error: "Please Login To View Products" };
    }

    const isAdmin = user.role === "ADMIN";

    const baseWhere = isAdmin
      ? {}
      : {
        OR: [
          { createdBy: { id: user.id } },
          { ownedBy: { id: user.id } },
        ],
      };

    const searchFilter =
      search?.trim()
        ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { tags: { has: search.toLowerCase() } },
          ],
        }
        : {};

    const where = {
      ...baseWhere,
      ...(searchFilter.OR && { AND: [searchFilter] }), // to safely combine with baseWhere
    };

    const products = await prisma.product.findMany({
      where,
      include: {
        createdBy: true,
        ownedBy: true,
        Category: true,
        reviews: true
      },
    });

    if (!products.length) {
      return { error: "No Product Found!" };
    }

    return { success: true, products };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { error: "Internal server error" };
  }
}



export async function getProductsByUserId({ search }) {
  try {
    const user = await getSession();
    if (!user) {
      return { error: "Please Login To View Products" };
    }

    const where = {
      createdBy: {
        id: user.id,
      },
      ...(search?.trim() && {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { tags: { has: search.toLowerCase() } },
        ],
      }),
    };

    const products = await prisma.product.findMany({
      where,
      include: {
        createdBy: true,
        ownedBy: true,
        Category: true,
        reviews: true
      },
    });

    return { success: true, products };
  } catch (error) {
    console.error("Error fetching products by user ID:", error);
    return { error: "Internal server error" };
  }
}

// approve product - admin can approve only
export async function approveProduct(productId) {
  try {
    if (!productId || typeof productId !== "string") {
      return { error: "Invalid product ID" };
    }

    const user = await getSession();
    if (!user || user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      return { error: "Product not found" };
    }
    if (product.status === "APPROVED") {
      return { error: "Product is already approved" };
    }

    if (product.createdByRole === "ADMIN") {
      return { success: "Product was created by admin, no approval needed." };
    }

    const approvedProduct = await prisma.product.update({
      where: { id: productId },
      data: { status: "APPROVED" },
    });

    return {
      success: "Product approved successfully",
      result: approvedProduct,
    };
  } catch (error) {
    console.error("approveProduct error:", error.message);
    return { error: "Something went wrong while approving product." };
  }
}

// update individual product field - admin,owner?
export async function updateProductField(productId, field, value) {
  try {
    if (!productId || typeof productId !== "string") {
      return { error: "Invalid product ID" };
    }

    const user = await getSession();
    if (!user) {
      return { error: "Not allowed" };
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      return { error: "Product not found" };
    }
    if (user.role !== "ADMIN" && product.createdBy !== user.id) {
      return { error: "You don't have permission to edit this product." };
    }

    const data = {};
    if (field === "image") {
      return { error: "Image not allowed" };
    }
    data[field] = value;

    const updated = await prisma.product.update({
      where: { id: productId },
      data,
    });

    return { success: true, updated };
  } catch (error) {
    return { error: "Unable to edit product" };
  }
}

// delete product - admin, owner
// export async function deleteProduct(productId) {
//   try {
//     if (!productId || typeof productId !== "string") {
//       return { error: "Invalid product ID" };
//     }

//     const user = await getSession();
//     if (!user) {
//       return { error: "Unauthorized" };
//     }

//     let product;
//     if (user.role !== "ADMIN") {
//       product = await prisma.product.findFirst({
//         where: {
//           id: productId,
//           createdBy: user.id,
//         },
//       });
//     } else {
//       product = await prisma.product.findUnique({
//         where: {
//           id: productId,
//         },
//       });
//     }

//     if (!product) {
//       return { error: "Product not found" };
//     }

//     for (let img of product.images) {
//       const res = await deleteImageFromCloudinary(img.publicId);
//       if (!res.success) {
//         return {
//           error: "Unable to delete product images from cloudinary",
//         };
//       }
//     }

//     await prisma.product.delete({
//       where: { id: productId },
//     });

//     return { success: "Product deleted successfully" };
//   } catch (error) {
//     return { error: "Unable to delete product" };
//   }
// }

// Without Cart Update (working fine)
export async function deleteProduct({ productIds }) {
  try {
    // Normalize input
    const ids = Array.isArray(productIds) ? productIds : [productIds];

    if (!ids.length || !ids.every(id => typeof id === "string")) {
      return { error: "Invalid product ID(s) provided" };
    }

    const user = await getSession();
    if (!user) {
      return { error: "Unauthorized" };
    }

    // Fetch products (based on role)
    const products = await prisma.product.findMany({
      where: {
        id: { in: ids },
        ...(user.role !== "ADMIN" && { createdBy: user.id }),
      },
    });

    if (!products.length) {
      return { error: "No matching products found or unauthorized" };
    }

    // Check which IDs are actually found and allowed
    const foundIds = products.map(p => p.id);
    const notFoundIds = ids.filter(id => !foundIds.includes(id));

    // Delete images from Cloudinary
    for (const product of products) {
      for (const img of product.images) {
        const res = await deleteImageFromCloudinary(img.publicId);
        if (!res.success) {
          return {
            error: `Failed to delete Cloudinary image for product ${product.id}`,
          };
        }
      }
    }

    // Delete products
    await prisma.product.deleteMany({
      where: { id: { in: foundIds } },
    });

    const message =
      foundIds.length === 1
        ? "Product deleted successfully"
        : `${foundIds.length} products deleted successfully`;

    return {
      success: message,
      deleted: foundIds,
      skipped: notFoundIds,
    };
  } catch (error) {
    console.error("Delete Product Error:", error);
    return { error: "Unable to delete product(s)" };
  }
}

// Delete Product with Cart Update
// export async function deleteProduct({ productIds }) {
//   try {
//     // Normalize input to array
//     const ids = Array.isArray(productIds) ? productIds : [productIds];

//     if (!ids.length || !ids.every(id => typeof id === "string")) {
//       return { error: "Invalid product ID(s) provided" };
//     }

//     const user = await getSession();
//     if (!user) {
//       return { error: "Unauthorized" };
//     }

//     // Fetch products the user is allowed to delete
//     const products = await prisma.product.findMany({
//       where: {
//         id: { in: ids },
//         ...(user.role !== "ADMIN" && { createdBy: user.id }),
//       },
//     });

//     if (!products.length) {
//       return { error: "No matching products found or unauthorized" };
//     }

//     const foundIds = products.map(p => p.id);
//     const notFoundIds = ids.filter(id => !foundIds.includes(id));

//     // Delete images from Cloudinary
//     for (const product of products) {
//       for (const img of product.images) {
//         const res = await deleteImageFromCloudinary(img.publicId);
//         if (!res.success) {
//           return {
//             error: `Failed to delete Cloudinary image for product ${product.id}`,
//           };
//         }
//       }
//     }

//     // Delete products
//     await prisma.product.deleteMany({
//       where: { id: { in: foundIds } },
//     });

//     // Remove productId(s) from all users' carts
//     await prisma.user.updateMany({
//       where: {
//         cart: {
//           some: {
//             productId: {
//               in: foundIds,
//             },
//           },
//         },
//       },
//       data: {
//         cart: {
//           set: [],
//         },
//         agreeTerms: userObj.agreeTerms ?? true
//       },
//     });

//     // Manually filter and restore carts excluding the deleted productIds
//     const allUsers = await prisma.user.findMany({
//       select: { id: true, cart: true },
//     });

//     const updatePromises = allUsers.map((userObj) => {
//       const filteredCart = userObj.cart.filter(
//         (item) => !foundIds.includes(item.productId)
//       );

//       return prisma.user.update({
//         where: { id: userObj.id },
//         data: {
//           cart: {
//             set: filteredCart,
//           },
//         },
//       });
//     });

//     await Promise.all(updatePromises);

//     const message =
//       foundIds.length === 1
//         ? "Product deleted successfully"
//         : `${foundIds.length} products deleted successfully`;

//     return {
//       success: message,
//       deleted: foundIds,
//       skipped: notFoundIds,
//     };
//   } catch (error) {
//     console.error("Delete Product Error:", error.message, error.stack);
//     return { error: "Unable to delete product(s)" };
//   }
// }

// delete product image
export async function deleteProductImage(productId, imageId) {
  try {
    const user = await getSession();
    if (!user) return { error: "Unauthorized" };

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      return { error: "Product not found" };
    }
    if (user.role !== "ADMIN" && product.createdBy !== user.id) {
      return { error: "Access denied" };
    }

    const updatedImages = product.images.filter(
      (img) => img.publicId !== imageId
    );

    await deleteImageFromCloudinary(imageId);

    const updated = await prisma.product.update({
      where: { id: productId },
      data: {
        images: updatedImages,
      },
    });

    return { success: true, product: updated };
  } catch (error) {
    return { error: "Error while deleting image" };
  }
}
