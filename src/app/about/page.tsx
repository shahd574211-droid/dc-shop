import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "DC Shop — أدوات ومستلزمات طب الأسنان بجودة عالية وأسعار مدروسة وتجربة شراء سهلة وموثوقة.",
  openGraph: {
    title: `من نحن | ${siteConfig.name}`,
    description:
      "وجهتكم المتخصصة لتوفير أدوات ومستلزمات طب الأسنان بجودة عالية وأسعار مدروسة.",
  },
};

const focusItems = [
  "توفير منتجات موثوقة وعملية",
  "متابعة أحدث الأدوات والمستلزمات",
  "خدمة سريعة ودعم مستمر",
  "تجربة شراء واضحة ومريحة",
] as const;

export default function AboutPage() {
  return (
    <main className="flex-1">
      <section className="border-b border-border/60 bg-gradient-to-b from-background via-background to-brand-surface/35 py-14 dark:to-brand-navy/20 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-xl ring-1 ring-black/[0.04] dark:bg-card/85 dark:ring-white/10">
            <div className="grid gap-0 lg:grid-cols-2 lg:items-stretch lg:divide-x lg:divide-border/70 dark:lg:divide-white/10">
              <Reveal>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 xl:p-12">
                  <p className="text-sm font-semibold tracking-wide text-brand-coffee dark:text-brand-sky/90">
                    من نحن
                  </p>
                  <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-brand-navy dark:text-white sm:text-[2.5rem]">
                    DC Shop
                  </h1>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                    <p className="text-lg font-medium text-pretty text-foreground">
                      وجهتكم المتخصصة لتوفير أدوات ومستلزمات طب الأسنان بجودة
                      عالية، وأسعار مدروسة، وتجربة شراء سهلة وموثوقة.
                    </p>
                    <p className="text-pretty">
                      نحن نؤمن أن التفاصيل الصغيرة تصنع فرقًا كبيرًا داخل أي
                      عيادة أو بيئة عمل طبية، لذلك نحرص على اختيار منتجات
                      عملية، حديثة، وتلبي احتياجات أطباء وطلبة طب الأسنان
                      باحترافية.
                    </p>
                    <h2 className="pt-1 font-heading text-xl font-semibold text-brand-navy dark:text-white">
                      في DC Shop نركز على:
                    </h2>
                    <ul
                      className="list-none space-y-2.5 pe-1 text-foreground"
                      role="list"
                    >
                      {focusItems.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-pretty">
                      هدفنا ليس مجرد البيع، بل بناء ثقة طويلة المدى مع كل عميل
                      يبحث عن الجودة والاعتمادية.
                    </p>
                    <p className="text-pretty text-foreground">
                      ابدأ رحلتك معنا اليوم، واكتشف منتجات تساعدك تشتغل بثقة
                      واحتراف. ✨
                    </p>
                    <p className="pt-1">
                      <Link
                        href={siteConfig.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-medium text-accent underline-offset-4 transition hover:text-accent/90 hover:underline"
                      >
                        📩 تواصل معنا الآن واطلب احتياجك بسهولة
                      </Link>
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.06}>
                <div className="relative flex min-h-[260px] w-full border-t border-border/70 sm:min-h-[300px] lg:min-h-full lg:border-t-0">
                  <Image
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1100&q=85"
                    alt="طبيب أسنان يراجع الأدوات"
                    fill
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 50vw"
                    loading="lazy"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent dark:from-black/45"
                    aria-hidden
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
