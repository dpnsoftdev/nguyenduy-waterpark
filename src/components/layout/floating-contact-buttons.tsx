"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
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

// Alternative compact version with combined button
export function FloatingContactButtonCompact() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 100);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-40 transition-all duration-300",
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      <div className="relative">
        {/* Expanded Options */}
        {isExpanded && (
          <div className="absolute bottom-16 right-0 mb-2 flex flex-col space-y-3">
            <Link
              href={`tel:${companyInfo.hotline}`}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-green-700"
              onClick={() => setIsExpanded(false)}
            >
              <Phone className="h-5 w-5" />
            </Link>
            {companyInfo.socialLinks.zalo && (
              <Link
                href={companyInfo.socialLinks.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-blue-700"
                onClick={() => setIsExpanded(false)}
              >
                <MessageCircle className="h-5 w-5" />
              </Link>
            )}
          </div>
        )}

        {/* Main Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all duration-300 hover:bg-blue-700",
            "hover:scale-110 active:scale-95",
            isExpanded && "rotate-45"
          )}
          aria-label="Liên hệ"
        >
          <Phone className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
