import { Users } from "../../Data/Mock_dashboard_data";
import { SearchInput } from "../common/Inputs";
import { TabFooter } from "../common/TabFooter";
import { UserTable } from "./Tables";

export default function UsersTable() {
  return (
    <div className="flex flex-col gap-4 p-4 rounded-card bg-card-bg">
      <div className="flex flex-col gap-4">
        <h2 className="font-semibold text-xl">Users</h2>
        <form action="#" className="w-full flex">
          <SearchInput />
        </form>
      </div>
      <UserTable Users={Users} />
      <TabFooter />
    </div>
  );
}
