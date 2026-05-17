import { LoaderIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export default function Spinner({ className, ...props }) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("size-6 animate-spin", className)}
      {...props}
    />
  );
}
