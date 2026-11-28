"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";

import { isActivePath } from "@/lib/links";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  onNavigate?: () => void;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href">;

export function NavLink({
  href,
  className,
  onNavigate,
  children,
  ...props
}: NavLinkProps) {
  const pathname = usePathname() ?? "/";
  const active = isActivePath(pathname, href);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors outline-none",
        "hover:bg-muted hover:text-foreground",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active ? "bg-muted text-foreground" : "text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
