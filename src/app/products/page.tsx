import type { Metadata } from "next";
import { Suspense } from "react";
import { Reveal } from "@/components/motion/reveal";
import { CatalogSkeleton } from "@/components/products/catalog-skeleton";
import { ProductCatalogLoader } from "@/components/products/product-catalog-loader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "المنتجات",
  description:
    "تصفّح منتجات دنتستري كافيه شوب: شريط الكل والمراحل الثلاث الأولى، ثم مرحلة العيادات (المرحلة الرابعة والمرحلة الخامسة) كفئة واحدة.",
  openGraph: {
    title: `المنتجات | ${siteConfig.name}`,
    description: siteConfig.description,
  },
};

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ phase?: string | string[] | undefined }>;
}) {
  return (
    <main className="flex-1">
      <section className="border-b border-border/60 bg-gradient-to-b from-background to-brand-surface/30 py-14 dark:to-brand-navy/25 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-brand-coffee dark:text-brand-sky/90">
              الكتالوج
            </p>
            <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-brand-navy dark:text-white">
              عرض المنتجات
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              استخدم الشريط العلوي: «الكل» لعرض كل المراحل، أو اختر إحدى المراحل
              الثلاث الأولى، أو «مرحلة العيادات (المرحلة الرابعة والمرحلة
              الخامسة)» لفتح الرابعة والخامسة معاً في عرض واحد. واتساب على كل
              بطاقة ليصلنا اسم المنتج مسبقاً.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<CatalogSkeleton />}>
            <ProductCatalogLoader searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
