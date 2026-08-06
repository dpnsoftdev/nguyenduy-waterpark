"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { companyInfo } from "@/data/company";
import { mainNavigation } from "@/data/navigation";
import { Navigation } from "./navigation";
import { MobileNavigation } from "./mobile-navigation";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 w-full max-w-full overflow-hidden transition-all duration-300",
          isScrolled ? "bg-white/95 shadow-lg backdrop-blur-sm" : "bg-transparent"
        )}
      >
        <div className="container mx-auto w-full max-w-full px-3 sm:px-4 lg:px-8">
          <div className="flex h-14 w-full max-w-full items-center justify-between gap-3 overflow-hidden sm:h-16 sm:gap-4 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600 sm:h-10 sm:w-10 lg:h-12 lg:w-12">
                <span className="text-base font-bold text-white sm:text-lg lg:text-xl">ND</span>
              </div>
              <div className="hidden min-w-0 sm:block">
                <h1 className="truncate text-sm font-bold text-gray-900 sm:text-base lg:text-xl">
                  {companyInfo.name}
                </h1>
                <p className="truncate text-xs text-gray-600 lg:text-sm">{companyInfo.slogan}</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden min-w-0 flex-1 items-center overflow-hidden lg:flex">
              <Navigation items={mainNavigation} />
            </div>

            {/* Contact Info & Mobile Menu Button */}
            <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
              {/* Hotline Button */}
              <Link
                href={`tel:${companyInfo.hotline}`}
                className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-3 py-2 text-sm text-white transition-colors hover:bg-blue-700 md:flex lg:px-4 lg:text-base"
              >
                <Phone className="h-4 w-4 flex-shrink-0 lg:h-5 lg:w-5" />
                <span className="hidden font-medium lg:inline">{companyInfo.hotline}</span>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden"
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        items={mainNavigation}
      />
    </>
  );
}
