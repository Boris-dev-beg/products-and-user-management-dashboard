import type { Product } from "../../../types/types";
import { useForm } from "react-hook-form";
import {
  productSchema,
  type ProductSchemaType,
} from "../../../schemas/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import Header from "../../../components/Layouts/common/Header";
import { toast } from "react-toastify";

export default function ProductForm({
  close,
  product,
  updateProduct,
}: {
  updateProduct: (id: number, product: ProductSchemaType) => void;
  product: Product;
  close: () => void;
}) {
  // ! States
  console.log("Product (ProductForm):", product);
  const {
    handleSubmit,
    register,
    reset,
    formState: { isSubmitting },
  } = useForm<ProductSchemaType>({
    resolver: zodResolver(productSchema),
    mode: "onChange",
    defaultValues: {
      title: product.title || "",
      brand: product.brand || "",
      category: product.category || "",
      description: product.description || "",
      warrantyInformation: product.warrantyInformation || "",
      price: product.price?.toString() || "",
    },
  });

  // ! functions
  const OnSubmit = (data: ProductSchemaType) => {
    console.log("Data:", data);
    updateProduct(product.id, data);
    toast.success("Product has been successfully updated !", {
      position: "top-center",
      autoClose: 1000,
      hideProgressBar: true,
    });
    close();
  };

  useEffect(() => {
    if (product) {
      reset({
        title: product.title || "",
        brand: product.brand || "",
        category: product.category || "",
        description: product.description || "",
        warrantyInformation: product.warrantyInformation || "",
        price: product.price?.toString() || "",
      });
    }
  }, [product, reset]);

  // ! Render
  return (
    <section className="w-screen h-screen fixed flex items-center justify-center bg-heading/50 inset-0 z-50">
      <form
        onSubmit={handleSubmit(OnSubmit)}
        className="w-2/4 h-[90vh] rounded-card bg-card-bg flex flex-col p-6"
      >
        <Header title="Edit the product" close={close} />
        <div className="grid grid-cols-2 gap-4 py-4 w-full">
          <Container label="Product name">
            <>
              <input {...register("title")} type="text" className="input" />
            </>
          </Container>
          <Container label="Category">
            <>
              <input {...register("category")} type="text" className="input" />
            </>
          </Container>
          <Container label="Price">
            <>
              <input {...register("price")} type="text" className="input" />
            </>
          </Container>
          <Container label="Brand">
            <>
              <input {...register("brand")} type="text" className="input" />
            </>
          </Container>
          <Container label="warranty">
            <>
              <input
                {...register("warrantyInformation")}
                type="text"
                className="input"
              />
            </>
          </Container>
          <Container label="Description">
            <>
              <textarea
                {...register("description")}
                className="input w-full resize-none"
                rows={6}
              />
            </>
          </Container>
        </div>
        <div className="flex w-full border-t border-border pt-6 my-auto">
          <button type="submit" className="btn-primary ml-auto">
            {isSubmitting ? "Submitting..." : "Save"}
          </button>
        </div>
      </form>
    </section>
  );
}

const Container = ({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) => {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="font-semibold capitalize">{label}</h2>
      <div className="px-2 *:w-full">{children}</div>
    </div>
  );
};
