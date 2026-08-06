"use client";

import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface BackToTopProps {
  showAfter?: number;
  smoothBehavior?: boolean;
  className?: string;
}

export function BackToTop({ showAfter = 300, smoothBehavior = true, className }: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Show button after scrolling past showAfter pixels
      setIsVisible(scrolled > showAfter);

      // Calculate scroll progress (0-100%)
      const maxScroll = documentHeight - windowHeight;
      const progress = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
      setScrollProgress(Math.min(progress, 100));
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });

    // Initial check
    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, [showAfter]);

  const scrollToTop = () => {
    if (smoothBehavior) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      window.scrollTo(0, 0);
    }
  };

  return (
    <Button
      onClick={scrollToTop}
      size="icon"
      className={cn(
        "fixed bottom-20 right-4 z-30 h-12 w-12 rounded-full shadow-lg transition-all duration-300",
        "bg-gray-900/90 text-white hover:bg-gray-900",
        "border border-gray-700 backdrop-blur-sm",
        isVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
        className
      )}
      aria-label="Về đầu trang"
    >
      <div className="relative flex items-center justify-center">
        {/* Progress Ring */}
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="100"
            strokeDashoffset="100"
            className="opacity-20"
          />
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="100"
            strokeDashoffset={100 - scrollProgress}
            className="transition-all duration-300 ease-out"
            strokeLinecap="round"
          />
        </svg>

        {/* Arrow Icon */}
        <ChevronUp className="h-5 w-5" />
      </div>
    </Button>
  );
}

// Alternative version with text
export function BackToTopWithText({
  showAfter = 300,
  smoothBehavior = true,
  className,
}: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > showAfter);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, [showAfter]);

  const scrollToTop = () => {
    if (smoothBehavior) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      window.scrollTo(0, 0);
    }
  };

  return (
    <Button
      onClick={scrollToTop}
      variant="outline"
      className={cn(
        "fixed bottom-20 right-4 z-30 transition-all duration-300",
        "border-gray-300 bg-white/90 text-gray-900 hover:bg-white",
        "shadow-lg backdrop-blur-sm",
        isVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
        className
      )}
      aria-label="Về đầu trang"
    >
      <ChevronUp className="mr-2 h-4 w-4" />
      <span className="text-sm font-medium">Về đầu trang</span>
    </Button>
  );
}

// Simple version without progress indicator
export function BackToTopSimple({
  showAfter = 300,
  smoothBehavior = true,
  className,
}: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > showAfter);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, [showAfter]);

  const scrollToTop = () => {
    if (smoothBehavior) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      window.scrollTo(0, 0);
    }
  };

  return (
    <Button
      onClick={scrollToTop}
      size="icon"
      className={cn(
        "fixed bottom-20 right-4 z-30 h-12 w-12 rounded-full shadow-lg transition-all duration-300",
        "bg-blue-600 text-white hover:bg-blue-700",
        "hover:scale-110 active:scale-95",
        isVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
        className
      )}
      aria-label="Về đầu trang"
    >
      <ChevronUp className="h-5 w-5" />
    </Button>
  );
}
