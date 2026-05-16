import {
  BadgeCheck,
  Headphones,
  Package,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const features = [
  {
    title: "منتجات أصلية",
    description: "خطوط أصيلة من شركات معروفة — بلا بدائل مجهولة المصدر.",
    icon: BadgeCheck,
  },
  {
    title: "جودة عالية",
    description: "مواد وأجهزة تُختار لتحمّل العمل اليومي في العيادة.",
    icon: Sparkles,
  },
  {
    title: "أسعار تنافسية",
    description: "عروض واضحة تناسب حجم عمل عيادتك.",
    icon: TrendingUp,
  },
  {
    title: "توفر مستمر",
    description: "تجديد للأصناف الأساسية حتى لا تنقطع مستلزماتك.",
    icon: Package,
  },
  {
    title: "دعم واتساب سريع",
    description: "فريق بشري يجيب عن المقاسات والألوان والتوافق.",
    icon: Headphones,
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-b border-border/60 bg-brand-surface/50 py-16 dark:bg-brand-navy/30 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-brand-coffee dark:text-brand-sky/90">
              لماذا نحن
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-brand-navy dark:text-white sm:text-4xl">
              لأطباء يقدّرون الوضوح والسرعة
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              نجمع بين التوريد الطبي الجاد وراحة التواصل الفوري — بلا فوضى
              متاجر إلكترونية، فقط دعم مركّز.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.04}>
              <div className="group h-full rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-card/80">
                <div className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-brand-navy shadow-inner dark:text-brand-sky">
                  <f.icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
