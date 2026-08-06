import z from "zod";

export const productSchema = z.object({
  title: z.string().min(2, "The title field is required."),
  category: z.string().min(2, "The Category field is required."),
  price: z
    .string()
    .regex(/^[a-zA-Z]+$/, "The price must only contain numbers.")
    .min(2, "The price field is required."),
  brand: z.string().min(2, "The Brand field is required."),
  warrantyInformation: z.string().min(2, "The warranty field is required."),
  description: z.string().min(2, "The Description field is required."),
});

export type ProductSchemaType = z.infer<typeof productSchema>;
