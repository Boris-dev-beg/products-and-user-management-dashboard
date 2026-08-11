import type { Product } from "../../../types/types";
import Header from "../../../components/Layouts/common/Header";
import PopUp_layout from "../../../components/Layouts/common/PopUp_layout";

export default function ProductDescription({
  close,
  product,
  openForm,
}: {
  openForm: (id: number) => void;
  product: Product;
  close: () => void;
}) {
  console.log("Product (ProductDescription):", product);
  return (
    <PopUp_layout>
      <>
        <Header title="Product Details" close={close} />
        <div className="flex gap-4 py-4 h-full w-full">
          <ImageZone image={product.images} />
          <DescriptionZone product={product} />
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
