"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch@1.1.3";

import { cn } from "./utils";

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        // Light theme toggle states
        "peer inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        "data-[state=unchecked]:bg-switch-background data-[state=unchecked]:border data-[state=unchecked]:border-muted-foreground",
        "data-[state=checked]:bg-accent data-[state=checked]:border data-[state=checked]:border-accent",
        "focus-visible:ring-accent/50",
        // Dark theme toggle states  
        "dark:data-[state=unchecked]:bg-card dark:data-[state=unchecked]:border-muted-foreground",
        "dark:data-[state=checked]:bg-primary dark:data-[state=checked]:border-primary",
        "dark:focus-visible:ring-primary/50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0",
          // Light theme knob colors
          "data-[state=unchecked]:bg-muted-foreground data-[state=checked]:bg-white",
          // Dark theme knob colors
          "dark:data-[state=unchecked]:bg-muted-foreground dark:data-[state=checked]:bg-primary-foreground",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
