import { Eye, Pen, Trash2 } from "lucide-react";
import type { Product } from "../../types/types";

export default function Table({
  header,
  body,
}: {
  header: string[];
  body: Product[];
}) {
  return (
    <table className="border-collapse">
      <Header header={header} />
      <Body body={body} />
    </table>
  );
}

const Header = ({ header }: { header: string[] }) => {
  return (
    <thead className="table-row_ bg-subtle-bg font-semibold">
      {header.map((val, index) => (
        <th key={index} className="table-td text-base text-heading">{val}</th>
      ))}
    </thead>
  );
};

const Body = ({ body }: { body: Product[] }) => {
  return (
    <tbody>
      {body.map((prod, index) => (
        <tr key={index} className="table-row_ ">
          <td className="table-td">
            <img src={prod.image} alt={prod.name} className="table-image" />
          </td>
          <td className="table-td">{prod.name}</td>
          <td className="table-td">{prod.category}</td>
          <td className="table-td">{prod.prix}</td>
          <td className="table-td">{prod.quantity}</td>
          <td className="table-td">{prod.brand}</td>
          <td className="table-td">
            <span className="flex gap-2 w-full items-center justify-between *:size-8 *:p-1 *:active:scale-95 *:shadow-none">
              <Eye className="btn-outline text-primary" />
              <Pen className="btn-outline text-primary" />
              <Trash2 className="btn-outline hover:bg-danger-hover bg-danger text-white" />
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  );
};
