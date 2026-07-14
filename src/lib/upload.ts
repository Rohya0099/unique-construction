import { createClient } from "@supabase/supabase-js";

// Lazy initialization of Supabase client to avoid breaking build when environment variables are not yet populated in production context.
const getSupabaseClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY) are missing. Please configure them in your settings.");
  }

  return createClient(supabaseUrl, supabaseAnonKey);
};

/**
 * Compresses and downscales an image client-side before upload to optimize loading speeds.
 * @param file Original file
 * @param maxWidth Max allowed width
 * @param maxHeight Max allowed height
 * @param quality Compression quality (0.0 to 1.0)
 */
async function compressImage(
  file: File,
  maxWidth: number = 1600,
  maxHeight: number = 1600,
  quality: number = 0.82
): Promise<File | Blob> {
  // Only compress images
  if (!file.type.startsWith("image/")) {
    return file;
  }

  // Skip SVG or GIF animations where compression might corrupt them
  if (file.type === "image/gif" || file.type === "image/svg+xml") {
    return file;
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Calculate responsive scaled-down dimensions while preserving aspect ratio
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(file); // Fallback to raw file if canvas context is missing
          return;
        }

        // Draw image onto canvas with high quality scaling
        ctx.drawImage(img, 0, 0, width, height);

        // Convert canvas back to blob
        const outputType = file.type === "image/png" ? "image/jpeg" : file.type; // Convert PNGs to JPEGs for major byte savings
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const newFileName = file.name.replace(/\.[^/.]+$/, "") + ".jpg";
              const compressedFile = new File([blob], newFileName, {
                type: "image/jpeg",
                lastModified: Date.now(),
              });
              
              console.log(
                `[Image Compression] Optimized "${file.name}" (${(file.size / 1024 / 1024).toFixed(2)} MB) to "${compressedFile.name}" (${(compressedFile.size / 1024).toFixed(1)} KB)`
              );
              resolve(compressedFile);
            } else {
              resolve(file); // Fallback
            }
          },
          "image/jpeg",
          quality
        );
      };
      img.onerror = () => resolve(file);
      img.src = event.target?.result as string;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads an image file to the 'unique-portfolio' storage bucket in Supabase.
 * Automatically compresses and optimizes the photo client-side before sending.
 * @param file The HTML File object selected from a file input element.
 * @returns The public URL string of the uploaded asset.
 */
export async function uploadPortfolioImage(file: File): Promise<string> {
  const supabase = getSupabaseClient();

  // 1. Pre-process and compress image to keep download speeds lightning fast
  let fileToUpload: File | Blob = file;
  try {
    fileToUpload = await compressImage(file);
  } catch (compressError) {
    console.warn("Client-side image optimization bypassed:", compressError);
  }

  // 2. Create a unique file name to avoid collisions
  const fileExt = fileToUpload instanceof File ? fileToUpload.name.split(".").pop() : "jpg";
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
  const filePath = `projects/${fileName}`;

  // 3. Perform upload to 'unique-portfolio' bucket with max-age caching set to 1 year
  const { data, error } = await supabase.storage
    .from("unique-portfolio")
    .upload(filePath, fileToUpload, {
      cacheControl: "31536000, public", // 1 year caching for fast load speed
      upsert: false,
    });

  if (error) {
    console.error("Supabase storage upload failure:", error.message);
    throw new Error(`Failed to upload asset: ${error.message}`);
  }

  // 4. Retrieve the public URL string
  const { data: publicUrlData } = supabase.storage
    .from("unique-portfolio")
    .getPublicUrl(filePath);

  if (!publicUrlData || !publicUrlData.publicUrl) {
    throw new Error("Unable to generate public asset URL from Supabase Storage.");
  }

  return publicUrlData.publicUrl;
}
