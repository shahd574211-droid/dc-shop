"use client";

import * as React from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  catalogFilterChips,
  catalogFilterFromPhaseQuery,
  catalogPhaseThird,
  clinicCatalogPhase4Items,
  clinicCatalogPhase5Items,
  clinicPhaseDisplayTitle,
  phaseOrder,
  phaseQueryValue,
  products,
  productsInPhase,
  spotlightClinicPackage,
  spotlightProductForPhase,
  type CatalogFilter,
  type Product,
  type ProductPhase,
} from "@/data/products";
import { ProductCard } from "@/components/sections/product-card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

function ProductGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
}

function PhaseHeading({
  id,
  title,
  subtitle,
  className,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1", className)}>
      <h2
        id={id}
        className="font-heading text-2xl font-semibold tracking-tight text-brand-navy dark:text-white sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function PhaseSection({
  phaseId,
  phase,
  title,
  subtitle,
  items,
}: {
  phaseId: string;
  phase: ProductPhase;
  title: string;
  subtitle?: string;
  items: Product[];
}) {
  const spotlight = spotlightProductForPhase(phase);
  const showSpotlight =
    spotlight != null && items.some((p) => p.id === spotlight.id);
  const rest = showSpotlight
    ? items.filter((p) => p.id !== spotlight!.id)
    : items;

  return (
    <section
      id={phaseId}
      className="scroll-mt-36"
      aria-labelledby={`${phaseId}-heading`}
    >
      <PhaseHeading
        id={`${phaseId}-heading`}
        title={title}
        subtitle={subtitle}
      />
      <ProductGrid className="mt-6">
        {rest.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </ProductGrid>
      {showSpotlight ? (
        <div
          id={`${phaseId}-spotlight`}
          className="mt-8 scroll-mt-36"
          aria-label="بكج المرحلة الثانية"
        >
          <div className="mx-auto max-w-3xl">
            <ProductCard product={spotlight} variant="spotlight" />
          </div>
        </div>
      ) : null}
    </section>
  );
}

export function ProductCatalog({
  initialFilter = "الكل",
}: {
  initialFilter?: CatalogFilter;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [filter, setFilter] = React.useState<CatalogFilter>(initialFilter);

  React.useEffect(() => {
    setFilter(catalogFilterFromPhaseQuery(searchParams.get("phase")));
  }, [searchParams]);

  const applyFilter = React.useCallback(
    (key: CatalogFilter) => {
      setFilter(key);
      const q = phaseQueryValue(key);
      const url = q ? `${pathname}?phase=${q}` : pathname;
      router.replace(url, { scroll: false });
    },
    [pathname, router],
  );

  const p1 = productsInPhase("المرحلة الأولى");
  const p2 = productsInPhase("المرحلة الثانية");
  const p3 = productsInPhase(catalogPhaseThird);
  const clinicSpotlight = spotlightClinicPackage();
  const clinicItems4 = clinicCatalogPhase4Items();
  const clinicItems5 = clinicCatalogPhase5Items();
  const clinicCatalogGridItems = [...clinicItems4, ...clinicItems5];

  const catalogEmpty = products.length === 0;

  const showAll = filter === "الكل";
  const showClinicOnly = filter === "مرحلة العيادات";
  const singlePhase: ProductPhase | null =
    filter !== "الكل" && filter !== "مرحلة العيادات"
      ? (filter as ProductPhase)
      : null;

  return (
    <div>
      <div className="sticky top-[calc(3.75rem+1px)] z-30 border-b border-border/60 bg-background/95 py-3 backdrop-blur-md sm:top-[calc(4rem+1px)]">
        <div className="mx-auto max-w-6xl">
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            تصفّح حسب المرحلة
          </p>
          <div
            className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            dir="rtl"
          >
            {catalogFilterChips.map(({ key, label }) => {
              const active = filter === key;
              const isClinicChip = key === "مرحلة العيادات";
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => applyFilter(key)}
                  className={cn(
                    "shrink-0 rounded-xl border px-3.5 py-2 text-sm font-medium transition sm:px-4",
                    isClinicChip &&
                      "max-w-[min(100%,20rem)] whitespace-normal text-start leading-snug sm:max-w-[22rem]",
                    active
                      ? "border-brand-navy bg-brand-navy text-white dark:border-accent dark:bg-accent dark:text-accent-foreground"
                      : "border-border/80 bg-card text-muted-foreground hover:border-accent/50 hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {catalogEmpty ? (
        <div
          className="mt-12 rounded-2xl border border-dashed border-border/80 bg-muted/30 px-6 py-16 text-center sm:py-20"
          role="status"
        >
          <p className="text-base text-muted-foreground">
            لا توجد منتجات في الكتالوج بعد. عند جاهزية القائمة ستظهر هنا ضمن
            نفس بطاقات المراحل.
          </p>
        </div>
      ) : (
      <div className="mt-10 space-y-16 sm:space-y-20">
        {showAll ? (
          <>
            <PhaseSection
              phaseId="catalog-phase-1"
              phase="المرحلة الأولى"
              title="المرحلة الأولى"
              subtitle="بداية التجهيز والتشخيص السريع — اضغط البطاقة للاستفسار عبر واتساب."
              items={p1}
            />

            <Separator className="opacity-60" />

            <PhaseSection
              phaseId="catalog-phase-2"
              phase="المرحلة الثانية"
              title="المرحلة الثانية"
              subtitle="منتجات هذه المرحلة — اضغط البطاقة للاستفسار عبر واتساب."
              items={p2}
            />

            <Separator className="opacity-60" />

            <PhaseSection
              phaseId="catalog-phase-3"
              phase="المرحلة الثالثة"
              title="المرحلة الثالثة"
              subtitle="عرض منسّق لعناصر هذه المرحلة مع نفس تجربة التواصل على واتساب."
              items={p3}
            />

            <Separator className="opacity-60" />

            <section
              id="catalog-clinic"
              className="scroll-mt-36 rounded-2xl border border-border/70 bg-card/50 p-6 shadow-sm ring-1 ring-black/[0.04] sm:p-8 dark:bg-card/40 dark:ring-white/10"
              aria-labelledby="clinic-phase-heading"
            >
              <PhaseHeading
                id="clinic-phase-heading"
                title={clinicPhaseDisplayTitle}
                subtitle="عرض واحد يضم المستهلكات وتشغيل الكرسي مع خط التجميل — اضغط البطاقة للاستفسار عبر واتساب."
              />

              <div className="mt-10 space-y-10">
                <div id="catalog-clinic-products" className="scroll-mt-36">
                  <ProductGrid>
                    {clinicCatalogGridItems.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </ProductGrid>
                </div>
                {clinicSpotlight ? (
                  <div
                    id="catalog-clinic-spotlight"
                    className="scroll-mt-36"
                    aria-label="بكج مرحلة العيادات"
                  >
                    <div className="mx-auto max-w-3xl pt-2">
                      <ProductCard
                        product={clinicSpotlight}
                        variant="spotlight"
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            </section>
          </>
        ) : showClinicOnly ? (
          <section
            className="rounded-2xl border border-border/70 bg-card/50 p-6 shadow-sm ring-1 ring-black/[0.04] sm:p-8 dark:bg-card/40 dark:ring-white/10"
            aria-labelledby="clinic-only-heading"
          >
            <PhaseHeading
              id="clinic-only-heading"
              title={clinicPhaseDisplayTitle}
              subtitle="عرض منسّق للمرحلتين معاً — اضغط البطاقة للاستفسار عبر واتساب."
            />
            <div className="mt-10 space-y-10">
              <ProductGrid>
                {clinicCatalogGridItems.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </ProductGrid>
              {clinicSpotlight ? (
                <div
                  className="scroll-mt-36"
                  aria-label="بكج مرحلة العيادات"
                >
                  <div className="mx-auto max-w-3xl pt-2">
                    <ProductCard
                      product={clinicSpotlight}
                      variant="spotlight"
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        ) : singlePhase ? (
          <PhaseSection
            phaseId={`catalog-only-phase-${phaseOrder.indexOf(singlePhase) + 1}`}
            phase={singlePhase}
            title={singlePhase}
            subtitle="عرض منتجات هذه المرحلة فقط — للعودة لكل المراحل اختر «الكل»."
            items={productsInPhase(singlePhase)}
          />
        ) : null}
      </div>
      )}
    </div>
  );
}
