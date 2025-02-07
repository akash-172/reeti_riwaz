import { z } from "zod";

export const ProductSchema = z.object({
  code: z.string().length(6, "Code should be 6 characters long"),
  name: z.string().min(1, "Product name is required"),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(1, "Description is required"),
  size: z.array(z.enum(["36", "38", "40", "42"])),
  rentalPrice: z.number().min(0, "Rental price must be positive"),
  images: z.array(z.string().url("Invalid image URL")),
  image: z
    .instanceof(FileList)
    .refine((files) => files.length > 0, "Image is required"),
});
