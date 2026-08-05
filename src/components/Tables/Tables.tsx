import { ChevronRight, Eye, Pen, Trash2 } from "lucide-react";
import type { Product, User } from "../../types/types";
import Products_loading from "../Loading/products.loading";
import Products_errors from "../Errors/products.errors";
import type { ErrorType } from "../Errors/types/error.type";
// ! PRODUCTS TABLE
export function ProductTable({
  header,
  body,
  loading,
  error,
  Open,
}: {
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
            <Products_errors error={error} />
          </tr>
        ) : loading ? (
          <Products_loading />
        ) : (
          <Body body={body} Open={Open} />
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
}: {
  body: Product[];
  Open: (id: number) => void;
}) => {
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
              <Pen className="btn-outline text-primary" />
              <Trash2 className="btn-outline hover:text-danger-hover text-danger" />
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
}: {
  Users: User[];
  error: ErrorType;
  loading: boolean;
}) {
  console.log("Users:", Users)
  return (
    <table>
      <tbody>
        {error ? (
          <tr>
            <Products_errors error={error} />
          </tr>
        ) : loading ? (
          <Products_loading />
        ) : (
          <BodyUser users={Users} />
        )}
      </tbody>
    </table>
  );
}

const BodyUser = ({ users }: { users: User[] }) => {
  return (
    <>
      {users.map((user, index) => (
        <TableRow user={user} key={index} />
      ))}
    </>
  );
};
const TableRow = ({ user }: { user: User }) => {
  return (
    <tr className="table-row_ *:py-4">
      <td className="table-td">
        <div className="flex items-center gap-4 w-full">
          <span className="rounded-full overflow-hidden size-18 border">
            <img
              src={user.image}
              alt={user.firstName}
              className="object-cover size-full"
            />
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-lg text-heading">
              {user.firstName} {user.lastName}
            </h2>
            <p>{user.email}</p>
            <p>{user.address.country}</p>
          </div>
        </div>
      </td>
      <td className="table-td">
        <div className="flex flex-col gap-1 justify-center my-auto">
          <h2>{user.phone}</h2>
          <p>{user.company.name}</p>
        </div>
      </td>
      <td className="table-td">
        <span className="flex items-center justify-center hover:bg-muted/20 rounded-btn p-1 active:scale-95 w-fit">
          <ChevronRight />
        </span>
      </td>
    </tr>
  );
};
