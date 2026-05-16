import {
  catalogFilterFromPhaseQuery,
  type CatalogFilter,
} from "@/data/products";
import { ProductCatalog } from "@/components/products/product-catalog";

function parsePhaseParam(
  raw: string | string[] | undefined,
): string | null {
  if (raw == null) return null;
  if (Array.isArray(raw)) return raw[0] ?? null;
  return raw;
}

export async function ProductCatalogLoader({
  searchParams,
}: {
  searchParams: Promise<{ phase?: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const initialFilter: CatalogFilter = catalogFilterFromPhaseQuery(
    parsePhaseParam(sp.phase),
  );

  return <ProductCatalog initialFilter={initialFilter} />;
}
