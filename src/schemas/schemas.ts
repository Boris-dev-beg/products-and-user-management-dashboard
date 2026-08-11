import z from "zod";

export const productSchema = z.object({
  title: z.string().min(1, "The title field is required."),
  category: z.string().min(1, "The Category field is required."),
  price: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Price must be a valid number")
    .min(0, "Price cannot be negative."),
  brand: z.string().min(1, "The Brand field is required."),
  warrantyInformation: z.string().min(1, "The warranty field is required."),
  description: z.string().min(1, "The Description field is required."),
});

export type ProductSchemaType = z.infer<typeof productSchema>;
