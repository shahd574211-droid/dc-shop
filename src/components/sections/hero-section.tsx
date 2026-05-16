"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-background to-brand-surface/40 dark:to-brand-navy/20">
      <div className="pointer-events-none absolute -end-24 top-0 size-[420px] rounded-full bg-accent/15 blur-3xl dark:bg-accent/10" />
      <div className="pointer-events-none absolute -start-32 bottom-0 size-[380px] rounded-full bg-brand-coffee/10 blur-3xl dark:bg-brand-coffee/5" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-4xl font-semibold tracking-tight text-brand-navy dark:text-white sm:text-5xl lg:text-[3.15rem] lg:leading-[1.08]"
          >
            كل ما يحتاجه طبيب الأسنان في مكان واحد
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            نوفر لكم أدوات ومستلزمات طب الأسنان بعناية، بجودة عالية وأسعار
            مناسبة حتى نوصل لكل طالب وطبيب كل ما يحتاجه بسهولة وثقة. هدفنا نوفر
            منتجات عملية مرتبة، ومختارة بعناية حتى تكون تجربتكم أبسط وأفضل.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-2xl bg-accent px-6 text-base text-accent-foreground shadow-md hover:bg-accent/90",
              )}
            >
              <MessageCircle className="size-4" />
              راسلنا على واتساب
            </a>
            <Link
              href="/products"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 rounded-2xl border-border/80 px-6 text-base shadow-sm",
              )}
            >
              تصفّح المنتجات
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-6 text-xs text-muted-foreground"
          >
            لا يوجد دفع على الموقع — نجيبك على واتساب بخطوات واضحة.
          </motion.p>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card shadow-xl ring-1 ring-black/[0.06] dark:ring-white/10">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                alt="عيادة أسنان حديثة بمستلزمات منظمة"
                fill
                priority
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-border/60 bg-muted/40 px-4 py-3 text-xs text-muted-foreground backdrop-blur-sm dark:bg-muted/20">
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(63,169,245,0.25)]" />
                تشكيلة جاهزة للعيادة
              </span>
              <span className="hidden sm:inline">{siteConfig.name}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
