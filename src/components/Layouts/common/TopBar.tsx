import { Menu, User2 } from "lucide-react";

export default function TopBar() {
  return (
    <header className="flex py-3 px-4 bg-card-bg/70 items-center justify-between text-heading border-b border-border sticky top-0 z-10">
      {/* LEFT */}
      <div className="flex gap-3 items-center font-bold text-lg">
        <Menu className="cursor-pointer" />
        <h2>Dashboard</h2>
      </div>

      {/* RIGHT */}
      <div className="bg-muted/30 p-2 mr-4 rounded-full flex items-center justify-center">
        <User2 />
      </div>
    </header>
  );
}
