"use client";

import type { SVGProps } from "react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/motion/reveal";

function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const social = [
  {
    label: "واتساب",
    href: siteConfig.whatsappUrl,
    icon: (
      <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
        <path
          fill="currentColor"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.123 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
        />
      </svg>
    ),
  },
  {
    label: "إنستغرام",
    href: siteConfig.instagramUrl,
    icon: <InstagramIcon className="size-7" aria-hidden />,
  },
  {
    label: "تيك توك",
    href: siteConfig.tiktokUrl,
    icon: <TikTokIcon className="size-7" />,
  },
];

export function ConnectSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-brand-coffee dark:text-brand-sky/90">
              ابقَ على تواصل
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-brand-navy dark:text-white sm:text-4xl">
              واتساب أولاً. ووسائل التواصل للإلهام.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              اضغط واتساب للعروض واستفسارات المنتجات — وتابعنا لمحتوى قصير
              وحالات ووصولات جديدة. هاتف:{" "}
              <a
                href={siteConfig.phoneTel}
                className="font-medium text-accent underline-offset-2 hover:underline"
              >
                {siteConfig.phoneDisplay}
              </a>
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
          {social.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={
                reduceMotion
                  ? undefined
                  : { scale: 1.06, y: -2, transition: { duration: 0.2 } }
              }
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              className="flex size-20 flex-col items-center justify-center gap-2 rounded-2xl border border-border/70 bg-card text-brand-navy shadow-sm ring-1 ring-black/[0.04] transition-colors hover:border-accent hover:text-accent dark:text-white dark:ring-white/10 dark:hover:text-accent"
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
