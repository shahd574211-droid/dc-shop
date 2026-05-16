import Link from "next/link";
import { ArrowUpRight, Package, Sparkles } from "lucide-react";
import {
  getHomePagePackages,
  getHomePageSingleProducts,
  productPhaseBadgeLabel,
  productPhaseBadgeLabelShort,
} from "@/data/products";
import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/sections/product-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const mobileScrollHint =
  "flex gap-4 overflow-x-auto overscroll-x-contain scroll-px-4 pb-3 pt-1 snap-x snap-mandatory touch-pan-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-sm:-mx-4 max-sm:px-4 sm:grid sm:overflow-visible sm:pb-0 sm:pt-0 sm:snap-none";

export function ProductsSection() {
  const singles = getHomePageSingleProducts(12);
  const { featured: featuredPackages, more: morePackages } =
    getHomePagePackages();
  const hasPackages =
    featuredPackages.length > 0 || morePackages.length > 0;

  return (
    <section
      id="products"
      className="border-b border-border/60 bg-background py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto min-w-0 max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div className="min-w-0 max-w-2xl space-y-2.5 sm:space-y-3">
              <p className="text-sm font-semibold tracking-wide text-brand-coffee dark:text-brand-sky/90">
                عرض المنتجات
              </p>
              <h2 className="text-pretty font-heading text-2xl font-semibold tracking-tight text-brand-navy dark:text-white sm:text-3xl lg:text-4xl">
                منتجات مختارة من كل المراحل
              </h2>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                عيّنة من أدوات المختبر والعيادة — والبكجات الجاهزة أدناه بعرض
                بارز. لكل بطاقة سعر واضح وزر واتساب يفتح المحادثة مع اسم
                المنتج.
              </p>
            </div>
            <Link
              href="/products"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 w-full shrink-0 justify-center rounded-2xl border-border/80 shadow-sm touch-manipulation sm:h-10 sm:w-auto sm:self-auto",
              )}
            >
              كل المنتجات
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>

        {singles.length === 0 ? (
          <p
            className="mt-10 rounded-2xl border border-dashed border-border/80 bg-muted/30 px-4 py-10 text-center text-sm text-muted-foreground sm:mt-12 sm:px-6 sm:py-12 sm:text-base"
            role="status"
          >
            سيتم عرض المنتجات هنا فور إضافتها إلى الكتالوج.
          </p>
        ) : (
          <div className="mt-8 sm:mt-12">
            <p className="mb-3 text-center text-xs text-muted-foreground sm:hidden">
              اسحب لعرض المزيد ←
            </p>
            <ul
              className={cn(
                mobileScrollHint,
                "list-none p-0 sm:mt-0 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4",
              )}
              aria-label="منتجات مختارة"
            >
              {singles.map((product, i) => (
                <li
                  key={product.id}
                  className="min-w-[min(82vw,19.5rem)] shrink-0 snap-start sm:min-w-0 sm:shrink"
                >
                  <Reveal delay={i * 0.04} className="h-full">
                    <ProductCard product={product} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasPackages ? (
          <div
            id="packages"
            className="relative mt-14 scroll-mt-[7.5rem] sm:mt-20 sm:scroll-mt-28"
            aria-labelledby="home-packages-heading"
          >
            <div
              className="pointer-events-none absolute inset-x-0 -top-6 bottom-0 rounded-3xl bg-gradient-to-b from-brand-navy/[0.04] via-secondary/30 to-transparent dark:from-accent/10 dark:via-brand-navy/20 sm:-top-8"
              aria-hidden
            />

            <div className="relative min-w-0">
              <Reveal>
                <div className="flex flex-col gap-5 border-b border-border/60 pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:pb-8">
                  <div className="min-w-0 max-w-2xl space-y-2.5 sm:space-y-3">
                    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-navy/15 bg-card px-3 py-1 text-xs font-semibold text-brand-navy shadow-sm dark:border-accent/25 dark:bg-card/80 dark:text-brand-sky">
                      <Package className="size-3.5 shrink-0" aria-hidden />
                      بكجات جاهزة
                    </div>
                    <h3
                      id="home-packages-heading"
                      className="text-pretty font-heading text-xl font-semibold tracking-tight text-brand-navy dark:text-white sm:text-2xl lg:text-3xl"
                    >
                      وفّر وقتك — كل ما تحتاجه في بكج واحد
                    </h3>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                      البكجات الأكثر طلباً بعرض مميز، ثم بقية الحزم حسب مرحلتك.
                      اضغط «اسأل على واتساب» واذكر اسم البكج أو خيار الاقتصادي
                      / الشامل عند الحاجة.
                    </p>
                  </div>
                  <Link
                    href="/products?phase=2"
                    className={cn(
                      buttonVariants({ variant: "secondary" }),
                      "h-12 w-full shrink-0 justify-center rounded-2xl shadow-sm touch-manipulation sm:h-10 sm:w-auto sm:self-auto",
                    )}
                  >
                    <span className="truncate">بكجات المرحلة الثانية</span>
                    <ArrowUpRight className="size-4 shrink-0" />
                  </Link>
                </div>
              </Reveal>

              {featuredPackages.length > 0 ? (
                <ul
                  className="mt-8 list-none space-y-8 p-0 sm:mt-10 lg:grid lg:grid-cols-2 lg:gap-8 lg:space-y-0"
                  aria-label="البكجات الأكثر طلباً"
                >
                  {featuredPackages.map((product, i) => (
                    <li key={product.id} className="min-w-0">
                      <Reveal delay={i * 0.06} className="h-full">
                        <div className="flex h-full min-w-0 flex-col gap-2.5 sm:gap-3">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 px-0.5 text-xs font-semibold text-brand-coffee dark:text-brand-sky/90 sm:text-sm">
                            <Sparkles
                              className="size-4 shrink-0"
                              aria-hidden
                            />
                            <span className="text-pretty sm:hidden">
                              {productPhaseBadgeLabelShort(product.phase)}
                            </span>
                            <span className="hidden text-pretty sm:inline">
                              {productPhaseBadgeLabel(product.phase)}
                            </span>
                            <span className="text-muted-foreground">
                              — الأكثر طلباً
                            </span>
                          </div>
                          <ProductCard
                            product={product}
                            variant="spotlight"
                          />
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              ) : null}

              {morePackages.length > 0 ? (
                <div className="mt-8 sm:mt-10">
                  <Reveal>
                    <p className="mb-4 text-center text-sm font-medium text-muted-foreground sm:mb-6 sm:text-start">
                      بكجات إضافية حسب المرحلة
                    </p>
                  </Reveal>
                  <ul
                    className={cn(
                      mobileScrollHint,
                      "list-none p-0 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
                    )}
                    aria-label="بكجات إضافية"
                  >
                    {morePackages.map((product, i) => (
                      <li
                        key={product.id}
                        className="min-w-[min(88vw,22rem)] shrink-0 snap-start sm:min-w-0 sm:shrink md:min-w-0"
                      >
                        <Reveal
                          delay={0.08 + i * 0.05}
                          className="h-full"
                        >
                          <ProductCard
                            product={product}
                            variant="spotlight"
                          />
                        </Reveal>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <Reveal delay={0.12}>
                <div className="mt-10 flex flex-col items-stretch gap-4 rounded-2xl border border-dashed border-brand-navy/20 bg-card/60 px-4 py-6 text-center shadow-sm dark:border-accent/25 dark:bg-card/40 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-8 sm:text-start">
                  <p className="min-w-0 text-pretty text-sm leading-relaxed text-muted-foreground sm:max-w-xl sm:text-base">
                    تريد مقارنة محتويات البكجات أو طلب تخصيص؟ افتح الكتالوج
                    الكامل أو راسلنا مباشرة — نجهّز لك القائمة حسب مرحلتك.
                  </p>
                  <Link
                    href="/products"
                    className={cn(
                      buttonVariants(),
                      "h-12 w-full shrink-0 justify-center rounded-2xl shadow-sm touch-manipulation sm:h-10 sm:w-auto",
                    )}
                  >
                    تصفّح كل البكجات
                    <ArrowUpRight className="size-4 shrink-0" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
