import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string({ required_error: "Name is required", invalid_type_error: "Name must be a string" })
    .trim()
    .min(1, "Name cannot be empty")
    .max(120, "Name must be 120 characters or fewer"),

  category: z.string({ required_error: "Category is required", invalid_type_error: "Category must be a string" })
    .trim()
    .min(1, "Category cannot be empty")
    .max(60, "Category must be 60 characters or fewer"),

  price: z.number({ required_error: "Price is required", invalid_type_error: "Price must be a number" })
    .finite("Price must be a finite number")
    .nonnegative("Price cannot be negative")
    .max(99999999.99, "Price is too large"),
});