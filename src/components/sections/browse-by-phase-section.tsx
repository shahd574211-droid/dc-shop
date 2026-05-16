import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";
import {
  clinicPhaseDisplayTitle,
  phaseOrder,
  productsInPhase,
  type ProductPhase,
} from "@/data/products";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const phaseBlurbs: Record<ProductPhase, string> = {
  "المرحلة الأولى":
    "بداية الجلسة: تشخيص أولي وتجهيز الكرسي بسرعة وبأقل تعقيد.",
  "المرحلة الثانية":
    "الترميم والمواد اللاصقة وأدوات اليد الدقيقة وما يلزم الجلسة اليومية.",
  "المرحلة الثالثة":
    "التعقيم، الختم، والتصوير — دعم تشغيل العيادة بأمان ووضوح.",
  "المرحلة الرابعة":
    "مستهلكات وحواجز وصواني — تدفّق عمل نظيف بين المرضى.",
  "المرحلة الخامسة":
    "تجميل وابتسامة: ما يساعدك على شرح الخطة وعرض النتائج.",
};

export function BrowseByPhaseSection() {
  const clinicCount =
    productsInPhase("المرحلة الرابعة").length +
    productsInPhase("المرحلة الخامسة").length;

  return (
    <section
      id="browse-by-phase"
      className="border-b border-border/60 bg-gradient-to-b from-brand-surface/40 to-background py-12 dark:from-brand-navy/25 dark:to-background sm:py-16 lg:py-24"
      aria-labelledby="browse-by-phase-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="min-w-0 rounded-2xl border border-border/70 bg-card/80 p-4 shadow-sm ring-1 ring-black/[0.04] sm:p-8 dark:bg-card/50 dark:ring-white/10">
            <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 max-w-2xl space-y-2.5 sm:space-y-3">
                <p className="text-sm font-semibold tracking-wide text-brand-coffee dark:text-brand-sky/90">
                  دليل سريع
                </p>
                <h2
                  id="browse-by-phase-heading"
                  className="text-pretty font-heading text-2xl font-semibold tracking-tight text-brand-navy dark:text-white sm:text-3xl lg:text-4xl"
                >
                  تصفّح المنتجات حسب المرحلة
                </h2>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                  اختر الرقم أو بطاقة مرحلة العيادات؛ ستُفتح صفحة المنتجات مع
                  التصفية الجاهزة. يمكنك لاحقاً تغيير العرض من الشريط العلوي أو
                  العودة إلى «الكل».
                </p>
              </div>
              <Link
                href="/products"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-12 w-full shrink-0 justify-center rounded-2xl shadow-sm touch-manipulation sm:h-10 sm:w-auto lg:self-auto",
                )}
              >
                فتح الكتالوج كاملاً
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>

            <div
              className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              dir="rtl"
              role="list"
            >
              {phaseOrder.slice(0, 3).map((phase, index) => {
                const n = index + 1;
                const count = productsInPhase(phase).length;
                const href = `/products?phase=${n}`;
                return (
                  <div key={phase} role="listitem">
                    <Reveal delay={index * 0.04}>
                      <Link
                        href={href}
                        className="group flex h-full flex-col rounded-2xl border border-border/70 bg-background/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md dark:bg-background/40"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-navy text-lg font-bold text-white shadow-inner dark:bg-accent dark:text-accent-foreground"
                            aria-hidden
                          >
                            {n}
                          </span>
                          <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition group-hover:text-brand-navy dark:group-hover:text-brand-sky" />
                        </div>
                        <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                          {phase}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                          {phaseBlurbs[phase]}
                        </p>
                        <p className="mt-4 text-xs font-medium text-muted-foreground">
                          {count === 1
                            ? "منتج واحد في العرض"
                            : `${count} منتجات في العرض`}
                        </p>
                      </Link>
                    </Reveal>
                  </div>
                );
              })}

              <div className="sm:col-span-2 lg:col-span-3" role="listitem">
                <Reveal delay={0.14}>
                  <Link
                    href="/products?phase=clinic"
                    className="group flex flex-col gap-4 rounded-2xl border-2 border-brand-navy/25 bg-brand-navy/[0.06] p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-navy/45 hover:shadow-md dark:border-accent/30 dark:bg-accent/10 dark:hover:border-accent/50 sm:flex-row sm:items-center sm:gap-6"
                  >
                    <span
                      className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-navy text-white shadow-inner dark:bg-accent dark:text-accent-foreground"
                      aria-hidden
                    >
                      <Building2 className="size-7" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-pretty font-heading text-base font-semibold leading-snug text-foreground sm:text-lg lg:text-xl">
                        {clinicPhaseDisplayTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        مستلزمات تشغيل العيادة وحواجز الكرسي، مع خط التجميل
                        وشرح الخطة للمريض — في بطاقة تصفّح واحدة.
                      </p>
                      <p className="mt-4 text-xs font-medium text-muted-foreground">
                        {clinicCount === 1
                          ? "منتج واحد في العرض"
                          : `${clinicCount} منتجات في العرض`}
                      </p>
                    </div>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition group-hover:text-brand-navy sm:ms-auto dark:group-hover:text-brand-sky" />
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
