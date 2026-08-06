"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavigationItem } from "@/types/global";
import { companyInfo } from "@/data/company";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavigationItem[];
}

const PAGES_WITHOUT_DEDICATED_ROUTE = ["/du-an", "/eco-resort", "/cong-vien-nuoc", "/ho-va-nui"];

export function MobileNavigation({ isOpen, onClose, items }: MobileNavigationProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const router = useRouter();

  // Close mobile menu on route change
  useEffect(() => {
    if (isOpen) {
      const handleRouteChange = () => onClose();
      // Listen for navigation events
      window.addEventListener("beforeunload", handleRouteChange);
      return () => window.removeEventListener("beforeunload", handleRouteChange);
    }
  }, [isOpen, onClose]);

  const toggleExpanded = (href: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(href)) {
      newExpanded.delete(href);
    } else {
      newExpanded.add(href);
    }
    setExpandedItems(newExpanded);
  };

  const handleLinkClick = () => {
    onClose();
  };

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
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto bg-gradient-to-b from-white to-gray-50/50 p-0 sm:w-80"
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <SheetHeader className="border-b border-gray-200/60 bg-white/80 px-6 py-4 backdrop-blur-sm">
            <SheetTitle className="text-left">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-lg">
                  <span className="text-sm font-bold text-white">ND</span>
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900">{companyInfo.name}</h2>
                  <p className="text-xs text-gray-600">{companyInfo.slogan}</p>
                </div>
              </div>
            </SheetTitle>
          </SheetHeader>

          {/* Navigation */}
          <nav className="flex-1 bg-white/80 px-6 py-6">
            <ul className="space-y-3">
              {items.map((item, index) => (
                <li
                  key={item.href}
                  className={cn(
                    "animate-in slide-in-from-right-4 fade-in-0",
                    // Stagger animation for each item
                    index === 0 && "animation-delay-75",
                    index === 1 && "animation-delay-100",
                    index === 2 && "animation-delay-125",
                    index === 3 && "animation-delay-150",
                    index === 4 && "animation-delay-175"
                  )}
                >
                  {item.children && item.children.length > 0 ? (
                    <div className="rounded-xl border border-gray-200/60 bg-white/70 shadow-sm">
                      <button
                        onClick={() => toggleExpanded(item.href)}
                        className={cn(
                          "flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold transition-all duration-200",
                          "rounded-xl text-gray-800 hover:bg-blue-50/60 hover:text-blue-700",
                          expandedItems.has(item.href) && "bg-blue-50/60 text-blue-700"
                        )}
                      >
                        <span className="flex items-center gap-2 space-x-3">
                          <div
                            className={cn(
                              "h-2 w-2 rounded-full transition-all duration-200",
                              expandedItems.has(item.href) ? "scale-125 bg-blue-500" : "bg-gray-400"
                            )}
                          />
                          {item.label}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-gray-500 transition-all duration-300",
                            expandedItems.has(item.href) && "rotate-180 text-blue-600"
                          )}
                        />
                      </button>
                      {expandedItems.has(item.href) && (
                        <ul className="animate-in slide-in-from-top-2 fade-in-0 space-y-2 px-5 pb-4 duration-300">
                          {item.children.map((child, childIndex) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={handleLinkClick}
                                className={cn(
                                  "group flex items-center px-4 py-3 text-sm text-gray-600 transition-all duration-200",
                                  "rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-700",
                                  "border-l-3 border-transparent hover:border-blue-500",
                                  "animate-in slide-in-from-left-2 fade-in-0"
                                )}
                                style={{
                                  animationDelay: `${childIndex * 50}ms`,
                                }}
                              >
                                <div className="flex w-full items-center space-x-3">
                                  <span className="flex-1 font-medium">{child.label}</span>
                                  <ExternalLink className="h-3 w-3 text-blue-500 opacity-0 transition-all duration-200 group-hover:opacity-100" />
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-gray-200/60 bg-white/70 shadow-sm">
                      <button
                        onClick={() => handleMainItemClick(item)}
                        className={cn(
                          "group flex w-full items-center rounded-xl px-5 py-4 text-sm font-semibold transition-all duration-200",
                          "text-gray-800 hover:bg-blue-50/60 hover:text-blue-700"
                        )}
                      >
                        <div className="flex w-full items-center space-x-3">
                          <div className="h-2 w-2 rounded-full bg-gray-400 transition-all duration-200 group-hover:scale-125 group-hover:bg-blue-500" />
                          <span className="flex-1">{item.label}</span>
                          <ExternalLink className="h-4 w-4 text-blue-500 opacity-0 transition-all duration-200 group-hover:opacity-100" />
                        </div>
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Information */}
          <div className="border-t border-gray-200/60 bg-gradient-to-r from-gray-50/80 to-blue-50/30 px-6 py-6 backdrop-blur-sm">
            <div className="space-y-4">
              <h3 className="flex items-center text-base font-bold text-gray-900">
                <div className="mr-3 h-5 w-1 rounded-full bg-gradient-to-b from-blue-500 to-indigo-600" />
                Liên hệ
              </h3>

              {/* Hotline */}
              <Link
                href={`tel:${companyInfo.hotline}`}
                className="group flex items-center space-x-3 rounded-xl border border-gray-200/60 bg-white/80 p-3 text-sm transition-all duration-200 hover:border-blue-300/60 hover:bg-blue-50 hover:shadow-sm"
              >
                <div className="rounded-lg bg-green-100 p-2 transition-colors duration-200 group-hover:bg-green-200">
                  <Phone className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Hotline</p>
                  <p className="text-gray-600 transition-colors duration-200 group-hover:text-blue-700">
                    {companyInfo.hotline}
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 text-blue-500 opacity-0 transition-all duration-200 group-hover:opacity-100" />
              </Link>

              {/* Email */}
              <Link
                href={`mailto:${companyInfo.email}`}
                className="group flex items-center space-x-3 rounded-xl border border-gray-200/60 bg-white/80 p-3 text-sm transition-all duration-200 hover:border-blue-300/60 hover:bg-blue-50 hover:shadow-sm"
              >
                <div className="rounded-lg bg-blue-100 p-2 transition-colors duration-200 group-hover:bg-blue-200">
                  <Mail className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="truncate text-gray-600 transition-colors duration-200 group-hover:text-blue-700">
                    {companyInfo.email}
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 text-blue-500 opacity-0 transition-all duration-200 group-hover:opacity-100" />
              </Link>

              {/* Address */}
              <Link
                href={companyInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start space-x-3 rounded-xl border border-gray-200/60 bg-white/80 p-3 text-sm transition-all duration-200 hover:border-blue-300/60 hover:bg-blue-50 hover:shadow-sm"
              >
                <div className="mt-0.5 rounded-lg bg-orange-100 p-2 transition-colors duration-200 group-hover:bg-orange-200">
                  <MapPin className="h-4 w-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Địa chỉ</p>
                  <p className="leading-relaxed text-gray-600 transition-colors duration-200 group-hover:text-blue-700">
                    {companyInfo.address}
                  </p>
                </div>
                <ExternalLink className="mt-0.5 h-4 w-4 text-blue-500 opacity-0 transition-all duration-200 group-hover:opacity-100" />
              </Link>

              {/* Call to Action */}
              <div className="pt-2">
                <Button
                  className="w-full transform bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:from-blue-700 hover:to-indigo-800 hover:shadow-xl"
                  onClick={handleLinkClick}
                >
                  <Link href="/lien-he" className="flex items-center justify-center space-x-2">
                    <span>Liên hệ tư vấn</span>
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
