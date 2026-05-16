import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  iconClassName?: string;
  /** sm: ضيق | header: شريط التنقل | md: فوتر | lg: هيرو */
  size?: "sm" | "header" | "md" | "lg";
  priority?: boolean;
};

const sizeClass: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "max-h-8 w-auto max-w-[100px]",
  header: "h-11 w-auto max-h-12 max-w-[min(52vw,220px)] sm:h-12 sm:max-h-[3.25rem]",
  md: "max-h-12 w-auto max-w-[200px] sm:max-h-14",
  lg: "max-h-24 w-auto sm:max-h-32 sm:max-w-[min(90vw,320px)]",
};

export function Logo({
  className,
  iconClassName,
  size = "md",
  priority = false,
}: LogoProps) {
  return (
    <div
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className,
      )}
    >
      <Image
        src="/logo.png"
        alt="دنتستري كافيه شوب — وفّر أكثر، ابتسِم أكثر"
        width={480}
        height={360}
        priority={priority}
        className={cn(
          "h-auto w-auto object-contain object-center",
          sizeClass[size],
          iconClassName,
        )}
        sizes="(max-width: 768px) 45vw, 220px"
      />
    </div>
  );
}
