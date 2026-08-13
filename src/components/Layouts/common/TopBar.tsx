import { Menu, Moon, Sun, User2 } from "lucide-react";
import { useContext } from "react";
import { ThemeProvider } from "../../../context/ThemeContext";

export default function TopBar({ onClick }: { onClick: () => void }) {
  // ! States
  const { isDark, setIsDark } = useContext(ThemeProvider);
  return (
    <header className="flex py-3 px-4 bg-card-bg  items-center justify-between text-heading border-b border-border sticky top-0 z-20">
      {/* LEFT */}
      <div className="flex gap-3 items-center font-bold text-lg">
        <Menu onClick={onClick} className="cursor-pointer" />
        <h2>Dashboard</h2>
      </div>

      {/* RIGHT */}
      <div className="flex gap-2 items-center ">
        <button
          className="bg-muted/30 p-2 mr-4 rounded-full flex items-center justify-center"
          onClick={setIsDark}
        >
          {isDark ? <Sun /> : <Moon />}
        </button>
        <div className="bg-muted/30 p-2 mr-4 rounded-full flex items-center justify-center">
          <User2 />
        </div>
      </div>
    </header>
  );
}
