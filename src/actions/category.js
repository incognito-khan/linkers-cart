"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";
import { categoryValidationSchema } from "@/lib/validations/category-schema";
import { uploadImageToCloudinary } from "@/lib/utils/upload-image";
import { deleteImageFromCloudinary } from "@/lib/utils/delete-image";

// add category - admin, factory, ...?
export async function addCategory(formData) {
  try {
    console.log(formData, 'formData from category actions')
    const user = await getSession();

    if (!user || !["ADMIN", "FACTORY", "WHOLESELLER"].includes(user.role)) {
      return { error: "Not allowed" };
    }

    // const result = categoryValidationSchema.safeParse(formData);

    // if (!result.success) {
    //   return { error: result.error.format() };
    // }

    // uploading images on cloudinary
    const files = formData.images;
    const folderName = "categories";
    let uploadedImages = [];

    for (let file of files) {
      const res = await uploadImageToCloudinary(file, folderName);
      if (res.success) {
        uploadedImages.push(res.uploadedImage);
      } else {
        return { error: "Error while uploading images" };
      }
    }

    await prisma.category.create({
      data: {
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        createdBy: {
          connect: { id: user.id },
        },
        images: uploadedImages,
        visibility: formData.visibility ?? false,
      },
    });

    return { success: "Category crated successfully" };
  } catch (err) {
    return { error: "Failed to create category.", err };
  }
}


export async function getCategoryWithProductsById({ categoryId }) {
  try {
    const user = await getSession();
    if (!user) {
      return { error: "Please Login To View Category Details" }
    }

    const category = await prisma.category.findMany({
      where: { id: categoryId },
      include: {
        createdBy: true,
        Product: true
      },
    });

    if (!category) {
      return { error: "No Category Found!" }
    }

    return { success: true, category: category };
  } catch (error) {
    console.error("Error fetching categories with products with category id:", error);
    return { error: "Internal server error" };
  }
}

export async function getDashboardCategories() {
  try {
    const user = await getSession();
    if (!user) {
      return { error: "Please Login To View Categories" }
    }
    // console.log(user.id, 'userId from actions');

    const isAdmin = user.role === "ADMIN";

    const categories = await prisma.category.findMany({
      where: isAdmin
        ? {}
        : {
          createdBy: {
            id: user.id
          },
        },
      include: {
        createdBy: true,
        Product: {
          select: {
            stock: true,
          },
        },
      },
    });

    if (!categories) {
      return { error: "No Category Found!" }
    }

    // Compute total stock per category
    const categoriesWithStock = categories.map(category => {
      const totalStock = category.Product.reduce((sum, product) => sum + (product.stock || 0), 0);
      return {
        ...category,
        totalStock,
      };
    });

    // console.log(categoriesWithStock);

    return { success: true, categories: categoriesWithStock };
  } catch (error) {
    console.error("Error fetching categories by user ID:", error);
    return { error: "Internal server error" };
  }
}

export async function getCategoriesByUserId() {
  try {
    const user = await getSession();
    if (!user) {
      return { error: "Please Login To View Categories" }
    }
    console.log(user.id, 'userId from actions');

    const categories = await prisma.category.findMany({
      where: {
        createdBy: {
          id: user.id,
        },
      },
      include: {
        createdBy: true,
        Product: {
          select: {
            stock: true,
          },
        },
      },
    });

    // Compute total stock per category
    const categoriesWithStock = categories.map(category => {
      const totalStock = category.Product.reduce((sum, product) => sum + (product.stock || 0), 0);
      return {
        ...category,
        totalStock,
      };
    });

    console.log(categoriesWithStock);

    return { success: true, categories: categoriesWithStock };
  } catch (error) {
    console.error("Error fetching categories by user ID:", error);
    return { error: "Internal server error" };
  }
}

export async function getAllCategories({ limit }) {
  try {
    if (!limit) limit = 10
    const categories = await prisma.category.findMany({
      where: {visibility: true},
      include: {
        createdBy: true,
      },
      take: limit
    });

    console.log(categories);

    return { success: true, categories };
  } catch (error) {
    console.error("Error fetching categories by user ID:", error);
    return { error: "Internal server error" };
  }
}



// edit category - admin, owner?
export async function editCategory(formData, id) {
  try {

    console.log(formData, 'actions category edit')
    if (!id || typeof id !== "string") {
      return { error: "Invalid category ID" };
    }

    const user = await getSession();

    if (!user) {
      return { error: "Unauthorized" };
    }

    let isCategoryExist;
    if (user.role !== "ADMIN") {
      isCategoryExist = await prisma.category.findFirst({
        where: {
          id,
          createdBy: user.id,
        },
      });
    } else {
      isCategoryExist = await prisma.category.findUnique({
        where: {
          id,
        },
      });
    }

    if (!isCategoryExist) {
      return { error: "Category not found" };
    }

    let data = {
      name: formData.name,
      description: formData.description,
      slug: formData.slug,
    };
    if (typeof formData.visibility === 'boolean') {
      data.visibility = formData.visibility;
    }

    const category = await prisma.category.update({
      where: { id },
      data,
    });

    return { success: true, category };
  } catch (error) {
    return {
      error: "Category update failed.",
    };
  }
}

// delete category - admin, owner?
export async function deleteCategory({ categoryId }) {
  try {
    console.log("actions deleteCategory", categoryId);
    if (!categoryId || typeof categoryId !== "string") {
      return { error: "Invalid category ID" };
    }

    const user = await getSession();
    if (!user) {
      return { error: "Unauthorized" };
    }

    let category;
    if (user.role !== "ADMIN") {
      category = await prisma.category.findFirst({
        where: {
          id: categoryId,
          createdBy: user.id,
        },
      });
    } else {
      category = await prisma.category.findUnique({
        where: {
          id: categoryId,
        },
      });
    }

    if (!category) {
      return { error: "category not found" };
    }

    // deleting category images
    for (let img of category.images) {
      const res = await deleteImageFromCloudinary(img.publicId);
      if (!res.success) {
        return {
          error: "Unable to delete product images from cloudinary",
        };
      }
    }

    // deleting category
    await prisma.category.delete({
      where: { id: categoryId },
    });

    const categoryProducts = await prisma.product.findMany({
      where: {
        categoryId: category.id,
      },
    });

    // deleting category products images from cloudinary
    for (let product of categoryProducts) {
      for (let img of product.images) {
        const res = await deleteImageFromCloudinary(img.publicId);
        if (!res.success) {
          return {
            error: "Unable to delete product images from cloudinary",
          };
        }
      }
    }

    await prisma.product.deleteMany({
      where: {
        categoryId: category.id,
      },
    });

    return { success: "Category deleted successfully" };
  } catch (error) {
    return { error: "Unable to delete category" };
  }
}
