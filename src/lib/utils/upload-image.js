import cloudinary from "@/lib/config/cloudinary.config";

export const uploadImageToCloudinary = async (file, folderName) => {
  try {
    function bufferFromFile(file) {
      return file.arrayBuffer().then((buf) => Buffer.from(buf));
    }

    async function uploadToCloudinary(fileBuffer, folder = folderName) {
      return new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder }, (err, result) => {
            if (err) return reject(err);
            resolve(result);
          })
          .end(fileBuffer);
      });
    }

    const buffer = await bufferFromFile(file);

    const result = await uploadToCloudinary(buffer);

    const parts = result.secure_url.split("/");
    const fileName = parts.pop();
    const folder = parts.pop();
    const publicId = `${folder.split(".")[0]}/${fileName.split(".")[0]}`;

    const uploadedImage = {
      url: result.secure_url,
      publicId,
    };

    return { success: "Images uploaded successfully", uploadedImage };
  } catch (error) {
    return { error: "Unable to upload image on cloudinary" };
  }
};
