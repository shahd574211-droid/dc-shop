import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="font-heading text-2xl font-semibold text-foreground">
        الصفحة غير موجودة
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        الرابط غير صحيح أو أُزيلت الصفحة. ارجع إلى الصفحة الرئيسية أو تصفّح
        المنتجات.
      </p>
      <Link href="/" className={cn(buttonVariants(), "rounded-xl")}>
        الصفحة الرئيسية
      </Link>
    </main>
  );
}
