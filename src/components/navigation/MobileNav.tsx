"use client";

import { MenuIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { primaryNavigation } from "@/data/navigation";
import { PROFILE } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { NavLink } from "./NavLink";

type MobileNavProps = {
  className?: string;
};

export function MobileNav({ className }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("lg:hidden", className)}>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              aria-label="Open navigation menu"
            />
          }
        >
          <MenuIcon />
        </SheetTrigger>
        <SheetContent
          side="right"
          className="border-border/60 bg-background/95 backdrop-blur-md"
        >
          <SheetHeader>
            <SheetTitle>{PROFILE.shortName}</SheetTitle>
            <SheetDescription>
              Navigate the portfolio sections.
            </SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile primary" className="flex flex-col gap-1 px-2 pb-6">
            {primaryNavigation.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                onNavigate={() => setOpen(false)}
                className="px-3 py-2.5 text-base"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
