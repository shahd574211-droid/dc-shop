export function CatalogSkeleton() {
  return (
    <div className="animate-pulse space-y-10" aria-hidden>
      <div className="rounded-xl border border-border/60 bg-muted/40 py-4">
        <div className="mx-auto max-w-6xl space-y-3 px-4">
          <div className="h-3 w-28 rounded bg-muted" />
          <div className="flex gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-10 w-24 shrink-0 rounded-xl bg-muted sm:w-28"
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl space-y-4 px-4">
        <div className="h-8 w-48 rounded bg-muted sm:w-64" />
        <div className="h-4 max-w-xl rounded bg-muted" />
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-border/50 bg-muted/40"
            >
              <div className="aspect-[801/1024] w-full bg-muted/70" />
              <div className="space-y-3 p-4 sm:p-5">
                <div className="h-5 w-4/5 max-w-[14rem] rounded-md bg-muted" />
                <div className="h-3 w-full rounded bg-muted/90" />
                <div className="h-3 w-full rounded bg-muted/90" />
                <div className="h-3 w-2/3 rounded bg-muted/90" />
                <div className="border-t border-border/40 pt-3">
                  <div className="ms-auto h-6 w-24 rounded bg-muted" />
                </div>
                <div className="h-11 w-full rounded-xl bg-muted sm:ms-auto sm:w-40" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
