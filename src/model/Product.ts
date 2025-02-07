import mongoose, { Document, Schema } from "mongoose";

// Define the interface for the Product document
export interface IProduct extends Document {
  code: string;
  name: string;
  category: string;
  description: string;
  size: string[];
  rentalPrice: number;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Define the Product schema
export const ProductSchema = new Schema<IProduct>(
  {
    code: {
      type: String,
      unique: true,
      required: [true, "Product code is required"],
      maxlength: [10, "Product code cannot be more than 10 characters"],
      trim: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      maxlength: [100, "Name cannot be more than 100 characters"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Please specify a category"],
    },
    description: {
      type: String,
      required: [true, "Please provide a product description"],
    },
    size: {
      type: [String],
      required: true,
    },
    rentalPrice: {
      type: Number,
      required: true,
    },
    images: {
      type: [String],
      required: true,
    },
  },
  {
    timestamps: true, // Automatically handles `createdAt` and `updatedAt` fields
  }
);

// Create the Product model using the schema and interface
const Product =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;
