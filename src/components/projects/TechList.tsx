import { TechIcon } from "@/components/ui/TechIcon";

export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="tag" dir="ltr">
          <TechIcon name={item} className="size-3.5 text-accent-deep" />
          {item}
        </li>
      ))}
    </ul>
  );
}
