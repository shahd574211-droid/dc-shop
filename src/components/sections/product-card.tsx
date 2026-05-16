"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import {
  packageSpotlightBannerLabel,
  productPhaseBadgeLabel,
  productPhaseBadgeLabelShort,
  type Product,
} from "@/data/products";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { whatsappProductMessage } from "@/lib/site-config";

type ProductCardProps = {
  product: Product;
  className?: string;
  variant?: "default" | "spotlight";
};

function ExpandableProductDescription({
  productId,
  text,
}: {
  productId: string;
  text: string;
}) {
  const descId = `product-desc-${productId}`;
  const descRef = React.useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = React.useState(false);
  const [isOverflowing, setIsOverflowing] = React.useState(false);

  const measure = React.useCallback(() => {
    const el = descRef.current;
    if (!el) return;
    if (expanded) return;
    setIsOverflowing(el.scrollHeight > el.clientHeight + 1);
  }, [expanded]);

  React.useLayoutEffect(() => {
    measure();
  }, [measure, text]);

  React.useLayoutEffect(() => {
    if (expanded) return;
    const el = descRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded, measure]);

  return (
    <CardDescription className="flex min-h-0 flex-1 flex-col gap-1.5 text-pretty sm:text-[0.9375rem]">
      <div
        ref={descRef}
        id={descId}
        className={cn(
          "min-w-0 text-sm leading-relaxed text-muted-foreground whitespace-pre-line sm:text-[0.9375rem]",
          !expanded && "line-clamp-4 sm:line-clamp-6",
        )}
      >
        {text}
      </div>
      {isOverflowing ? (
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg px-1 py-0.5 text-xs font-semibold text-brand-navy underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60 dark:text-brand-sky sm:text-sm"
          aria-expanded={expanded}
          aria-controls={descId}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "اقرأ أقل" : "اقرأ المزيد"}
        </button>
      ) : null}
    </CardDescription>
  );
}

export function ProductCard({
  product,
  className,
  variant = "default",
}: ProductCardProps) {
  const reduceMotion = useReducedMotion();
  const wa = whatsappProductMessage(product.name, product.price);

  const spotlightBannerLabel = packageSpotlightBannerLabel(product);

  return (
    <motion.div
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -4, transition: { duration: 0.25, ease: "easeOut" } }
      }
      className={cn(
        "flex h-full w-full min-w-0 max-w-full flex-col",
        className,
      )}
    >
      <Card
        className={cn(
          "flex h-full w-full flex-col gap-0 overflow-hidden rounded-2xl border-border/70 py-0 shadow-sm ring-1 ring-black/[0.04] transition-shadow duration-300 hover:shadow-lg dark:ring-white/10",
          variant === "spotlight" &&
            "ring-2 ring-brand-navy/45 shadow-md dark:ring-accent/45",
        )}
      >
        {variant === "spotlight" ? (
          <div className="border-b border-brand-navy/20 bg-brand-navy/[0.07] px-3 py-2 text-center text-[0.7rem] font-semibold leading-snug tracking-wide text-brand-navy dark:bg-accent/15 dark:text-accent-foreground sm:px-4 sm:py-2.5 sm:text-sm">
            {spotlightBannerLabel}
          </div>
        ) : null}
        <div className="relative w-full shrink-0 overflow-hidden bg-muted ring-1 ring-inset ring-black/[0.06] dark:bg-muted/90 dark:ring-white/[0.08]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            width={product.imageWidth}
            height={product.imageHeight}
            sizes="(max-width: 640px) min(82vw, 20rem), (max-width: 1024px) min(46vw, 28rem), min(380px, 32vw)"
            quality={88}
            className="h-auto w-full object-contain object-center"
            style={{ width: "100%", height: "auto" }}
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 bg-gradient-to-b from-black/15 to-transparent dark:from-black/35" />
          <Badge className="pointer-events-none absolute start-2 top-2 z-10 max-w-[calc(100%-1rem)] rounded-lg bg-background/95 px-2 py-0.5 text-start text-[0.65rem] leading-snug text-brand-navy shadow-sm backdrop-blur-md sm:start-3 sm:top-3 sm:max-w-[min(85%,18rem)] sm:px-2.5 sm:text-xs dark:text-white">
            <span className="sm:hidden">
              {productPhaseBadgeLabelShort(product.phase)}
            </span>
            <span className="hidden sm:inline">
              {productPhaseBadgeLabel(product.phase)}
            </span>
          </Badge>
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          <CardHeader className="flex flex-1 flex-col gap-2 px-3 pb-2 pt-3 sm:gap-3 sm:px-5 sm:pt-5">
            <CardTitle className="shrink-0 text-pretty text-sm font-semibold leading-snug sm:text-base md:text-lg">
              {product.name}
            </CardTitle>
            <ExpandableProductDescription
              productId={product.id}
              text={product.description}
            />
          </CardHeader>
          <CardContent className="shrink-0 border-t border-border/50 px-3 pb-1 pt-2.5 sm:px-5 sm:pt-3">
            <p
              dir="ltr"
              className="w-full text-right text-base font-bold tracking-tight text-brand-navy tabular-nums dark:text-brand-sky sm:text-lg md:text-xl"
            >
              {product.price}
            </p>
          </CardContent>
        </div>

        <CardFooter className="shrink-0 flex-col gap-2 border-t border-border/60 px-3 py-3 sm:flex-row sm:justify-end sm:px-5 sm:py-4">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants(),
              "min-h-12 w-full touch-manipulation justify-center rounded-xl bg-accent text-accent-foreground shadow-sm hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60 sm:min-h-11 sm:min-w-[12.5rem]",
            )}
          >
            <MessageCircle className="size-4 shrink-0" aria-hidden />
            اسأل على واتساب
          </a>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
