import { type Brand, brandPaths } from "./brandPaths";

export function BrandIcon({ brand, className = "size-5" }: { brand: Brand; className?: string }) {
  const { viewBox, d } = brandPaths[brand];
  return (
    <svg aria-hidden="true" viewBox={viewBox} fill="currentColor" className={`shrink-0 ${className}`}>
      <path d={d} />
    </svg>
  );
}
