import { X } from "lucide-react";
import type { Product } from "../../../types/types";

export default function ProductDescription({
  close,
  product,
}: {
  product: Product;
  close: () => void;
}) {
  console.log("Product: ", product);
  return (
    <section className="w-screen h-screen fixed flex items-center justify-center bg-heading/50 inset-0 z-50">
      <div className="w-3/4 h-[95vh] rounded-card bg-card-bg flex flex-col p-6">
        <Header close={close} />
        <div className="flex gap-4 py-4 h-full w-full">
          <ImageZone image={product.images} />
          <DescriptionZone product={product} />
        </div>
        <div className="flex w-full border-t border-border pt-2">
          <button className="btn-outline ml-auto">Modify</button>
        </div>
      </div>
    </section>
  );
}

const Header = ({ close }: { close: () => void }) => {
  return (
    <div className="flex items-center w-full py-2 relative">
      <h1 className="font-semibold text-2xl mr-auto">Product details</h1>
      <button
        onClick={close}
        className="absolute right-0 -top-4 hover:bg-muted/20 text-heading rounded-md p-2"
      >
        <X />
      </button>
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

const DescriptionZone = ({ product }: { product: Product }) => {
  const Prod = {
    brand: product.brand,
    price: product.price,
    stock: product.stock,
    warrantyInformation: product.warrantyInformation,
    Description: product.description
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
