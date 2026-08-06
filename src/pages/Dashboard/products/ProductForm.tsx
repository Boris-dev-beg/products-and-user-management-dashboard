import { X } from "lucide-react";
import type { Product } from "../../../types/types";
import { useForm } from "react-hook-form";
import {
  productSchema,
  type ProductSchemaType,
} from "../../../schemas/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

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
  const {
    handleSubmit,
    register,
    reset,
    formState: { isSubmitting },
  } = useForm<ProductSchemaType>({
    resolver: zodResolver(productSchema),
    mode: "onChange",
  });

  // ! functions
  const OnSubmit = (data: ProductSchemaType) => {
    console.log("Data:", data);
    updateProduct(product.id, data);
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
        <Header close={close} />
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

const Header = ({ close }: { close: () => void }) => {
  return (
    <div className="flex items-center w-full py-2 relative">
      <h1 className="font-semibold text-2xl mr-auto">Edit the product</h1>
      <button
        type="button"
        onClick={close}
        className="absolute right-0 -top-4 hover:bg-muted/20 text-heading rounded-md p-2"
      >
        <X />
      </button>
    </div>
  );
};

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
