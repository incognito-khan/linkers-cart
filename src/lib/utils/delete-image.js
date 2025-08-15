import cloudinary from "@/lib/config/cloudinary.config";

export const deleteImageFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);

    return { success: "Images deleted successfully" };
  } catch (error) {
    return { error: "Unable to delte images from cloudinary" };
  }
};
