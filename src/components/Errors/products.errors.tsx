import { AlertTriangle } from "lucide-react";
import type { ErrorType } from "./types/error.type";

export default function Products_errors({ error }: { error: ErrorType }) {
  return (
   <td colSpan={7} className="py-15">
     <div className="flex flex-col gap-2 items-center justify-center w-full text-danger font-semibold">
      <span className="flex items-center">
        <AlertTriangle className="size-20" />
      </span>
      <p className="">An unexpected error occured</p>
      <span className="flex flex-col gap-0.5 items-center text-sm">
        <p>{error.name}</p>
        <p>{error.message.split(":")[0]}</p>
      </span>
    </div>
   </td>
  );
}
