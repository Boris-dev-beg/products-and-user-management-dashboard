import { X } from "lucide-react";

export default function Header({
  close,
  title,
}: {
  title: string;
  close: () => void;
}) {
  return (
    <div className="flex items-center w-full py-2 relative">
      <h1 className="font-semibold text-2xl mr-auto text-heading">{title}</h1>
      <button
        onClick={close}
        className="absolute right-0 -top-4 hover:bg-muted/20 text-heading rounded-md p-2"
      >
        <X />
      </button>
    </div>
  );
}
