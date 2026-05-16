import type { Metadata } from "next";
import type { SVGProps } from "react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/site-config";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "تواصل",
  description: `تواصل مع ${siteConfig.name} عبر واتساب وإنستغرام وتيك توك.`,
  openGraph: {
    title: `تواصل | ${siteConfig.name}`,
    description: siteConfig.description,
  },
};

function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const channels = [
  {
    name: "واتساب",
    detail: "القناة الأساسية للعروض والدعم",
    href: siteConfig.whatsappUrl,
    action: "افتح واتساب",
    icon: (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path
          fill="currentColor"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.123 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
        />
      </svg>
    ),
  },
  {
    name: "إنستغرام",
    detail: "حالات، وصولات، وكواليس",
    href: siteConfig.instagramUrl,
    action: "تابعنا على إنستغرام",
    icon: <InstagramIcon className="size-6" aria-hidden />,
  },
  {
    name: "تيك توك",
    detail: "عروض قصيرة وإبراز للمنتجات",
    href: siteConfig.tiktokUrl,
    action: "شاهد على تيك توك",
    icon: <TikTokIcon className="size-6" />,
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1">
      <section className="border-b border-border/60 bg-gradient-to-b from-background to-brand-surface/30 py-14 dark:to-brand-navy/25 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-brand-navy dark:text-white">
              تواصل
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              نبقي التواصل بسيطاً: راسلنا على واتساب للأعمال، وتابعنا على
              المنصات للإلهام والتعليم.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm dark:bg-card/80">
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-brand-navy dark:text-brand-sky">
                    {c.icon}
                  </div>
                  <h2 className="mt-4 font-heading text-lg font-semibold text-foreground">
                    {c.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {c.detail}
                  </p>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants(),
                      "mt-6 w-full rounded-xl bg-accent text-accent-foreground hover:bg-accent/90",
                    )}
                  >
                    {c.action}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
