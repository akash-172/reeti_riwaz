"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ProductSchema } from "@/schemas/productSchema";
import { Button } from "../ui/button";

// Infer TypeScript type from Zod schema
type ProductFormData = z.infer<typeof ProductSchema>;

const AddProductForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(ProductSchema),
    defaultValues: {
      code: "",
      name: "",
      category: "",
      description: "",
      size: [],
      rentalPrice: 0,
      images: ["", "", ""], // Expecting 3 pre-generated image URLs
    },
  });

  // Handle form submission
  const onSubmit: SubmitHandler<ProductFormData> = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 p-4 w-full mx-auto bg-white shadow-md rounded-lg"
    >
      <div>
        <label className="block font-medium">Name:</label>
        <input {...register("name")} className="w-full p-2 border rounded" />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
      </div>

      <div className="flex gap-4">
        <div>
          <label className="block font-medium">Code:</label>
          <input {...register("code")} className="w-full p-2 border rounded" />
          {errors.code && <p className="text-red-500">{errors.code.message}</p>}
        </div>

        <div>
          <label className="block font-medium">Category:</label>
          <input
            {...register("category")}
            className="w-full p-2 border rounded"
          />
          {errors.category && (
            <p className="text-red-500">{errors.category.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block font-medium">Description:</label>
        <textarea
          {...register("description")}
          className="w-full p-2 border rounded"
        />
        {errors.description && (
          <p className="text-red-500">{errors.description.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium">Size:</label>
        {["36", "38", "40", "42"].map((size) => (
          <label key={size} className="inline-flex items-center space-x-2 mr-2">
            <input type="checkbox" value={size} {...register("size")} />
            <span>{size}</span>
          </label>
        ))}
        {errors.size && <p className="text-red-500">{errors.size.message}</p>}
      </div>

      <div>
        <label className="block font-medium">Rental Price:</label>
        <input
          type="number"
          {...register("rentalPrice", { valueAsNumber: true })}
          className="w-full p-2 border rounded"
        />
        {errors.rentalPrice && (
          <p className="text-red-500">{errors.rentalPrice.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium">Image URLs:</label>
        {watch("images").map((_, index) => (
          <div key={index} className="mb-2">
            <input
              {...register(`images.${index}`)}
              placeholder={`Image ${index + 1} URL`}
              className="w-full p-1 border rounded"
            />
            {errors.images?.[index] && (
              <p className="text-red-500">{errors.images[index]?.message}</p>
            )}
          </div>
        ))}
      </div>

      <Button type="submit" className="w-full">
        Submit
      </Button>
    </form>
  );
};

export default AddProductForm;
