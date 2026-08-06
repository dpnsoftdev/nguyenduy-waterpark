"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NavigationItem } from "@/types/global";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

interface NavigationProps {
  items: NavigationItem[];
  className?: string;
}

const PAGES_WITHOUT_DEDICATED_ROUTE = ["/du-an", "/eco-resort", "/cong-vien-nuoc", "/ho-va-nui"];

export function Navigation({ items, className }: NavigationProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleMainItemClick = (item: NavigationItem) => {
    // If item has no dedicated page but has children, redirect to first child
    if (
      PAGES_WITHOUT_DEDICATED_ROUTE.includes(item.href) &&
      item.children &&
      item.children.length > 0
    ) {
      router.push(item.children[0].href);
    } else {
      router.push(item.href);
    }
  };

  const isItemActive = (item: NavigationItem): boolean => {
    return pathname === item.href || pathname.startsWith(item.href + "/");
  };

  return (
    <nav className={cn("relative", className)}>
      <NavigationMenu>
        <NavigationMenuList className="flex items-center space-x-1 lg:space-x-2">
          {items.map((item) => {
            const active = isItemActive(item);

            if (item.children && item.children.length > 0) {
              return (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuTrigger
                    className={cn(
                      "flex items-center space-x-1 whitespace-nowrap rounded-lg px-3 py-2.5 text-xs font-medium transition-all duration-200 lg:px-4 lg:text-sm",
                      "focus:outline-none focus:ring-2 focus:ring-blue-500/20",
                      active
                        ? "data-popup-open:bg-blue-800 bg-blue-700 text-white hover:bg-blue-800"
                        : "data-popup-open:text-blue-600 data-popup-open:bg-blue-50/80 text-gray-700 hover:bg-blue-50/80 hover:text-blue-600"
                    )}
                  >
                    <span className="truncate">{item.label}</span>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-56 rounded-lg border border-gray-100 bg-white shadow-xl lg:w-72">
                    <div className="py-2">
                      {item.children.map((child, index) => (
                        <Link
                          key={`nav-${index}`}
                          href={child.href}
                          className={cn(
                            "mx-2 flex items-center rounded-md px-3 py-2 text-xs transition-all duration-200 lg:mx-2 lg:px-4 lg:py-3 lg:text-sm",
                            "hover:bg-blue-100 hover:text-blue-700",
                            pathname === child.href
                              ? "bg-blue-600 font-semibold text-white"
                              : "text-gray-700"
                          )}
                        >
                          <div className="flex min-w-0 flex-1 items-center space-x-2">
                            <div
                              className={cn(
                                "h-1.5 w-1.5 flex-shrink-0 rounded-full transition-all duration-200",
                                pathname === child.href
                                  ? "bg-white"
                                  : "bg-gray-300 hover:bg-blue-500"
                              )}
                            />
                            <span className="truncate font-medium">{child.label}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              );
            }

            return (
              <NavigationMenuItem key={item.href}>
                <button
                  onClick={() => handleMainItemClick(item)}
                  className={cn(
                    "flex items-center whitespace-nowrap rounded-lg px-3 py-2.5 text-xs font-medium transition-all duration-200 lg:px-4 lg:text-sm",
                    "focus:outline-none focus:ring-2 focus:ring-blue-500/20",
                    active
                      ? "bg-blue-700 text-white hover:bg-blue-800"
                      : "text-gray-700 hover:bg-blue-50/80 hover:text-blue-600"
                  )}
                >
                  {item.label}
                </button>
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  );
}
