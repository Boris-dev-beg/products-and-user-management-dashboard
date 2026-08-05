import usePagination from "../../hooks/usePagination";
import useUsers from "../../hooks/useUsers";
import { TabFooter } from "../common/TabFooter";
import { UserTable } from "./Tables";

export default function UsersTable() {
  // ! States
  const { users, loading, error } = useUsers();
  const {
    productsToShow,
    actualPage,
    numberOfPages,
    GotoNextPage,
    GoToPreviousPage,
    setActualPage,
  } = usePagination(users, 5);

  // ! Render
  return (
    <div className="flex flex-col gap-4 p-4 rounded-card bg-card-bg">
      <div className="flex flex-col gap-4">
        <h2 className="font-semibold text-xl">Users</h2>
        <form action="#" className="w-full flex">
          {/* <SearchInput /> */}
        </form>
      </div>
      <UserTable Users={productsToShow} error={error} loading={loading} />
      <TabFooter
        ChangePage={(nbre: number) => setActualPage(nbre)}
        actualPage={actualPage}
        numberOfPages={numberOfPages}
        Next={GotoNextPage}
        Prev={GoToPreviousPage}
      />
    </div>
  );
}
