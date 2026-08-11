import { useForm } from "react-hook-form";
import {
  productSchema,
  type ProductSchemaType,
} from "../../../schemas/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Header from "../../../components/Layouts/common/Header";
import { toast } from "react-toastify";

export default function ProductAddForm({
  close,
  addProduct,
}: {
  addProduct: (product: ProductSchemaType) => void;
  close: () => void;
}) {
  // ! States
  const {
    handleSubmit,
    register,
    formState: { isSubmitting, errors },
  } = useForm<ProductSchemaType>({
    resolver: zodResolver(productSchema),
    mode: "onChange",
  });

  // ! functions
  const OnSubmit = (data: ProductSchemaType) => {
    console.log("Data:", data);
    addProduct(data);
    toast.success("Product has been successfully added !", {
      position: "top-center",
      autoClose: 1000,
      hideProgressBar: true,
    });
    close();
  };

  // ! Render
  return (
    <section className="w-screen h-screen fixed flex items-center justify-center bg-heading/50 inset-0 z-50">
      <form
        onSubmit={handleSubmit(OnSubmit)}
        className="w-2/4 h-[90vh] rounded-card bg-card-bg flex flex-col p-6"
      >
        <Header title="Add the product" close={close} />
        <div className="grid grid-cols-2 gap-4 py-4 w-full">
          <Container label="Product name">
            <>
              <input {...register("title")} type="text" className="input" />
              {errors.title && (
                <p className="text-danger text-sm">{errors.title.message}</p>
              )}
            </>
          </Container>
          <Container label="Category">
            <>
              <input {...register("category")} type="text" className="input" />
              {errors?.category && (
                <p className="text-danger text-sm">
                  {errors?.category?.message}
                </p>
              )}
            </>
          </Container>
          <Container label="Price">
            <>
              <input {...register("price")} type="text" className="input" />
              {errors?.price && (
                <p className="text-danger text-sm">{errors?.price?.message}</p>
              )}
            </>
          </Container>
          <Container label="Brand">
            <>
              <input {...register("brand")} type="text" className="input" />
              {errors?.brand && (
                <p className="text-danger text-sm">{errors?.brand?.message}</p>
              )}
            </>
          </Container>
          <Container label="warranty">
            <>
              <input
                {...register("warrantyInformation")}
                type="text"
                className="input"
              />
              {errors?.warrantyInformation && (
                <p className="text-danger text-sm">
                  {errors?.warrantyInformation?.message}
                </p>
              )}
            </>
          </Container>
          <Container label="Description">
            <>
              <textarea
                {...register("description")}
                className="input w-full resize-none"
                rows={6}
              />
              {errors?.description && (
                <p className="text-danger text-sm">
                  {errors?.description?.message}
                </p>
              )}
            </>
          </Container>
        </div>
        <div className="flex w-full border-t border-border pt-6 my-auto">
          <button type="submit" className="btn-primary ml-auto">
            {isSubmitting ? "Submitting..." : "Submit"}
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
