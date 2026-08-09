import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-sm",
        className
      )}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div key={`${item.label}-${index}`} className="flex shrink-0 items-center gap-1.5">
            {index > 0 && (
              <ChevronRight className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            )}

            {isLast || !item.href ? (
              <span
                aria-current={isLast ? "page" : undefined}
                className={cn(isLast ? "font-medium text-gray-900" : "text-gray-500")}
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="text-gray-500 transition-colors hover:text-gray-900"
              >
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
