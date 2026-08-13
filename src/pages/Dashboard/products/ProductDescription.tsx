import type { Product } from "../../../types/types";
import PopUp_layout from "../../../components/Layouts/common/PopUp_layout";
import useProducts from "../../../hooks/useProducts";
import { X } from "lucide-react";
import { useProductDescriptionStore } from "../../../store/Product_Description.store";

export default function ProductDescription({
  product,
  openForm,
}: {
  openForm: (id: number) => void;
  product: Product;
}) {
  // ! States
  const { searchPending } = useProducts();
  const closeWindow = useProductDescriptionStore((state) => state.closeWindow);

  // ! Funcitons

  // ! Render
  return (
    <PopUp_layout>
      <>
        <div className="flex items-center w-full py-2 relative">
          <h1 className="font-semibold text-2xl mr-auto text-heading">
            Product Details
          </h1>
          <button
            onClick={closeWindow}
            className="absolute right-0 -top-4 hover:bg-muted/20 text-heading rounded-md p-2"
          >
            <X />
          </button>
        </div>
        <div className="flex gap-4 py-4 h-full w-full">
          {searchPending ? (
            <>
              <DescriptionLoader />
              <ImageLoader />
            </>
          ) : (
            <>
              <ImageZone image={product.images} />
              <DescriptionZone product={product} />
            </>
          )}
        </div>
        <div className="flex w-full border-t border-border pt-2">
          <button
            onClick={() => openForm(product.id)}
            className="btn-outline ml-auto"
          >
            Modify
          </button>
        </div>
      </>
    </PopUp_layout>
  );
}

const ImageLoader = () => {
  return (
    <div className="flex items-center w-90 bg-muted/20 rounded-md p-4">
      <span className="bg-sidebar-bg rounded-md w-full h-full animate-pulse"></span>
    </div>
  );
};

const ImageZone = ({ image }: { image: string }) => {
  return (
    <div className="flex items-center w-90 bg-muted/20 rounded-md p-1">
      <img
        src={image ? image : "/default_image.png"}
        alt="image"
        className="object-cover w-full h-full"
      />
    </div>
  );
};

const DescriptionLoader = () => {
  const Prod = {
    brand: "",
    price: "",
    stock: "",
    warrantyInformation: "",
    Description: "",
  };
  const Tab = Object.entries(Prod);
  return (
    <div className="w-1/2">
      <div className="flex flex-col">
        <h1 className="rounded-md animate-pulse bg-muted w-10 h-2"></h1>
        <p className="w-1/3 bg-kpi-blue-bg rounded-md animate-pulse  h-2"></p>
      </div>
      <table>
        <tbody>
          {Tab.map((_, index) => (
            <DescriptionFieldLoader key={index} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

const DescriptionFieldLoader = () => {
  return (
    <tr className="*:py-3 *:text-start border-b border-border *:px-4">
      <td className="rounded-md bg-muted w-7 h-2 animate-pulse"></td>
      <td className="bg-muted rounded-md w-8 h-2 animate-pulse"></td>
    </tr>
  );
};

const DescriptionZone = ({ product }: { product: Product }) => {
  const Prod = {
    brand: product.brand,
    price: product.price,
    stock: product.stock,
    warrantyInformation: product.warrantyInformation,
    Description: product.description,
  };
  const Tab = Object.entries(Prod);
  return (
    <div className="w-1/2">
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="w-1/3 text-center capitalize ml-4 font-semibold text-kpi-blue-icon bg-kpi-blue-bg rounded-md p-2">
          {product.category}
        </p>
      </div>
      <table>
        <tbody>
          {Tab.map((key, index) => (
            <DescriptionField key={index} keyVal={key[0]} value={key[1]} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

const DescriptionField = ({
  keyVal,
  value,
}: {
  keyVal: string;
  value: string | number;
}) => {
  return (
    <tr className="*:py-3 *:text-start border-b border-border *:px-4">
      <td className="mb-auto capitalize">{keyVal}</td>
      <td>{value}</td>
    </tr>
  );
};
