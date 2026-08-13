import { ChevronRight, Eye, Pen, Trash2 } from "lucide-react";
import type { Product, User } from "../../types/types";
import Products_loading from "../Loading/products.loading";
import Errors from "../Errors/errors";
import type { ErrorType } from "../Errors/types/error.type";
import User_loading from "../Loading/user.loading";
import { toast } from "react-toastify";

// ! PRODUCTS TABLE
export function ProductTable({
  header,
  body,
  loading,
  error,
  Open,
  OpenForm,
  deleteProduct,
}: {
  deleteProduct: (id: number) => void;
  OpenForm: (id: number) => void;
  error: ErrorType;
  loading: boolean;
  header: string[];
  body: Product[];
  Open: (id: number) => void;
}) {
  return (
    <table className="border-collapse">
      <thead>
        <Header header={header} />
      </thead>
      <tbody>
        {error ? (
          <tr>
            <Errors error={error} />
          </tr>
        ) : loading ? (
          <Products_loading />
        ) : (
          <Body
            deleteProduct={deleteProduct}
            body={body}
            Open={Open}
            OpenForm={OpenForm}
          />
        )}
      </tbody>
    </table>
  );
}

const Header = ({ header }: { header: string[] }) => {
  return (
    <tr className="table-row_ bg-subtle-bg font-semibold">
      {header.map((val, index) => (
        <th key={index} className="table-td text-base text-heading">
          {val}
        </th>
      ))}
    </tr>
  );
};

const Body = ({
  body,
  Open,
  OpenForm,
  deleteProduct,
}: {
  deleteProduct: (id: number) => void;
  OpenForm: (id: number) => void;
  body: Product[];
  Open: (id: number) => void;
}) => {
  // ! States
  const handleDelete = (id: number) => {
    const isConfirm = confirm(`Voulez-vous supprimer le produits d'ID: ${id}`);
    if (isConfirm) {
      deleteProduct(id);
      toast.success("Product has been successfully deleted !", {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: true,
      });
    }
  };
  // ! Render
  return (
    <>
      {body.map((prod, index) => (
        <tr key={index} className="table-row_ ">
          <td className="table-td">
            <img
              src={prod.images}
              onError={(e) => {
                e.currentTarget.src = "/default_image.png";
              }}
              alt={prod.title}
              className="table-image"
            />
          </td>
          <td className="table-td">{prod.title}</td>
          <td className="table-td">{prod.category}</td>
          <td className="table-td">{prod.price}</td>
          <td className="table-td">{prod.stock}</td>
          <td className="table-td">{prod.brand}</td>
          <td className="table-td">
            <span className="flex gap-2 w-full items-center justify-between *:size-8 *:p-1 *:active:scale-95 *:shadow-none">
              <Eye
                className="btn-outline text-primary"
                onClick={() => Open(prod.id)}
              />
              <Pen
                onClick={() => OpenForm(prod.id)}
                className="btn-outline text-primary"
              />
              <Trash2
                onClick={() => handleDelete(prod.id)}
                className="btn-outline hover:text-danger-hover text-danger"
              />
            </span>
          </td>
        </tr>
      ))}
    </>
  );
};

// ! USERs TABLE
export function UserTable({
  Users,
  error,
  loading,
  ShowInfos,
}: {
  ShowInfos: (id: number) => void;
  Users: User[];
  error: ErrorType;
  loading: boolean;
}) {
  return (
    <table>
      <tbody>
        {error ? (
          <tr>
            <Errors error={error} />
          </tr>
        ) : loading ? (
          <User_loading />
        ) : (
          <BodyUser users={Users} ShowInfos={ShowInfos} />
        )}
      </tbody>
    </table>
  );
}

const BodyUser = ({
  users,
  ShowInfos,
}: {
  ShowInfos: (id: number) => void;
  users: User[];
}) => {
  return (
    <>
      {users.map((user, index) => (
        <tr className="table-row_ *:py-4" key={index}>
          <td className="table-td">
            <div className="flex items-center gap-4 w-full">
              <span className="rounded-full overflow-hidden size-18 border">
                <img
                  src={user.image}
                  alt={user.firstName}
                  className="object-cover size-full"
                />
              </span>
              <div className="flex flex-col gap-1 items-start">
                <h2 className="font-semibold text-lg text-heading">
                  {user.firstName} {user.lastName}
                </h2>
                <p>{user.email}</p>
                <p>{user.address.country}</p>
              </div>
            </div>
          </td>
          <td className="table-td">
            <div className="flex flex-col gap-1 items-start justify-center my-auto">
              <h2>{user.phone}</h2>
              <p>{user.company.name}</p>
            </div>
          </td>
          <td className="table-td">
            <button
              onClick={() => ShowInfos(user.id)}
              className="flex items-center justify-center hover:bg-muted/20 rounded-btn p-1 active:scale-95 w-fit"
            >
              <ChevronRight />
            </button>
          </td>
        </tr>
      ))}
    </>
  );
};
