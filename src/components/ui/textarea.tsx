import * as React from "react";

import { cn } from "@/utils/cn";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
          "flex min-h-[120px] w-full min-w-0 rounded-none border border-ink/25 bg-transparent px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ink focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-[140px] sm:text-sm",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
