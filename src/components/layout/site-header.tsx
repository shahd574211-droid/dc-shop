"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل" },
];

function NavLinks({
  className,
  linkClassName,
  onNavigate,
}: {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <ul
      className={cn("flex list-none flex-row items-center p-0", className)}
      dir="rtl"
    >
      {nav.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);
        return (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "block whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors sm:px-4",
                active
                  ? "bg-secondary text-secondary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
                linkClassName,
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SiteHeader() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="relative mx-auto flex h-[3.75rem] max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="relative z-10 flex shrink-0 items-center rounded-xl outline-none ring-offset-background transition-opacity hover:opacity-95 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo size="header" />
        </Link>

        <nav
          className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 md:block"
          aria-label="التنقل الرئيسي"
        >
          <div className="pointer-events-auto flex justify-center px-12">
            <NavLinks className="gap-2 sm:gap-3 rounded-2xl border border-border/50 bg-background/95 p-1 shadow-sm backdrop-blur-md dark:bg-card/90" />
          </div>
        </nav>

        <div className="relative z-10 flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "sm" }),
              "rounded-xl bg-accent px-4 text-accent-foreground shadow-sm hover:bg-accent/90 sm:inline-flex",
            )}
          >
            واتساب
          </a>

          <Sheet open={open} onOpenChange={(next) => setOpen(next)}>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "rounded-xl md:hidden",
              )}
              aria-label="فتح القائمة"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="left" className="gap-0">
              <SheetHeader className="border-b border-border/60 text-start">
                <SheetTitle className="sr-only">قائمة التنقل</SheetTitle>
                <Logo className="px-0" size="md" />
              </SheetHeader>
              <div className="flex flex-col gap-1 p-4">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants(),
                    "mt-3 rounded-xl bg-accent text-accent-foreground",
                  )}
                >
                  تحدث على واتساب
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <nav
        className="border-t border-border/50 md:hidden"
        aria-label="التنقل السريع"
      >
        <div className="mx-auto max-w-6xl overflow-x-auto px-4 py-2.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <NavLinks className="min-w-min justify-end gap-3 pe-1" />
        </div>
      </nav>
    </header>
  );
}
