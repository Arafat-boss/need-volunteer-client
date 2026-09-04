import axios from "axios";

const PRIMARY_KEY = import.meta.env.VITE_IMGBB_API_KEY || "caf32c4a76af5b4b63c76540d24d9575";
const FALLBACK_KEY = import.meta.env.VITE_IMGBB_API_KEY_FALLBACK || "889814cd956a60b7327d7a118452e489";

/**
 * Upload an image file to ImgBB and return the hosted direct URL
 * @param {File} imageFile - The image File object from an input or drop event
 * @returns {Promise<string>} - The hosted direct image URL
 */
export const uploadImageToImgBB = async (imageFile) => {
  if (!imageFile) {
    throw new Error("No image file provided");
  }

  const uploadWithKey = async (apiKey) => {
    const formData = new FormData();
    formData.append("image", imageFile);

    const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      formData
    );

    if (res.data && res.data.success) {
      return res.data.data.display_url || res.data.data.url;
    }
    throw new Error(res.data?.error?.message || "Failed to upload image to ImgBB");
  };

  try {
    return await uploadWithKey(PRIMARY_KEY);
  } catch (primaryError) {
    console.warn("Primary ImgBB key failed, trying fallback key...", primaryError);
    if (FALLBACK_KEY && FALLBACK_KEY !== PRIMARY_KEY) {
      return await uploadWithKey(FALLBACK_KEY);
    }
    throw primaryError;
  }
};
