"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, MessageCircle, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { companyInfo } from "@/data/company";

export function FloatingContactButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show buttons after scrolling down 100px
      setIsVisible(window.scrollY > 100);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-40 flex flex-col space-y-3 transition-all duration-300",
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      {/* Hotline Button */}
      <Link
        href={`tel:${companyInfo.hotline}`}
        className={cn(
          "group relative flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition-all duration-300 hover:bg-green-700",
          "hover:scale-110 active:scale-95"
        )}
        aria-label={`Gọi hotline ${companyInfo.hotline}`}
      >
        <Phone className="h-6 w-6" />

        {/* Pulse Animation */}
        <div className="absolute inset-0 animate-ping rounded-full bg-green-600 opacity-20" />

        {/* Tooltip */}
        <div
          className={cn(
            "absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-2 text-sm text-white",
            "opacity-0 transition-opacity duration-200 group-hover:opacity-100",
            "pointer-events-none"
          )}
        >
          <span className="font-medium">Hotline: {companyInfo.hotline}</span>
          {/* Tooltip Arrow */}
          <div className="absolute left-full top-1/2 h-0 w-0 -translate-y-1/2 transform border-b-4 border-l-4 border-t-4 border-b-transparent border-l-gray-900 border-t-transparent" />
        </div>
      </Link>

      {/* Zalo Button */}
      {companyInfo.socialLinks.zalo && (
        <Link
          href={companyInfo.socialLinks.zalo}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group relative flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all duration-300 hover:bg-blue-700",
            "hover:scale-110 active:scale-95"
          )}
          aria-label="Chat qua Zalo"
        >
          <MessageCircle className="h-6 w-6" />

          {/* Pulse Animation */}
          <div className="absolute inset-0 animate-ping rounded-full bg-blue-600 opacity-20" />

          {/* Tooltip */}
          <div
            className={cn(
              "absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-2 text-sm text-white",
              "opacity-0 transition-opacity duration-200 group-hover:opacity-100",
              "pointer-events-none"
            )}
          >
            <span className="font-medium">Chat qua Zalo</span>
            {/* Tooltip Arrow */}
            <div className="absolute left-full top-1/2 h-0 w-0 -translate-y-1/2 transform border-b-4 border-l-4 border-t-4 border-b-transparent border-l-gray-900 border-t-transparent" />
          </div>
        </Link>
      )}

      {/* Alternative: WhatsApp Button (if needed) */}
      {/* Uncomment if WhatsApp is preferred over Zalo */}
      {/* 
      <Link
        href={`https://wa.me/84${companyInfo.hotline.replace(/\D/g, '').substring(1)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "group relative flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-all duration-300",
          "hover:scale-110 active:scale-95"
        )}
        aria-label="Chat qua WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        
        <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
        
        <div className={cn(
          "absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap",
          "opacity-0 group-hover:opacity-100 transition-opacity duration-200",
          "pointer-events-none"
        )}>
          <span className="font-medium">Chat qua WhatsApp</span>
          <div className="absolute top-1/2 left-full transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-900 border-t-4 border-t-transparent border-b-4 border-b-transparent" />
        </div>
      </Link>
      */}
    </div>
  );
}

// New Floating Group Buttons component that includes BackToTop
export function FloatingGroupButtons() {
  const [isVisible, setIsVisible] = useState(false);
  const [isBackToTopVisible, setIsBackToTopVisible] = useState(false);
  // const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.scrollY;
      // Show contact buttons after scrolling down 100px
      setIsVisible(scrolled > 100);

      // Show BackToTop button after scrolling down 300px
      setIsBackToTopVisible(scrolled > 300);

      // Calculate scroll progress for BackToTop button (0-100%)
      // const windowHeight = window.innerHeight;
      // const documentHeight = document.documentElement.scrollHeight;
      // const maxScroll = documentHeight - windowHeight;
      // const progress = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
      // setScrollProgress(Math.min(progress, 100));
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-40 flex flex-col items-center space-y-3 transition-all duration-300",
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      {/* BackToTop Button */}
      {isBackToTopVisible && (
        <Button
          onClick={scrollToTop}
          size="icon"
          className={cn(
            "mb-2 h-12 w-12 rounded-full shadow-lg transition-all duration-300",
            "bg-gray-900/90 text-white hover:bg-gray-900",
            "border border-gray-700 backdrop-blur-sm",
            "hover:scale-110 active:scale-95"
          )}
          aria-label="Về đầu trang"
        >
          <div className="relative flex items-center justify-center">
            {/* Progress Ring */}
            {/* <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 36 36">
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
            </svg> */}

            {/* Arrow Icon */}
            <ChevronUp className="h-5 w-5" />
          </div>
        </Button>
      )}

      {/* Hotline Button */}
      <Link
        href={`tel:${companyInfo.hotline}`}
        className={cn(
          "group relative flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition-all duration-300 hover:bg-green-700",
          "hover:scale-110 active:scale-95"
        )}
        aria-label={`Gọi hotline ${companyInfo.hotline}`}
      >
        <Phone className="h-6 w-6" />

        {/* Pulse Animation */}
        <div className="absolute inset-0 animate-ping rounded-full bg-green-600 opacity-20" />

        {/* Tooltip */}
        <div
          className={cn(
            "absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-2 text-sm text-white",
            "opacity-0 transition-opacity duration-200 group-hover:opacity-100",
            "pointer-events-none"
          )}
        >
          <span className="font-medium">Hotline: {companyInfo.hotline}</span>
          {/* Tooltip Arrow */}
          <div className="absolute left-full top-1/2 h-0 w-0 -translate-y-1/2 transform border-b-4 border-l-4 border-t-4 border-b-transparent border-l-gray-900 border-t-transparent" />
        </div>
      </Link>

      {/* Zalo Button */}
      {companyInfo.socialLinks.zalo && (
        <Link
          href={companyInfo.socialLinks.zalo}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group relative flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all duration-300 hover:bg-blue-700",
            "hover:scale-110 active:scale-95"
          )}
          aria-label="Chat qua Zalo"
        >
          <MessageCircle className="h-6 w-6" />

          {/* Pulse Animation */}
          <div className="absolute inset-0 animate-ping rounded-full bg-blue-600 opacity-20" />

          {/* Tooltip */}
          <div
            className={cn(
              "absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-2 text-sm text-white",
              "opacity-0 transition-opacity duration-200 group-hover:opacity-100",
              "pointer-events-none"
            )}
          >
            <span className="font-medium">Chat qua Zalo</span>
            {/* Tooltip Arrow */}
            <div className="absolute left-full top-1/2 h-0 w-0 -translate-y-1/2 transform border-b-4 border-l-4 border-t-4 border-b-transparent border-l-gray-900 border-t-transparent" />
          </div>
        </Link>
      )}
    </div>
  );
}
