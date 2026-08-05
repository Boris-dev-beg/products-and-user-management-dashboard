import { Box, Home, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import { ProductLinks, UserLinks } from "../../../Data/Mock_dashboard_data";
import { Link } from "../../common/Link";

export default function SideBar() {
  return (
    <div className="flex flex-col w-70 bg-sidebar-bg px-3 min-h-full sticky top-0">
      <div className="flex flex-col gap-6">
        {/* Logo */}
        <div className="flex items-center p-4 my-2 justify-center gap-3 text-white font-bold text-lg">
          <span className="bg-primary p-2 rounded-card">
            <Box className="size-6" />
          </span>
          <h2>Admin Panel</h2>
        </div>
        {/* Active Link */}
        <NavLink to="/" className="active-link">
          <Home />
          <h2>Dashboard</h2>
        </NavLink>

        {/* Products Link */}
        <div className="flex flex-col gap-4 px-2 text-sidebar-text">
          <h2 className="text-sm">Prodducts</h2>
          <div className="flex flex-col gap-3">
            {ProductLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="link"
                icon={link.icon}
                text={link.text}
              />
            ))}
          </div>
        </div>

        {/* Users Link */}
        <div className="flex flex-col gap-4 px-2 text-sidebar-text">
          <h2 className="text-sm">Users</h2>
          <div className="flex flex-col gap-3">
            {UserLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="link"
                icon={link.icon}
                text={link.text}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="my-20">
        <Link
          text="Log Out"
          icon={LogOut}
          href="/"
          className="link hover:bg-danger-hover bg-danger text-white text-center"
        />
      </div>
    </div>
  );
}
